/**
 * 光影与全屏特效控制（始终独立于透明道具与人物绘制）：
 * - 支持持续区间动画 `node.effectSpan = { id, effect }`：从起始页 x 持续运行到结束页 y，不随对白打字或换人反复刷新。
 * - 支持一次性大范围爆发特效（震动/强闪/裂隙/咒诵）冷却节流，避免在连续对白内高频抖动影响观感。
 */
const BURST_COOLDOWN = 6;
const BURST_EFFECTS = new Set(['quake', 'shock', 'rift', 'flash', 'chant']);
const SHAKE_EFFECTS = new Set(['quake', 'shock', 'rift', 'shockwave']);

class SceneEffects {
  constructor(stage) {
    this.stage = stage;
    this.layer = document.getElementById('scene-fx');
    this.key = '';
    this.activeSpanId = '';
    this.spanAnim = null;
    this.lastBurstIdx = new Map();
    this.lastShakeIdx = -999;
    this.lastChapterId = '';
  }

  reset() {
    this.pulse?.cancel();
    this.pulse = null;
    this.spanAnim?.cancel();
    this.spanAnim = null;
    this.accent?.cancel();
    this.accent = null;
    this.key = '';
    this.activeSpanId = '';
    this.lastBurstIdx.clear();
    this.lastShakeIdx = -999;
    this.lastChapterId = '';
    this.stage.dataset.effect = '';
    this.stage.classList.remove('speaker-focus', 'has-effect-span');
  }

  show(node = {}, pageIdx = 0) {
    if (node.chapterId && node.chapterId !== this.lastChapterId) {
      this.lastChapterId = node.chapterId;
      this.lastBurstIdx.clear();
      this.lastShakeIdx = -999;
    }
    this.accent?.cancel();
    this.accent = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frame = node.cutaway;
    if (['chalk-light','iris-light','copper-pass'].includes(frame) && !reduced) {
      const cg = document.getElementById('story-cg');
      const glow = frame === 'chalk-light' ? 1.65 : 1.18;
      this.accent = cg?.animate([
        {filter:'brightness(.85)'},
        {filter:'brightness('+glow+')',offset:.55},
        {filter:'brightness(1)'}
      ],{duration:1850,easing:'ease-in-out'});
    }

    // 1) 持续区间全屏动画（effectSpan）：在 x..y 对话期间保持同一动画实例连续运行，绝不刷新或重建
    const span = node.effectSpan && typeof node.effectSpan === 'object' ? node.effectSpan : null;
    const spanId = span?.id || '';
    if (spanId !== this.activeSpanId) {
      this.spanAnim?.cancel();
      this.spanAnim = null;
      this.activeSpanId = spanId;
      this.stage.classList.toggle('has-effect-span', Boolean(spanId));
      if (spanId && !reduced && span.effect) {
        const minO = span.effect === 'fire' ? 0.34 : span.effect === 'warp' ? 0.72 : 0.28;
        const maxO = span.effect === 'fire' ? 0.68 : span.effect === 'warp' ? 0.96 : 0.62;
        const period = span.effect === 'fire' ? 2800 : span.effect === 'warp' ? 5200 : 4200;
        this.spanAnim = this.layer.animate(
          [{ opacity: minO }, { opacity: maxO }, { opacity: minO }],
          { duration: period, iterations: Infinity, easing: 'ease-in-out' },
        );
      }
    }

    // 持续区间动画（effectSpan）优先维持 stage.dataset.effect，避免同页一次性 effect（如 shock）覆盖掉 warp 等持续滤镜
    const effect = span?.effect || node.effect || '';
    const focus = node.dialogue && !node.cutaway && !node.prop
      ? node.actors?.find(actor => actor.id === node.speaker) : null;
    const key = `${node.effect || ''}:${node.prop || ''}:${focus?.id || ''}`;
    this.stage.dataset.effect = effect;
    this.stage.classList.toggle('speaker-focus', Boolean(focus));
    if (focus) this.stage.style.setProperty('--focus-x', `${(focus.x + 1) * 50}%`);

    // 若当前页未声明独立一次性 effect，则保持持续区间动画，不再反复触发脉冲/震动
    const oneShot = node.effect || '';
    if (this.key === key) return;
    this.key = key;
    if (!oneShot || reduced) return;

    // 2) 大范围爆发 / 屏幕震动冷却节流：连续对白内不重复触发同类强烈动画
    if (BURST_EFFECTS.has(oneShot)) {
      const prev = this.lastBurstIdx.has(oneShot) ? this.lastBurstIdx.get(oneShot) : -999;
      if (Math.abs(pageIdx - prev) < BURST_COOLDOWN) return;
      if (SHAKE_EFFECTS.has(oneShot) && Math.abs(pageIdx - this.lastShakeIdx) < BURST_COOLDOWN) return;
      this.lastBurstIdx.set(oneShot, pageIdx);
      if (SHAKE_EFFECTS.has(oneShot)) this.lastShakeIdx = pageIdx;
    }

    this.pulse?.cancel();
    if (oneShot === 'shock') {
      this.pulse = this.layer.animate(
        [{ opacity: 0.92, background: 'rgba(255,244,214,0.65)' }, { opacity: 0.15, offset: 0.45 }, { opacity: 0 }],
        { duration: 520, easing: 'ease-out', fill: 'both' },
      );
      this.stage.animate(
        [
          { transform: 'translate3d(0,0,0)' },
          { transform: 'translate3d(-7px,3px,0)' },
          { transform: 'translate3d(6px,-4px,0)' },
          { transform: 'translate3d(-4px,2px,0)' },
          { transform: 'translate3d(0,0,0)' },
        ],
        { duration: 360, easing: 'ease-out' },
      );
      return;
    }
    if (oneShot === 'chant') {
      this.pulse = this.layer.animate(
        [{ opacity: 0.2 }, { opacity: 0.82, offset: 0.35 }, { opacity: 0.46 }],
        { duration: 920, easing: 'ease-out', fill: 'both' },
      );
      this.stage.animate(
        [
          { transform: 'translate3d(0,0,0)' },
          { transform: 'translate3d(-4px,2px,0)' },
          { transform: 'translate3d(3px,-2px,0)' },
          { transform: 'translate3d(0,0,0)' },
        ],
        { duration: 380, easing: 'ease-out' },
      );
      return;
    }
    const layer = (frames, duration, easing = 'ease-out', fill = 'none') => {
      this.pulse = this.layer.animate(frames, { duration, easing, fill });
    };
    const stage = (frames, duration, easing = 'ease-out') => {
      this.stage.animate(frames, { duration, easing });
    };
    if (oneShot === 'arcane') {
      // 金色法阵脉冲：由中心向外扩散再收回。
      layer([
        { opacity: 0.05, transform: 'scale(0.92)' },
        { opacity: 1, transform: 'scale(1.035)', offset: 0.3 },
        { opacity: 0.7, transform: 'scale(1)', offset: 0.62 },
        { opacity: 0.92, transform: 'scale(1)' },
      ], 1150);
      stage([
        { transform: 'translate3d(0,0,0)' },
        { transform: 'translate3d(-3px,2px,0)' },
        { transform: 'translate3d(2px,-2px,0)' },
        { transform: 'translate3d(0,0,0)' },
      ], 380);
      return;
    }
    if (oneShot === 'omen') {
      layer([{ opacity: 0 }, { opacity: 1, offset: 0.32 }, { opacity: 0.5, offset: 0.6 }, { opacity: 0.82 }], 1200);
      return;
    }
    if (oneShot === 'echo') {
      layer([{ opacity: 0.2 }, { opacity: 0.92, offset: 0.34 }, { opacity: 0.55 }], 1000);
      return;
    }
    if (oneShot === 'fire') {
      // 火焰明灭：不规则频率的暖色闪动。
      layer([
        { opacity: 0.1 },
        { opacity: 0.94, offset: 0.14 },
        { opacity: 0.52, offset: 0.3 },
        { opacity: 0.9, offset: 0.46 },
        { opacity: 0.6, offset: 0.64 },
        { opacity: 0.86, offset: 0.8 },
        { opacity: 0.7, offset: 1 },
      ], 1350);
      stage([
        { transform: 'translate3d(0,0,0)' },
        { transform: 'translate3d(2px,-1px,0)' },
        { transform: 'translate3d(-2px,1px,0)' },
        { transform: 'translate3d(0,0,0)' },
      ], 420);
      return;
    }
    if (oneShot === 'rift') {
      // 时空裂隙：刺目强闪后留下持续震颤的虹光。
      layer([
        { opacity: 0, transform: 'scale(0.86)' },
        { opacity: 1, transform: 'scale(1.06)', offset: 0.16 },
        { opacity: 0.52, transform: 'scale(1)', offset: 0.4 },
        { opacity: 0.88, transform: 'scale(1)', offset: 0.66 },
        { opacity: 0.74, transform: 'scale(1)' },
      ], 1500);
      stage([
        { transform: 'translate3d(0,0,0)' },
        { transform: 'translate3d(-9px,4px,0)' },
        { transform: 'translate3d(8px,-5px,0)' },
        { transform: 'translate3d(-6px,3px,0)' },
        { transform: 'translate3d(4px,-2px,0)' },
        { transform: 'translate3d(0,0,0)' },
      ], 520);
      return;
    }
    if (oneShot === 'quake') {
      // 地动：画面大幅晃动并压下暗角尘光。
      layer([{ opacity: 0.75 }, { opacity: 0.3, offset: 0.4 }, { opacity: 0.5 }], 760);
      stage([
        { transform: 'translate3d(0,0,0)' },
        { transform: 'translate3d(-14px,7px,0)', offset: 0.14 },
        { transform: 'translate3d(12px,-6px,0)', offset: 0.3 },
        { transform: 'translate3d(-10px,5px,0)', offset: 0.46 },
        { transform: 'translate3d(8px,-4px,0)', offset: 0.62 },
        { transform: 'translate3d(-5px,3px,0)', offset: 0.78 },
        { transform: 'translate3d(3px,-1px,0)', offset: 0.9 },
        { transform: 'translate3d(0,0,0)' },
      ], 780);
      return;
    }
    if (oneShot === 'system') {
      // 天选者系统提示：电子故障般的冷青频闪。
      layer([
        { opacity: 0.15 },
        { opacity: 0.96, offset: 0.12 },
        { opacity: 0.3, offset: 0.28 },
        { opacity: 0.88, offset: 0.42 },
        { opacity: 0.5, offset: 0.62 },
        { opacity: 0.82, offset: 0.78 },
        { opacity: 0.6, offset: 1 },
      ], 950);
      stage([
        { transform: 'translate3d(0,0,0)' },
        { transform: 'translate3d(5px,0,0)' },
        { transform: 'translate3d(-4px,1px,0)' },
        { transform: 'translate3d(3px,-1px,0)' },
        { transform: 'translate3d(0,0,0)' },
      ], 440);
      return;
    }
    if (oneShot === 'flash') {
      // 纯白强闪光：零点钟响、电光与破晓。结束后必须彻底透明，不能留下白幕。
      layer([
        { opacity: 1, backgroundColor: 'rgba(255, 251, 238, 0.96)' },
        { opacity: 1, backgroundColor: 'rgba(255, 245, 220, 0.42)', offset: 0.32 },
        { opacity: 1, backgroundColor: 'rgba(255, 245, 220, 0)' },
      ], 620, 'ease-out', 'both');
      return;
    }
    this.pulse = this.layer.animate(
      [{ opacity: 0 }, { opacity: 0.8, offset: 0.36 }, { opacity: 0.42 }],
      { duration: 840, easing: 'ease-out', fill: 'both' },
    );
  }
}

window.SceneEffects = SceneEffects;
