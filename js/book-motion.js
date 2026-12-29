// 书架与沙盘之间的实体书翻页与画卷展开/收回过场。作者：wwj
(() => {
  const POEMS = [
    {
      title: 'A Folded World',
      lines: [
        'Where quiet rivers learn the night,',
        'And distant windows gather light,',
        'A folded road, a whispered name,',
        'Awake beneath a candle flame.',
      ],
    },
    {
      title: 'Beyond the Ink',
      lines: [
        'Beyond the ink, beyond the shore,',
        'The sleeping hills become a door.',
        'Turn softly, let the shadows part;',
        'The world unfolds inside the heart.',
      ],
    },
    {
      title: 'Beneath the Elm',
      lines: [
        'Beneath the elm, where lanterns sleep,',
        'Old maps remember vows they keep;',
        'One page of dust, one silver key,',
        'And Arkham wakes beside the sea.',
      ],
    },
  ];

  // assets/sfx/page.wav: 前 ~0.10s 近似静音，0.45/0.70/0.95s 为三段翻页声峰
  const PAGE_LEAD_TRIM_S = 0.10;
  const PAGE_TAIL_TRIM_S = 0.06;

  function buildVerse(poem, extraClass = '') {
    const verse = document.createElement('div');
    verse.className = `book-verse${extraClass ? ' ' + extraClass : ''}`;
    const ornamentTop = document.createElement('div');
    ornamentTop.className = 'book-verse-ornament';
    ornamentTop.setAttribute('aria-hidden', 'true');
    ornamentTop.textContent = '❦';
    const title = document.createElement('span');
    title.className = 'book-verse-title';
    title.textContent = poem.title;
    verse.append(ornamentTop, title);
    const body = document.createElement('div');
    body.className = 'book-verse-lines';
    for (const line of poem.lines) {
      const row = document.createElement('p');
      row.textContent = line;
      body.append(row);
    }
    const rule = document.createElement('div');
    rule.className = 'book-verse-rule';
    rule.setAttribute('aria-hidden', 'true');
    verse.append(body, rule);
    return verse;
  }

  const BOOK_MOTION_KEY = 'arkham.vn.bookMotion';

  class BookMotion {
    static isEnabled() {
      try { return localStorage.getItem(BOOK_MOTION_KEY) !== '0'; } catch { return true; }
    }

    static setEnabled(enabled) {
      try { localStorage.setItem(BOOK_MOTION_KEY, enabled ? '1' : '0'); } catch {}
    }

    constructor(audio) {
      this.audio = audio;
      this.busy = false;
      this.revealing = false;
      this.skipped = false;
      this.animations = [];
      this.pageSound = null;

      this.root = document.createElement('div');
      this.root.id = 'book-motion';
      this.root.hidden = true;
      this.root.setAttribute('role', 'status');
      this.root.innerHTML = `
        <div class="book-motion-backdrop"></div>
        <div class="book-motion-stage">
          <div class="book-object">
            <div class="book-edge-left" aria-hidden="true"></div>
            <div class="book-edge-right" aria-hidden="true"></div>
            <div class="book-paper book-paper-left"></div>
            <div class="book-paper book-paper-right"></div>
            <div class="book-leaf leaf-three"></div>
            <div class="book-leaf leaf-two"></div>
            <div class="book-leaf leaf-one"></div>
            <div class="book-cover">
              <div class="book-cover-back"></div>
              <div class="book-cover-front"></div>
            </div>
            <div class="book-spine-shadow" aria-hidden="true"></div>
            <div class="book-spine" aria-hidden="true"></div>
            <div class="book-spread-portal" aria-hidden="true">
              <img alt="" />
              <div class="book-spread-vignette"></div>
            </div>
          </div>
        </div>
        <div class="book-map-portal" aria-hidden="true">
          <img alt="沙盘在书页中展开" />
          <div class="book-portal-glow"></div>
        </div>
        <button type="button" class="book-motion-skip">跳过</button>
      `;

      // 确保每一面纸张都有花体英文诗，绝无空白页
      const leftBase = this.root.querySelector('.book-paper-left');
      const rightBase = this.root.querySelector('.book-paper-right');
      const coverBack = this.root.querySelector('.book-cover-back');
      coverBack.append(buildVerse(POEMS[2]));
      leftBase.append(buildVerse(POEMS[0]));
      rightBase.append(buildVerse(POEMS[1]));

      // DOM 中顺序：leaf-three(底), leaf-two(中), leaf-one(顶)
      // 每页使用独立不透明正反两面（背面先于正面入 DOM），彻底避免透字与 Z-fighting
      const leafPoems = [
        [POEMS[0], POEMS[2]], // leaf-three (底)
        [POEMS[2], POEMS[1]], // leaf-two   (中)
        [POEMS[1], POEMS[0]], // leaf-one   (顶)
      ];
      const leafZOffsets = [-1.4, 0, 1.4]; // 对应 leaf-three(底), leaf-two(中), leaf-one(顶)
      this.root.querySelectorAll('.book-leaf').forEach((leaf, idx) => {
        const [frontPoem, backPoem] = leafPoems[idx];
        leaf.dataset.z = String(leafZOffsets[idx]);
        const backFace = document.createElement('div');
        backFace.className = 'book-leaf-face book-leaf-back';
        backFace.append(buildVerse(backPoem));
        const frontFace = document.createElement('div');
        frontFace.className = 'book-leaf-face book-leaf-front';
        frontFace.append(buildVerse(frontPoem));
        leaf.append(backFace, frontFace);
      });

      this.$backdrop = this.root.querySelector('.book-motion-backdrop');
      this.$stage = this.root.querySelector('.book-motion-stage');
      this.$object = this.root.querySelector('.book-object');
      this.$cover = this.root.querySelector('.book-cover');
      this.$leftPaper = this.root.querySelector('.book-paper-left');
      this.$edgeLeft = this.root.querySelector('.book-edge-left');
      this.$spineShadow = this.root.querySelector('.book-spine-shadow');
      this.$leaves = [...this.root.querySelectorAll('.book-leaf')];
      this.$spreadPortal = this.root.querySelector('.book-spread-portal');
      this.$spreadImg = this.$spreadPortal.querySelector('img');
      this.$portal = this.root.querySelector('.book-map-portal');
      this.$portalImg = this.$portal.querySelector('img');
      this.$portalGlow = this.$portal.querySelector('.book-portal-glow');
      this.$skip = this.root.querySelector('.book-motion-skip');
      this.mapCapture = new window.BookMapCapture(this);

      document.body.append(this.root);
      this.root.addEventListener('click', () => this.skip());
      document.addEventListener('keydown', (e) => {
        if (!this.busy) return;
        e.stopImmediatePropagation();
        if (['Escape', 'Enter', ' '].includes(e.key)) {
          e.preventDefault();
          this.skip();
        } else if (e.key === 'Tab') {
          e.preventDefault();
          this.$skip.focus();
        }
      }, true);
    }

    openFromShelf(engine, volume, fromRoute, reveal) {
      if (!BookMotion.isEnabled() || fromRoute || this.revealing || engine.$title.classList.contains('hidden')) return false;
      if (!this.busy) this.play('open', volume, reveal);
      return true;
    }

    closeFromMap(engine, fromRoute) {
      if (!BookMotion.isEnabled() || this.revealing || !engine.atlas?.isOpen) return false;
      const volume = window.NOVEL_VOLUMES.find((v) => v.id === engine.atlas.volumeId);
      if (!this.busy) this.play('close', volume, () => engine.returnToBookshelf(fromRoute));
      return true;
    }

    skip() {
      this.skipped = true;
      this.stopSound();
      for (const animation of this.animations) {
        try { animation.finish(); } catch {}
      }
    }

    animate(element, frames, options) {
      const animation = element.animate(frames, { fill: 'both', ...options });
      this.animations.push(animation);
      if (this.skipped) animation.finish();
      return animation.finished.catch(() => {});
    }

    stopSound() {
      if (!this.pageSound) return;
      try { this.pageSound.stop(); } catch {}
      this.pageSound = null;
    }

    async prepareSound() {
      this.audio.unlock();
      try {
        return await this.audio.getBuffer(this.audio.resolveSrc('assets/sfx/page.wav'), 'assets/sfx/page.wav');
      } catch {
        return null;
      }
    }

    sound(buffer, targetMs, volume = 0.36) {
      if (this.skipped || this.audio.effectsMuted) return;
      this.stopSound();
      if (buffer && this.audio.ctx?.state === 'running') {
        const startOffset = Math.min(PAGE_LEAD_TRIM_S, Math.max(0, buffer.duration * 0.2));
        const activeDur = Math.max(0.25, buffer.duration - startOffset - PAGE_TAIL_TRIM_S);
        const rate = Math.max(0.78, Math.min(1.32, activeDur / (targetMs / 1000)));
        const source = this.audio.ctx.createBufferSource();
        const gain = this.audio.ctx.createGain();
        source.buffer = buffer;
        source.playbackRate.value = rate;
        const now = this.audio.ctx.currentTime;
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.04);
        gain.gain.setValueAtTime(volume, Math.max(now + 0.06, now + activeDur / rate - 0.14));
        gain.gain.linearRampToValueAtTime(0.0001, now + activeDur / rate);
        source.connect(gain);
        gain.connect(this.audio.ctx.destination);
        source.onended = () => {
          source.disconnect();
          gain.disconnect();
          if (this.pageSound === source) this.pageSound = null;
        };
        this.pageSound = source;
        source.start(now, startOffset, activeDur);
      } else {
        this.audio.playSFX('page', { preferWebAudio: true, keepOnStop: true });
      }
    }

    async captureMap() {
      return this.mapCapture.capture();
    }

    // 计算当前视口下“摊开书页内框”相对于全屏的缩放与位移参数
    computeSpreadTransform() {
      const rect = this.$object.getBoundingClientRect();
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      // 保留约 5% 书页留白，让沙盘画卷落在两页书边框之内
      const padX = rect.width * 0.045;
      const padY = rect.height * 0.055;
      const targetW = Math.max(40, rect.width - padX * 2);
      const targetH = Math.max(40, rect.height - padY * 2);
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const scale = Math.max(targetW / vw, targetH / vh);
      const tx = cx - vw / 2;
      const ty = cy - vh / 2;
      const clipX = Math.max(0, (vw * scale - targetW) / (2 * scale));
      const clipY = Math.max(0, (vh * scale - targetH) / (2 * scale));
      return {
        transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`,
        clipPath: `inset(${clipY.toFixed(1)}px ${clipX.toFixed(1)}px ${clipY.toFixed(1)}px ${clipX.toFixed(1)}px round 10px)`,
      };
    }

    async preloadCover(url) {
      try {
        const img = new Image();
        img.src = url;
        if (img.complete && img.naturalWidth > 0) return;
        await Promise.race([
          (img.decode ? img.decode() : new Promise((res) => { img.onload = res; img.onerror = res; })),
          new Promise((res) => setTimeout(res, 160)),
        ]);
      } catch {}
    }

    resetVisualState() {
      for (const animation of this.animations) animation.cancel();
      this.animations = [];
      this.mapCapture.release();
      delete this.root.dataset.closed;
      this.$spreadPortal.style.opacity = '';
      this.$portal.style.opacity = '';
      this.$portal.style.transform = '';
      this.$portal.style.clipPath = '';
      this.$portal.style.filter = '';
      this.$portalGlow.style.opacity = '';
      this.$stage.style.opacity = '';
      this.$stage.style.transform = '';
      this.$backdrop.style.opacity = '';
      this.$object.style.transform = '';
      this.$cover.style.transform = '';
      this.$leftPaper.style.opacity = '';
      this.$edgeLeft.style.opacity = '';
      this.$spineShadow.style.opacity = '';
      for (const leaf of this.$leaves) leaf.style.transform = '';
      this.root.style.opacity = '';
    }

    waitFrame() {
      return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }

    async play(mode, volume, reveal) {
      if (this.busy) return;
      this.busy = true;
      this.skipped = false;
      this.animations = [];
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const opening = mode === 'open';
      const turnMs = 1120;
      const travelMs = 820;

      this.root.dataset.mode = mode;
      this.root.dataset.phase = 'preparing';
      this.root.setAttribute('aria-label', opening ? '正在翻开书页' : '正在合上书本');
      const coverUrl = new URL(volume?.cover || 'assets/volume-one.webp', document.baseURI).href;
      this.root.style.setProperty('--book-cover', `url("${coverUrl}")`);

      let swapped = false;
      const swap = () => {
        if (swapped) return;
        swapped = true;
        this.revealing = true;
        try { reveal(); } finally { this.revealing = false; }
      };

      try {
        const [buffer] = await Promise.all([
          this.prepareSound(),
          this.preloadCover(coverUrl),
        ]);
        let hasMap = false;
        if (!opening) hasMap = await this.captureMap();

        // 设置初始帧，避免闪烁
        this.$spreadPortal.style.opacity = '0';
        this.$portal.style.opacity = opening ? '0' : (hasMap ? '1' : '0');
        this.$portalGlow.style.opacity = '0';
        if (opening) this.root.dataset.closed = '1';
        else delete this.root.dataset.closed;
        this.root.hidden = false;
        this.$skip.focus({ preventScroll: true });

        if (reduced) {
          this.sound(buffer, 900, 0.3);
          await this.animate(this.root, [{ opacity: 0 }, { opacity: 1 }], { duration: 100 });
          swap();
          await this.animate(this.root, [{ opacity: 1 }, { opacity: 0 }], { duration: 120 });
          return;
        }

        const TURN_EASE = 'cubic-bezier(.38,.04,.22,1)';

        if (opening) {
          // 1. 书本从书架稳稳浮现（封面居中，内页在合书态严格隐藏不透字）
          this.$backdrop.style.opacity = '0';
          this.$stage.style.opacity = '0';
          await Promise.all([
            this.animate(this.$backdrop, [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' }),
            this.animate(this.$stage, [
              { opacity: 0, transform: 'scale(0.90) translateY(18px)' },
              { opacity: 1, transform: 'scale(1) translateY(0)' },
            ], { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)' }),
          ]);

          // 幕后提前加载/切换沙盘并预抓快照，避免展开阶段掉帧
          swap();
          hasMap = await this.captureMap();

          // 2. 翻开封面与三张带花体英文诗的书页（统一缓动 + 物理 Z 分层，严格不穿模）
          delete this.root.dataset.closed;
          this.root.dataset.phase = 'turning';
          this.sound(buffer, turnMs, 0.38);

          const openJobs = [
            this.animate(this.$object, [
              { transform: 'translateX(-25%)' },
              { transform: 'translateX(0%)' },
            ], { duration: Math.round(turnMs * 0.48), delay: 30, easing: 'cubic-bezier(.32,.04,.22,1)' }),
            this.animate(this.$cover, [
              { transform: 'rotateY(0deg) translateZ(3px)' },
              { transform: 'rotateY(-180deg) translateZ(3px)' },
            ], { duration: Math.round(turnMs * 0.54), easing: TURN_EASE }),
            this.animate(this.$leftPaper, [
              { opacity: 0 },
              { opacity: 1 },
            ], { duration: Math.round(turnMs * 0.24), delay: Math.round(turnMs * 0.24), easing: 'ease-out' }),
            this.animate(this.$edgeLeft, [
              { opacity: 0 },
              { opacity: 1 },
            ], { duration: Math.round(turnMs * 0.24), delay: Math.round(turnMs * 0.24), easing: 'ease-out' }),
            this.animate(this.$spineShadow, [
              { opacity: 0 },
              { opacity: 1 },
            ], { duration: Math.round(turnMs * 0.40), delay: Math.round(turnMs * 0.46), easing: 'ease-out' }),
          ];

          // DOM 中顺序是 leaf-three(底), leaf-two(中), leaf-one(顶)，翻开顺序为 顶→中→底
          // 封面与三张书页采用相同单调缓动且严格错峰，确保任意时刻封面领先、绝不相互超越穿模
          const orderedOpenLeaves = [...this.$leaves].reverse();
          orderedOpenLeaves.forEach((leaf, i) => {
            const z = leaf.dataset.z || '0';
            openJobs.push(this.animate(leaf, [
              { transform: `rotateY(0deg) translateZ(${z}px)` },
              { transform: `rotateY(-180deg) translateZ(${z}px)` },
            ], {
              duration: Math.round(turnMs * 0.52),
              delay: Math.round(turnMs * (0.13 + i * 0.12)),
              easing: TURN_EASE,
            }));
          });

          // 最后一页落下时，沙盘画卷在双页英文诗之上柔和显影，无死停顿
          if (hasMap) {
            openJobs.push(this.animate(this.$spreadPortal, [
              { opacity: 0 },
              { opacity: 1 },
            ], {
              duration: 360,
              delay: Math.round(turnMs * 0.72),
              easing: 'cubic-bezier(.22,1,.36,1)',
            }));
          }

          await Promise.all(openJobs);
          await this.waitFrame();

          // 3. 摊开的书页无缝展开为全屏沙盘
          this.root.dataset.phase = 'unfolding-map';
          if (hasMap) {
            const spread = this.computeSpreadTransform();
            const full = {
              transform: 'translate(0px, 0px) scale(1)',
              clipPath: 'inset(0px 0px 0px 0px round 0px)',
            };
            this.$portal.style.transform = spread.transform;
            this.$portal.style.clipPath = spread.clipPath;
            this.$portal.style.opacity = '1';

            this.$spreadPortal.style.opacity = '0';

            await Promise.all([
              this.animate(this.$portal, [
                { transform: spread.transform, clipPath: spread.clipPath },
                { transform: full.transform, clipPath: full.clipPath },
              ], { duration: travelMs, easing: 'cubic-bezier(.32,.02,.18,1)' }),
              this.animate(this.$portalGlow, [
                { opacity: 0.9 },
                { opacity: 0 },
              ], { duration: Math.round(travelMs * 0.72), easing: 'ease-out' }),
              this.animate(this.$stage, [
                { transform: 'scale(1)', opacity: 1 },
                { transform: 'scale(1.52)', opacity: 0 },
              ], { duration: travelMs, easing: 'cubic-bezier(.38,.02,.2,1)' }),
              this.animate(this.$backdrop, [
                { opacity: 1 },
                { opacity: 0 },
              ], { duration: Math.round(travelMs * 0.76), delay: Math.round(travelMs * 0.24), easing: 'ease-out' }),
            ]);

            this.root.dataset.phase = 'revealed';
            await this.animate(this.root, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-out' });
          } else {
            this.root.dataset.phase = 'revealed';
            await this.animate(this.root, [{ opacity: 1 }, { opacity: 0 }], { duration: 360, easing: 'ease-out' });
          }
        } else {
          // 退出沙盘：先以实时快照接管全屏，再收回书页，最后翻回合上
          this.root.dataset.phase = 'gathering-map';
          this.$object.style.transform = 'translateX(0%)';
          this.$cover.style.transform = 'rotateY(-180deg) translateZ(3px)';
          this.$leftPaper.style.opacity = '1';
          this.$edgeLeft.style.opacity = '1';
          this.$spineShadow.style.opacity = '1';
          for (const leaf of this.$leaves) {
            const z = leaf.dataset.z || '0';
            leaf.style.transform = `rotateY(-180deg) translateZ(${z}px)`;
          }
          await this.waitFrame();

          const spread = this.computeSpreadTransform();
          const full = {
            transform: 'translate(0px, 0px) scale(1)',
            clipPath: 'inset(0px 0px 0px 0px round 0px)',
          };

          if (hasMap) {
            this.$portal.style.transform = full.transform;
            this.$portal.style.clipPath = full.clipPath;
            this.$portal.style.opacity = '1';
            this.$backdrop.style.opacity = '0';
            this.$stage.style.opacity = '0';

            await Promise.all([
              this.animate(this.$portal, [
                { transform: full.transform, clipPath: full.clipPath },
                { transform: spread.transform, clipPath: spread.clipPath },
              ], { duration: travelMs, easing: 'cubic-bezier(.26,.02,.2,1)' }),
              this.animate(this.$portalGlow, [
                { opacity: 0 },
                { opacity: 0.85 },
              ], { duration: Math.round(travelMs * 0.65), delay: Math.round(travelMs * 0.25), easing: 'ease-out' }),
              this.animate(this.$stage, [
                { transform: 'scale(1.48)', opacity: 0 },
                { transform: 'scale(1)', opacity: 1 },
              ], { duration: travelMs, easing: 'cubic-bezier(.22,1,.36,1)' }),
              this.animate(this.$backdrop, [
                { opacity: 0 },
                { opacity: 1 },
              ], { duration: Math.round(travelMs * 0.55), easing: 'ease-out' }),
            ]);

            // 沙盘画卷柔和淡入为两页花体英文诗
            this.$spreadPortal.style.opacity = '0.96';
            this.$portal.style.opacity = '0';
            await this.animate(this.$spreadPortal, [
              { opacity: 0.96 },
              { opacity: 0 },
            ], { duration: 280, easing: 'ease-in-out' });
          } else {
            await Promise.all([
              this.animate(this.$backdrop, [{ opacity: 0 }, { opacity: 1 }], { duration: 260 }),
              this.animate(this.$stage, [{ opacity: 0, transform: 'scale(1.12)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300 }),
            ]);
          }

          // 幕后切换回书架（被不透明 backdrop 完全遮挡）
          swap();

          // 书页依次翻回合上 + 封面合拢，对齐 page.wav
          this.root.dataset.phase = 'turning';
          this.sound(buffer, turnMs, 0.36);

          const closeJobs = [
            this.animate(this.$spineShadow, [
              { opacity: 1 },
              { opacity: 0 },
            ], { duration: Math.round(turnMs * 0.34), easing: 'ease-out' }),
            this.animate(this.$leftPaper, [
              { opacity: 1 },
              { opacity: 0 },
            ], { duration: Math.round(turnMs * 0.20), delay: Math.round(turnMs * 0.48), easing: 'ease-in' }),
            this.animate(this.$edgeLeft, [
              { opacity: 1 },
              { opacity: 0 },
            ], { duration: Math.round(turnMs * 0.20), delay: Math.round(turnMs * 0.48), easing: 'ease-in' }),
            this.animate(this.$cover, [
              { transform: 'rotateY(-180deg) translateZ(3px)' },
              { transform: 'rotateY(0deg) translateZ(3px)' },
            ], { duration: Math.round(turnMs * 0.56), delay: Math.round(turnMs * 0.38), easing: TURN_EASE }),
            this.animate(this.$object, [
              { transform: 'translateX(0%)' },
              { transform: 'translateX(-25%)' },
            ], { duration: Math.round(turnMs * 0.44), delay: Math.round(turnMs * 0.52), easing: 'cubic-bezier(.32,.04,.22,1)' }),
          ];

          // 合书顺序：底(leaf-three) → 中(leaf-two) → 顶(leaf-one)，封面最后合拢，严格不穿模
          this.$leaves.forEach((leaf, i) => {
            const z = leaf.dataset.z || '0';
            closeJobs.push(this.animate(leaf, [
              { transform: `rotateY(-180deg) translateZ(${z}px)` },
              { transform: `rotateY(0deg) translateZ(${z}px)` },
            ], {
              duration: Math.round(turnMs * 0.50),
              delay: Math.round(turnMs * (i * 0.12)),
              easing: TURN_EASE,
            }));
          });

          await Promise.all(closeJobs);

          // 封面合拢后锁定合书态（隐藏内页防透字）再柔和淡出回到书架
          this.root.dataset.closed = '1';
          this.root.dataset.phase = 'revealed';
          await Promise.all([
            this.animate(this.$stage, [
              { opacity: 1, transform: 'scale(1)' },
              { opacity: 0, transform: 'scale(0.92) translateY(10px)' },
            ], { duration: 260, easing: 'ease-in' }),
            this.animate(this.$backdrop, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-in' }),
          ]);
        }
      } catch (error) {
        console.warn('[BookMotion]', error);
      } finally {
        try { swap(); } finally {
          this.stopSound();
          this.resetVisualState();
          this.root.hidden = true;
          this.busy = false;
          if (!opening) {
            document.querySelector(`.book-card[data-volume="${volume?.id}"]`)?.focus({ preventScroll: true });
          } else {
            document.querySelector('.atlas-chapter-btn.active')?.focus({ preventScroll: true });
          }
        }
      }
    }
  }

  window.BookMotion = BookMotion;
})();
