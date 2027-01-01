const silhouette = 'assets/portraits/extra.svg';
window.DIALOGUE_PORTRAITS = {
  cthulhu: { name: '克苏鲁', src: 'assets/portraits/cthulhu.webp', color: '#58988c' },
  hunger: { name: '饥饿的意识', src: 'assets/portraits/night-hunger.webp', color: '#778691' },
  yog_sothoth: { name: '犹格·索托斯', src: 'assets/portraits/yog-sothoth.webp', color: '#b7a6d8' },
  mother: { name: '邵杨的母亲', src: 'assets/portraits/mother.webp', color: '#947257' },
  allen: { name: '艾伦·埃克利', src: 'assets/portraits/allen.webp', color: '#947257' },
  annie: { name: '安妮·毕夏普', src: 'assets/portraits/annie.webp', color: '#947257' },
  gilman: { name: '沃尔特·吉尔曼', src: 'assets/portraits/gilman.webp', color: '#947257' },
  younger: { name: '小皮洛森教授', src: 'assets/portraits/younger.webp', color: '#947257' },
  students: { name: '同学们', src: silhouette, color: '#947257' },
  voice: { name: '低语', src: 'assets/portraits/night-hunger.webp', color: '#8f9bb4' },
  classmate: { name: '同学', src: silhouette, color: '#947257' },
  clerk: { name: '店员', src: silhouette, color: '#947257' },
  consultation: { name: '戴尔与卡特', src: silhouette, color: '#947257' },
  parent: { name: '家长', src: silhouette, color: '#927655' },
  teacher: { name: '招生老师', src: silhouette, color: '#58827d' },
  piloson: { name: '皮洛森教授', src: 'assets/portraits/piloson.webp', color: '#947257' },
  will: { name: '威尔科克斯女士', src: 'assets/portraits/will.webp', color: '#a1849b' },
  flight_attendant: { name: '空乘', src: 'assets/portraits/flight-attendant.webp', color: '#7da5b8' },
  shao_father: { name: '邵杨的父亲', src: 'assets/portraits/shao-father.webp', color: '#ad9870' },
  // 第二卷新增 NPC 铭牌与剪影头像预设（已有独立立绘的角色由 window.CHARACTERS 接管）
  mona: { name: '莫娜', src: silhouette, color: '#7b99a0' },
  duraji: { name: '杜拉吉夫人', src: silhouette, color: '#a87664' },
  west: { name: '韦斯特医生', src: silhouette, color: '#6b948e' },
  editor: { name: '小报主编', src: silhouette, color: '#9c8a6b' },
  pottero: { name: '波特罗', src: silhouette, color: '#8c6862' },
  larry: { name: '拉里·弗里恩', src: silhouette, color: '#7a8a94' },
  lucia: { name: '露希娅', src: silhouette, color: '#c496a6' },
  nurse: { name: '护士', src: silhouette, color: '#8ea8a2' },
  stalker: { name: '跟踪者', src: silhouette, color: '#6b6560' },
  // 第五卷新增配角与幕间铭牌剪影
  uncle: { name: '大伯', src: silhouette, color: '#9a8466' },
  aunt: { name: '伯母', src: 'assets/portraits/aunt.webp', color: '#a88a76' },
  village_chief: { name: '村长', src: 'assets/portraits/village-chief.webp', color: '#7e7668' },
  villager: { name: '村民', src: silhouette, color: '#7d7a72' },
  doctor: { name: '医生', src: silhouette, color: '#7e9d97' },
  kp: { name: 'KP', src: silhouette, color: '#c4a66d' },
  reporter: { name: '记者', src: silhouette, color: '#86959e' },
  staff: { name: '工作人员', src: silhouette, color: '#828b92' },
  girl: { name: '女孩', src: silhouette, color: '#b48a9c' },
};

/** 每个角色与表情只绘制一个静止的方形头像，复用同一张立绘的眉眼和口部参数。 */
class DialogueAvatar {
  constructor(canvas, images) {
    this.canvas = canvas;
    this.images = images;
    this.cache = new Map();
    this.request = 0;
    this.portraits = new Map();
  }

  async show(id, emotion, label, form = 'default') {
    const request = ++this.request;
    const actor = window.CHARACTERS[id];
    const variant = actor?.forms?.[form];
    const meta = variant?.sprite ? { ...actor, ...variant } : actor || window.DIALOGUE_PORTRAITS[id];
    this.canvas.hidden = true;
    delete this.canvas.dataset.character;
    delete this.canvas.dataset.form;
    if (!meta) return;

    const key = `${id}:${form}:${emotion}`;
    let snapshot = this.cache.get(key);
    if (!snapshot) {
      const src = variant?.sprite || meta.src;
      let img = actor && !variant?.sprite ? this.images.get(id) : this.portraits.get(src);
      if (!img && src) {
        img = new Image();
        img.src = src;
        this.portraits.set(src, img);
      }
      try {
        if (!img.complete || !img.naturalWidth) await img.decode();
      } catch {
        return;
      }
      if (request !== this.request) return;
      snapshot = document.createElement('canvas');
      snapshot.width = snapshot.height = this.canvas.width;
      const ctx = snapshot.getContext('2d');
      let drawImg = img;
      if (Array.isArray(variant?.upperShadow) && variant.upperShadow.length > 0) {
        const masked = document.createElement('canvas');
        masked.width = img.naturalWidth;
        masked.height = img.naturalHeight;
        const mctx = masked.getContext('2d');
        mctx.drawImage(img, 0, 0);
        mctx.globalCompositeOperation = 'source-atop';
        const grad = mctx.createLinearGradient(0, 0, 0, masked.height);
        for (const [stop, color] of variant.upperShadow) grad.addColorStop(stop, color);
        mctx.fillStyle = grad;
        mctx.fillRect(0, 0, masked.width, masked.height);
        drawImg = masked;
      }
      if (variant?.creature || !actor) {
        const cropSpan = variant?.avatar?.span ?? meta.avatar?.span ?? meta.crop ?? 1;
        const side = Math.min(img.naturalWidth, img.naturalHeight) * cropSpan;
        const ax = variant?.avatar?.x ?? meta.avatar?.x ?? 0.5;
        const ey = variant?.face?.eyes ?? meta.face?.eyes ?? 0;
        const x = Math.min(img.naturalWidth - side, Math.max(0, img.naturalWidth * ax - side / 2));
        const y = ey
          ? Math.max(0, Math.min(img.naturalHeight - side, ey * img.naturalHeight - side * 0.45))
          : 0;
        ctx.drawImage(drawImg, x, y, side, side, 0, 0, snapshot.width, snapshot.height);
      } else {
        this.drawPose(snapshot, ctx, drawImg, meta, emotion);
      }
      this.cache.set(key, snapshot);
    }

    const ctx = this.canvas.getContext('2d');
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.drawImage(snapshot, 0, 0);
    this.canvas.setAttribute('aria-label', label || meta.name);
    this.canvas.dataset.character = id;
    this.canvas.dataset.form = form;
    this.canvas.dataset.emotion = emotion;
    this.canvas.hidden = false;
  }

  drawPose(snapshot, ctx, img, meta, emotion) {
    const pose = new window.Live2DPose(meta.face);
    pose.update(1, emotion, 0);
    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;
    const side = imgH * (meta.avatar?.span || 0.26);
    const eyeCenter = imgW * (meta.avatar?.x || 0.5);
    const x = Math.max(0, Math.min(imgW - side, eyeCenter - side / 2));
    const y = Math.max(0, meta.face.eyes * imgH - side * 0.47);
    const step = side / snapshot.height;
    const edge = (i) => {
      const row = y + i * step;
      return Math.round(i + pose.yOffset(row / imgH) * imgH / step);
    };
    for (let i = 0; i < snapshot.height; i++) {
      const top = edge(i);
      const bottom = edge(i + 1);
      if (bottom > top) {
        ctx.drawImage(img, x, y + i * step, side, step, 0, top, snapshot.width, bottom - top);
      }
    }
  }
}

window.DialogueAvatar = DialogueAvatar;
