/**
 * VoiceManager — 仅面向「对话」节点的预生成语音与绑定系统
 *
 * 设计原则：
 *   1. 严格只合成被标记为 dialogue === true 且存在 speaker 的台词（旁白绝不合成）；
 *   2. 播放阶段绝不边读边请求 API——仅在每个小章节开场预加载阶段读取已绑定/已缓存音频
 *      （IndexedDB 本地预生成缓存，或可选的静态 assets/voice/<chapterId>/manifest.json）；
 *   3. 深度适配 ElevenLabs 与 OpenAI 兼容 API 各自特色参数；
 *   4. 保留 web-speech 作为显式模式或可选回退，仅在用户主动勾选「试听」时才实时发起单次请求。
 */
class VoiceManager {
  constructor() {
    this.STORAGE_KEY = 'vividnovel_voice_cfg_v3';
    this.OLD_STORAGE_KEY = 'vividnovel_voice_cfg_v2';
    this.DB_NAME = 'VividNovelVoiceCache';
    this.DB_STORE = 'clips';
    this.config = this.loadConfig();
    this.dbPromise = this.openDB();

    this.currentAudio = null;
    this.currentBufferSource = null;
    this.synthPulseTimer = null;
    this.speakingLevel = 0;
    this.isSpeaking = false;
    this.speakingActorId = null;
    this.audioCtx = null;
    this.analyser = null;
    this.analyserData = null;
    this.onSpeakingChange = null;

    // 章节级内存映射：nodeKey(chapterId:offset) -> { url, key }，在章节开场时一次性加载
    this.chapterClipUrls = new Map();
    this.chapterManifests = new Map(); // chapterId -> map(offset -> { files, pauseMs, gaps }) | null
    this.batchAbort = null;
    this._playSeq = 0;
    this._gapTimer = null;
    this._bufGainCache = new WeakMap();
  }

  defaultConfig() {
    const voiceMap = { ...(window.VOICE_CAST?.defaultVoices || {}) };
    const nonHuman = window.VOICE_CAST?.nonHumanSfx || {};
    Object.keys(window.CHARACTERS || {}).forEach((id) => {
      if (!(id in voiceMap) && !nonHuman[id]) voiceMap[id] = '';
    });
    Object.keys(window.DIALOGUE_PORTRAITS || {}).forEach((id) => {
      if (!(id in voiceMap) && !nonHuman[id] && id !== 'unassigned') voiceMap[id] = '';
    });
    return {
      mode: 'bound', // 'off' | 'bound' | 'elevenlabs' | 'custom' | 'web-speech'
      languagePolicy: 'native', // 'native' | 'auto' | 'zh' | 'en'
      volume: 0.9,
      continueOnNarration: true,
      fallbackWebSpeech: false,
      emotionAware: true,

      // ElevenLabs 特色参数
      elevenApiKey: '',
      elevenModelId: 'eleven_v4',
      elevenOutputFormat: 'mp3_44100_128',
      elevenStability: 0.55,
      elevenSimilarity: 0.8,
      elevenStyle: 0.12,
      elevenSpeed: 0.88,
      elevenSpeakerBoost: false,

      // OpenAI 兼容 TTS 特色参数
      customEndpoint: 'https://api.openai.com/v1/audio/speech',
      customApiKey: '',
      customModel: 'gpt-4o-mini-tts',
      customResponseFormat: 'mp3',
      customSpeed: 1.0,
      customInstructions: '中文复古悬疑视觉小说角色演绎，吐字清晰，情绪自然克制。',

      voiceMap,
    };
  }

  loadConfig() {
    const base = this.defaultConfig();
    try {
      const currentRaw = localStorage.getItem(this.STORAGE_KEY);
      if (currentRaw) {
        const parsed = JSON.parse(currentRaw);
        return {
          ...base,
          ...parsed,
          voiceMap: { ...base.voiceMap, ...(parsed.voiceMap || {}) },
        };
      }
      // 从旧版 v2 迁移：若用户未填 API Key 且仍停留在旧默认 'off'，自动升级为 'bound'（零 API 消耗播放内置语音包）
      const oldRaw = localStorage.getItem(this.OLD_STORAGE_KEY);
      if (oldRaw) {
        const parsed = JSON.parse(oldRaw);
        const migratedMode = parsed.mode === 'off' && !parsed.elevenApiKey && !parsed.customApiKey
          ? 'bound'
          : (parsed.mode || 'bound');
        return {
          ...base,
          ...parsed,
          mode: migratedMode,
          voiceMap: { ...base.voiceMap, ...(parsed.voiceMap || {}) },
        };
      }
      return base;
    } catch {
      return base;
    }
  }

  saveConfig(next) {
    this.config = {
      ...this.config,
      ...next,
      voiceMap: { ...this.config.voiceMap, ...(next.voiceMap || {}) },
    };
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.config));
    } catch {
      // ignore storage errors
    }
  }

  setVolume(val) {
    const next = Math.max(0, Math.min(1, Number(val)));
    if (!Number.isFinite(next)) return this.config.volume;
    this.saveConfig({ volume: next });
    if (this.currentAudio) this.currentAudio.volume = next;
    return next;
  }

  toggleEnabled() {
    if (this.config.mode === 'off') {
      const restore = this.lastActiveMode && this.lastActiveMode !== 'off' ? this.lastActiveMode : 'bound';
      this.saveConfig({ mode: restore });
      return true;
    }
    this.lastActiveMode = this.config.mode;
    this.stop();
    this.saveConfig({ mode: 'off' });
    return false;
  }

  openDB() {
    return new Promise((resolve) => {
      if (!window.indexedDB) {
        resolve(null);
        return;
      }
      try {
        const req = indexedDB.open(this.DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(this.DB_STORE)) {
            const store = db.createObjectStore(this.DB_STORE, { keyPath: 'key' });
            store.createIndex('chapterId', 'chapterId', { unique: false });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  cleanText(text) {
    return (text || '')
      .replace(/[\u3000]/g, ' ')
      .replace(/^[“「『"']+|[”」』"']+$/g, '')
      .replace(/（|）/g, '')
      .trim();
  }

  isDialogueNode(node) {
    if (!node || node.dialogue !== true || !node.speaker || !this.cleanText(node.text)) return false;
    // 须为已登记的类人角色（立绘角色或头像绑定角色），且非异种音效角色
    const isRegistered = Boolean(window.CHARACTERS?.[node.speaker] || window.DIALOGUE_PORTRAITS?.[node.speaker]);
    if (!isRegistered || node.speaker === 'unassigned') return false;
    // 非类人躯壳对话改用专属异种音效，不消耗人类 TTS 配额
    if (window.VOICE_CAST?.resolveNonHumanSfx?.(node)) return false;
    return true;
  }

  hashText(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  getVoiceId(speakerId) {
    if (!speakerId) return '';
    const custom = (this.config.voiceMap?.[speakerId] || '').trim();
    if (custom) return custom;
    const preset = (window.VOICE_CAST?.defaultVoices?.[speakerId] || '').trim();
    if (preset) return preset;
    if (this.config.mode === 'custom') return 'alloy';
    return '';
  }

  resolveLanguage(node) {
    const policy = this.config.languagePolicy || 'native';
    if (policy === 'zh' || policy === 'en') return policy;
    if (policy === 'auto') return 'auto';
    return window.VOICE_CAST?.resolveNativeLanguage?.(node) || 'zh';
  }

  buildClipKey(node) {
    const clean = this.cleanText(node.text);
    const provider = this.config.mode;
    const lang = this.resolveLanguage(node);
    const model = provider === 'elevenlabs'
      ? (this.config.elevenModelId || 'eleven_v4')
      : (this.config.customModel || 'gpt-4o-mini-tts');
    const voiceId = this.getVoiceId(node.speaker) || 'none';
    return `${node.chapterId}:${node.offset}:${provider}:${model}:${lang}:${voiceId}:${this.hashText(clean)}`;
  }

  nodeSlotKey(chapterId, offset) {
    return `${chapterId}:${offset}`;
  }

  async getClipRecord(key) {
    const db = await this.dbPromise;
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.DB_STORE, 'readonly');
        const req = tx.objectStore(this.DB_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async putClipRecord(record) {
    const db = await this.dbPromise;
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.DB_STORE, 'readwrite');
        tx.objectStore(this.DB_STORE).put(record);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  async getChapterRecords(chapterId) {
    const db = await this.dbPromise;
    if (!db) return [];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.DB_STORE, 'readonly');
        const idx = tx.objectStore(this.DB_STORE).index('chapterId');
        const req = idx.getAll(chapterId);
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      } catch {
        resolve([]);
      }
    });
  }

  async clearChapterCache(chapterId) {
    const db = await this.dbPromise;
    if (!db) return 0;
    const records = await this.getChapterRecords(chapterId);
    if (!records.length) return 0;
    // 同步释放内存中的 blob URL
    for (const [slot, entry] of this.chapterClipUrls.entries()) {
      if (slot.startsWith(`${chapterId}:`) && entry.url?.startsWith('blob:')) {
        URL.revokeObjectURL(entry.url);
        this.chapterClipUrls.delete(slot);
      }
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.DB_STORE, 'readwrite');
        const store = tx.objectStore(this.DB_STORE);
        records.forEach((r) => store.delete(r.key));
        tx.oncomplete = () => resolve(records.length);
        tx.onerror = () => resolve(0);
      } catch {
        resolve(0);
      }
    });
  }

  async loadStaticManifest(chapterId) {
    if (this.chapterManifests.has(chapterId)) return this.chapterManifests.get(chapterId);
    // 仅当仓库显式登记了该章静态语音包时才发起 fetch，避免无包时产生 404 控制台报错
    const allowed = window.VOICE_MANIFEST_CHAPTERS;
    if (!Array.isArray(allowed) || !allowed.includes(chapterId)) {
      this.chapterManifests.set(chapterId, null);
      return null;
    }
    try {
      const res = await fetch(`assets/voice/${encodeURIComponent(chapterId)}/manifest.json`);
      if (!res.ok) {
        return null;
      }
      const json = await res.json();
      const resolvePath = (p) => (p.startsWith('http') || p.startsWith('assets/')
        ? p
        : `assets/voice/${chapterId}/${p}`);
      const map = new Map();
      Object.entries(json?.clips || json || {}).forEach(([offset, entry]) => {
        let rawFiles = [];
        let pauseMs = 90;
        let gaps = null;
        if (typeof entry === 'string') {
          rawFiles = [entry];
        } else if (Array.isArray(entry)) {
          rawFiles = entry;
        } else if (entry && typeof entry === 'object') {
          if (Array.isArray(entry.files) && entry.files.length) rawFiles = entry.files;
          else if (typeof entry.file === 'string' && entry.file) rawFiles = [entry.file];
          if (Number.isFinite(Number(entry.pauseMs))) pauseMs = Math.max(0, Number(entry.pauseMs));
          if (Array.isArray(entry.gaps)) gaps = entry.gaps.map((g) => Math.max(0, Number(g) || 0));
        }
        const files = rawFiles.filter((p) => typeof p === 'string' && p).map(resolvePath);
        if (files.length) {
          map.set(String(offset), { files, pauseMs, gaps });
        }
      });
      this.chapterManifests.set(chapterId, map);
      return map;
    } catch {
      return null;
    }
  }

  /**
   * 章节开场时一次性加载本章所有已绑定/已缓存的对话音频 URL（静态清单 + IndexedDB 预生成）
   */
  async preloadChapter(chapterId, chapterNodes = []) {
    if (!chapterId || this.config.mode === 'off' || this.config.mode === 'web-speech') return { total: 0, loaded: 0 };
    const dialogueNodes = chapterNodes.filter((n) => this.isDialogueNode(n));
    if (!dialogueNodes.length) return { total: 0, loaded: 0 };

    // 清理上一章旧条目；仅 revoke 本类自建的 idb blob URL，避免误销毁 audioMgr 共享缓存的静态音频
    for (const [slot, entry] of this.chapterClipUrls.entries()) {
      if (!slot.startsWith(`${chapterId}:`)) {
        if (entry.source === 'idb' && entry.url?.startsWith('blob:')) {
          URL.revokeObjectURL(entry.url);
        }
        this.chapterClipUrls.delete(slot);
      }
    }

    const staticMap = await this.loadStaticManifest(chapterId);
    const dbRecords = await this.getChapterRecords(chapterId);
    const byKey = new Map(dbRecords.map((r) => [r.key, r]));
    const audioMgr = window.vnEngine?.audio;
    const staticQueue = [];

    let loaded = 0;
    for (const node of dialogueNodes) {
      const slot = this.nodeSlotKey(chapterId, node.offset);
      const staticEntry = staticMap?.get(String(node.offset));
      if (staticEntry?.files?.length) {
        staticQueue.push({ slot, staticEntry });
        continue;
      }
      if (this.config.mode !== 'elevenlabs' && this.config.mode !== 'custom') continue;
      const key = this.buildClipKey(node);
      const rec = byKey.get(key);
      if (rec?.blob) {
        const existing = this.chapterClipUrls.get(slot);
        if (existing?.key !== key) {
          if (existing?.url?.startsWith('blob:')) URL.revokeObjectURL(existing.url);
          this.chapterClipUrls.set(slot, { url: URL.createObjectURL(rec.blob), key, source: 'idb' });
        }
        loaded++;
      }
    }
    if (staticQueue.length) {
      let cursor = 0;
      const workers = Array.from({ length: Math.min(6, staticQueue.length) }, async () => {
        while (cursor < staticQueue.length) {
          const { slot, staticEntry } = staticQueue[cursor++];
          const fallbackUrls = staticEntry.files;
          const urls = [];
          for (const staticUrl of fallbackUrls) {
            if (audioMgr?.preloadAsset) await audioMgr.preloadAsset(staticUrl);
            urls.push(audioMgr?.resolveSrc ? audioMgr.resolveSrc(staticUrl) : staticUrl);
          }
          this.chapterClipUrls.set(slot, {
            url: urls[0],
            fallbackUrl: fallbackUrls[0],
            urls,
            fallbackUrls,
            pauseMs: staticEntry.pauseMs ?? 90,
            gaps: staticEntry.gaps || null,
            source: 'static',
          });
          loaded++;
        }
      });
      await Promise.all(workers);
    }
    return { total: dialogueNodes.length, loaded };
  }

  async getChapterCacheStats(chapterId, chapterNodes = []) {
    const dialogueNodes = chapterNodes.filter((n) => this.isDialogueNode(n));
    const staticMap = await this.loadStaticManifest(chapterId);
    const dbRecords = await this.getChapterRecords(chapterId);
    const byKey = new Set(dbRecords.map((r) => r.key));
    let cached = 0;
    let totalBytes = dbRecords.reduce((s, r) => s + (r.blob?.size || 0), 0);
    for (const node of dialogueNodes) {
      if (staticMap?.has(String(node.offset))) {
        cached++;
      } else if (byKey.has(this.buildClipKey(node))) {
        cached++;
      }
    }
    return { total: dialogueNodes.length, cached, dbCount: dbRecords.length, totalBytes };
  }

  buildElevenLabsParams(emotion, modelId = '') {
    let stability = Number(this.config.elevenStability ?? 0.55);
    let style = Number(this.config.elevenStyle ?? 0.12);
    let speed = Number(this.config.elevenSpeed ?? 0.88);
    if (this.config.emotionAware && emotion) {
      if (['shock', 'angry', 'fear', 'horror'].includes(emotion)) {
        stability = Math.max(0.25, stability - 0.14);
        style = Math.min(0.85, style + 0.24);
        speed = Math.min(1.08, speed + 0.06);
      } else if (['sad', 'weary', 'tired', 'uneasy'].includes(emotion)) {
        stability = Math.min(0.85, stability + 0.1);
        speed = Math.max(0.75, speed - 0.06);
      } else if (emotion === 'happy') {
        stability = Math.max(0.3, stability - 0.06);
        style = Math.min(0.75, style + 0.14);
      }
    }
    const params = {
      stability: Number(stability.toFixed(2)),
      similarity_boost: Number(this.config.elevenSimilarity ?? 0.8),
      speed: Number(Math.max(0.7, Math.min(1.2, speed)).toFixed(2)),
    };
    const m = String(modelId || this.config.elevenModelId || '');
    if (/multilingual_v2/.test(m)) {
      params.style = Number(style.toFixed(2));
      params.use_speaker_boost = Boolean(this.config.elevenSpeakerBoost);
    } else if (/v3_conversational/.test(m)) {
      params.use_speaker_boost = Boolean(this.config.elevenSpeakerBoost);
    }
    return params;
  }

  buildOpenAIInstructions(speakerId, emotion, lang = 'auto') {
    const base = (this.config.customInstructions || '').trim();
    const parts = [];
    if (lang === 'en') {
      parts.push('Speak naturally in American English fitting the Arkham/Miskatonic setting (do not read with a Mandarin cadence)');
    } else if (lang === 'zh') {
      parts.push('使用自然流畅的中文普通话演绎');
    }
    if (base) parts.push(base);
    if (this.config.emotionAware) {
      const char = window.CHARACTERS?.[speakerId];
      if (char?.voice?.hint) parts.push(`角色音色参考：${char.voice.hint}`);
      const emMap = {
        shock: '情绪惊愕急促',
        angry: '情绪压抑愤怒，语气锋利',
        happy: '语气轻快温和',
        sad: '语气低沉克制，略带惆怅',
        uneasy: '语气警惕迟疑，带有不安',
        mysterious: '语气平静而神秘，留白略长',
      };
      if (emMap[emotion]) parts.push(emMap[emotion]);
    }
    return parts.join('；');
  }

  async fetchTTSBlob(text, speakerId, emotion, signal, lang = 'auto') {
    const clean = this.cleanText(text);
    if (!clean) throw new Error('Empty dialogue text');

    if (this.config.mode === 'elevenlabs') {
      const apiKey = (this.config.elevenApiKey || '').trim();
      const voiceId = this.getVoiceId(speakerId);
      if (!apiKey) throw new Error('请先填写 ElevenLabs API Key');
      if (!voiceId) throw new Error(`角色「${window.CHARACTERS?.[speakerId]?.name || speakerId}」尚未填写 Voice ID`);
      const modelId = (this.config.elevenModelId || 'eleven_v4').trim();
      const format = this.config.elevenOutputFormat || 'mp3_44100_128';
      const body = {
        text: clean,
        model_id: modelId,
        voice_settings: this.buildElevenLabsParams(emotion, modelId),
      };
      // native 模式：仅在明确解析为 zh/en 且模型支持 language_code 时传递，不硬锁死单语
      if ((lang === 'zh' || lang === 'en') && /flash_v2_5|turbo_v2_5|v3|v4/.test(modelId)) {
        body.language_code = lang;
      }
      const res = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=${encodeURIComponent(format)}`,
        {
          signal,
          method: 'POST',
          headers: {
            'xi-api-key': apiKey,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
          },
          body: JSON.stringify(body),
        },
      );
      if (!res.ok) {
        const msg = await res.text().catch(() => '');
        throw new Error(`ElevenLabs HTTP ${res.status}: ${msg.slice(0, 140)}`);
      }
      return res.blob();
    }

    if (this.config.mode === 'custom') {
      const endpoint = (this.config.customEndpoint || '').trim();
      if (!endpoint) throw new Error('请先填写 OpenAI 兼容 TTS Endpoint');
      const voice = this.getVoiceId(speakerId) || 'alloy';
      const model = (this.config.customModel || 'gpt-4o-mini-tts').trim();
      const headers = { 'Content-Type': 'application/json' };
      if (this.config.customApiKey?.trim()) {
        headers.Authorization = `Bearer ${this.config.customApiKey.trim()}`;
      }
      const body = {
        model,
        input: clean,
        voice,
        response_format: this.config.customResponseFormat || 'mp3',
        speed: Number(Math.max(0.25, Math.min(4.0, Number(this.config.customSpeed ?? 1.0))).toFixed(2)),
      };
      const instructions = this.buildOpenAIInstructions(speakerId, emotion, lang);
      if (instructions && /gpt-4o|tts/i.test(model)) {
        body.instructions = instructions;
      }
      const res = await fetch(endpoint, {
        signal,
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const msg = await res.text().catch(() => '');
        throw new Error(`TTS HTTP ${res.status}: ${msg.slice(0, 140)}`);
      }
      return res.blob();
    }

    throw new Error('请先选择 ElevenLabs 或 OpenAI 兼容模式');
  }

  /**
   * 批量预生成指定小章节的全部对话音频并写入 IndexedDB，绑定到 (chapterId, offset)
   */
  async pregenerateChapter(chapterId, chapterNodes, onProgress) {
    this.cancelBatch();
    if (this.config.mode !== 'elevenlabs' && this.config.mode !== 'custom') {
      throw new Error('预生成仅支持 ElevenLabs 或 OpenAI 兼容模式');
    }
    const dialogueNodes = chapterNodes.filter((n) => this.isDialogueNode(n));
    const total = dialogueNodes.length;
    if (!total) return { total: 0, generated: 0, skipped: 0, failed: 0 };

    const controller = new AbortController();
    this.batchAbort = controller;
    let done = 0, generated = 0, skipped = 0, failed = 0;
    const errors = [];

    for (const node of dialogueNodes) {
      if (controller.signal.aborted) break;
      const key = this.buildClipKey(node);
      const exists = await this.getClipRecord(key);
      if (exists?.blob) {
        skipped++;
        done++;
        onProgress?.({ done, total, generated, skipped, failed, current: node });
        continue;
      }
      // 跳过未配置 Voice ID 的 ElevenLabs 角色，避免无意义请求
      if (this.config.mode === 'elevenlabs' && !this.getVoiceId(node.speaker)) {
        failed++;
        done++;
        errors.push(`未配置 ${node.speakerLabel || node.speaker} 的 Voice ID`);
        onProgress?.({ done, total, generated, skipped, failed, current: node, lastError: errors.at(-1) });
        continue;
      }
      try {
        const lang = this.resolveLanguage(node);
        const blob = await this.fetchTTSBlob(node.text, node.speaker, node.emotion, controller.signal, lang);
        if (controller.signal.aborted) break;
        await this.putClipRecord({
          key,
          chapterId,
          offset: node.offset,
          speaker: node.speaker,
          lang,
          provider: this.config.mode,
          textHash: this.hashText(this.cleanText(node.text)),
          blob,
          createdAt: Date.now(),
        });
        const slot = this.nodeSlotKey(chapterId, node.offset);
        const prev = this.chapterClipUrls.get(slot);
        if (prev?.url?.startsWith('blob:')) URL.revokeObjectURL(prev.url);
        this.chapterClipUrls.set(slot, { url: URL.createObjectURL(blob), key, source: 'idb' });
        generated++;
      } catch (err) {
        if (controller.signal.aborted) break;
        failed++;
        errors.push(err.message || String(err));
      }
      done++;
      onProgress?.({ done, total, generated, skipped, failed, current: node, lastError: errors.at(-1) });
    }

    if (this.batchAbort === controller) this.batchAbort = null;
    return { total, generated, skipped, failed, cancelled: controller.signal.aborted, errors };
  }

  cancelBatch() {
    if (this.batchAbort) {
      this.batchAbort.abort();
      this.batchAbort = null;
    }
  }

  async exportChapterManifest(chapterId, chapterNodes) {
    const dialogueNodes = chapterNodes.filter((n) => this.isDialogueNode(n));
    const dbRecords = await this.getChapterRecords(chapterId);
    const byKey = new Set(dbRecords.map((r) => r.key));
    const entries = dialogueNodes.map((n) => ({
      offset: n.offset,
      speaker: n.speaker,
      speakerLabel: n.speakerLabel || n.speaker,
      lang: this.resolveLanguage(n),
      emotion: n.emotion || 'neutral',
      subtitle: this.cleanText(n.text),
      // 若为英文场域，离线翻译后填入 spokenText 供 CLI 合成地道英文语音，字幕保持原著中文不变
      spokenText: this.resolveLanguage(n) === 'en' ? '' : this.cleanText(n.text),
      bound: byKey.has(this.buildClipKey(n)),
      file: `${n.offset}_${n.speaker}_${this.resolveLanguage(n)}.mp3`,
    }));
    return {
      chapterId,
      provider: this.config.mode,
      languagePolicy: this.config.languagePolicy || 'native',
      exportedAt: new Date().toISOString(),
      totalDialogues: entries.length,
      boundCount: entries.filter((e) => e.bound).length,
      clips: entries,
    };
  }

  shouldContinueVoice() {
    return this.config.continueOnNarration !== false;
  }

  stop() {
    this._playSeq++;
    if (this._gapTimer) {
      clearTimeout(this._gapTimer);
      this._gapTimer = null;
    }
    this.request?.abort();
    this.request = null;
    if (this.currentBufferSource) {
      try { this.currentBufferSource.stop(); } catch { /* ignore */ }
      this.currentBufferSource = null;
    }
    if (this.currentAudio) this.currentAudio.pause();
    this.finishPlayback?.();
    this.finishPlayback = null;
    if (this.synthPulseTimer) {
      clearInterval(this.synthPulseTimer);
      this.synthPulseTimer = null;
    }
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
    this.speakingLevel = 0;
    this.speakingActorId = null;
    if (this.onSpeakingChange) this.onSpeakingChange(false, 0, null);
  }

  /**
   * 演绎阶段播放对话：严格仅播放已绑定的「对话」预生成语音，绝不边读边请求外部 API；
   * 开启「切到旁白时保留语音」后，切到旁白或无配音节点时不截断上一句，直到下一句实际语音出现或切换场景再截断。
   */
  async speakNode(node) {
    const keepPrev = this.shouldContinueVoice();
    if (this.config.mode === 'off') {
      this.stop();
      return;
    }
    if (!keepPrev) this.stop();
    if (!node || node.dialogue !== true || !node.speaker) return;

    // 1. 非类人角色（伊斯锥体、飞天水螅、古老者、蛇人、旧日支配者等）直接播放专属交流音效
    const creatureSfx = window.VOICE_CAST?.resolveNonHumanSfx?.(node);
    if (creatureSfx) {
      if (keepPrev) this.stop();
      return window.vnEngine?.audio?.playSFX?.(creatureSfx, { layer: true });
    }

    // 1b. 第六卷续写西蒙·道尔传音（括号内心声）：按约定以轻柔异质音效代替人声配音
    if (node.speaker === 'simon_doyle' && node.thought === true) {
      if (keepPrev) this.stop();
      return window.vnEngine?.audio?.playSFX?.('colour_shimmer', { layer: true });
    }

    const clean = this.cleanText(node.text);
    if (!clean) return;
    const actorId = node.stageBody || node.speaker;

    if (this.config.mode === 'web-speech') {
      if (keepPrev) this.stop();
      this.speakingActorId = actorId;
      return this.speakWebSpeech(clean, node.speaker, this.resolveLanguage(node));
    }

    const slot = this.nodeSlotKey(node.chapterId, node.offset);
    let bound = this.chapterClipUrls.get(slot);
    if (!bound) bound = await window.loadBoundVoice(this, node);
    if (window.vnEngine?.currentNode?.id !== node.id) return;
    if (bound?.urls?.length > 1) {
      if (keepPrev) this.stop();
      this.speakingActorId = actorId;
      return this.playAudioSequence(bound.urls, bound.fallbackUrls, bound.pauseMs, bound.gaps);
    }
    if (bound?.url) {
      if (keepPrev) this.stop();
      this.speakingActorId = actorId;
      return this.playAudioUrl(bound.url, bound.fallbackUrl);
    }

    // 仅播放静态绑定包时不再回退外部 API
    if (this.config.mode === 'bound') {
      if (this.config.fallbackWebSpeech) {
        if (keepPrev) this.stop();
        this.speakingActorId = actorId;
        return this.speakWebSpeech(clean, node.speaker, this.resolveLanguage(node));
      }
      return;
    }

    // 尝试兜底读取一次 IndexedDB（例如用户刚在当前章完成预生成）
    const rec = await this.getClipRecord(this.buildClipKey(node));
    if (window.vnEngine?.currentNode?.id !== node.id) return;
    if (rec?.blob) {
      const url = URL.createObjectURL(rec.blob);
      this.chapterClipUrls.set(slot, { url, key: rec.key, source: 'idb' });
      if (keepPrev) this.stop();
      this.speakingActorId = actorId;
      return this.playAudioUrl(url);
    }

    // 未预生成则保持安静（或仅在用户显式勾选后回退浏览器语音），绝不实时调用 API
    if (this.config.fallbackWebSpeech) {
      if (keepPrev) this.stop();
      this.speakingActorId = actorId;
      return this.speakWebSpeech(clean, node.speaker);
    }
  }

  /**
   * 仅限设置弹窗点击「试听台词」时显式发起的单次测试
   */
  async previewVoice(text, speakerId) {
    this.stop();
    const clean = this.cleanText(text);
    if (!clean || !speakerId) return;
    if (this.config.mode === 'off' || this.config.mode === 'web-speech') {
      return this.speakWebSpeech(clean, speakerId);
    }
    const request = new AbortController();
    this.request = request;
    try {
      const lang = this.config.languagePolicy === 'en' ? 'en' : this.config.languagePolicy === 'zh' ? 'zh' : 'auto';
      const blob = await this.fetchTTSBlob(clean, speakerId, 'neutral', request.signal, lang);
      if (request.signal.aborted) return;
      const url = URL.createObjectURL(blob);
      await this.playAudioUrl(url);
      URL.revokeObjectURL(url);
    } finally {
      if (this.request === request) this.request = null;
    }
  }

  // 兼容旧调用签名（严格拒绝旁白）
  async speak(text, speakerId) {
    if (!speakerId) return;
    return this.previewVoice(text, speakerId);
  }

  speakWebSpeech(text, speakerId, lang = 'auto') {
    if (!window.speechSynthesis) return Promise.resolve();
    return new Promise((resolve) => {
      const utter = new SpeechSynthesisUtterance(text);
      const char = window.CHARACTERS?.[speakerId];
      const targetLang = lang === 'en' ? 'en-US' : lang === 'zh' ? 'zh-CN' : (char?.voice?.webSpeechLang || 'zh-CN');
      utter.lang = targetLang;
      utter.rate = char?.voice?.webSpeechRate || 1.0;
      utter.pitch = char?.voice?.webSpeechPitch || 1.0;
      utter.volume = this.config.volume;

      const voices = window.speechSynthesis.getVoices();
      const prefix = targetLang.toLowerCase().slice(0, 2);
      const matched = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
      if (matched) utter.voice = matched;

      const done = () => {
        if (this.finishPlayback !== done) return;
        this.finishPlayback = null;
        if (this.synthPulseTimer) {
          clearInterval(this.synthPulseTimer);
          this.synthPulseTimer = null;
        }
        this.isSpeaking = false;
        this.speakingLevel = 0;
        this.speakingActorId = null;
        if (this.onSpeakingChange) this.onSpeakingChange(false, 0, null);
        resolve();
      };
      utter.onstart = () => {
        if (this.finishPlayback !== done) return;
        this.isSpeaking = true;
        this.synthPulseTimer = setInterval(() => {
          this.speakingLevel = 0.25 + Math.random() * 0.65;
          if (this.onSpeakingChange) this.onSpeakingChange(true, this.speakingLevel, this.speakingActorId);
        }, 70);
      };
      this.finishPlayback = done;
      utter.onend = done;
      utter.onerror = done;
      window.speechSynthesis.speak(utter);
    });
  }

  async playAudioSequence(urls, fallbackUrls = [], pauseMs = 90, gaps = null) {
    if (!Array.isArray(urls) || !urls.length) return;
    const seq = this._playSeq;
    for (let i = 0; i < urls.length; i++) {
      if (this._playSeq !== seq) return;
      const url = urls[i];
      const fb = Array.isArray(fallbackUrls) ? (fallbackUrls[i] || null) : null;
      await this.playAudioUrl(url, fb, { keepSpeaking: i < urls.length - 1 });
      if (this._playSeq !== seq) return;
      if (i < urls.length - 1) {
        const waitMs = Array.isArray(gaps) && gaps[i] !== undefined ? gaps[i] : pauseMs;
        if (waitMs > 0) {
          await new Promise((resolve) => {
            this._gapTimer = setTimeout(() => {
              this._gapTimer = null;
              resolve();
            }, waitMs);
          });
        }
      }
    }
    if (this._playSeq === seq) {
      this.isSpeaking = false;
      this.speakingLevel = 0;
      this.speakingActorId = null;
      if (this.onSpeakingChange) this.onSpeakingChange(false, 0, null);
    }
  }

  playAudioUrl(url, fallbackUrl = null, opts = {}) {
    const keepSpeaking = Boolean(opts.keepSpeaking);
    const audioMgr = window.vnEngine?.audio;
    // 若 WebAudio AudioContext 已解锁且运行中，优先走 AudioBufferSourceNode 播放，杜绝“自动”模式定时器下 NotAllowedError 漏音
    if (audioMgr?.ctx && audioMgr.ctx.state === 'running' && audioMgr.getBuffer) {
      return new Promise((resolve) => {
        let settled = false;
        let source = null;
        let gain = null;
        const done = () => {
          if (settled) return;
          settled = true;
          if (this.finishPlayback === done) this.finishPlayback = null;
          if (this.currentBufferSource === source) this.currentBufferSource = null;
          if (source) {
            try { source.disconnect(); } catch { /* ignore */ }
          }
          if (gain) {
            try { gain.disconnect(); } catch { /* ignore */ }
          }
          if (this.synthPulseTimer) {
            clearInterval(this.synthPulseTimer);
            this.synthPulseTimer = null;
          }
          if (!keepSpeaking) {
            this.isSpeaking = false;
            this.speakingLevel = 0;
            this.speakingActorId = null;
            if (this.onSpeakingChange) this.onSpeakingChange(false, 0, null);
          }
          resolve();
        };
        this.finishPlayback = done;
        const isEldritch = Boolean(window.SceneAcoustics?.eldritchActive);
        const isRemote = !isEldritch && Boolean(window.SceneAcoustics?.remoteActive);
        audioMgr.getBuffer(url, fallbackUrl).then((buf) => {
          if (settled || this.finishPlayback !== done) return;
          if (!buf || !audioMgr.ctx || audioMgr.ctx.state !== 'running') {
            this.finishPlayback = null;
            this._playAudioElement(url, fallbackUrl, opts).then(resolve);
            return;
          }
          try {
            source = audioMgr.ctx.createBufferSource();
            source.buffer = buf;
            gain = audioMgr.ctx.createGain();
            const userVol = Math.max(0, Math.min(1, Number(this.config.volume ?? 0.9)));
            const normGain = this.getBufferNormalizeGain(buf);
            gain.gain.value = userVol * normGain;
            source.connect(gain);
            if (!window.SceneAcoustics?.connectNode?.(gain, isRemote, isEldritch)) {
              gain.connect(audioMgr.ctx.destination);
            }
            this.currentBufferSource = source;
            this.isSpeaking = true;
            this.speakingLevel = 0.5;
            if (this.onSpeakingChange) this.onSpeakingChange(true, 0.5, this.speakingActorId);
            source.onended = done;
            source.start(0);
          } catch {
            this.finishPlayback = null;
            this._playAudioElement(url, fallbackUrl, opts).then(resolve);
          }
        });
      });
    }
    return this._playAudioElement(url, fallbackUrl, opts);
  }

  /**
   * 按 AudioBuffer 实际 RMS 响度自动计算补偿增益（目标约 -20.5 dBFS），
   * 解决不同 ElevenLabs 音色（如 Charlie 普遍偏轻约 8–10 dB）之间的音量落差；
   * 使用峰值软限幅（<= 0.92）避免削波，并用 WeakMap 缓存以消除重复开销。
   */
  getBufferNormalizeGain(buf) {
    if (!buf) return 1;
    if (this._bufGainCache.has(buf)) return this._bufGainCache.get(buf);
    let sum = 0;
    let peak = 0;
    let count = 0;
    const chCount = Math.min(buf.numberOfChannels || 1, 2);
    for (let c = 0; c < chCount; c++) {
      const data = buf.getChannelData(c);
      // 每 4 个采样抽样一次兼顾精度与速度
      for (let i = 0; i < data.length; i += 4) {
        const v = data[i];
        const a = Math.abs(v);
        if (a > peak) peak = a;
        // 忽略极低静音底噪（< -55 dBFS），仅按有效人声计算 RMS
        if (a > 0.0018) {
          sum += v * v;
          count++;
        }
      }
    }
    if (count < 32 || peak < 0.005) {
      this._bufGainCache.set(buf, 1);
      return 1;
    }
    const rms = Math.sqrt(sum / count);
    const targetRms = 0.095; // ≈ -20.4 dBFS
    let g = targetRms / rms;
    g = Math.max(0.55, Math.min(3.5, g));
    const maxSafe = 0.92 / peak;
    if (g > maxSafe) g = maxSafe;
    const finalGain = Number(g.toFixed(3));
    this._bufGainCache.set(buf, finalGain);
    return finalGain;
  }

  _playAudioElement(url, fallbackUrl = null, opts = {}) {
    const keepSpeaking = Boolean(opts.keepSpeaking);
    return new Promise((resolve) => {
      const audio = new Audio(url);
      audio.preload = 'auto';
      audio.volume = Math.max(0, Math.min(1, Number(this.config.volume ?? 0.9)));
      this.currentAudio = audio;
      let retried = !fallbackUrl || fallbackUrl === url;

      const done = () => {
        if (this.finishPlayback !== done) return;
        this.finishPlayback = null;
        if (this.synthPulseTimer) {
          clearInterval(this.synthPulseTimer);
          this.synthPulseTimer = null;
        }
        this.currentAudio = null;
        if (!keepSpeaking) {
          this.isSpeaking = false;
          this.speakingLevel = 0;
          this.speakingActorId = null;
          if (this.onSpeakingChange) this.onSpeakingChange(false, 0, null);
        }
        resolve();
      };

      const retryOrDone = () => {
        if (this.finishPlayback !== done) return;
        if (!retried) {
          retried = true;
          audio.src = fallbackUrl;
          audio.load();
          audio.play().catch(done);
          return;
        }
        done();
      };

      audio.onplay = () => {
        if (this.finishPlayback !== done) return;
        this.isSpeaking = true;
        this.speakingLevel = 0.5;
        if (this.onSpeakingChange) this.onSpeakingChange(true, 0.5, this.speakingActorId);
      };

      this.finishPlayback = done;
      audio.onended = done;
      audio.onerror = retryOrDone;
      audio.play().catch((err) => {
        if (err?.name === 'NotAllowedError') { done(); return; }
        retryOrDone();
      });
    });
  }
}

window.VoiceManager = VoiceManager;
