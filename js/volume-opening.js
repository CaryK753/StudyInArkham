/**
 * VolumeOpening — 分卷专属剧场开场动画（每卷拥有完全独立的主题视觉、动态画布与 SVG 构图）
 *
 * - 第一卷《欢迎来到密大》：暗红日蚀、反向旋转黄铜星盘、密大尖塔剪影、发光旧印与浮升金尘
 * - 第二卷《调查员初体验》：1920s 阿卡姆斜雨、暖黄街灯晕光、廷达罗斯非欧几何锐角晶裂与暗红调查丝线
 * - 第三至六卷：亦预置各自独立的主题构图（雪夜密道 / 白垩纪时间螺旋 / 碧海深渊 / 新月猫瞳死灵书）
 *
 * 仅在对应大卷第一小节开始时触发；点击画面或按 Esc / Space / Enter 可随时跳过。
 */

const VOL1_SVG = `
  <defs>
    <radialGradient id="op-eclipse" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#050809"/>
      <stop offset="68%" stop-color="#0b0f12"/>
      <stop offset="84%" stop-color="#b84a36"/>
      <stop offset="94%" stop-color="#e5b86e" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#e5b86e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g class="op-ring-outer" transform-origin="600 280">
    <circle cx="600" cy="280" r="210" fill="none" stroke="#d5b68c" stroke-width="1" stroke-dasharray="6 8" opacity="0.5"/>
    <circle cx="600" cy="280" r="184" fill="none" stroke="#d5b68c" stroke-width="0.8" opacity="0.32"/>
    <polygon points="600,72 612,94 588,94" fill="#d5b68c" opacity="0.65"/>
    <polygon points="600,488 612,466 588,466" fill="#d5b68c" opacity="0.65"/>
    <polygon points="392,280 414,268 414,292" fill="#d5b68c" opacity="0.65"/>
    <polygon points="808,280 786,268 786,292" fill="#d5b68c" opacity="0.65"/>
  </g>
  <g class="op-ring-inner" transform-origin="600 280">
    <circle cx="600" cy="280" r="136" fill="none" stroke="#e5c27d" stroke-width="1.2" stroke-dasharray="18 6 2 6" opacity="0.65"/>
    <circle cx="600" cy="280" r="106" fill="none" stroke="#9b4331" stroke-width="1" opacity="0.55"/>
  </g>
  <circle class="op-eclipse-orb" cx="600" cy="280" r="74" fill="url(#op-eclipse)"/>
  <g class="op-elder-sign" stroke="#f0d394" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="600,236 613,274 652,274 620,296 632,334 600,311 568,334 580,296 548,274 587,274"/>
    <path d="M600 262 L600 306 M588 282 Q600 274 612 282"/>
  </g>
  <g class="op-spires" fill="#0b1215" stroke="#d5b68c" stroke-opacity="0.28" stroke-width="1">
    <path d="M240 640 L240 500 L264 468 L288 500 L288 640 Z"/>
    <path d="M312 640 L312 480 L345 436 L378 480 L378 640 Z"/>
    <path d="M402 640 L402 520 L488 520 L488 640 Z"/>
    <path d="M512 640 L512 460 L548 410 L560 426 L600 374 L640 426 L652 410 L688 460 L688 640 Z"/>
    <path d="M712 640 L712 520 L798 520 L798 640 Z"/>
    <path d="M822 640 L822 480 L855 436 L888 480 L888 640 Z"/>
    <path d="M912 640 L912 500 L936 468 L960 500 L960 640 Z"/>
  </g>
`;

const VOL2_SVG = `
  <defs>
    <radialGradient id="op-tindalos-core" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#3cd8be" stop-opacity="0.45"/>
      <stop offset="48%" stop-color="#194e5a" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#070d14" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="op-shard-edge" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8ef3e1"/>
      <stop offset="55%" stop-color="#d8b578"/>
      <stop offset="100%" stop-color="#b64838"/>
    </linearGradient>
  </defs>
  <!-- 暗红调查线索网（以 600,280 严格左右对称） -->
  <g stroke="#a84132" stroke-width="1" opacity="0.48" stroke-dasharray="5 5">
    <line x1="180" y1="120" x2="600" y2="280"/>
    <line x1="1020" y1="120" x2="600" y2="280"/>
    <line x1="210" y1="470" x2="600" y2="280"/>
    <line x1="990" y1="470" x2="600" y2="280"/>
    <circle cx="180" cy="120" r="4" fill="#c95642"/>
    <circle cx="1020" cy="120" r="4" fill="#c95642"/>
    <circle cx="210" cy="470" r="4" fill="#c95642"/>
    <circle cx="990" cy="470" r="4" fill="#c95642"/>
  </g>
  <!-- 廷达罗斯非欧几何锐角折光核心（严格居中于 600,280） -->
  <circle cx="600" cy="280" r="168" fill="url(#op-tindalos-core)"/>
  <g class="op-ring-outer" transform-origin="600 280" fill="none" stroke="url(#op-shard-edge)">
    <polygon points="600,88 766,280 600,472 434,280" stroke-width="1.4" opacity="0.72"/>
    <polygon points="600,124 736,202 736,358 600,436 464,358 464,202" stroke-width="1" stroke-dasharray="10 6" opacity="0.52"/>
  </g>
  <g class="op-ring-inner" transform-origin="600 280" fill="none" stroke="#85e9d6">
    <polygon points="600,158 706,340 494,340" stroke-width="1.5" opacity="0.78"/>
    <polygon points="600,402 706,220 494,220" stroke-width="1.1" opacity="0.48"/>
  </g>
  <!-- 1920s 侦探放大镜刻度与天圣几何内印 -->
  <g class="op-elder-sign" fill="none" stroke="#f0d9a8" stroke-width="1.6" stroke-linecap="round">
    <circle cx="600" cy="280" r="62" opacity="0.88"/>
    <circle cx="600" cy="280" r="40" stroke="#6ee7d2" stroke-dasharray="4 6" opacity="0.8"/>
    <line x1="600" y1="204" x2="600" y2="236"/>
    <line x1="600" y1="324" x2="600" y2="356"/>
    <line x1="524" y1="280" x2="556" y2="280"/>
    <line x1="644" y1="280" x2="676" y2="280"/>
    <path d="M644 324 L692 372" stroke="#d5b68c" stroke-width="3.2" opacity="0.84"/>
  </g>
  <!-- 阿卡姆低地街巷剪影（以 600 居中对称分布） -->
  <g class="op-spires" fill="#080e14" stroke="#8ab7cc" stroke-opacity="0.22" stroke-width="1">
    <path d="M120 640 L120 510 L210 510 L210 470 L320 470 L320 520 L420 520 L420 490 L500 490 L500 640 Z"/>
    <path d="M700 640 L700 490 L780 490 L780 520 L880 520 L880 470 L990 470 L990 510 L1080 510 L1080 640 Z"/>
    <circle cx="368" cy="492" r="5" fill="#f3c677" opacity="0.85"/>
    <circle cx="832" cy="492" r="5" fill="#f3c677" opacity="0.85"/>
  </g>
`;

const VOL3_SVG = `
  <g class="op-ring-outer" transform-origin="600 300" fill="none" stroke="#89d6b2" opacity="0.55">
    <circle cx="600" cy="300" r="205" stroke-width="1" stroke-dasharray="14 8"/>
    <line x1="600" y1="70" x2="600" y2="530" stroke-width="0.8" opacity="0.4"/>
    <line x1="370" y1="300" x2="830" y2="300" stroke-width="0.8" opacity="0.4"/>
  </g>
  <g class="op-elder-sign" fill="none" stroke="#e4f3ea" stroke-width="1.6">
    <polygon points="600,210 678,345 522,345" opacity="0.82"/>
    <circle cx="600" cy="300" r="36" stroke="#c8523f" stroke-width="2"/>
  </g>
`;

const VOL4_SVG = `
  <g class="op-ring-outer" transform-origin="600 300" fill="none" stroke="#f0c168" opacity="0.62">
    <ellipse cx="600" cy="300" rx="220" ry="96" stroke-width="1.2"/>
    <ellipse cx="600" cy="300" rx="220" ry="96" transform="rotate(60 600 300)" stroke-width="1"/>
    <ellipse cx="600" cy="300" rx="220" ry="96" transform="rotate(-60 600 300)" stroke-width="1"/>
  </g>
  <g class="op-elder-sign" fill="none" stroke="#f7dca0" stroke-width="1.8">
    <polygon points="560,230 640,230 600,300 640,370 560,370 600,300"/>
  </g>
`;

const VOL5_SVG = `
  <g class="op-ring-outer" transform-origin="600 300" fill="none" stroke="#8fd0ef" opacity="0.55">
    <circle cx="600" cy="300" r="196" stroke-width="1"/>
    <line x1="220" y1="320" x2="980" y2="320" stroke="#e5c88e" stroke-width="1.2" opacity="0.65"/>
  </g>
  <g class="op-elder-sign" fill="none" stroke="#bce8fa" stroke-width="1.6">
    <path d="M440 352 Q520 326 600 352 T760 352" opacity="0.85"/>
    <path d="M480 382 Q540 362 600 382 T720 382" opacity="0.6"/>
  </g>
`;

const VOL6_SVG = `
  <g class="op-ring-outer" transform-origin="600 300" fill="none" stroke="#d9a1eb" opacity="0.52">
    <circle cx="600" cy="300" r="204" stroke-width="1.1" stroke-dasharray="8 6"/>
    <circle cx="600" cy="300" r="158" stroke-width="0.9"/>
  </g>
  <g class="op-elder-sign" fill="none" stroke="#f2cf88" stroke-width="2">
    <path d="M624 226 A74 74 0 1 0 624 374 A56 56 0 1 1 624 226 Z" fill="#f2cf8822"/>
    <ellipse cx="576" cy="300" rx="14" ry="8" stroke="#f2cf88"/>
    <ellipse cx="624" cy="300" rx="14" ry="8" stroke="#f2cf88"/>
    <line x1="576" y1="293" x2="576" y2="307"/>
    <line x1="624" y1="293" x2="624" y2="307"/>
  </g>
`;

const OPENING_THEMES = {
  vol1: {
    key: 'vol1',
    kicker: 'ACT I · MISKATONIC',
    title: '欢迎来到密大',
    latin: 'EX IGNORANTIA AD SAPIENTIAM',
    glow: ['#192a2e', '#0b1316', '#050809'],
    spark: 'rgba(116, 182, 174,',
    bgm: 'threshold',
    sfx: 'chimes',
    svg: VOL1_SVG,
  },
  vol2: {
    key: 'vol2',
    kicker: 'ACT II · ARKHAM CASE FILE',
    title: '调查员初体验',
    latin: 'ANGULI TEMPORIS · IN TENEBRIS VERITAS',
    glow: ['#162432', '#0b131c', '#04070b'],
    spark: 'rgba(92, 224, 202,',
    bgm: 'noir_investigation',
    sfx: 'rain',
    svg: VOL2_SVG,
  },
  vol3: {
    key: 'vol3',
    kicker: 'ACT III · 007',
    title: '寒假生活007',
    latin: 'SUB TERRA',
    glow: ['#23403d', '#0e201f', '#060907'],
    spark: 'rgba(137, 214, 178,',
    bgm: 'winter_river',
    sfx: 'wind',
    svg: VOL3_SVG,
  },
  vol4: {
    key: 'vol4',
    kicker: 'ACT IV · CRETACEOUS',
    title: '他来自白垩纪',
    latin: 'TEMPUS FUGIT',
    glow: ['#51411c', '#241b10', '#090603'],
    spark: 'rgba(246, 192, 103,',
    bgm: 'cosmic_dread',
    sfx: 'clock',
    svg: VOL4_SVG,
  },
  vol5: {
    key: 'vol5',
    kicker: 'ACT V · SUMMER',
    title: '清凉一夏',
    latin: 'AESTAS',
    glow: ['#165265', '#112934', '#060b11'],
    spark: 'rgba(149, 207, 237,',
    bgm: 'ny_transit',
    sfx: 'wave',
    svg: VOL5_SVG,
  },
  vol6: {
    key: 'vol6',
    kicker: 'ACT VI · NECRONOMICON',
    title: '猫与死灵之书',
    latin: 'IN SOMNIS',
    glow: ['#452553', '#201129', '#070409'],
    spark: 'rgba(222, 157, 235,',
    bgm: 'dark_archive',
    sfx: 'chimes',
    svg: VOL6_SVG,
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
    this.rain = [];
    this.shards = [];
    this.active = false;
    this.theme = OPENING_THEMES.vol1;
  }

  seedParticles() {
    const w = this.$canvas.width;
    const h = this.$canvas.height;
    this.particles = Array.from({ length: 68 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.18 + Math.random() * 0.55),
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.28,
    }));
    // 第二卷专属：1920s 阿卡姆斜雨与廷达罗斯锐角晶棱
    this.rain = Array.from({ length: 95 }, () => ({
      x: Math.random() * (w + 200),
      y: Math.random() * h,
      len: 18 + Math.random() * 34,
      speed: 7 + Math.random() * 7,
      alpha: 0.08 + Math.random() * 0.16,
    }));
    this.shards = Array.from({ length: 14 }, (_, i) => ({
      angle: (i / 14) * Math.PI * 2,
      dist: Math.min(w, h) * (0.16 + (i % 4) * 0.09),
      len: 28 + (i % 3) * 26,
      phase: Math.random() * Math.PI * 2,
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

    // 1) 背景径向氛围幕
    const [c0, c1, c2] = this.theme.glow;
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.42, w * 0.04, w * 0.5, h * 0.5, w * 0.68);
    grad.addColorStop(0, c0);
    grad.addColorStop(0.55, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 2) 分卷专属动态演出层
    if (this.theme.key === 'vol2') {
      // 第二卷《调查员初体验》：斜雨 + 远方暖黄街灯光晕 + 廷达罗斯青绿晶棱裂纹
      const lampL = ctx.createRadialGradient(w * 0.28, h * 0.78, 4, w * 0.28, h * 0.78, w * 0.18);
      lampL.addColorStop(0, 'rgba(240, 186, 98, 0.22)');
      lampL.addColorStop(1, 'rgba(240, 186, 98, 0)');
      ctx.fillStyle = lampL;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(170, 206, 224, 0.2)';
      ctx.lineWidth = 1;
      for (const r of this.rain) {
        r.x -= r.speed * 0.32;
        r.y += r.speed;
        if (r.y > h + 40) { r.y = -40; r.x = Math.random() * (w + 260); }
        ctx.strokeStyle = `rgba(176, 214, 228, ${r.alpha})`;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.len * 0.32, r.y + r.len);
        ctx.stroke();
      }

      // 廷达罗斯锐角几何折光裂隙
      const cx = w * 0.5;
      const cy = h * 0.46;
      for (const s of this.shards) {
        const pulse = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 + s.phase));
        const a = s.angle + Math.sin(t * 0.3 + s.phase) * 0.06;
        const x1 = cx + Math.cos(a) * s.dist;
        const y1 = cy + Math.sin(a) * s.dist * 0.72;
        const x2 = x1 + Math.cos(a + 0.45) * s.len;
        const y2 = y1 + Math.sin(a + 0.45) * s.len;
        ctx.strokeStyle = `rgba(92, 232, 206, ${pulse * 0.65})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    } else if (this.theme.key === 'vol3') {
      // 第三卷：飘落冬雪
      for (const p of this.particles) {
        p.x += Math.sin(t * 1.1 + p.phase) * 0.7;
        p.y += Math.abs(p.vy) * 1.6 + 0.4;
        if (p.y > h + 8) { p.y = -8; p.x = Math.random() * w; }
        ctx.fillStyle = `rgba(224, 242, 236, ${0.3 + 0.45 * Math.sin(t + p.phase)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (this.theme.key === 'vol4') {
      // 第四卷：黄金时间螺旋粒子
      const cx = w * 0.5, cy = h * 0.48;
      for (const p of this.particles) {
        const ang = t * 0.45 + p.phase;
        const rad = ((p.x + p.y) % Math.min(w, h) * 0.45);
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad * 0.58;
        ctx.fillStyle = `rgba(246, 198, 108, ${0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + p.phase))})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // 第一卷（及默认）：浮升金尘与深渊微光粒子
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
    }

    this.rafId = requestAnimationFrame((ts) => this.drawFrame(ts));
  }

  play(volumeKey = 'vol1', audio = null) {
    if (!this.$root) return Promise.resolve();
    this.stop();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.active = true;
    this.theme = OPENING_THEMES[volumeKey] || OPENING_THEMES.vol1;
    this.$root.dataset.volume = this.theme.key;
    this.$root.classList.remove('fading-out');
    this.$root.hidden = false;
    this.resize();

    // 注入该卷专属 SVG 构图并重启动画
    const svg = this.$root.querySelector('.opening-svg');
    if (svg) {
      svg.innerHTML = this.theme.svg;
      const clone = svg.cloneNode(true);
      svg.replaceWith(clone);
    }

    // 更新本卷剧场开场文案并重启动画
    const kEl = this.$root.querySelector('.op-act-num');
    const tEl = this.$root.querySelector('.op-act-title');
    const lEl = this.$root.querySelector('.op-act-latin');
    if (kEl) kEl.textContent = this.theme.kicker;
    if (tEl) tEl.textContent = this.theme.title;
    if (lEl) lEl.textContent = this.theme.latin;
    const titleWrap = this.$root.querySelector('.op-title-wrap');
    if (titleWrap) { const clone = titleWrap.cloneNode(true); titleWrap.replaceWith(clone); }

    if (audio) {
      if (this.theme.bgm) audio.playBGM(this.theme.bgm);
      if (this.theme.sfx) audio.playSFX(this.theme.sfx);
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
