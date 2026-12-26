/** 光影由剧情标记驱动，始终独立于透明道具与人物绘制。 */
class SceneEffects {
  constructor(stage) {
    this.stage = stage;
    this.layer = document.getElementById('scene-fx');
    this.key = '';
  }

  show(node) {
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
    this.pulse = this.layer.animate(
      [{ opacity: 0 }, { opacity: 0.8, offset: 0.36 }, { opacity: 0.42 }],
      { duration: 840, easing: 'ease-out', fill: 'both' },
    );
  }
}

window.SceneEffects = SceneEffects;
