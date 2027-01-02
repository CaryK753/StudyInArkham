function readingText(text) {
  return text.replace(/^[ 　\t]*[-—–_─－]{3,}[ 　\t]*$/gm, '')
    .replace(/(?:\r?\n[ 　\t]*)+/g, '\n').trim();
}

/**
 * VividNovel Engine — 《我在阿卡姆读大学[克苏鲁]》视觉小说核心引擎
 */
class ParticleLayer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.mode = 'dust';
    this.particles = [];
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.seed(36);
    this.loop();
  }

  resize() {
    this.w = this.canvas.parentElement?.clientWidth || window.innerWidth;
    this.h = this.canvas.parentElement?.clientHeight || window.innerHeight;
    this.canvas.width = this.w;
    this.canvas.height = this.h;
  }

  setMode(mode) {
    const next = mode || 'dust';
    // 同一粒子模式下切场景不重置粒子，避免画面每页重新洒落一次。
    if (this.mode === next && this.particles.length) return;
    this.mode = next;
    this.seed({ leaves: 28, eldritch: 48, snow: 64, embers: 46, mist: 18, bubbles: 30 }[next] || 34);
  }

  seed(count) {
    const mist = this.mode === 'mist';
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      r: mist ? 28 + Math.random() * 40 : 1.4 + Math.random() * 3.4,
      vx: (Math.random() - 0.5) * 0.45,
      vy: 0.15 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      alpha: mist ? 0.24 + Math.random() * 0.3 : 0.2 + Math.random() * 0.55,
    }));
  }

  loop() {
    if (
      document.hidden ||
      window.ChapterFilm?.active ||
      window.vnEngine?.atlas?.isOpen ||
      document.querySelector('.modal-backdrop:not(.hidden)')
    ) {
      requestAnimationFrame(() => this.loop());
      return;
    }
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    const t = performance.now() / 1000;
    const mode = this.mode;

    for (const p of this.particles) {
      if (mode === 'leaves') {
        p.x += p.vx + Math.sin(t + p.phase) * 0.65;
        p.y += p.vy + 0.55;
      } else if (mode === 'eldritch') {
        p.x += Math.sin(t * 0.7 + p.phase) * 0.35;
        p.y -= p.vy * 0.55;
      } else if (mode === 'snow') {
        p.x += p.vx * 0.6 + Math.sin(t * 0.6 + p.phase) * 0.35;
        p.y += 0.22 + p.vy * 0.95;
      } else if (mode === 'embers') {
        p.x += p.vx * 0.4 + Math.sin(t * 1.4 + p.phase) * 0.45;
        p.y -= 0.25 + p.vy * 1.55;
      } else if (mode === 'mist') {
        p.x += 0.12 + p.vx * 0.08;
        p.y += Math.sin(t * 0.25 + p.phase) * 0.06;
      } else if (mode === 'bubbles') {
        p.x += Math.sin(t * 0.5 + p.phase) * 0.28;
        p.y -= 0.12 + p.vy * 0.35;
      } else {
        p.x += p.vx * 0.5;
        p.y -= p.vy * 0.18;
      }

      if (p.y > this.h + 20) { p.y = -20; p.x = Math.random() * this.w; }
      if (p.y < -24) { p.y = this.h + 20; p.x = Math.random() * this.w; }
      if (p.x > this.w + 30) p.x = -30;
      if (p.x < -30) p.x = this.w + 30;

      ctx.save();
      if (mode === 'mist') {
        ctx.globalAlpha = p.alpha;
        const radius = p.r * 4.2;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        grad.addColorStop(0, 'rgba(204, 220, 226, 0.16)');
        grad.addColorStop(0.55, 'rgba(186, 206, 214, 0.07)');
        grad.addColorStop(1, 'rgba(186, 206, 214, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        continue;
      }
      ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(t * (mode === 'embers' ? 3.4 : 2) + p.phase));
      if (mode === 'leaves') {
        ctx.fillStyle = p.phase > 3 ? '#d88c43' : '#b8503c';
        ctx.translate(p.x, p.y);
        ctx.rotate(t * 1.1 + p.phase);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.8, p.r * 0.9, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'eldritch') {
        ctx.fillStyle = p.phase > 3.1 ? '#5fd1b5' : '#9ee5d5';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'snow') {
        ctx.fillStyle = '#f3f7fb';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'embers') {
        ctx.fillStyle = p.phase > 3.1 ? '#ffd58c' : p.phase > 1.6 ? '#ff9a4d' : '#ffb861';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'bubbles') {
        const rad = p.r * 1.5;
        ctx.fillStyle = 'rgba(186, 222, 255, 0.1)';
        ctx.strokeStyle = p.phase > 3.1 ? 'rgba(255, 224, 176, 0.62)' : 'rgba(196, 232, 255, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.beginPath();
        ctx.arc(p.x - rad * 0.32, p.y - rad * 0.32, Math.max(0.6, rad * 0.16), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = mode === 'warm' ? '#f5d292' : '#d8dfec';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(() => this.loop());
  }
}

class VNEngine {
  constructor(script) {
    this.SAVE_KEY = 'vividnovel_original_v2';
    this.AUTO_SAVE_KEY = 'vividnovel_autosave_v1';
    this.LEGACY_SAVE_KEY = 'vividnovel_save_v1';
    this.script = script;
    this.indexMap = new Map(script.map((node, i) => [node.id, i]));
    script.forEach((node, i) => {
      const startKey = `${node.chapterId}:0`;
      if (!this.indexMap.has(startKey)) this.indexMap.set(startKey, i);
    });
    // 统计每个小章节占比最多的场景背景图，用于章节开篇幕布的半透明场景底图
    this.chapterDominantBg = new Map();
    this.preloadedImages = new Map();
    this.preloadedChapters = new Map();
    const bgCounts = new Map();
    for (const node of script) {
      if (!node.chapterId || node.chapterEnd || node.volumeEnd || !node.bg) continue;
      let m = bgCounts.get(node.chapterId);
      if (!m) { m = new Map(); bgCounts.set(node.chapterId, m); }
      m.set(node.bg, (m.get(node.bg) || 0) + 1);
    }
    for (const [chId, counts] of bgCounts.entries()) {
      let bestKey = null, bestCnt = -1;
      for (const [bgKey, cnt] of counts.entries()) {
        if (cnt > bestCnt && window.BACKGROUNDS?.[bgKey]?.src) {
          bestKey = bgKey; bestCnt = cnt;
        }
      }
      if (bestKey) this.chapterDominantBg.set(chId, window.BACKGROUNDS[bestKey].src);
    }
    this.state = { idx: 0, bg: null, backlog: [] };
    this.chapterLoader = new window.ChapterLoader(this);
    this.assetQueue = new window.ChapterAssetQueue(this);

    this.typing = false;
    this.typeTimer = null;
    this.fullText = '';
    this.autoPlay = false;
    this.autoTimer = null;
    this.paused = false;
    this.lastLocation = '';
    this.locationTimer = null;
    this.outroTimer = null;
    this.currentSpeaker = null;
    this.currentNode = null;

    this.visuals = new window.StoryVisuals();
    this.transition = new window.SceneTransition(document.getElementById('scene-transition'));
    this.audio = new window.AudioManager();
    this.bookMotion = new window.BookMotion(this.audio);
    this.BOOKSHELF_BGM = 'reading_room';
    this.MAP_BGM = 'field_notes';
    this.VOL5_LATE_MAP_BGM = 'colorless_aura';
    const VOL5_LATE_IDS = new Set(['5.7', '5.8', '5.9', '5.interlude86', '5.10', '5.11', '5.12', '5.break']);
    this.getMapBgm = (volumeId, chapterId = null) => {
      if (volumeId === 'vol5' && chapterId && VOL5_LATE_IDS.has(chapterId)) {
        return this.VOL5_LATE_MAP_BGM;
      }
      const vol = window.NOVEL_VOLUMES?.find((v) => v.id === volumeId);
      return vol?.mapBgm || this.MAP_BGM;
    };
    this.volumeToastTimer = null;
    this.voice = new window.VoiceManager();
    this.live2d = new window.Live2DStage(document.getElementById('live2d-canvas'));
    this.avatar = new window.DialogueAvatar(document.getElementById('dialogue-avatar'), this.live2d.images);
    this.fx = new window.SceneEffects(document.getElementById('vn-root'));
    this.particles = new ParticleLayer(document.getElementById('particle-canvas'));
    this.opening = window.VolumeOpening ? new window.VolumeOpening() : null;
    this.atlas = window.VolumeAtlas ? new window.VolumeAtlas({
      onEnterChapter: async (chapterId, volumeId) => {
        const directIdx = this.indexMap.get(`${chapterId}:0`);
        const idx = typeof directIdx === 'number'
          ? directIdx
          : this.script.findIndex((n) => n.chapterId === chapterId);
        if (idx < 0) {
          console.error('[VividNovel] 未找到章节演出节点:', chapterId, volumeId);
          return;
        }
        this.audio.unlock();
        this.audio.playSFX('chapter_enter', { preferWebAudio: true, keepOnStop: true });
        const vol = window.getVolumeByChapterId ? window.getVolumeByChapterId(chapterId) : null;
        // 大章节开场动画仅在该大章节的第一个小章节（1.1 / 2.1 / 3.1 / 4.1）开始时显示
        if (vol && chapterId === vol.firstChapterId && this.opening) {
          this.$dialogueShell.classList.add('hidden');
          let started = false;
          await this.opening.play(volumeId || vol.openingKey, this.audio, () => {
            started = true;
            this.startNew(this.indexMap.get(`${chapterId}:0`) ?? idx, true);
          });
          if (!started) this.startNew(this.indexMap.get(`${chapterId}:0`) ?? idx, true);
        } else {
          this.startNew(this.indexMap.get(`${chapterId}:0`) ?? idx, false);
        }
      },
      onClose: () => {
        // 地图右上角“返回书架”或按 Esc 关闭地图时，统一回到书架并切换回书架 BGM
        this.returnToBookshelf();
      },
      onChapterChange: (chapterId, volumeId) => {
        if (this.atlas?.isOpen) {
          this.audio.playBGM(this.getMapBgm(volumeId, chapterId));
        }
      },
    }) : null;

    this.voice.onSpeakingChange = (speaking, level, actorId) => {
      this.live2d.setSpeaking(actorId || this.currentNode?.stageBody || this.currentSpeaker, speaking, level);
    };

    this.bindUI();
    this.initInspector();
    this.updateSaveIndicator();
    // 书架默认独立配乐（待首次点击自动解锁播放）
    this.audio.playBGM(this.BOOKSHELF_BGM);
    const unlockOnce = () => { this.audio.unlock(); };
    document.addEventListener('pointerdown', unlockOnce, { once: true });
  }

  bindUI() {
    this.$title = document.getElementById('title-screen');
    this.$bg = document.getElementById('bg-layer');
    this.$root = document.getElementById('vn-root');
    this.$hudLeft = document.getElementById('hud-left');
    this.$location = document.getElementById('location-pill');
    this.$dialogueShell = document.getElementById('dialogue-shell');
    this.$dialogueBox = document.getElementById('dialogue-box');
    this.$speakerTag = document.getElementById('speaker-tag');
    this.$speakerName = document.getElementById('speaker-name');
    this.$speakerDot = document.getElementById('speaker-dot');
    this.$text = document.getElementById('dialogue-text');
    this.$cinemaLayer = document.getElementById('cinema-text-layer');
    this.$cinemaKicker = document.getElementById('cinema-kicker');
    this.$cinemaBody = document.getElementById('cinema-body');
    this.$transmissionLayer = document.getElementById('transmission-layer');
    this.$txCard = document.getElementById('tx-card');
    this.$txKicker = document.getElementById('tx-kicker');
    this.$txStatus = document.getElementById('tx-status');
    this.$txMeta = document.getElementById('tx-meta');
    this.$txTapeDeck = document.getElementById('tx-tape-deck');
    this.$txTrackLabel = document.getElementById('tx-track-label');
    this.$txSenderRow = document.getElementById('tx-sender-row');
    this.$txSenderBadge = document.getElementById('tx-sender-badge');
    this.$txSpeakerSub = document.getElementById('tx-speaker-sub');
    this.$txBody = document.getElementById('tx-body');
    if (this.$transmissionLayer) {
      this.$transmissionLayer.addEventListener('click', (e) => {
        if (e.target.closest('button, a')) return;
        e.stopPropagation();
        this.audio.unlock();
        this.disableAuto();
        this.advance();
      });
    }
    this.$flashbackOverlay = document.getElementById('flashback-overlay');
    this.$flashbackBadge = document.getElementById('flashback-badge');
    this.$flashbackBurst = document.getElementById('flashback-burst');
    this.$pauseVeil = document.getElementById('pause-veil');
    this.$outro = document.getElementById('chapter-outro');

    const startButton = document.getElementById('btn-start');
    const chapter = new URLSearchParams(window.location.search).get('chapter');
    const firstPage = this.indexMap.get(`${chapter}:0`) ?? 0;
    this.ensureAtlas = () => {
      if (!this.atlas && window.VolumeAtlas) {
        this.atlas = new window.VolumeAtlas({
          onEnterChapter: async (chapterId, volumeId) => {
            const directIdx = this.indexMap.get(`${chapterId}:0`);
            const idx = typeof directIdx === 'number'
              ? directIdx
              : this.script.findIndex((n) => n.chapterId === chapterId);
            if (idx < 0) {
              console.error('[VividNovel] 未找到章节演出节点:', chapterId, volumeId);
              return;
            }
            this.audio.unlock();
            this.audio.playSFX('chapter_enter', { preferWebAudio: true, keepOnStop: true });
            const vol = window.getVolumeByChapterId ? window.getVolumeByChapterId(chapterId) : null;
            if (vol && chapterId === vol.firstChapterId && this.opening) {
              this.$dialogueShell.classList.add('hidden');
              let started = false;
              await this.opening.play(volumeId || vol.openingKey, this.audio, () => {
                started = true;
                this.startNew(this.indexMap.get(`${chapterId}:0`) ?? idx, true);
              });
              if (!started) this.startNew(this.indexMap.get(`${chapterId}:0`) ?? idx, true);
            } else {
              this.startNew(this.indexMap.get(`${chapterId}:0`) ?? idx, false);
            }
          },
          onClose: () => {
            this.returnToBookshelf();
          },
          onChapterChange: (chapterId, volumeId) => {
            if (this.atlas?.isOpen) {
              this.audio.playBGM(this.getMapBgm(volumeId, chapterId));
            }
          },
        });
      }
      return this.atlas;
    };
    const openMap = async (volumeId = null, chapterId = null, showDrawer = false, fromRoute = false) => {
      if (!window.VolumeAtlas && !await window.prepareAtlas(this, () => openMap(volumeId, chapterId, showDrawer, fromRoute))) return;
      this.audio.unlock();
      const targetVol = volumeId
        ? window.NOVEL_VOLUMES?.find((v) => v.id === volumeId)
        : window.getVolumeByChapterId?.(chapterId || this.script[firstPage]?.chapterId);
      const targetChapter = chapterId || targetVol?.firstChapterId || this.script[firstPage]?.chapterId || '1.1';
      if (this.bookMotion.openFromShelf(this, targetVol, fromRoute, () => openMap(volumeId, chapterId, showDrawer, fromRoute))) return;
      const atlas = this.ensureAtlas();
      if (atlas) {
        this.resetStageState();
        this.$title.classList.add('hidden');
        this.audio.playBGM(this.getMapBgm(targetVol?.id || 'vol1', targetChapter));
        atlas.open(targetChapter, targetVol?.id || 'vol1', showDrawer);
        if (!fromRoute) window.VNRouter?.sync(`atlas/${targetVol?.id || 'vol1'}/${targetChapter}`);
      } else {
        const idx = this.indexMap.get(`${targetChapter}:0`) ?? firstPage;
        this.startNew(idx);
      }
    };
    this.openAtlasRoute = (volumeId, chapterId, showDrawer = false, fromRoute = true) => {
      openMap(volumeId, chapterId, showDrawer, fromRoute);
    };
    const volume = document.getElementById('volume');
    volume.onclick = () => openMap('vol1');
    startButton?.addEventListener('click', () => openMap(null, chapter));

    // 本地开发环境自动解禁已标记为 playable 的书架卡片（线上仍保持筹备中）
    for (const v of window.NOVEL_VOLUMES || []) {
      if (v.status !== 'playable') continue;
      const card = document.getElementById(`volume-${v.number}`);
      if (card && card.classList.contains('coming-soon')) {
        card.classList.remove('coming-soon');
        card.removeAttribute('data-upcoming');
        card.dataset.volume = v.id;
        card.setAttribute('aria-label', `进入第${v.number === 6 ? '六' : v.number}卷地图`);
      }
    }

    // 可游玩分卷封面（vol1、vol2...）直接打开对应卷 3D 沙盘地图
    document.querySelectorAll('.book-card[data-volume]:not(#volume)').forEach((card) => {
      card.addEventListener('click', () => openMap(card.dataset.volume));
    });

    // 书架横向滚动（滚轮垂直→横向 + 左右箭头按钮）
    const shelf = document.getElementById('bookshelf');
    const prevBtn = document.getElementById('shelf-prev');
    const nextBtn = document.getElementById('shelf-next');
    if (shelf) {
      const updateShelfArrows = () => {
        if (prevBtn) prevBtn.disabled = shelf.scrollLeft <= 4;
        if (nextBtn) nextBtn.disabled = shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 4;
      };
      shelf.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          shelf.scrollLeft += e.deltaY * 1.15;
        }
      }, { passive: false });
      shelf.addEventListener('scroll', updateShelfArrows, { passive: true });
      window.addEventListener('resize', updateShelfArrows);
      prevBtn?.addEventListener('click', () => { shelf.scrollBy({ left: -Math.max(320, shelf.clientWidth * 0.65), behavior: 'smooth' }); });
      nextBtn?.addEventListener('click', () => { shelf.scrollBy({ left: Math.max(320, shelf.clientWidth * 0.65), behavior: 'smooth' }); });
      const shelfLayoutSwitch = document.getElementById('shelf-layout-switch');
      if (shelfLayoutSwitch) {
        const applyShelfLayout = (mode) => {
          const valid = ['grid3', 'grid2', 'list', 'scroll'].includes(mode) ? mode : 'grid3';
          shelf.dataset.layout = valid;
          shelfLayoutSwitch.querySelectorAll('[data-layout]').forEach((btn) => {
            const active = btn.dataset.layout === valid;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', String(active));
          });
          try { localStorage.setItem('vividnovel_shelf_layout_v1', valid); } catch { /* ignore */ }
        };
        let initLayout = 'grid3';
        try { initLayout = localStorage.getItem('vividnovel_shelf_layout_v1') || 'grid3'; } catch { /* ignore */ }
        applyShelfLayout(initLayout);
        shelfLayoutSwitch.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-layout]');
          if (btn) applyShelfLayout(btn.dataset.layout);
        });
      }
      requestAnimationFrame(updateShelfArrows);
    }

    // 后续卷封面点击提示
    const shelfToast = document.getElementById('shelf-toast');
    let toastTimer = null;
    document.querySelectorAll('.book-card[data-upcoming]').forEach((card) => {
      card.addEventListener('click', () => {
        if (!shelfToast) return;
        shelfToast.textContent = `${card.dataset.upcoming} · ${card.classList.contains('book-card--draped') ? '开发中，敬请期待' : '章节整理中'}`;
        shelfToast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { shelfToast.hidden = true; }, 2200);
      });
    });

    document.getElementById('btn-continue-title').addEventListener('click', async () => {
      this.audio.unlock();
      const slot = this.getLatestSaveSlot();
      if (await this.loadSave(slot)) {
        this.$title.classList.add('hidden');
      }
    });

    document.getElementById('btn-title-inspector')?.addEventListener('click', () => {
      window.openArtGallery?.('chars');
    });

    document.getElementById('btn-title-voice').addEventListener('click', () => {
      this.openVoiceModal();
    });

    document.getElementById('btn-title-about')?.addEventListener('click', () => {
      document.getElementById('modal-about')?.classList.remove('hidden');
    });

    this.$dialogueBox.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      this.audio.unlock();
      this.disableAuto();
      this.advance();
    });

    window.addEventListener('vn:dialogue-style', () => this.refreshDialogueStyle());

    // 点击舞台空白处：隐去对话框时恢复显示，正常演绎时直接推进剧情
    this.$root.addEventListener('click', (e) => {
      if (!this.$title.classList.contains('hidden')) return;
      if (this.atlas?.isOpen) return;
      if (!this.$outro.hidden) return;
      if (this.paused || !this.$pauseVeil.hidden) return;
      if (document.querySelector('.modal-backdrop:not(.hidden)')) return;
      if (document.getElementById('archive')?.open) return;
      if (e.target.closest('#hud-top, .modal-backdrop, #title-screen, #atlas-screen, #chapter-outro, #pause-veil, #dialogue-box, button, a, input, select, textarea')) return;
      if (this.$dialogueShell.classList.contains('hidden')) {
        this.$dialogueShell.classList.remove('hidden');
        return;
      }
      this.audio.unlock();
      this.disableAuto();
      this.advance();
    });

    window.addEventListener('keydown', (e) => {
      // 存档 / 读档为原生 dialog，Esc 交给它自己关闭；其余弹窗（含暂停菜单内的设置、角色档案）先关弹窗
      if (document.getElementById('archive')?.open) return;
      if (document.querySelector('.modal-backdrop:not(.hidden)')) {
        if (e.key === 'Escape') this.closeAllModals();
        return;
      }
      if (!this.$title.classList.contains('hidden')) return;
      if (this.atlas?.isOpen) return;
      if (!this.$outro.hidden) return;
      if (this.paused) {
        // 暂停菜单打开时：Esc 继续演绎；空格仅在焦点不落在菜单按钮上时继续
        if (e.key === 'Escape') { e.preventDefault(); this.setPaused(false); }
        else if (e.key === ' ' && !e.target.closest?.('button, a, input, select, textarea')) { e.preventDefault(); this.setPaused(false); }
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        this.setPaused(true);
        return;
      }
      if (e.target.closest?.('input, select, textarea')) return;
      if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        this.toggleFullscreen();
        return;
      }
      if (e.target.closest?.('button, a')) return;
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        this.audio.unlock();
        this.advance();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.audio.unlock();
        this.stepBack();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.audio.unlock();
        this.adjustVolume(0.05);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.audio.unlock();
        this.adjustVolume(-0.05);
      }
    });

    // 全屏状态同步到演绎设置按钮
    const syncFullscreenBtn = () => {
      const btn = document.getElementById('btn-fullscreen');
      if (!btn) return;
      const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.textContent = active ? '全屏：开' : '全屏：关';
    };
    document.getElementById('btn-fullscreen')?.addEventListener('click', () => this.toggleFullscreen());
    document.addEventListener('fullscreenchange', syncFullscreenBtn);
    document.addEventListener('webkitfullscreenchange', syncFullscreenBtn);
    syncFullscreenBtn();

    // 右上角控制按钮：自动 / 回顾 / 退出（「退出」打开暂停弹窗，此状态即暂停）
    document.getElementById('btn-auto').addEventListener('click', (e) => {
      this.audio.unlock();
      this.autoPlay = !this.autoPlay;
      e.currentTarget.classList.toggle('active', this.autoPlay);
      e.currentTarget.setAttribute('aria-pressed', String(this.autoPlay));
      if (this.autoPlay && !this.typing && !this.paused) this.scheduleAuto();
      else clearTimeout(this.autoTimer);
    });

    document.getElementById('btn-backlog').addEventListener('click', () => this.openBacklog());
    document.getElementById('btn-exit').addEventListener('click', () => {
      this.audio.unlock();
      this.setPaused(true);
    });

    // 暂停 / 退出弹窗：继续 · 存档 · 设置 · 退出（退出演绎返回卷地图）
    document.getElementById('btn-resume-pause').addEventListener('click', () => {
      this.setPaused(false);
    });
    document.getElementById('btn-pause-save')?.addEventListener('click', () => openArchive(this, true));
    document.getElementById('btn-pause-settings')?.addEventListener('click', () => {
      this.syncSettingsUI?.();
      this.openModal('modal-settings');
    });
    document.getElementById('btn-pause-exit')?.addEventListener('click', () => {
      this.returnToMap();
    });
    this.$pauseVeil.addEventListener('click', (e) => {
      if (e.target === this.$pauseVeil) this.setPaused(false);
    });

    // 设置弹窗内的全部设置与工具项
    document.getElementById('btn-bgm').addEventListener('click', (e) => {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      e.currentTarget.textContent = muted ? '配乐：关' : '配乐：开';
      e.currentTarget.setAttribute('aria-pressed', String(!muted));
      e.currentTarget.classList.toggle('active', !muted);
    });

    const bgmSlider = document.getElementById('bgm-volume');
    const bgmVal = document.getElementById('bgm-volume-val');
    const onBgmInput = (e) => {
      this.audio.unlock();
      const v = this.audio.setVolume(e.target.value);
      if (bgmVal) bgmVal.textContent = `${Math.round(v * 100)}%`;
    };
    bgmSlider?.addEventListener('input', onBgmInput);
    bgmSlider?.addEventListener('change', onBgmInput);

    const voiceBtn = document.getElementById('btn-voice-toggle');
    const voiceSlider = document.getElementById('voice-volume');
    const voiceVal = document.getElementById('voice-volume-val');
    voiceBtn?.addEventListener('click', (e) => {
      const enabled = this.voice.toggleEnabled();
      e.currentTarget.textContent = enabled ? '配音：开' : '配音：关';
      e.currentTarget.classList.toggle('active', enabled);
      e.currentTarget.setAttribute('aria-pressed', String(enabled));
    });
    const onVoiceInput = (e) => {
      const v = this.voice.setVolume(e.target.value);
      if (voiceVal) voiceVal.textContent = `${Math.round(v * 100)}%`;
    };
    voiceSlider?.addEventListener('input', onVoiceInput);
    voiceSlider?.addEventListener('change', onVoiceInput);

    this.syncSettingsUI = () => {
      const btnBgm = document.getElementById('btn-bgm');
      if (btnBgm) {
        const on = !this.audio.muted;
        btnBgm.textContent = on ? '配乐：开' : '配乐：关';
        btnBgm.classList.toggle('active', on);
        btnBgm.setAttribute('aria-pressed', String(on));
      }
      if (bgmSlider) bgmSlider.value = String(this.audio.volume);
      if (bgmVal) bgmVal.textContent = `${Math.round(this.audio.volume * 100)}%`;
      if (voiceBtn) {
        const on = this.voice.config.mode !== 'off';
        voiceBtn.textContent = on ? '配音：开' : '配音：关';
        voiceBtn.classList.toggle('active', on);
        voiceBtn.setAttribute('aria-pressed', String(on));
      }
      const vVol = Number(this.voice.config.volume ?? 0.9);
      if (voiceSlider) voiceSlider.value = String(vVol);
      if (voiceVal) voiceVal.textContent = `${Math.round(vVol * 100)}%`;
      const btnHide = document.getElementById('btn-hide-ui');
      if (btnHide) {
        const hidden = this.$dialogueShell.classList.contains('hidden');
        btnHide.textContent = hidden ? '显示对话框' : '隐去对话框';
      }
    };
    this.syncSettingsUI();

    document.getElementById('btn-sfx').addEventListener('click', (e) => {
      this.audio.unlock();
      const muted = this.audio.toggleEffects();
      e.currentTarget.textContent = muted ? '音效：关' : '音效：开';
      e.currentTarget.classList.toggle('active', !muted);
      e.currentTarget.setAttribute('aria-pressed', String(!muted));
    });

    // 预载书架翻书与抽屉「开始演绎」短促轻柔音效，避免首次点击因拉取 WAV 延迟漏声
    this.audio.preloadAsset('assets/sfx/page.wav').catch(() => {});
    this.audio.preloadAsset('assets/sfx/chapter_enter.wav').catch(() => {});

    document.getElementById('btn-blink')?.addEventListener('click', (e) => {
      window.LIVE2D_BLINK_ENABLED = !window.LIVE2D_BLINK_ENABLED;
      const enabled = window.LIVE2D_BLINK_ENABLED;
      e.currentTarget.textContent = enabled ? '眨眼：开' : '眨眼：关';
      e.currentTarget.classList.toggle('active', enabled);
      e.currentTarget.setAttribute('aria-pressed', String(enabled));
    });

    const hideHudBtn = document.getElementById('btn-hide-hud');
    const hudRevealZone = document.getElementById('hud-reveal-zone');
    const applyHudHidden = (hidden) => {
      this.$root?.classList.toggle('hud-controls-hidden', hidden);
      if (hudRevealZone) hudRevealZone.hidden = !hidden;
      if (hideHudBtn) {
        hideHudBtn.textContent = hidden ? '隐藏：开' : '隐藏：关';
        hideHudBtn.classList.toggle('active', hidden);
        hideHudBtn.setAttribute('aria-pressed', String(hidden));
      }
      try { localStorage.setItem('vividnovel_hide_hud_v1', hidden ? '1' : '0'); } catch { /* ignore */ }
    };
    let initialHudHidden = false;
    try { initialHudHidden = localStorage.getItem('vividnovel_hide_hud_v1') === '1'; } catch { /* ignore */ }
    applyHudHidden(initialHudHidden);
    hideHudBtn?.addEventListener('click', () => {
      const next = !this.$root?.classList.contains('hud-controls-hidden');
      applyHudHidden(next);
      if (next) this.closeAllModals();
    });
    hudRevealZone?.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      applyHudHidden(false);
    });

    document.getElementById('btn-atlas').addEventListener('click', () => this.returnToMap());

    document.getElementById('btn-inspector').addEventListener('click', () => this.openModal('modal-inspector'));
    document.getElementById('btn-voice').addEventListener('click', () => this.openVoiceModal());
    document.getElementById('btn-hide-ui').addEventListener('click', (e) => {
      const hidden = this.$dialogueShell.classList.toggle('hidden');
      e.currentTarget.textContent = hidden ? '显示对话框' : '隐去对话框';
      this.closeAllModals();
    });

    document.getElementById('btn-restart-ending').addEventListener('click', () => {
      const vol = window.getVolumeByChapterId?.(this.currentNode?.chapterId);
      const startIdx = vol ? (this.indexMap.get(`${vol.firstChapterId}:0`) ?? 0) : 0;
      this.closeAllModals();
      this.startNew(startIdx);
    });

    // 离开页面或切到后台时立即写入自动存档，便于下次快速回档
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.autoSaveProgress();
    });
    window.addEventListener('pagehide', () => this.autoSaveProgress());
    window.addEventListener('beforeunload', () => this.autoSaveProgress());

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => this.closeAllModals());
    });

    // 点击模态框半透明背景关闭弹窗
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) this.closeAllModals();
      });
    });
  }

  disableAuto() {
    this.autoPlay = false;
    clearTimeout(this.autoTimer);
    const autoBtn = document.getElementById('btn-auto');
    if (autoBtn) {
      autoBtn.classList.remove('active');
      autoBtn.setAttribute('aria-pressed', 'false');
    }
  }

  resetStageState(preserveOutro = false) {
    window.ChapterFilm?.reset();
    this.chapterLoader?.cancel();
    if (this.assetQueue) this.assetQueue.ticket++;
    this.setPaused(false);
    this.disableAuto();
    if (!preserveOutro) this.hideOutro();
    this.opening?.stop();
    this.voice.stop();
    this.audio.stopSFX();
    clearTimeout(this.autoTimer);
    clearInterval(this.typeTimer);
    clearTimeout(this.cinemaRevealTimer);
    clearTimeout(this.locationTimer);
    this.typing = false;
    this.fullText = '';
    this.currentSpeaker = null;
    this.currentNode = null;
    this.lastLocation = '';
    this.transition.cancel();
    this.clearFlashbackUI();
    if (this.$cinemaLayer) this.$cinemaLayer.hidden = true;
    if (this.$cinemaBody) {
      this.$cinemaBody.innerHTML = '';
      this.$cinemaBody.classList.remove('typing');
    }
    this.$dialogueShell?.classList.remove('cinema-mode', 'tx-mode', 'is-typing');
    if (this.$dialogueShell) this.$dialogueShell.dataset.speaker = 'false';
    this.cinemaActive = false;
    this.clearTransmissionUI();
    this.$hudLeft?.classList.remove('visible');
    if (this.$text) this.$text.textContent = '';
    this.$speakerTag?.classList.add('narrator');
    this.avatar?.show(null);
    this.live2d?.clear(true);
    this.visuals?.show({});
    this.fx?.reset ? this.fx.reset() : this.fx?.show({});
    if (this.state) this.state.bg = null;
    if (this.$bg) this.$bg.style.backgroundImage = '';
  }

  async returnToMap() {
    if (!window.VolumeAtlas && !await window.prepareAtlas(this, () => this.returnToMap())) return;
    this.autoSaveProgress();
    const chapterId = this.currentNode?.chapterId || '1.1';
    const volumeId = this.currentNode?.volumeId || window.getVolumeByChapterId?.(chapterId)?.id || 'vol1';
    this.closeAllModals(true);
    this.resetStageState();
    const atlas = this.ensureAtlas?.() || this.atlas;
    if (atlas) {
      this.$title.classList.add('hidden');
      this.audio.playBGM(this.getMapBgm(volumeId, chapterId));
      atlas.open(chapterId, volumeId);
      window.VNRouter?.sync(`atlas/${volumeId}/${chapterId}`);
    } else {
      this.returnToBookshelf();
    }
  }

  returnToBookshelf(fromRoute = false) {
    if (this.bookMotion.closeFromMap(this, fromRoute)) return;
    if (!fromRoute) window.VNRouter?.sync('bookshelf');
    this.closeAllModals(true);
    this.resetStageState();
    this.atlas?.close();
    this.$title.classList.remove('hidden');
    this.audio.playBGM(this.BOOKSHELF_BGM);
  }

  toggleFullscreen() {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) Promise.resolve(exit.call(document)).catch(() => {});
    } else {
      const el = document.documentElement;
      const req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (req) Promise.resolve(req.call(el)).catch(() => {});
    }
  }

  adjustVolume(delta) {
    const slider = document.getElementById('bgm-volume');
    const next = Math.max(0, Math.min(1, Math.round((this.audio.volume + delta) * 100) / 100));
    this.audio.setVolume(next);
    if (slider) slider.value = String(next);
    const toast = document.getElementById('volume-toast');
    if (toast) {
      toast.textContent = `音量 ${Math.round(next * 100)}%`;
      toast.hidden = false;
      clearTimeout(this.volumeToastTimer);
      this.volumeToastTimer = setTimeout(() => { toast.hidden = true; }, 1100);
    }
  }

  stepBack() {
    if (this.paused || this.transition.busy || !this.$outro.hidden) return;
    if (this.$dialogueShell.classList.contains('hidden')) {
      this.$dialogueShell.classList.remove('hidden');
      return;
    }
    const prevIdx = this.state.idx - 1;
    if (prevIdx < 0) return;
    // 跳过 chapterEnd 等过渡卡片节点
    let target = prevIdx;
    while (target >= 0 && (this.script[target]?.chapterEnd || this.script[target]?.volumeEnd)) {
      target--;
    }
    if (target >= 0 && this.script[target]?.chapterId === this.currentNode?.chapterId) {
      this.voice.stop();
      return this.renderNode(target, true);
    }
  }

  setPaused(flag) {
    this.paused = Boolean(flag);
    this.$pauseVeil.hidden = !this.paused;
    if (this.paused) {
      this.renderPauseMeta();
      clearTimeout(this.autoTimer);
      this.voice.stop();
      this.audio.stopSFX();
      this.audio.pauseBGM();
      // 焦点移至「继续」，便于键盘直接确认或 Esc 返回
      this.$pauseVeil.querySelector('#btn-resume-pause')?.focus({ preventScroll: true });
    } else {
      this.audio.resumeBGM();
      if (this.autoPlay && !this.typing) this.scheduleAuto();
    }
  }

  // 暂停 / 退出弹窗顶部的地点与章节提示
  renderPauseMeta() {
    const meta = document.getElementById('pause-meta');
    if (!meta) return;
    const node = this.currentNode;
    const vol = node?.volumeId
      ? window.NOVEL_VOLUMES?.find((v) => v.id === node.volumeId)
      : window.getVolumeByChapterId?.(node?.chapterId);
    const volumeTitle = vol?.displayTitle || vol?.title || '';
    const chapterTitle = node ? `${node.chapterId} ${node.chapterName || ''}`.trim() : '';
    meta.textContent = [volumeTitle, chapterTitle].filter(Boolean).join(' · ');
  }

  showLocationOnce(loc) {
    if (!loc || loc === this.lastLocation) return;
    clearTimeout(this.locationTimer);
    this.lastLocation = loc;
    if (this.transition?.showingChapter) {
      this.$hudLeft?.classList.remove('visible');
      return;
    }
    this.$location.textContent = loc;
    this.$hudLeft.classList.add('visible');
    this.locationTimer = setTimeout(() => {
      this.$hudLeft.classList.remove('visible');
    }, 2800);
  }

  collectChapterAssets(chapterId, nodes = this.script) {
    const images = new Set();
    const audio = new Set();
    if (!chapterId) return { images: [], audio: [] };
    for (const node of nodes) {
      if (node.chapterId !== chapterId) continue;
      if (node.bg) {
        const bg = window.BACKGROUNDS?.[node.bg];
        if (bg?.src) images.add(bg.src);
        if (bg?.interior) images.add(bg.interior);
      }
      if (node.cutaway) {
        const cg = window.storyIllustrations?.[node.cutaway];
        if (cg?.src) images.add(cg.src);
      }
      if (node.prop) {
        const prop = window.storyProps?.[node.prop];
        if (prop?.src) images.add(prop.src);
      }
      if (node.phoneCall) {
        const phoneKey = typeof node.phoneCall === 'string' ? node.phoneCall : 'phoneCall';
        const phone = window.storyProps?.[phoneKey];
        if (phone?.src) images.add(phone.src);
      }
      if (Array.isArray(node.actors)) {
        for (const actor of node.actors) {
          const ch = window.CHARACTERS?.[actor.id];
          const src = ch?.forms?.[actor.form]?.sprite || ch?.sprite;
          if (src) images.add(src);
        }
      }
      if (node.speaker) {
        const ch = window.CHARACTERS?.[node.speaker];
        const src = ch?.forms?.[node.speakerForm]?.sprite
          || ch?.sprite
          || window.DIALOGUE_PORTRAITS?.[node.speaker]?.src;
        if (src) images.add(src);
      }
      if (node.bgm) {
        const track = window.BGM_TRACKS?.[node.bgm];
        if (track?.src) audio.add(track.src);
      }
      if (node.bg) {
        const fallbackBgm = window.BACKGROUNDS?.[node.bg]?.audio?.bgm;
        const fTrack = fallbackBgm ? window.BGM_TRACKS?.[fallbackBgm] : null;
        if (fTrack?.src) audio.add(fTrack.src);
      }
      if (node.sfx) {
        const cue = window.recordedCues?.[node.sfx];
        if (cue?.src) audio.add(cue.src);
      }
      if (node.dialogue && node.speaker) {
        const creatureSfx = window.VOICE_CAST?.resolveNonHumanSfx?.(node);
        const cCue = creatureSfx ? window.recordedCues?.[creatureSfx] : null;
        if (cCue?.src) audio.add(cCue.src);
      }
    }
    return { images: [...images], audio: [...audio] };
  }

  preloadImageAsset(src, timeoutMs = 10000) {
    if (!src) return Promise.resolve(true);
    if (this.preloadedImages.has(src)) return this.preloadedImages.get(src);
    const task = new Promise((resolve) => {
      const img = new Image();
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (ok) this.preloadedImages.set(src, Promise.resolve(true));
        else this.preloadedImages.delete(src);
        resolve(ok);
      };
      const timer = setTimeout(() => done(false), timeoutMs);
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(() => done(true)).catch(() => done(true));
        } else {
          done(true);
        }
      };
      img.onerror = () => done(false);
      img.src = src;
    });
    this.preloadedImages.set(src, task);
    return task;
  }

  async preloadChapterAssets(chapterId, onProgress) {
    return this.assetQueue.prepare(chapterId, onProgress);
  }

  async transitionOutroToMap(volId, targetCh, openDrawer = false) {
    if (!window.VolumeAtlas && !await window.prepareAtlas(this, () => this.transitionOutroToMap(volId, targetCh, openDrawer))) return;
    clearTimeout(this.outroTimer);
    clearTimeout(this.outroStartTimer);
    clearTimeout(this.outroFadeTimer);
    clearInterval(this.outroInterval);
    clearInterval(this.outroTypeTimer);
    if (this._cleanupOutroKey) {
      this._cleanupOutroKey();
      this._cleanupOutroKey = null;
    }
    this.$outro.onclick = null;
    // 保持纯黑幕不撤下，待 3D 沙盘完成首帧绘制后再平滑淡出，彻底消除切图闪烁
    this.resetStageState(true);
    const atlas = this.ensureAtlas?.() || this.atlas;
    if (atlas) {
      this.audio.playBGM(this.getMapBgm(volId, targetCh));
      atlas.open(targetCh, volId, openDrawer);
      window.VNRouter?.sync(`atlas/${volId}/${targetCh}`);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          this.$outro.classList.remove('is-visible');
          this.outroFadeTimer = setTimeout(() => this.hideOutro(), 460);
        });
      });
    } else {
      this.hideOutro();
      this.returnToBookshelf();
    }
  }

  hideOutro() {
    clearTimeout(this.outroTimer);
    clearTimeout(this.outroStartTimer);
    clearTimeout(this.outroFadeTimer);
    clearInterval(this.outroInterval);
    clearInterval(this.outroTypeTimer);
    if (this._cleanupOutroKey) {
      this._cleanupOutroKey();
      this._cleanupOutroKey = null;
    }
    this.$outro.onclick = null;
    this.$outro.classList.remove('is-visible', 'from-film');
    delete this.$outro.dataset.mode;
    this.$outro.hidden = true;
  }

  showOutro(node, fromFilm = false) {
    this.hideOutro();
    this.voice.stop();
    this.audio.stopSFX();
    clearTimeout(this.autoTimer);
    clearInterval(this.typeTimer);
    const kicker = document.getElementById('outro-kicker');
    const main = document.getElementById('outro-main');
    const sub = document.getElementById('outro-sub');
    const actions = document.getElementById('outro-actions');
    actions.innerHTML = '';

    if (node.chapterEnd) {
      this.$outro.dataset.mode = 'continue';
      kicker.textContent = '';
      sub.textContent = '';
      main.textContent = '';
      main.classList.remove('typing');

      const returnToMap = () => {
        const volId = node.volumeId || window.getVolumeByChapterId?.(node.chapterId)?.id || 'vol1';
        const nextCh = node.nextChapterId || '1.1';
        this.transitionOutroToMap(volId, nextCh, true);
      };

      const onKey = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          returnToMap();
        }
      };
      window.addEventListener('keydown', onKey);
      this._cleanupOutroKey = () => window.removeEventListener('keydown', onKey);

      this.$outro.onclick = returnToMap;
      this.$outro.hidden = false;
      this.$outro.classList.remove('is-visible', 'from-film');
      if (fromFilm) {
        this.$outro.classList.add('from-film', 'is-visible');
      } else {
        void this.$outro.offsetWidth;
        this.$outro.classList.add('is-visible');
      }

      const phrase = 'to be continued...';
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        main.textContent = phrase;
      } else {
        this.outroStartTimer = setTimeout(() => {
          let i = 0;
          main.classList.add('typing');
          this.outroTypeTimer = setInterval(() => {
            i++;
            main.textContent = phrase.slice(0, i);
            if (i >= phrase.length) {
              clearInterval(this.outroTypeTimer);
              main.classList.remove('typing');
            }
          }, 90);
        }, 320);
      }

      // 5 秒倒计时自动返回沙盘（点击空白处或按 Enter / Space 可立即返回）
      this.outroTimer = setTimeout(returnToMap, 5000);
    } else {
      this.$outro.dataset.mode = 'end';
      kicker.textContent = '';
      sub.textContent = '';
      main.textContent = '';
      main.classList.remove('typing');
      actions.classList.remove('revealed');

      const returnToVolumeMap = () => {
        const endVolId = node.volumeId || window.getVolumeByChapterId?.(node.chapterId)?.id || 'vol1';
        const targetCh = node.chapterId || window.NOVEL_VOLUMES?.find((v) => v.id === endVolId)?.firstChapterId || '1.1';
        this.transitionOutroToMap(endVolId, targetCh, false);
      };

      const onKey = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          returnToVolumeMap();
        }
      };
      window.addEventListener('keydown', onKey);
      this._cleanupOutroKey = () => window.removeEventListener('keydown', onKey);

      this.$outro.onclick = returnToVolumeMap;
      this.$outro.hidden = false;
      this.$outro.classList.remove('is-visible', 'from-film');
      if (fromFilm) {
        this.$outro.classList.add('from-film', 'is-visible');
      } else {
        void this.$outro.offsetWidth;
        this.$outro.classList.add('is-visible');
      }

      const phrase = 'The End.';
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        main.textContent = phrase;
      } else {
        this.outroStartTimer = setTimeout(() => {
          let i = 0;
          main.classList.add('typing');
          this.outroTypeTimer = setInterval(() => {
            i++;
            main.textContent = phrase.slice(0, i);
            if (i >= phrase.length) {
              clearInterval(this.outroTypeTimer);
              main.classList.remove('typing');
            }
          }, 110);
        }, 320);
      }

      this.outroTimer = setTimeout(returnToVolumeMap, 5000);
    }
  }

  startNew(firstPage = 0, fromOpening = false) {
    this.closeAllModals(true);
    this.resetStageState();
    this.state = { idx: 0, bg: null, backlog: [] };
    this.$title.classList.add('hidden');
    // 过场期间保持文本框隐藏，待章节标题遮罩完全盖住舞台后再在 presentNode 内揭开，杜绝闪烁
    this.$dialogueShell.classList.add('hidden');
    return this.renderNode(firstPage, false, fromOpening);
  }

  async renderNode(idx, restoring = false, skipFadeIn = false, fromFilm = false) {
    const nodeId = await this.chapterLoader.resolve(idx);
    idx = this.indexMap.get(nodeId);
    if (idx == null) return;
    const node = this.script[idx];
    if (!node || this.transition.busy) return;
    clearTimeout(this.autoTimer);
    clearInterval(this.typeTimer);
    if (node.chapterEnd || node.volumeEnd || node.ending) {
      this.state.idx = idx;
      this.currentNode = node;
      this.showOutro(node, fromFilm);
      return;
    }
    const previous = this.currentNode;
    const chapterChanged = previous?.chapterId !== node.chapterId;
    if (chapterChanged && node.chapterId) {
      const volId = node.volumeId || window.getVolumeByChapterId?.(node.chapterId)?.id || 'vol1';
      window.VNRouter?.sync(`play/${volId}/${node.chapterId}`, true);
    }
    const flashbackChanged = Boolean(previous?.flashback) !== Boolean(node.flashback);
    const sceneCut = chapterChanged || flashbackChanged || previous?.bg !== node.bg || Boolean(node.transition);
    const cameraChanged = previous?.bg !== node.bg || previous?.cutaway !== node.cutaway ||
      previous?.stageOnly !== node.stageOnly || flashbackChanged;
    if (!restoring && !fromFilm && (chapterChanged || cameraChanged || node.transition)) {
      if (sceneCut || !this.voice.shouldContinueVoice?.()) {
        this.voice.stop();
      }
      this.audio.stopSFX();
      const displayId = node.chapterId?.endsWith('.interlude') ? '幕间' : node.chapterId;
      const tone = flashbackChanged ? 'flashback' : node.effect ? 'arcane' : node.cutaway ? 'illustration' : '';
      if (flashbackChanged) this.playFlashbackBurst(Boolean(node.flashback));
      if (chapterChanged) {
        clearTimeout(this.locationTimer);
        this.$hudLeft?.classList.remove('visible');
      }
      let deferredLocation = '';
      const completed = await this.transition.fade(
        chapterChanged ? {
          id: displayId,
          name: node.chapterName,
          enName: window.CHAPTER_EN_TITLES?.[node.chapterId] || '',
          bgSrc: this.chapterDominantBg?.get(node.chapterId) || '',
        } : '',
        () => {
          this.$dialogueShell.classList.remove('hidden');
          const res = this.presentNode(this.indexMap.get(node.id) ?? idx, false, { suppressLocation: chapterChanged });
          if (chapterChanged) deferredLocation = this.deferredLocation || '';
          return res;
        },
        tone,
        {
          skipFadeIn,
          afterTitle: chapterChanged && node.id === '4.4:0' ? () => window.ChapterFilm.afterTitle(this) : null,
          preloadTask: chapterChanged ? (onProgress) => this.preloadChapterAssets(node.chapterId, onProgress) : null,
        },
      );
      if (!completed) return;
      if (chapterChanged && deferredLocation) {
        this.deferredLocation = '';
        this.showLocationOnce(deferredLocation);
      }
    } else {
      this.$dialogueShell.classList.remove('hidden');
      await this.presentNode(this.indexMap.get(node.id) ?? idx, restoring, { suppressLocation: chapterChanged });
      if (chapterChanged && this.deferredLocation) {
        const locToShow = this.deferredLocation;
        this.deferredLocation = '';
        this.showLocationOnce(locToShow);
      }
    }
    // 先启动音效与配音并记录完成 Promise，再启动打字机（避免短/空文本同步触发 scheduleAuto 时误抓上一句的旧 Promise）
    this.sfxDone = (!restoring && node.sfx) ? (this.audio.playSFX(node.sfx) || Promise.resolve()) : Promise.resolve();
    this.voiceDone = this.voice.speakNode ? this.voice.speakNode(node) : Promise.resolve();
    if (node === this.currentNode && (node.bgm === 'carolDistant' || node.bgm === 'crowsPrelude')) {
      const gain = node.bgm === 'carolDistant'
        ? (node.cutaway === 'planeBreakup' ? 1 : .58)
        : (node.offset >= 2920 ? 1 : node.offset >= 2705 ? .82 : node.offset >= 2660 ? .62 : .38);
      this.audio.playBGM(node.bgm);
      this.audio.setSceneGain(gain);
      window.ChapterFilm?.prepare(node);
    }
    this.startTypewriter(dialogueText(node));
  }

  presentNode(idx, restoring, options = {}) {
    const node = this.script[idx];
    const prevChapterId = this.currentNode?.chapterId;
    window.SceneAcoustics?.apply(node,this.audio);
    this.state.idx = idx;
    this.currentNode = node;
    if (node.chapterId && node.chapterId !== prevChapterId) {
      const volId = node.volumeId || window.getVolumeByChapterId?.(node.chapterId)?.id || 'vol1';
      window.VNRouter?.updateMeta?.(`play/${volId}/${node.chapterId}`);
    }
    const displayNode = node.phoneCall && !node.prop && !node.cutaway
      ? { ...node, prop: typeof node.phoneCall === 'string' ? node.phoneCall : 'phoneCall' }
      : node;
    const picture = this.visuals.show(displayNode);
    const hasEffect = Boolean(displayNode.effect);
    const hasTextToType = Boolean(dialogueText(node).trim());
    if (hasEffect && hasTextToType && !restoring) {
      // 持续区间动画（effectSpan）立即保持运行、不受打字进度影响；仅一次性爆发特效等待文字显示完整后再触发
      this.pendingEffectNode = { ...displayNode, idx };
      this.fx.show({ ...displayNode, effect: '' }, idx);
    } else {
      this.pendingEffectNode = null;
      this.fx.show(displayNode, idx);
    }

    const loc = node.location || (node.stageOnly ? '' : window.BACKGROUNDS[node.bg]?.label || '');
    if (options.suppressLocation) {
      clearTimeout(this.locationTimer);
      this.$hudLeft?.classList.remove('visible');
      this.lastLocation = '';
      this.deferredLocation = loc;
    } else if (loc) {
      this.showLocationOnce(loc);
    }
    const background = node.bg === this.state.bg ? null : this.setBackground(node.bg);
    if (node.bgm !== 'carolDistant' && node.bgm !== 'crowsPrelude') {
      if (node.bgm !== undefined) this.audio.playBGM(node.bgm);
      window.ChapterFilm?.prepare(node);
    }

    this.currentSpeaker = node.speaker || null;
    this.applyFlashbackUI(node.flashback);
    const cinemaCfg = node.cinema
      ? (typeof node.cinema === 'string' ? { style: node.cinema, kicker: '' } : node.cinema)
      : null;
    this.cinemaActive = Boolean(cinemaCfg);
    this.cinemaStyle = cinemaCfg?.style || '';
    const txCfg = this.cinemaActive ? null : (node.transmission || null);
    this.transmissionActive = Boolean(txCfg);
    this.$dialogueShell.classList.toggle('cinema-mode', this.cinemaActive);
    this.$dialogueShell.classList.toggle('tx-mode', this.transmissionActive);
    if (this.$cinemaLayer) {
      this.$cinemaLayer.hidden = !this.cinemaActive;
      if (this.cinemaActive) {
        this.$cinemaLayer.dataset.style = this.cinemaStyle || 'dream';
        if (this.$cinemaKicker) {
          this.$cinemaKicker.textContent = cinemaCfg.kicker || '';
          this.$cinemaKicker.hidden = !cinemaCfg.kicker;
        }
      }
    }

    const isRemoteSpeaker = Boolean(node.remote || node.phoneCall);
    const stageSpeakerId = (node.speaker === 'yith_shao' || node.speaker === 'star_seed') && node.actors.some(actor => actor.id === 'shao_yang')
      ? 'shao_yang'
      : (node.stageBody && node.stageBody === node.avatarSpeaker ? node.stageBody : node.speaker);
    const visibleActors = this.cinemaActive
      ? []
      : (isRemoteSpeaker ? node.actors.filter(actor => actor.id !== stageSpeakerId) : node.actors);
    const hiddenStage = !visibleActors.length || this.cinemaActive;
    this.live2d.setSceneActors(visibleActors, isRemoteSpeaker ? null : (node.stageBody || stageSpeakerId));
    if (this.voice.isSpeaking && this.voice.speakingActorId) {
      this.live2d.setSpeaking(this.voice.speakingActorId, true, this.voice.speakingLevel || 0.5);
    }
    const speaker = window.CHARACTERS[node.speaker] || window.DIALOGUE_PORTRAITS[node.speaker];
    const label = node.speakerLabel || speaker?.name;
    this.$speakerTag.classList.toggle('narrator', !speaker);
    this.$dialogueShell.dataset.speaker = speaker ? 'true' : 'false';
    this.$dialogueShell.dataset.line = node.thought ? 'thought' : node.dialogue ? 'speech' : 'narration';
    const offscreen = hiddenStage || isRemoteSpeaker || !visibleActors.some(actor => actor.id === stageSpeakerId);
    const avatarId = node.avatarSpeaker || node.speaker;
    const avatarForm = node.avatarForm || node.speakerForm;
    const wantAvatar = Boolean(node.dialogue && speaker && offscreen && !this.transmissionActive);
    this.$dialogueShell.dataset.avatar = wantAvatar ? 'true' : 'false';
    const portrait = this.avatar.show(wantAvatar ? avatarId : null, node.emotion, label, avatarForm);
    Promise.resolve(portrait).then(() => {
      if (this.state.idx !== idx) return;
      const shown = Boolean(wantAvatar && !this.avatar.canvas.hidden);
      const next = shown ? 'true' : 'false';
      if (this.$dialogueShell.dataset.avatar === next) return;
      this.$dialogueShell.dataset.avatar = next;
      if (this.fullText) this.fitDialogueBox(this.fullText);
    });
    if (speaker) {
      const enName = window.getSpeakerEnglishName?.(node.speaker, label) || '';
      this.$speakerName.textContent = '';
      const cnEl = document.createElement('span');
      cnEl.className = 'speaker-cn';
      cnEl.textContent = label;
      this.$speakerName.append(cnEl);
      if (enName) {
        const sep = document.createElement('span');
        sep.className = 'speaker-sep';
        sep.textContent = ' / ';
        const enEl = document.createElement('span');
        enEl.className = 'speaker-en';
        enEl.textContent = enName;
        this.$speakerName.append(sep, enEl);
      }
      this.$speakerDot.style.background = speaker.color;
    }
    this.applyTransmissionUI(txCfg, label, node);

    if (!restoring) {
      const last = this.state.backlog[this.state.backlog.length - 1];
      if (!last || last.idx !== idx) {
        this.state.backlog.push({
          idx,
          nodeId: node.id,
          speaker: label || (node.dialogue ? '对白' : '旁白'),
          text: dialogueText(node),
        });
      }
      this.scheduleAutoSave();
    }
    return Promise.all([background, picture, portrait]);
  }

  async setBackground(key) {
    if (!key) {
      this.state.bg = null;
      this.$bg.style.backgroundImage = '';
      return;
    }
    const bg = window.BACKGROUNDS[key];
    if (!bg) return;
    this.state.bg = key;
    const src = await this.visuals.background(bg);
    if (this.state.bg !== key) return;
    this.$bg.style.backgroundImage = window.sceneBackgroundStyle?.(bg,src) ?? (src ? `url('${src}')` : '');

    this.particles.setMode(bg.particle || 'dust');
  }

  applyFlashbackUI(flashback) {
    const active = Boolean(flashback);
    this.$root?.classList.toggle('is-flashback', active);
    if (this.$flashbackOverlay) this.$flashbackOverlay.hidden = !active;
    if (active && this.$flashbackBadge) {
      const label = typeof flashback === 'object' ? flashback.label : '';
      this.$flashbackBadge.textContent = label ? `◇ ${label}` : '◇ 回忆片段';
    }
  }

  clearFlashbackUI() {
    clearTimeout(this.flashbackBurstTimer);
    this.$root?.classList.remove('is-flashback');
    if (this.$flashbackOverlay) this.$flashbackOverlay.hidden = true;
    if (this.$flashbackBurst) {
      this.$flashbackBurst.hidden = true;
      this.$flashbackBurst.classList.remove('entering', 'exiting');
    }
  }

  playFlashbackBurst(entering) {
    if (!this.$flashbackBurst) return;
    clearTimeout(this.flashbackBurstTimer);
    const el = this.$flashbackBurst;
    el.classList.remove('entering', 'exiting');
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add(entering ? 'entering' : 'exiting');
    this.flashbackBurstTimer = setTimeout(() => {
      el.hidden = true;
      el.classList.remove('entering', 'exiting');
    }, 900);
  }

  applyTransmissionUI(txCfg, speakerLabel, node) {
    if (!this.$transmissionLayer || !this.$txCard) return;
    if (!txCfg) {
      this.clearTransmissionUI();
      return;
    }
    this.$transmissionLayer.hidden = false;
    this.$transmissionLayer.dataset.mode = txCfg.mode || 'yith';
    this.$transmissionLayer.dataset.status = txCfg.status || 'ok';
    this.$txCard.dataset.sender = txCfg.sender || '';
    if (this.$txKicker) this.$txKicker.textContent = txCfg.kicker || '';
    if (this.$txStatus) this.$txStatus.textContent = txCfg.channel || '';
    if (this.$txMeta) this.$txMeta.textContent = txCfg.meta || '';
    if (this.$txTapeDeck) {
      const isTape = txCfg.mode === 'tape';
      this.$txTapeDeck.hidden = !isTape;
      if (isTape && this.$txTrackLabel) this.$txTrackLabel.textContent = txCfg.track || 'DATA 01';
    }
    const senderText = txCfg.sender === 'T' ? '纳克特 · 来信'
      : txCfg.sender === 'R' ? '阿卡姆 · 回执'
      : '';
    const rawLabel = (speakerLabel || '').trim();
    const subLabel = rawLabel && rawLabel !== '未署名' ? rawLabel : '';
    if (this.$txSenderRow && this.$txSenderBadge && this.$txSpeakerSub) {
      const showRow = Boolean(senderText || subLabel);
      this.$txSenderRow.hidden = !showRow;
      if (senderText) {
        this.$txSenderBadge.textContent = senderText;
        this.$txSenderBadge.dataset.kind = txCfg.sender;
        this.$txSenderBadge.hidden = false;
        this.$txSpeakerSub.hidden = !subLabel;
        this.$txSpeakerSub.textContent = subLabel;
      } else if (subLabel) {
        this.$txSenderBadge.textContent = subLabel;
        this.$txSenderBadge.dataset.kind = node?.speaker || 'speaker';
        this.$txSenderBadge.hidden = false;
        this.$txSpeakerSub.hidden = true;
        this.$txSpeakerSub.textContent = '';
      } else {
        this.$txSenderBadge.textContent = '';
        this.$txSenderBadge.hidden = true;
        this.$txSpeakerSub.textContent = '';
        this.$txSpeakerSub.hidden = true;
      }
    }
  }

  clearTransmissionUI() {
    this.transmissionActive = false;
    if (this.$transmissionLayer) {
      this.$transmissionLayer.hidden = true;
      delete this.$transmissionLayer.dataset.mode;
      delete this.$transmissionLayer.dataset.status;
    }
    if (this.$txBody) this.$txBody.textContent = '';
    if (this.$txTapeDeck) this.$txTapeDeck.hidden = true;
    this.$dialogueShell?.classList.remove('tx-mode');
  }

  fitDialogueBox(text) {
    if (!this.$dialogueBox || !this.$text) return;
    const isMobile = window.innerWidth <= 760;
    const maxH = Math.min(Math.round(window.innerHeight * 0.46), isMobile ? 340 : 380);
    const modern = document.documentElement.dataset.dialogueStyle !== 'classic';
    const textW = Math.max(120, this.$text.clientWidth || (this.$dialogueBox.clientWidth - 64));
    if (!this._measureEl) {
      const m = document.createElement('div');
      m.setAttribute('aria-hidden', 'true');
      m.style.cssText = 'position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;white-space:pre-wrap;overflow-wrap:anywhere;box-sizing:border-box;';
      document.body.appendChild(m);
      this._measureEl = m;
    }
    const textCs = getComputedStyle(this.$text);
    const m = this._measureEl;
    m.style.width = `${textW}px`;
    m.style.font = textCs.font;
    m.style.letterSpacing = textCs.letterSpacing;
    m.style.lineHeight = textCs.lineHeight;
    m.style.whiteSpace = textCs.whiteSpace || (modern ? 'pre-wrap' : 'pre-line');
    m.textContent = text;
    const contentH = m.getBoundingClientRect().height;
    const textPadY = (parseFloat(textCs.paddingTop) || 0) + (parseFloat(textCs.paddingBottom) || 0);
    if (modern) {
      // 新版暗幕版式：透明容器随内容自适应高度，用文本最小高度预留整段文字空间，
      // 避免逐字显示时对白块向上跳动；超长文本限制最大高度并在内部滚动。
      this.$dialogueBox.style.minHeight = '';
      this.$dialogueBox.style.height = '';
      this.$text.style.minHeight = `${Math.min(contentH + textPadY, maxH)}px`;
      this.$text.style.maxHeight = `${maxH}px`;
      return;
    }
    // 经典纸面版式：按完整文本一次性预估容器高度（兼顾头像），逐字显示期间不改变高度。
    const baseH = isMobile ? 48 : 52;
    const boxCs = getComputedStyle(this.$dialogueBox);
    const padY = (parseFloat(boxCs.paddingTop) || 0) + (parseFloat(boxCs.paddingBottom) || 0);
    const borderY = (parseFloat(boxCs.borderTopWidth) || 0) + (parseFloat(boxCs.borderBottomWidth) || 0);
    const avatar = document.getElementById('dialogue-avatar');
    const avatarH = avatar && !avatar.hidden ? avatar.getBoundingClientRect().height : 0;
    const targetH = Math.min(maxH, Math.max(baseH, Math.ceil(Math.max(contentH, avatarH) + padY + borderY + 6)));
    this.$dialogueBox.style.minHeight = `${targetH}px`;
    this.$dialogueBox.style.height = `${targetH}px`;
    this.$text.style.minHeight = '';
    this.$text.style.maxHeight = `${Math.max(60, targetH - padY - borderY)}px`;
  }

  refreshDialogueStyle() {
    if (!this.$dialogueBox || !this.$text) return;
    this.$dialogueBox.style.minHeight = '';
    this.$dialogueBox.style.height = '';
    this.$text.style.minHeight = '';
    this.$text.style.maxHeight = '';
    const text = this.fullText || (this.currentNode ? window.dialogueText?.(this.currentNode) : '');
    if (text) this.fitDialogueBox(text);
  }

  startTypewriter(text) {
    clearInterval(this.typeTimer);
    clearTimeout(this.cinemaRevealTimer);
    this.fullText = text;
    this.typing = true;
    this.$dialogueShell?.classList.add('is-typing');
    if (this.transmissionActive && this.$txBody) {
      const isYithLog = this.$transmissionLayer?.dataset.mode === 'yith';
      this.fullText = text;
      this.$text.textContent = '';
      this.$txBody.scrollTop = 0;
      if (isYithLog && /(?:^|\n)\s*[TR][：:]/.test(text)) {
        this.renderYithTranscript(text);
        this.typing = false;
        this.flushPendingEffect();
        if (this.autoPlay) this.scheduleAuto();
        return;
      }
      this.$txBody.textContent = '';
      let i = 0;
      const speed = text.length > 180 ? 8 : 14;
      this.typeTimer = setInterval(() => {
        i += text.length > 180 ? 3 : 1;
        this.$txBody.textContent = text.slice(0, i);
        if (i >= text.length) this.finishTypewriter();
      }, speed);
      return;
    }
    if (this.cinemaActive && this.$cinemaBody) {
      this.$text.textContent = '';
      this.$cinemaBody.innerHTML = '';
      if (this.cinemaStyle === 'invocation') {
        window.ChapterFilm.verses(this, text);
        return;
      }
      if (this.cinemaStyle === 'dossier') {
        this.$cinemaBody.classList.add('typing');
        let i = 0;
        this.typeTimer = setInterval(() => {
          i++;
          this.$cinemaBody.textContent = text.slice(0, i);
          if (i >= text.length) this.finishTypewriter();
        }, 28);
      } else {
        this.$cinemaBody.classList.remove('typing');
        // 按句/分句切分为独立动效片段，依次在背景图上浮现
        const parts = text.match(/[^。！？…\n]+[。！？…\n]*/g) || [text];
        let delay = 0;
        const step = this.cinemaStyle === 'impact' ? 240 : 380;
        parts.forEach((part) => {
          const span = document.createElement('span');
          span.className = 'cinema-chunk';
          span.style.animationDelay = `${delay}ms`;
          span.textContent = part;
          this.$cinemaBody.appendChild(span);
          delay += step;
        });
        this.cinemaRevealTimer = setTimeout(() => {
          this.typing = false;
          this.flushPendingEffect();
          if (this.autoPlay) this.scheduleAuto();
        }, delay + 520);
      }
      return;
    }

    this.fitDialogueBox(text);
    this.$text.textContent = '';
    this.$text.scrollTop = 0;
    this.spellSegments = this.computeSpellSegments(text);
    this.$text.dataset.spell = this.spellSegments.some((s) => s.spell) ? 'true' : '';
    let i = 0;
    const speed = 20;
    this.typeTimer = setInterval(() => {
      i++;
      this.renderDialogueWithSpells(text.slice(0, i), this.spellSegments);
      if (i >= text.length) {
        this.finishTypewriter();
      }
    }, speed);
  }

  /**
   * 识别真正由角色「发动咒语/言灵」的台词片段（排除日常讨论与长段科普）：
   *   - 中文咒语/言灵（恶物不可侵、维瑞之印、截断咏唱“维…！”、“鬼歹老海！发糖！”等）
   * 神祗的名字与话语（如 1.2 的 Ph'nglui… / C'thulhu fhtagn、3.3 的 Fhtagn 祷词）按普通剧情文字显示，
   * 不再当作咒语做花体处理。
   */
  computeSpellSegments(text) {
    const raw = String(text || '');
    const trimmed = raw.trim();
    if (!trimmed) return [{ text: raw, spell: false, script: '' }];
    // “鬼歹老海！发糖！发糖！”（3.4 邵杨仿照昆扬祷词尝试吟唱）
    if (trimmed.length <= 28 && /鬼歹老海.*发糖/.test(trimmed)) {
      return [{ text: raw, spell: true, script: 'zh' }];
    }
    // 短咒语（含半句混合，如“维瑞之…！又来？”）
    if (trimmed.length <= 24) {
      const m = /(?:^[“"「]?)?(恶物不可侵[—…\.！!。]*|维瑞之印[—…\.！!。]*|维瑞之[—…\.！!]+|维[—…\.！!]+)/.exec(raw);
      if (m) {
        // 如果匹配的是整句咏唱（允许末尾闭引号），整句花体；否则仅高亮咒语片段
        const start = m.index;
        const end = m.index + m[0].length;
        const after = raw.slice(end);
        const onlyTailPunct = /^[”"」\s]*$/.test(after);
        if (onlyTailPunct) {
          return [{ text: raw, spell: true, script: 'zh' }];
        }
        const segs = [];
        if (start > 0) segs.push({ text: raw.slice(0, start), spell: false, script: '' });
        segs.push({ text: raw.slice(start, end), spell: true, script: 'zh' });
        if (after) segs.push({ text: after, spell: false, script: '' });
        return segs;
      }
    }
    return [{ text: raw, spell: false, script: '' }];
  }

  renderDialogueWithSpells(shown, segments) {
    if (!segments || !segments.some((s) => s.spell)) {
      this.$text.textContent = shown;
      return;
    }
    this.$text.textContent = '';
    let remain = shown.length;
    for (const seg of segments) {
      if (remain <= 0) break;
      const take = seg.text.slice(0, remain);
      remain -= take.length;
      if (!take) continue;
      if (seg.spell) {
        const span = document.createElement('span');
        span.className = 'spell-incant';
        if (seg.script) span.dataset.script = seg.script;
        span.textContent = take;
        this.$text.appendChild(span);
      } else {
        this.$text.appendChild(document.createTextNode(take));
      }
    }
  }

  flushPendingEffect() {
    if (!this.pendingEffectNode) return;
    const fxNode = this.pendingEffectNode;
    this.pendingEffectNode = null;
    this.fx.show(fxNode, fxNode.idx ?? this.state.idx);
  }

  renderYithTranscript(text) {
    if (!this.$txBody) return;
    this.$txBody.innerHTML = '';
    const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
    for (const line of lines) {
      const m = /^([TR])[：:]\s*(.*)$/.exec(line);
      const row = document.createElement('div');
      if (m) {
        row.className = 'tx-log-row';
        row.dataset.sender = m[1];
        const tag = document.createElement('span');
        tag.className = 'tx-log-tag';
        tag.textContent = m[1];
        const body = document.createElement('span');
        body.className = 'tx-log-msg';
        body.textContent = m[2];
        row.append(tag, body);
      } else {
        row.className = 'tx-log-sys';
        row.textContent = line;
      }
      this.$txBody.appendChild(row);
    }
  }

  finishTypewriter() {
    clearInterval(this.typeTimer);
    clearTimeout(this.cinemaRevealTimer);
    this.$dialogueShell?.classList.remove('is-typing');
    if (this.transmissionActive && this.$txBody) {
      const isYithLog = this.$transmissionLayer?.dataset.mode === 'yith';
      if (isYithLog && /(?:^|\n)\s*[TR][：:]/.test(this.fullText)) {
        this.renderYithTranscript(this.fullText);
      } else {
        this.$txBody.textContent = this.fullText;
      }
    } else if (this.cinemaActive && this.$cinemaBody) {
      this.$cinemaBody.classList.remove('typing');
      this.$cinemaBody.textContent = this.cinemaStyle === 'invocation'
        ? this.fullText.trim().split(/\n+/).at(-1) : this.fullText;
    } else {
      const segs = this.spellSegments || this.computeSpellSegments(this.fullText);
      this.$text.dataset.spell = segs.some((s) => s.spell) ? 'true' : '';
      this.renderDialogueWithSpells(this.fullText, segs);
    }
    this.typing = false;
    this.flushPendingEffect();
    if (this.autoPlay) this.scheduleAuto();
  }

  scheduleAuto() {
    clearTimeout(this.autoTimer);
    const delay = Math.max(650, Math.min(2400, 380 + this.fullText.trim().length * 24));
    const node = this.currentNode;
    const voice = this.voiceDone;
    const sfx = this.sfxDone || Promise.resolve();
    this.autoTimer = setTimeout(async () => {
      await Promise.all([voice, sfx]);
      if (this.autoPlay && node === this.currentNode && voice === this.voiceDone && !archive.open) this.advance();
    }, delay);
  }

  advance() {
    if (window.ChapterFilm?.active) return;
    if (archive.open || this.paused || this.transition.busy || !this.$outro.hidden || this.currentNode?.ending) return;
    if (this.$dialogueShell.classList.contains('hidden')) {
      this.$dialogueShell.classList.remove('hidden');
      return;
    }
    if (this.typing) {
      this.finishTypewriter();
      return;
    }
    if (window.ChapterFilm?.start(this)) return;
    return this.renderNode(this.state.idx + 1);
  }

  scheduleAutoSave() {
    clearTimeout(this.autoSaveTimer);
    this.autoSaveTimer = setTimeout(() => this.autoSaveProgress(), 600);
  }

  autoSaveProgress() {
    if (!this.currentNode || this.transition?.busy) return false;
    if (this.$title && !this.$title.classList.contains('hidden')) return false;
    if (this.atlas?.isOpen) return false;
    try {
      localStorage.setItem(this.AUTO_SAVE_KEY, JSON.stringify({
        id: this.currentNode.id,
        chapterId: this.currentNode.chapterId,
        updatedAt: Date.now(),
        completedThrough: this.currentNode.ending ? this.script[this.state.idx - 1]?.chapterId : undefined,
        backlog: this.state.backlog.slice(-80),
      }));
      this.updateSaveIndicator();
      return true;
    } catch {
      return false;
    }
  }

  saveProgress(slot = 0) {
    if (!this.currentNode || this.transition.busy) return;
    try {
      localStorage.setItem(slot ? this.SAVE_KEY + "." + slot : this.SAVE_KEY, JSON.stringify({
        id: this.currentNode.id,
        chapterId: this.currentNode.chapterId,
        updatedAt: Date.now(),
        completedThrough: this.currentNode.ending ? this.script[this.state.idx - 1]?.chapterId : undefined,
        backlog: this.state.backlog,
      }));
      const btn = document.getElementById('btn-pause-save');
      if (btn) {
        btn.classList.add('saved');
        clearTimeout(this.saveTimer);
        this.saveTimer = setTimeout(() => btn.classList.remove('saved'), 1200);
      }
      this.updateSaveIndicator();
      return true;
    } catch {
      return false;
    }
  }

  getSaveStorageKey(slot = 0) {
    if (slot === 'auto') return this.AUTO_SAVE_KEY;
    return slot ? this.SAVE_KEY + '.' + slot : this.SAVE_KEY;
  }

  getLatestSaveSlot() {
    try {
      const autoRaw = localStorage.getItem(this.AUTO_SAVE_KEY);
      const quickRaw = localStorage.getItem(this.SAVE_KEY);
      if (autoRaw && !quickRaw) return 'auto';
      if (!autoRaw && quickRaw) return 0;
      if (autoRaw && quickRaw) {
        const autoTs = Number(JSON.parse(autoRaw)?.updatedAt || 0);
        const quickTs = Number(JSON.parse(quickRaw)?.updatedAt || 0);
        return autoTs >= quickTs ? 'auto' : 0;
      }
    } catch { /* ignore */ }
    return 0;
  }

  findSavedPage(id) {
    if (this.indexMap.has(id)) return this.indexMap.get(id);
    const match = /^([1-6]\.[a-z0-9.]+):(\d+)$/.exec(id);
    if (!match) return undefined;
    if (this.script.some(p => p.lazy && p.chapterId === match[1])) return this.indexMap.get(`${match[1]}:0`);
    const offset = Number(match[2]);
    const index = this.script.findIndex(page => page.chapterId === match[1] &&
      typeof page.offset === 'number' && page.offset <= offset && offset < page.offset + page.text.length);
    return index >= 0 ? index : undefined;
  }

  async loadSave(slot = 0) {
    try {
      const current = localStorage.getItem(this.getSaveStorageKey(slot));
      const legacy = slot === 0 ? localStorage.getItem(this.LEGACY_SAVE_KEY) : null;
      if (!current && !legacy) return false;
      const saved = JSON.parse(current || legacy);
      if (current) { this.chapterLoader.notice('正在恢复书签…'); await this.chapterLoader.restore(saved); this.chapterLoader.notice(); }
      const oldChapters = { 一: '1.1', 二: '1.2', 三: '1.3', 四: '1.4', 五: '1.6', 六: '1.7' };
      const chapterId = oldChapters[saved.chapter?.match(/第([一二三四五六])幕/)?.[1]] || '1.1';
      // 原七章版的卷末卡片要从新增正文继续，其他原文页仍用原位置恢复。
      const completedThrough = saved.completedThrough || '1.7';
      const nextChapter = saved.id === 'end-card'
        ? this.script.findIndex((node, i) => node.chapterId && node.chapterId !== completedThrough &&
          this.script[i - 1]?.chapterId === completedThrough)
        : -1;
      const restoringPage = Boolean(current) && nextChapter < 0;
      const idx = current
        ? (restoringPage ? this.findSavedPage(saved.id) : nextChapter)
        : this.indexMap.get(`${chapterId}:0`);
      if (idx === undefined) return false;
      this.atlas?.close();
      this.$title.classList.add('hidden');
      this.transition.cancel();
      this.state = { idx, bg: null, backlog: current && Array.isArray(saved.backlog) ? saved.backlog : [] };
      this.$dialogueShell.classList.remove('hidden');
      await this.renderNode(idx, restoringPage);
      // 从暂停弹窗的「存档」读档后同样要回到正常演绎状态
      this.setPaused(false);
      return true;
    } catch {
      this.chapterLoader.notice();
      return false;
    }
  }

  updateSaveIndicator() {
    const auto = localStorage.getItem(this.AUTO_SAVE_KEY);
    const current = localStorage.getItem(this.SAVE_KEY);
    const legacy = localStorage.getItem(this.LEGACY_SAVE_KEY);
    const button = document.getElementById('btn-continue-title');
    if (!button) return;
    button.style.display = auto || current || legacy ? 'inline-flex' : 'none';
    button.textContent = (auto || current) ? '继续进度' : '从旧档对应章开头继续';
  }

  openBacklog() {
    const list = document.getElementById('backlog-list');
    list.innerHTML = '';
    if (!this.state.backlog.length) {
      list.innerHTML = '<div style="color:var(--text-muted);padding:16px 0;">暂无对话记录</div>';
    } else {
      this.state.backlog.forEach((item) => {
        const entry = document.createElement('div');
        entry.className = 'backlog-item';
        const canJump = Number.isInteger(item.idx) && item.idx >= 0 && item.idx < this.script.length;
        if (canJump) {
          entry.classList.add('is-jumpable');
          if (item.idx === this.state.idx) entry.classList.add('is-current');
          entry.title = '点击跳转到此处继续演绎';
          entry.addEventListener('click', () => this.jumpToBacklogNode(item.idx));
        }
        const head = document.createElement('div');
        head.className = 'backlog-head';
        const title = document.createElement('div');
        title.className = 'backlog-speaker';
        title.textContent = item.speaker;
        head.append(title);
        if (canJump) {
          const hint = document.createElement('span');
          hint.className = 'backlog-jump-hint';
          hint.textContent = item.idx === this.state.idx ? '当前位置' : '点击跳转';
          head.append(hint);
        }
        const text = document.createElement('div');
        text.className = 'backlog-text';
        text.textContent = readingText(item.text);
        entry.append(head, text);
        list.append(entry);
      });
    }
    this.openModal('modal-backlog');
    requestAnimationFrame(() => {
      const currentEl = list.querySelector('.backlog-item.is-current');
      if (currentEl) {
        currentEl.scrollIntoView({ block: 'center' });
      } else {
        list.scrollTop = list.scrollHeight;
      }
    });
  }

  jumpToBacklogNode(targetIdx) {
    if (!Number.isInteger(targetIdx) || targetIdx < 0 || targetIdx >= this.script.length) return;
    this.closeAllModals();
    this.autoPlay = false;
    clearTimeout(this.autoTimer);
    const autoBtn = document.getElementById('btn-auto');
    if (autoBtn) { autoBtn.classList.remove('active'); autoBtn.setAttribute('aria-pressed', 'false'); }
    this.setPaused(false);
    this.voice.stop();
    this.audio.stopSFX();
    clearTimeout(this.typeTimer);
    this.typing = false;
    this.$dialogueShell.classList.remove('hidden');
    this.audio.unlock();
    this.renderNode(targetIdx, true);
  }

  openVoiceModal() {
    const bookMotionToggle = document.getElementById('setting-book-motion');
    if (bookMotionToggle) {
      bookMotionToggle.checked = window.BookMotion?.isEnabled?.() ?? true;
      bookMotionToggle.onchange = () => {
        window.BookMotion?.setEnabled?.(bookMotionToggle.checked);
      };
    }
    const dialogueStyleSelect = document.getElementById('setting-dialogue-style');
    if (dialogueStyleSelect) {
      dialogueStyleSelect.value = window.DialogueStyle?.get?.() || 'modern';
      dialogueStyleSelect.onchange = () => {
        window.DialogueStyle?.set?.(dialogueStyleSelect.value);
      };
    }
    const cfg = this.voice.config;
    document.getElementById('voice-mode').value = cfg.mode;
    document.getElementById('voice-lang-policy').value = cfg.languagePolicy || 'native';
    const contToggle = document.getElementById('voice-continue-narration');
    if (contToggle) contToggle.checked = cfg.continueOnNarration !== false;
    document.getElementById('voice-emotion-aware').checked = cfg.emotionAware !== false;
    document.getElementById('voice-fallback-webspeech').checked = !!cfg.fallbackWebSpeech;

    document.getElementById('eleven-api-key').value = cfg.elevenApiKey || '';
    document.getElementById('eleven-model').value = cfg.elevenModelId || 'eleven_v4';
    document.getElementById('eleven-format').value = cfg.elevenOutputFormat || 'mp3_44100_128';
    document.getElementById('eleven-speed').value = cfg.elevenSpeed ?? 1.0;
    document.getElementById('eleven-stability').value = cfg.elevenStability ?? 0.48;
    document.getElementById('eleven-similarity').value = cfg.elevenSimilarity ?? 0.78;
    document.getElementById('eleven-style').value = cfg.elevenStyle ?? 0.22;
    document.getElementById('eleven-speaker-boost').checked = cfg.elevenSpeakerBoost !== false;

    document.getElementById('custom-endpoint').value = cfg.customEndpoint || 'https://api.openai.com/v1/audio/speech';
    document.getElementById('custom-key').value = cfg.customApiKey || '';
    document.getElementById('custom-model').value = cfg.customModel || 'gpt-4o-mini-tts';
    document.getElementById('custom-format').value = cfg.customResponseFormat || 'mp3';
    document.getElementById('custom-speed').value = cfg.customSpeed ?? 1.0;
    document.getElementById('custom-instructions').value = cfg.customInstructions || '';

    // 填充可预生成章节下拉框（仅列出已开放章节）
    const chSelect = document.getElementById('voice-pregen-chapter');
    const statusEl = document.getElementById('voice-pregen-status');
    const barEl = document.getElementById('voice-pregen-bar');
    const btnPregen = document.getElementById('btn-pregen-chapter');
    const btnCancel = document.getElementById('btn-pregen-cancel');
    const btnExport = document.getElementById('btn-export-voice-manifest');
    const btnClear = document.getElementById('btn-clear-chapter-voice');

    const chList = [];
    const seen = new Set();
    for (const n of this.script) {
      if (n?.chapterId && !n.chapterEnd && !n.volumeEnd && !seen.has(n.chapterId)) {
        seen.add(n.chapterId);
        chList.push({ id: n.chapterId, name: n.chapterName || n.chapterId });
      }
    }
    chSelect.innerHTML = chList.map((c) => `<option value="${c.id}">${c.id} · ${c.name}</option>`).join('');
    if (this.currentNode?.chapterId && seen.has(this.currentNode.chapterId)) {
      chSelect.value = this.currentNode.chapterId;
    }

    const getChapterNodes = (chId) => this.script.filter((n) => n && n.chapterId === chId && !n.chapterEnd && !n.volumeEnd);
    const refreshStats = async () => {
      const chId = chSelect.value;
      if (!chId) return;
      try { await this.chapterLoader.ensure(chId); } catch { statusEl.textContent = '章节载入失败，请重新选择后重试。'; return; }
      const st = await this.voice.getChapterCacheStats(chId, getChapterNodes(chId));
      const mb = (st.totalBytes / 1048576).toFixed(2);
      const pct = st.total ? Math.round((st.cached / st.total) * 100) : 0;
      statusEl.textContent = `${chId}：共 ${st.total} 句对话，已绑定/缓存 ${st.cached} 句（${pct}%，本地约 ${mb} MB）。`;
      barEl.style.width = `${pct}%`;
    };
    chSelect.onchange = () => { this.saveVoiceFromForm(); refreshStats(); };
    refreshStats();

    btnPregen.onclick = async () => {
      this.saveVoiceFromForm();
      const chId = chSelect.value;
      btnPregen.disabled = true;
      btnCancel.hidden = false;
      try {
        await this.chapterLoader.ensure(chId);
        const res = await this.voice.pregenerateChapter(chId, getChapterNodes(chId), (p) => {
          const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;
          barEl.style.width = `${pct}%`;
          const errHint = p.lastError ? ` · 最近错误：${p.lastError}` : '';
          statusEl.textContent = `预生成中 ${p.done}/${p.total}（新增 ${p.generated} · 跳过 ${p.skipped} · 失败 ${p.failed}）${errHint}`;
        });
        statusEl.textContent = res.cancelled
          ? `已取消预生成：新增 ${res.generated}，跳过 ${res.skipped}，失败 ${res.failed}。`
          : `完成！新增 ${res.generated}，已存在跳过 ${res.skipped}，失败 ${res.failed}。`;
      } catch (err) {
        statusEl.textContent = `预生成失败：${err.message || err}`;
      } finally {
        btnPregen.disabled = false;
        btnCancel.hidden = true;
      }
    };

    btnCancel.onclick = () => this.voice.cancelBatch();

    btnExport.onclick = async () => {
      this.saveVoiceFromForm();
      const chId = chSelect.value;
      await this.chapterLoader.ensure(chId);
      const manifest = await this.voice.exportChapterManifest(chId, getChapterNodes(chId));
      const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `voice-manifest-${chId}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    };

    btnClear.onclick = async () => {
      const chId = chSelect.value;
      const count = await this.voice.clearChapterCache(chId);
      statusEl.textContent = `已清空 ${chId} 本地缓存（${count} 条）。`;
      refreshStats();
    };

    const grid = document.getElementById('voice-char-grid');
    grid.innerHTML = '';
    const nonHuman = window.VOICE_CAST?.nonHumanSfx || {};
    const speakerEntries = [];
    const seenIds = new Set();
    Object.values(window.CHARACTERS || {}).forEach((ch) => {
      if (!ch?.id || seenIds.has(ch.id) || nonHuman[ch.id]) return;
      seenIds.add(ch.id);
      speakerEntries.push({ id: ch.id, name: ch.name, color: ch.color, role: ch.role || '' });
    });
    Object.entries(window.DIALOGUE_PORTRAITS || {}).forEach(([id, pt]) => {
      if (!id || seenIds.has(id) || nonHuman[id] || id === 'unassigned') return;
      seenIds.add(id);
      speakerEntries.push({ id, name: pt?.name || id, color: pt?.color || '#8b7a62', role: '头像角色' });
    });
    speakerEntries.forEach((ch) => {
      const boundId = cfg.voiceMap[ch.id] || window.VOICE_CAST?.defaultVoices?.[ch.id] || '';
      const langTend = window.VOICE_CAST?.characterLang?.[ch.id] || 'contextual';
      const langTag = langTend === 'zh' ? 'ZH' : langTend === 'en' ? 'EN' : 'NATIVE';
      const zhAlt = window.VOICE_CAST?.sharedZhAlternatives?.[ch.id];
      const card = document.createElement('div');
      card.className = 'voice-char-card';
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span style="font-weight:650;color:var(--oxide);">${ch.name}</span>
          <span style="font-size:10px;padding:1px 6px;border-radius:999px;background:rgba(139,61,38,0.12);color:var(--oxide);">${langTag}</span>
        </div>
        <input class="field-input" data-voice-char="${ch.id}" placeholder="ElevenLabs / OpenAI Voice ID" value="${boundId}">
        <div class="field-hint">${ch.voice?.hint || ''}${zhAlt ? `<br>中文共享备选：<code>${zhAlt.id}</code>（${zhAlt.name}）` : ''}</div>
        <button class="inspector-chip" style="margin-top:6px;display:inline-flex;align-items:center;gap:5px;" data-test-char="${ch.id}"><svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 1.8a.5.5 0 0 1 .76-.43l7 4.2a.5.5 0 0 1 0 .86l-7 4.2a.5.5 0 0 1-.76-.43V1.8z" fill="currentColor"/></svg><span>单次试听</span></button>
      `;
      card.querySelector('[data-test-char]').addEventListener('click', () => {
        this.saveVoiceFromForm();
        this.voice.previewVoice(`你好，我是${ch.name}。欢迎来到密斯卡托尼克大学。`, ch.id).catch((err) => {
          statusEl.textContent = `试听失败：${err.message || err}`;
        });
      });
      grid.appendChild(card);
    });

    document.getElementById('btn-save-voice').onclick = () => {
      this.saveVoiceFromForm();
      this.closeAllModals();
    };
    window.SettingsUI?.syncAll?.();
    this.openModal('modal-voice');
  }

  saveVoiceFromForm() {
    const bookMotionToggle = document.getElementById('setting-book-motion');
    if (bookMotionToggle) {
      window.BookMotion?.setEnabled?.(bookMotionToggle.checked);
    }
    const dialogueStyleSelect = document.getElementById('setting-dialogue-style');
    if (dialogueStyleSelect) {
      window.DialogueStyle?.set?.(dialogueStyleSelect.value);
    }
    const voiceMap = {};
    document.querySelectorAll('[data-voice-char]').forEach((input) => {
      voiceMap[input.dataset.voiceChar] = input.value.trim();
    });
    this.voice.saveConfig({
      mode: document.getElementById('voice-mode').value,
      languagePolicy: document.getElementById('voice-lang-policy').value || 'native',
      continueOnNarration: document.getElementById('voice-continue-narration')?.checked !== false,
      emotionAware: document.getElementById('voice-emotion-aware').checked,
      fallbackWebSpeech: document.getElementById('voice-fallback-webspeech').checked,
      elevenApiKey: document.getElementById('eleven-api-key').value.trim(),
      elevenModelId: document.getElementById('eleven-model').value || 'eleven_v4',
      elevenOutputFormat: document.getElementById('eleven-format').value || 'mp3_44100_128',
      elevenSpeed: Number(document.getElementById('eleven-speed').value || 1.0),
      elevenStability: Number(document.getElementById('eleven-stability').value ?? 0.48),
      elevenSimilarity: Number(document.getElementById('eleven-similarity').value ?? 0.78),
      elevenStyle: Number(document.getElementById('eleven-style').value ?? 0.22),
      elevenSpeakerBoost: document.getElementById('eleven-speaker-boost').checked,
      customEndpoint: document.getElementById('custom-endpoint').value.trim(),
      customApiKey: document.getElementById('custom-key').value.trim(),
      customModel: document.getElementById('custom-model').value.trim() || 'gpt-4o-mini-tts',
      customResponseFormat: document.getElementById('custom-format').value || 'mp3',
      customSpeed: Number(document.getElementById('custom-speed').value || 1.0),
      customInstructions: document.getElementById('custom-instructions').value.trim(),
      voiceMap,
    });
  }

  initInspector() {
    const tabs = document.getElementById('inspector-tabs');
    const emotions = document.getElementById('inspector-emotions');
    const formsEl = document.getElementById('inspector-forms');
    const formsHeading = document.getElementById('inspector-forms-heading');
    const infoName = document.getElementById('inspector-name');
    const infoBio = document.getElementById('inspector-bio');
    const infoTag = document.getElementById('inspector-tag');
    const canvas = document.getElementById('inspector-canvas');
    this.inspectorStage = new window.Live2DStage(canvas);
    this.inspectorChar = 'shao_yang';
    this.inspectorEmotion = 'neutral';
    this.inspectorForm = 'default';

    const syncInspectorRoute = () => {
      const modal = document.getElementById('modal-inspector');
      if (modal && !modal.classList.contains('hidden')) {
        const formPart = this.inspectorForm && this.inspectorForm !== 'default' ? `/${this.inspectorForm}` : '';
        window.VNRouter?.sync(`inspector/${this.inspectorChar}${formPart}`, true);
      }
    };

    const renderForms = () => {
      if (!formsEl) return;
      const ch = window.CHARACTERS[this.inspectorChar];
      const rawEntries = Object.entries(ch?.forms || {});
      const entries = rawEntries.length
        ? rawEntries
        : [['default', { label: '常驻形态', sprite: ch?.sprite }]];
      if (formsHeading) {
        formsHeading.textContent = `全部形态立绘 · ${entries.length} 种`;
      }
      formsEl.innerHTML = '';
      formsEl.hidden = false;
      entries.forEach(([formKey, formMeta]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `inspector-form-card ${formKey === this.inspectorForm ? 'active' : ''}`;
        const thumbSrc = formMeta.sprite || ch.sprite;
        const img = document.createElement('img');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.src = thumbSrc;
        img.alt = formMeta.label || '日常形态';
        img.className = 'inspector-form-thumb';
        const span = document.createElement('span');
        span.textContent = formMeta.label || '日常形态';
        b.append(img, span);
        b.addEventListener('click', () => {
          this.inspectorForm = formKey;
          formsEl.querySelectorAll('.inspector-form-card').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
          refresh();
          syncInspectorRoute();
        });
        formsEl.appendChild(b);
      });
    };

    const refresh = () => {
      const ch = window.CHARACTERS[this.inspectorChar];
      const formMeta = ch?.forms?.[this.inspectorForm];
      this.inspectorStage.handleResize();
      this.inspectorStage.setSceneActors([{
        id: this.inspectorChar,
        x: 0,
        active: true,
        emotion: this.inspectorEmotion,
        form: this.inspectorForm,
      }], this.inspectorChar);
      if (infoName) infoName.textContent = formMeta?.name || ch.name;
      infoTag.textContent = formMeta?.tag || ch.tag;
      infoBio.textContent = formMeta?.bio || ch.bio;
    };

    Object.values(window.CHARACTERS).forEach((ch) => {
      const b = document.createElement('button');
      b.className = `inspector-chip ${ch.id === this.inspectorChar ? 'active' : ''}`;
      b.dataset.char = ch.id;
      b.textContent = ch.name;
      b.addEventListener('click', () => {
        this.inspectorChar = ch.id;
        this.inspectorForm = 'default';
        tabs.querySelectorAll('.inspector-chip').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        renderForms();
        refresh();
        syncInspectorRoute();
      });
      tabs.appendChild(b);
    });

    this.openInspectorRoute = (charId, formKey, fromRoute = true) => {
      if (charId && window.CHARACTERS[charId]) {
        this.inspectorChar = charId;
        const forms = window.CHARACTERS[charId].forms || {};
        this.inspectorForm = (formKey && forms[formKey]) ? formKey : 'default';
        tabs.querySelectorAll('.inspector-chip').forEach((x) => {
          x.classList.toggle('active', x.dataset.char === this.inspectorChar);
        });
        renderForms();
      }
      this.openModal('modal-inspector', fromRoute);
    };

    [
      ['neutral', '平静'],
      ['happy', '微笑'],
      ['mysterious', '神秘'],
      ['uneasy', '不安'],
      ['shock', '震惊'],
      ['angry', '警觉'],
    ].forEach(([emo, label]) => {
      const b = document.createElement('button');
      b.className = `inspector-chip ${emo === 'neutral' ? 'active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', () => {
        this.inspectorEmotion = emo;
        emotions.querySelectorAll('.inspector-chip').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        refresh();
      });
      emotions.appendChild(b);
    });

    document.getElementById('btn-inspector-closeup').onclick = (event) => {
      const zoomed = this.inspectorStage.targetZoom === 1;
      this.inspectorStage.targetZoom = zoomed ? 1.85 : 1;
      event.currentTarget.classList.toggle('active', zoomed);
      event.currentTarget.setAttribute('aria-pressed', String(zoomed));
    };
    document.getElementById('btn-inspector-talk').onclick = () => {
      clearInterval(this.inspectorTalkTimer);
      const id = this.inspectorChar;
      let tick = 0;
      this.inspectorTalkTimer = setInterval(() => {
        if (tick >= 20 || id !== this.inspectorChar || canvas.clientWidth === 0) {
          this.inspectorStage.setSpeaking(id, false, 0);
          clearInterval(this.inspectorTalkTimer);
          return;
        }
        const level = Math.abs(Math.sin(tick++ * 1.24)) * 0.87;
        this.inspectorStage.setSpeaking(id, true, level);
      }, 70);
    };

    this._refreshInspector = () => { renderForms(); refresh(); };
  }

  showEnding(ending) {
    this.voice.stop();
    document.getElementById('ending-title').textContent = ending.title;
    document.getElementById('ending-subtitle').textContent = ending.subtitle;
    document.getElementById('ending-note').textContent = ending.note;
    this.openModal('modal-ending');
  }

  openModal(id, fromRoute = false) {
    this.closeAllModals(true);
    document.getElementById(id).classList.remove('hidden');
    if (id === 'modal-inspector' && this._refreshInspector) {
      if (!fromRoute) {
        const formPart = this.inspectorForm && this.inspectorForm !== 'default' ? `/${this.inspectorForm}` : '';
        window.VNRouter?.sync(`inspector/${this.inspectorChar}${formPart}`);
      }
      setTimeout(() => this._refreshInspector(), 40);
    }
  }

  closeAllModals(silent = false) {
    const wasInspector = !document.getElementById('modal-inspector')?.classList.contains('hidden');
    document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
    if (!silent && wasInspector && !this.$title?.classList.contains('hidden')) {
      window.VNRouter?.sync('bookshelf');
    }
  }
}

window.addEventListener('DOMContentLoaded', async () => {
  // 若用户在全卷文本尚在加载时提前点击书封面，记录目标分卷并给出提示，加载完自动打开沙盘
  let pendingVol = null;
  const earlyClick = (e) => {
    if (window.vnEngine) return;
    const card = e.target.closest?.('.book-card[data-volume]');
    if (!card) return;
    pendingVol = card.dataset.volume;
    const toast = document.getElementById('shelf-toast');
    if (toast) {
      toast.textContent = '正在载入书卷与沙盘资源，请稍候…';
      toast.hidden = false;
    }
  };
  document.addEventListener('click', earlyClick, true);
  try {
    const story = window.StoryCatalog.create();
    window.vnEngine = new VNEngine(story);
    document.removeEventListener('click', earlyClick, true);
    const toast = document.getElementById('shelf-toast');
    if (toast) toast.hidden = true;
    const startBtn = document.getElementById('btn-start');
    if (startBtn) startBtn.disabled = false;
    window.VNRouter?.init();
    if (pendingVol && window.vnEngine.openAtlasRoute) {
      const targetVol = window.NOVEL_VOLUMES?.find((v) => v.id === pendingVol);
      if (targetVol) window.vnEngine.openAtlasRoute(targetVol.id, targetVol.firstChapterId, false, false);
    }
    window.dispatchEvent(new CustomEvent('vn:engine-ready'));
  } catch (error) {
    document.removeEventListener('click', earlyClick, true);
    document.getElementById('story-load-error').hidden = false;
    console.error(error);
  }
});
