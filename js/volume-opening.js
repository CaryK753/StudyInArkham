/**
 * VolumeOpening — 第一卷专属剧场开场动画（仅在第一卷第一个小章节 1.1 开始时播放）
 *
 * 包含暗红日蚀、反向旋转黄铜星盘、上升的密大尖塔剪影、发光旧印星纹与浮动金尘粒子。
 * 点击画面或按 Esc/Space 可随时跳过。
 */
const OPENING_THEMES = {
  vol3: { kicker:'ACT III · 007', title:'寒假生活007', latin:'SUB TERRA',
    glow:['#23403d','#0e201f','#060907'], spark:'rgba(137,214,178,' },
  vol4: { kicker:'ACT IV · CRETACEOUS', title:'他来自白垩纪', latin:'TEMPUS FUGIT',
    glow:['#51411c','#241b10','#090603'], spark:'rgba(246,192,103,' },
  vol5: { kicker:'ACT V · SUMMER', title:'清凉一夏', latin:'AESTAS',
    glow:['#165265','#112934','#060b11'], spark:'rgba(149,207,237,' },
  vol6: { kicker:'ACT VI · NECRONOMICON', title:'猫与死灵之书', latin:'IN SOMNIS',
    glow:['#452553','#201129','#070409'], spark:'rgba(222,157,235,' },
  vol1: {
    kicker: 'ACT I · MISKATONIC',
    title: '欢迎来到密大',
    latin: 'EX IGNORANTIA AD SAPIENTIAM',
    glow: ['#192a2e', '#0b1316', '#050809'],
    spark: 'rgba(116, 182, 174,',
  },
  vol2: {
    kicker: 'ACT II · INVESTIGATOR',
    title: '调查员初体验',
    latin: 'IN TENEBRIS VERITAS',
    glow: ['#142230', '#0a1118', '#040609'],
    spark: 'rgba(130, 176, 212,',
  },
};

class VolumeOpening {
  constructor() {
    this.$root = document.getElementById('volume-opening');
    this.$canvas = document.getElementById('opening-canvas');
    this.ctx = this.$canvas?.getContext('2d') || null;
    this.rafId = null;
    this.timer = null;
    this.resolver = null;
    this.particles = [];
    this.active = false;
    this.theme = OPENING_THEMES.vol1;
  }

  seedParticles() {
    const w = this.$canvas.width;
    const h = this.$canvas.height;
    this.particles = Array.from({ length: 64 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.18 + Math.random() * 0.55),
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.28,
    }));
  }

  resize() {
    if (!this.$canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.$canvas.width = Math.round(window.innerWidth * dpr);
    this.$canvas.height = Math.round(window.innerHeight * dpr);
    this.seedParticles();
  }

  drawFrame(now) {
    if (!this.active || !this.ctx) return;
    const ctx = this.ctx;
    const w = this.$canvas.width;
    const h = this.$canvas.height;
    const t = now / 1000;

    // 深青/雨夜幕渐变
    const [c0, c1, c2] = this.theme.glow;
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.42, w * 0.04, w * 0.5, h * 0.5, w * 0.68);
    grad.addColorStop(0, c0);
    grad.addColorStop(0.55, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 浮升金尘与深渊微光粒子
    for (const p of this.particles) {
      p.x += p.vx + Math.sin(t * 0.9 + p.phase) * 0.25;
      p.y += p.vy;
      if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
      if (p.x < -8) p.x = w + 8;
      if (p.x > w + 8) p.x = -8;
      const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.phase));
      ctx.fillStyle = p.gold ? `rgba(229, 194, 125, ${alpha})` : `${this.theme.spark} ${alpha * 0.78})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    this.rafId = requestAnimationFrame((ts) => this.drawFrame(ts));
  }

  play(volumeKey = 'vol1', audio = null) {
    if (!this.$root) return Promise.resolve();
    this.stop();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.active = true;
    this.$root.classList.remove('fading-out');
    this.$root.hidden = false;
    this.resize();

    this.theme = OPENING_THEMES[volumeKey] || OPENING_THEMES.vol1;
    // 更新本卷剧场开场文案
    const kEl = this.$root.querySelector('.op-act-num');
    const tEl = this.$root.querySelector('.op-act-title');
    const lEl = this.$root.querySelector('.op-act-latin');
    if (kEl) kEl.textContent = this.theme.kicker;
    if (tEl) tEl.textContent = this.theme.title;
    if (lEl) lEl.textContent = this.theme.latin;

    // 重置 SVG 动画以便每次进入卷首小节都能完整播放
    const svg = this.$root.querySelector('.opening-svg');
    const titleWrap = this.$root.querySelector('.op-title-wrap');
    if (svg) { const clone = svg.cloneNode(true); svg.replaceWith(clone); }
    if (titleWrap) { const clone = titleWrap.cloneNode(true); titleWrap.replaceWith(clone); }

    if (audio) {
      audio.playSFX('chimes');
    }

    this.rafId = requestAnimationFrame((ts) => this.drawFrame(ts));

    return new Promise((resolve) => {
      this.resolver = resolve;
      const finish = () => {
        if (!this.active) return;
        clearTimeout(this.timer);
        this.$root.classList.add('fading-out');
        setTimeout(() => {
          this.stop();
          resolve();
        }, reduced ? 40 : 620);
      };

      const onKey = (e) => {
        if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          finish();
        }
      };
      this._cleanupKey = () => window.removeEventListener('keydown', onKey);
      window.addEventListener('keydown', onKey);
      this.$root.onclick = finish;
      this.timer = setTimeout(finish, reduced ? 400 : 5400);
    });
  }

  stop() {
    this.active = false;
    clearTimeout(this.timer);
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    if (this._cleanupKey) { this._cleanupKey(); this._cleanupKey = null; }
    if (this.$root) {
      this.$root.onclick = null;
      this.$root.hidden = true;
      this.$root.classList.remove('fading-out');
    }
  }
}

window.VolumeOpening = VolumeOpening;
