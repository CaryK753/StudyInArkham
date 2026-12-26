/** 光影由剧情标记驱动，始终独立于透明道具与人物绘制。 */
class SceneEffects {
  constructor(stage) {
    this.stage = stage;
    this.layer = document.getElementById('scene-fx');
    this.key = '';
  }

  show(node) {
    this.accent?.cancel();
    this.accent = null;
    const frame = node.cutaway;
    if (['chalk-light','iris-light','copper-pass','river-lamp'].includes(frame)
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const cg = document.getElementById('story-cg');
      const glow = frame === 'chalk-light' ? 1.65 : 1.18;
      this.accent = cg?.animate([
        {filter:'brightness(.85)'},
        {filter:'brightness('+glow+')',offset:.55},
        {filter:'brightness(1)'}
      ],{duration:frame === 'river-lamp' ? 4200 : 1850,easing:'ease-in-out'});
    }
    const effect = node.effect || '';
    const focus = node.dialogue && !node.cutaway && !node.prop
      ? node.actors?.find(actor => actor.id === node.speaker) : null;
    const key = `${effect}:${node.prop || ''}:${focus?.id || ''}`;
    this.stage.dataset.effect = effect;
    this.stage.classList.toggle('speaker-focus', Boolean(focus));
    if (focus) this.stage.style.setProperty('--focus-x', `${(focus.x + 1) * 50}%`);
    if (this.key === key) return;
    this.key = key;
    this.pulse?.cancel();
    if (!effect || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (effect === 'shock') {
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
    if (effect === 'chant') {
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
    if (effect === 'arcane') {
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
    if (effect === 'omen') {
      layer([{ opacity: 0 }, { opacity: 1, offset: 0.32 }, { opacity: 0.5, offset: 0.6 }, { opacity: 0.82 }], 1200);
      return;
    }
    if (effect === 'echo') {
      layer([{ opacity: 0.2 }, { opacity: 0.92, offset: 0.34 }, { opacity: 0.55 }], 1000);
      return;
    }
    if (effect === 'fire') {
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
    if (effect === 'rift') {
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
    if (effect === 'quake') {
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
    if (effect === 'system') {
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
    if (effect === 'flash') {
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
