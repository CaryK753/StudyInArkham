/**
 * 眼睑、唇线和肩颈的局部变形。参数按立绘的纵向坐标归一化。
 */
const facialPoses = {
  neutral:    { eyes:  0.00, brows:  0.00, mouth: 0.00, neck:  0.00 },
  happy:      { eyes: -0.24, brows:  0.09, mouth: 0.15, neck:  0.06 },
  mysterious: { eyes: -0.33, brows: -0.08, mouth: 0.03, neck:  0.20 },
  uneasy:     { eyes: -0.12, brows:  0.21, mouth: 0.00, neck: -0.18 },
  shock:      { eyes:  0.35, brows:  0.39, mouth: 0.52, neck: -0.26 },
  angry:      { eyes: -0.23, brows: -0.28, mouth: 0.00, neck:  0.29 },
};

const smoothFalloff = (offset, radius) => {
  const x = Math.max(0, 1 - Math.abs(offset) / radius);
  return x * x * (3 - 2 * x);
};

// 默认暂时禁用所有角色眨眼动画，可在设置弹窗中随时重新启用
window.LIVE2D_BLINK_ENABLED = false;

class Live2DPose {
  constructor(face) {
    this.face = face;
    this.values = { ...facialPoses.neutral };
    this.clock = 0;
    this.nextBlink = 2.8 + Math.random() * 2;
    this.blink = 0;
  }

  update(dt, emotion, voice) {
    const target = facialPoses[emotion] || facialPoses.neutral;
    this.clock += dt;
    if (window.LIVE2D_BLINK_ENABLED) {
      const sinceBlink = this.clock - this.nextBlink;
      this.blink = sinceBlink >= 0 && sinceBlink <= 0.17 ? Math.sin(Math.PI * sinceBlink / 0.17) : 0;
      if (sinceBlink > 0.17) this.nextBlink = this.clock + 3 + Math.random() * 2.5;
    } else {
      this.blink = 0;
    }
    const weight = 1 - Math.exp(-dt * 12);
    for (const field of Object.keys(this.values)) {
      const value = field === 'mouth' ? Math.min(1, target.mouth + voice * 0.68) : target[field];
      this.values[field] += (value - this.values[field]) * weight;
    }
  }

  yOffset(y) {
    const { eyes, mouth } = this.face;
    const aperture = this.values.eyes * (1 - this.blink) - this.blink * 0.92;
    const eye = y - eyes;
    const lip = y - mouth;
    const brow = y - (eyes - 0.023);
    return eye * smoothFalloff(eye, 0.032) * aperture
      + lip * smoothFalloff(lip, 0.034) * this.values.mouth
      - 0.013 * this.values.brows * smoothFalloff(brow, 0.023);
  }

  get rows() {
    // 眼口处需要比衣摆更细的网格。
    const { eyes, mouth } = this.face;
    return [
      ...Array.from({ length: 33 }, (_, i) => i / 32),
      ...Array.from({ length: 24 }, (_, i) => eyes - 0.047 + i * 0.004),
      ...Array.from({ length: 17 }, (_, i) => mouth - 0.032 + i * 0.004),
    ].sort((a, b) => a - b);
  }
}

window.Live2DPose = Live2DPose;
