/**
 * VoiceManager — 可插拔角色配音系统
 *
 * 支持三种模式：
 *   1. off          — 关闭语音
 *   2. web-speech   — 浏览器内置 SpeechSynthesis（零配置即时试听）
 *   3. elevenlabs   — 直接接入 ElevenLabs REST API (v1/text-to-speech/:voiceId)
 *   4. custom       — 兼容 OpenAI /v1/audio/speech 协议的任意自建或第三方 TTS
 *
 * 同时通过 Web Audio AnalyserNode 输出实时 speakingLevel (0~1)，驱动简易 Live2D 说话口型/律动！
 */
class VoiceManager {
  constructor() {
    this.STORAGE_KEY = 'vividnovel_voice_cfg_v1';
    this.config = this.loadConfig();
    this.currentAudio = null;
    this.currentUrl = null;
    this.cache = new Map(); // text+voiceId -> blob URL
    this.speakingLevel = 0;
    this.isSpeaking = false;
    this.audioCtx = null;
    this.analyser = null;
    this.analyserData = null;
    this.synthPulseTimer = null;
    this.onSpeakingChange = null;
  }

  defaultConfig() {
    const voiceMap = {};
    Object.keys(window.CHARACTERS || {}).forEach((id) => {
      voiceMap[id] = '';
    });
    return {
      mode: 'off', // 'off' | 'web-speech' | 'elevenlabs' | 'custom'
      volume: 0.9,
      narratorEnabled: false,
      elevenApiKey: '',
      elevenModelId: 'eleven_multilingual_v2',
      elevenStability: 0.48,
      elevenSimilarity: 0.78,
      customEndpoint: '',
      customApiKey: '',
      customModel: 'tts-1',
      voiceMap,
      narratorVoiceId: '',
    };
  }

  loadConfig() {
    const base = this.defaultConfig();
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return {
        ...base,
        ...parsed,
        voiceMap: { ...base.voiceMap, ...(parsed.voiceMap || {}) },
      };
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

  stop() {
    this.request?.abort();
    this.request = null;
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
    if (this.onSpeakingChange) this.onSpeakingChange(false, 0);
  }

  /**
   * 播放当前台词，返回 Promise 在播放完毕/失败时 resolve
   */
  async speak(text, speakerId) {
    this.stop();
    const clean = (text || '').replace(/[\u3000]/g, ' ').replace(/（|）/g, '').trim();
    if (!clean || this.config.mode === 'off') return;
    if (!speakerId && !this.config.narratorEnabled) return;

    const request = new AbortController();
    this.request = request;
    const timeout = setTimeout(() => {
      if (this.request === request) this.stop();
    }, 90000);
    try {
      await this.dispatchSpeech(clean, speakerId);
    } catch (error) {
      if (!request.signal.aborted) console.warn('配音失败', error.name);
    } finally {
      clearTimeout(timeout);
      if (this.request === request) this.request = null;
    }
  }

  dispatchSpeech(clean, speakerId) {
    if (this.config.mode === 'web-speech') {
      return this.speakWebSpeech(clean, speakerId);
    }
    if (this.config.mode === 'elevenlabs') {
      return this.speakElevenLabs(clean, speakerId);
    }
    if (this.config.mode === 'custom') {
      return this.speakCustomOpenAI(clean, speakerId);
    }
  }

  speakWebSpeech(text, speakerId) {
    if (!window.speechSynthesis) return Promise.resolve();
    return new Promise((resolve) => {
      const utter = new SpeechSynthesisUtterance(text);
      const char = window.CHARACTERS?.[speakerId];
      utter.lang = char?.voice?.webSpeechLang || 'zh-CN';
      utter.rate = char?.voice?.webSpeechRate || 1.0;
      utter.pitch = char?.voice?.webSpeechPitch || 1.0;
      utter.volume = this.config.volume;

      const voices = window.speechSynthesis.getVoices();
      const zhVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('zh'));
      if (zhVoice) utter.voice = zhVoice;

      utter.onstart = () => {
        if (this.finishPlayback !== done) return;
        this.isSpeaking = true;
        this.synthPulseTimer = setInterval(() => {
          this.speakingLevel = 0.25 + Math.random() * 0.65;
          if (this.onSpeakingChange) this.onSpeakingChange(true, this.speakingLevel);
        }, 70);
      };
      const done = () => {
        if (this.finishPlayback !== done) return;
        this.finishPlayback = null;
        if (this.synthPulseTimer) {
          clearInterval(this.synthPulseTimer);
          this.synthPulseTimer = null;
        }
        this.isSpeaking = false;
        this.speakingLevel = 0;
        if (this.onSpeakingChange) this.onSpeakingChange(false, 0);
        resolve();
      };
      this.finishPlayback = done;
      utter.onend = done;
      utter.onerror = done;
      window.speechSynthesis.speak(utter);
    });
  }

  async speakElevenLabs(text, speakerId) {
    const signal = this.request.signal;
    const apiKey = (this.config.elevenApiKey || '').trim();
    const voiceId = (speakerId ? this.config.voiceMap[speakerId] : this.config.narratorVoiceId || '').trim();
    if (!apiKey || !voiceId) {
      return this.speakWebSpeech(text, speakerId);
    }
    const cacheKey = `11:${voiceId}:${this.config.elevenModelId}:${text}`;
    let blobUrl = this.cache.get(cacheKey);
    if (!blobUrl) {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
        signal,
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text,
          model_id: this.config.elevenModelId || 'eleven_multilingual_v2',
          voice_settings: {
            stability: Number(this.config.elevenStability ?? 0.48),
            similarity_boost: Number(this.config.elevenSimilarity ?? 0.78),
          },
        }),
      });
      if (!res.ok) {
        console.warn('[VoiceManager] ElevenLabs error:', res.status, await res.text());
        return;
      }
      const blob = await res.blob();
      if (signal.aborted) return;
      blobUrl = URL.createObjectURL(blob);
      if (this.cache.size >= 32) {
        const first = this.cache.keys().next().value;
        URL.revokeObjectURL(this.cache.get(first));
        this.cache.delete(first);
      }
      this.cache.set(cacheKey, blobUrl);
    }
    return this.playAudioUrl(blobUrl);
  }

  async speakCustomOpenAI(text, speakerId) {
    const signal = this.request.signal;
    const endpoint = (this.config.customEndpoint || '').trim();
    const voiceId = (speakerId ? this.config.voiceMap[speakerId] : this.config.narratorVoiceId || 'alloy').trim();
    if (!endpoint) return this.speakWebSpeech(text, speakerId);
    const cacheKey = `custom:${endpoint}:${voiceId}:${text}`;
    let blobUrl = this.cache.get(cacheKey);
    if (!blobUrl) {
      const headers = { 'Content-Type': 'application/json' };
      if (this.config.customApiKey) {
        headers.Authorization = `Bearer ${this.config.customApiKey.trim()}`;
      }
      const res = await fetch(endpoint, {
        signal,
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: this.config.customModel || 'tts-1',
          input: text,
          voice: voiceId || 'alloy',
        }),
      });
      if (!res.ok) {
        console.warn('[VoiceManager] Custom TTS error:', res.status);
        return;
      }
      const blob = await res.blob();
      if (signal.aborted) return;
      blobUrl = URL.createObjectURL(blob);
      if (this.cache.size >= 32) {
        const first = this.cache.keys().next().value;
        URL.revokeObjectURL(this.cache.get(first));
        this.cache.delete(first);
      }
      this.cache.set(cacheKey, blobUrl);
    }
    return this.playAudioUrl(blobUrl);
  }

  playAudioUrl(url) {
    return new Promise((resolve) => {
      const audio = new Audio(url);
      audio.crossOrigin = 'anonymous';
      audio.volume = this.config.volume;
      this.currentAudio = audio;

      try {
        if (!this.audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) this.audioCtx = new AC();
        }
        if (this.audioCtx) {
          if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
          const source = this.audioCtx.createMediaElementSource(audio);
          const analyser = this.audioCtx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);
          analyser.connect(this.audioCtx.destination);
          this.analyser = analyser;
          this.analyserData = new Uint8Array(analyser.frequencyBinCount);
        }
      } catch {
        this.analyser = null;
      }

      audio.onplay = () => {
        if (this.finishPlayback !== done) return;
        this.isSpeaking = true;
        this.synthPulseTimer = setInterval(() => {
          if (this.analyser && this.analyserData) {
            this.analyser.getByteFrequencyData(this.analyserData);
            let sum = 0;
            for (let i = 0; i < this.analyserData.length; i++) sum += this.analyserData[i];
            this.speakingLevel = Math.min(1, sum / (this.analyserData.length * 140));
          } else {
            this.speakingLevel = 0.2 + Math.random() * 0.6;
          }
          if (this.onSpeakingChange) this.onSpeakingChange(true, this.speakingLevel);
        }, 50);
      };

      const done = () => {
        if (this.finishPlayback !== done) return;
        this.finishPlayback = null;
        if (this.synthPulseTimer) {
          clearInterval(this.synthPulseTimer);
          this.synthPulseTimer = null;
        }
        this.isSpeaking = false;
        this.speakingLevel = 0;
        if (this.onSpeakingChange) this.onSpeakingChange(false, 0);
        if (this.currentAudio === audio) this.currentAudio = null;
        resolve();
      };
      this.finishPlayback = done;
      audio.onended = done;
      audio.onerror = done;
      audio.play().catch(done);
    });
  }
}

window.VoiceManager = VoiceManager;
