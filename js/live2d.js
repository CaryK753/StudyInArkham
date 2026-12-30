/**
 * Live2DLite — 基于 HTML5 Canvas 2D 网格变形的简易 Live2D 渲染器
 *
 * 为每张透明立绘 PNG 赋予：
 *  - 肩胸呼吸、指针跟随及锚定腰部的肩颈姿态
 *  - 独立眉眼、眨眼、唇线变形与音量包络同步
 *  - 说话者以明暗聚焦
 */
class Live2DSpriteActor {
  constructor(canvas, characterId, img) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.characterId = characterId;
    this.meta = window.CHARACTERS[characterId];
    this.img = img;
    this.emotion = 'neutral';
    this.form = 'default';
    this.actorLabel = '';
    this.formImages = new Map();
    this.tintedCache = new Map();
    this.active = false;
    this.speaking = false;
    this.speakingLevel = 0;

    // 位置与过渡 (normalized x: -1..1, 0=center)
    this.targetX = 0;
    this.currentX = 0;
    this.targetAlpha = 1;
    this.currentAlpha = 0;

    this.phase = Math.random() * Math.PI * 2;
    this.pose = new window.Live2DPose(this.meta.face || { eyes: 0.16, mouth: 0.23 });
    this.rows = this.pose.rows;
  }

  setState({ x, active, emotion, form, label, visible, snap }) {
    if (snap) this.currentX = x;
    if (typeof x === 'number') this.targetX = x;
    if (typeof active === 'boolean') this.active = active;
    if (emotion) this.emotion = emotion;
    if (typeof label === 'string') this.actorLabel = label;
    if (form && form !== this.form) {
      this.form = form;
      const face = this.meta.forms?.[form]?.face || this.meta.face;
      this.pose = new window.Live2DPose(face);
      this.rows = this.pose.rows;
      this.dimmed = null;
      this.dimmedSrc = null;
    }
    if (typeof visible === 'boolean') {
      this.targetAlpha = visible ? 1 : 0;
    }
  }

  resolveFormImage() {
    const formMeta = this.meta.forms?.[this.form];
    if (formMeta?.sprite) {
      if (formMeta.image) return formMeta.image;
      let alt = this.formImages.get(this.form);
      if (!alt) {
        alt = new Image();
        alt.decoding = 'async';
        alt.src = formMeta.sprite;
        this.formImages.set(this.form, alt);
      }
      return alt;
    }
    return this.img;
  }

  drawFormAura(ctx, aura, centerX, baseY, baseW, baseH, dpr, time) {
    if (!aura) return;
    ctx.save();
    const cx = centerX * dpr;
    const cy = (baseY - baseH * 0.56) * dpr;
    const r = Math.max(baseW, baseH * 0.45) * 0.52 * dpr;
    const pulse = 0.85 + 0.15 * Math.sin(time * 2.4 + this.phase);

    if (aura === 'tindalos') {
      // 廷达罗斯：非欧几何锐角冰蓝-翠绿折光晶棱
      const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.15);
      grad.addColorStop(0, `rgba(42, 214, 186, ${0.26 * pulse})`);
      grad.addColorStop(0.55, `rgba(38, 128, 168, ${0.14 * pulse})`);
      grad.addColorStop(1, 'rgba(10, 26, 36, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(116, 238, 212, ${0.42 * pulse})`;
      ctx.lineWidth = 1.4 * dpr;
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + time * 0.18;
        const x1 = cx + Math.cos(ang) * r * 0.52;
        const y1 = cy + Math.sin(ang) * r * 0.72;
        const x2 = cx + Math.cos(ang + 0.35) * r * 0.92;
        const y2 = cy + Math.sin(ang + 0.35) * r * 1.05;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    } else if (aura === 'ghoul') {
      // 食尸鬼血脉：冷月灰绿幽雾光晕
      const grad = ctx.createRadialGradient(cx, cy, r * 0.15, cx, cy, r * 1.08);
      grad.addColorStop(0, `rgba(148, 198, 182, ${0.24 * pulse})`);
      grad.addColorStop(0.6, `rgba(62, 92, 86, ${0.13 * pulse})`);
      grad.addColorStop(1, 'rgba(14, 22, 20, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.08, 0, Math.PI * 2);
      ctx.fill();
    } else if (aura === 'shoggoth') {
      // 修格斯异变：深渊紫黑与幽绿原生质光环
      const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.2);
      grad.addColorStop(0, `rgba(88, 52, 132, ${0.32 * pulse})`);
      grad.addColorStop(0.55, `rgba(42, 128, 114, ${0.16 * pulse})`);
      grad.addColorStop(1, 'rgba(8, 10, 18, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (aura === 'yith') {
      // 伊斯精神共鸣：淡金琥珀时间环纹
      ctx.strokeStyle = `rgba(218, 186, 116, ${0.34 * pulse})`;
      ctx.lineWidth = 1.2 * dpr;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 0.78, r * 0.34, -0.22 + Math.sin(time * 0.6) * 0.08, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 0.68, r * 0.28, 0.36 - Math.sin(time * 0.5) * 0.06, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  update(dt, time, pointer) {
    // 平滑插值
    const lerp = (a, b, k) => a + (b - a) * Math.min(1, dt * k);
    this.currentX = lerp(this.currentX, this.targetX, 6.5);
    this.currentAlpha = lerp(this.currentAlpha, this.targetAlpha, 6.0);
    if (this.currentAlpha >= 0.015) this.pose.update(dt, this.emotion, 0);
    this.pointerX = pointer.x;
    this.pointerY = pointer.y;
    this.time = time;
  }

  draw(stageW, stageH, dpr, zoom, slots) {
    if (this.currentAlpha < 0.015) return;
    const activeImg = this.resolveFormImage();
    const formMeta = this.meta.forms?.[this.form];
    if (formMeta?.sprite && !activeImg?.naturalWidth) return;
    if (!activeImg || !activeImg.complete || !activeImg.naturalWidth) {
      // 若立绘尚待生成，绘制优雅的暗黑学院角色剪影铭牌占位（仍保留呼吸与鼠标视差）
      const ctx = this.ctx;
      const centerX = (stageW * 0.5 + this.currentX * (stageW * 0.5) + (this.pointerX || 0) * 8) * dpr;
      const cardW = Math.min(230, stageW / slots - 20) * dpr;
      const cardH = 310 * dpr;
      const baseY = (stageH - 180) * dpr;
      ctx.save();
      ctx.globalAlpha = this.currentAlpha * (this.active ? 0.94 : 0.62);
      ctx.fillStyle = 'rgba(14, 18, 26, 0.86)';
      ctx.strokeStyle = this.meta.color || '#d4af72';
      ctx.lineWidth = 1.5 * dpr;
      const x = centerX - cardW / 2;
      const y = baseY - cardH;
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, 16 * dpr);
      ctx.fill();
      ctx.stroke();

      // 简易人形剪影
      ctx.fillStyle = (this.meta.color || '#d4af72') + '33';
      ctx.beginPath();
      ctx.arc(centerX, y + 96 * dpr, 38 * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(centerX, y + 215 * dpr, 68 * dpr, 74 * dpr, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f1ece2';
      ctx.textAlign = 'center';
      ctx.font = `600 ${17 * dpr}px Georgia, serif`;
      ctx.fillText(this.actorLabel || this.meta.name, centerX, y + 252 * dpr);
      ctx.fillStyle = '#a6a094';
      ctx.font = `${11 * dpr}px sans-serif`;
      ctx.restore();
      return;
    }

    const ctx = this.ctx;
    const p = this.meta.live2d;
    const t = this.time * p.breathSpeed + this.phase;
    const breath = Math.sin(t) + 0.12 * Math.sin(t * 2 - 0.4);

    // 计算绘制尺寸（立绘贴近舞台底边）
    const aspect = activeImg.naturalWidth / activeImg.naturalHeight;
    // 共用舞台标尺。换人、独白和同伴进出均不改变画幅。
    const portrait = stageW <= 760 && stageH > stageW;
    const frame = Math.min(
      stageH * (portrait ? 0.80 : 0.86),
      stageW * (portrait ? (slots > 1 ? 1.04 : 1.24) : 0.64)
    ) * zoom;
    const bodyH = frame * (formMeta?.scale ?? this.meta.scale);
    const build = formMeta?.build ?? this.meta.build;
    const maxWidth = stageW * (slots > 1 ? 1.06 / slots : .91);
    const baseH = formMeta?.creature ? Math.min(bodyH, maxWidth / aspect) : bodyH;
    const baseW = baseH * aspect * build;

    const centerX = stageW * 0.5 + this.currentX * (stageW * 0.5);
    const cameraAnchor = stageH * 0.23;
    const portraitLift = portrait ? (formMeta?.creature ? 0.05 : 0.065) : 0;
    const offsetY = formMeta?.offsetY ?? this.meta.offsetY ?? 0.03;
    // 演绎页半身立绘留出裁切余量，竖屏上移也不能露出下沿。
    const stagePortrait = this.ctx.canvas.id === 'live2d-canvas' && !formMeta?.creature;
    const baseline = 1 + (stagePortrait
      ? Math.max(0.01, offsetY - portraitLift + 0.015)
      : offsetY - portraitLift);
    const portraitBoxH = Math.min(188, Math.max(148, stageH * 0.20));
    const liveBox = portrait ? document.getElementById('dialogue-box') : null;
    const liveBoxTop = liveBox && liveBox.offsetParent ? liveBox.getBoundingClientRect().top : 0;
    const creatureFloor = portrait
      ? (liveBoxTop > stageH * 0.45 ? liveBoxTop - 2 : stageH - portraitBoxH - 12)
      : stageH * 0.81;
    const baseY = formMeta?.creature && !formMeta?.alignBaseline
      ? Math.min(creatureFloor, Math.max(baseH + stageH * .05, portrait ? creatureFloor : stageH * .73))
      : cameraAnchor + (stageH * baseline - cameraAnchor) * zoom;
    const chestWeight = (y) => Math.pow(Math.max(0, 1 - Math.abs(y - 0.43) / 0.19), 2);
    const breathPixels = Math.min(0.65, baseH * p.breathAmp * 0.32);

    ctx.save();
    ctx.globalAlpha = this.currentAlpha;

    if (formMeta?.aura) {
      this.drawFormAura(ctx, formMeta.aura, centerX, baseY, baseW, baseH, dpr, this.time);
    }

    // 若当前形态带专属色彩氛围或上半身渐暗遮罩，生成一次缓存着色纹理（严格裁切于立绘 Alpha 轮廓内）
    let baseTex = activeImg;
    const needsTint = Boolean(formMeta?.tint && !formMeta.sprite);
    const needsUpperShadow = Array.isArray(formMeta?.upperShadow) && formMeta.upperShadow.length > 0;
    if (needsTint || needsUpperShadow) {
      const tintKey = `${this.form}:${activeImg.src}`;
      let tinted = this.tintedCache.get(tintKey);
      if (!tinted) {
        tinted = document.createElement('canvas');
        tinted.width = activeImg.naturalWidth;
        tinted.height = activeImg.naturalHeight;
        const tctx = tinted.getContext('2d');
        tctx.drawImage(activeImg, 0, 0);
        tctx.globalCompositeOperation = 'source-atop';
        if (needsTint) {
          tctx.fillStyle = formMeta.tint;
          tctx.fillRect(0, 0, tinted.width, tinted.height);
        }
        if (needsUpperShadow) {
          const grad = tctx.createLinearGradient(0, 0, 0, tinted.height);
          for (const [stop, color] of formMeta.upperShadow) grad.addColorStop(stop, color);
          tctx.fillStyle = grad;
          tctx.fillRect(0, 0, tinted.width, tinted.height);
        }
        this.tintedCache.set(tintKey, tinted);
      }
      baseTex = tinted;
    }

    // 在切片前按角色缓存暗色副本，避免每帧对几十个切片重复滤镜。
    if (!this.active && (!this.dimmed || this.dimmedSrc !== baseTex)) {
      this.dimmed = document.createElement('canvas');
      this.dimmed.width = activeImg.naturalWidth;
      this.dimmed.height = activeImg.naturalHeight;
      const shade = this.dimmed.getContext('2d');
      shade.drawImage(baseTex, 0, 0);
      shade.globalCompositeOperation = 'source-atop';
      shade.fillStyle = 'rgba(9, 15, 21, .46)';
      shade.fillRect(0, 0, this.dimmed.width, this.dimmed.height);
      this.dimmedSrc = baseTex;
    }
    const texture = this.active ? baseTex : this.dimmed;
    const srcW = activeImg.naturalWidth;
    const srcH = activeImg.naturalHeight;
    if (formMeta?.creature) {
      // 非人全身图保持原始宽高比，关闭人脸网格和人类口型。
      const rise = Math.sin(t) * Math.min(1.7, baseH * .004);
      ctx.drawImage(texture, (centerX - baseW/2)*dpr, (baseY-baseH+rise)*dpr, baseW*dpr, baseH*dpr);
      ctx.restore();
      return;
    }
    const pX = (this.pointerX || 0) * p.trackStrength * 0.18;
    const pY = (this.pointerY || 0) * p.trackStrength * 0.06;

    // 相邻切片共用设备像素边界，避免缝隙与透明像素重复叠加。
    const verticalEdge = (y) => {
      const head = Math.pow(Math.max(0, 1 - y / 0.55), 1.7);
      const breathLift = -breath * breathPixels * chestWeight(y);
      const posture = -this.pose.values.neck * 0.012 * head;
      const offset = breathLift + baseH * (posture + this.pose.yOffset(y)) + pY * head;
      return Math.round((baseY - baseH + y * baseH + offset) * dpr);
    };

    for (let i = 0; i < this.rows.length - 1; i++) {
      const y = this.rows[i];
      const next = this.rows[i + 1];
      const top = verticalEdge(y);
      const bottom = verticalEdge(next);
      if (bottom <= top) continue;
      const head = Math.pow(Math.max(0, 1 - y / 0.58), 1.65);
      const jaw = Math.max(0, 1 - Math.abs(y - this.pose.face.mouth) / 0.07);
      const widthScale = 1 + breath * Math.min(0.002, p.breathAmp) * chestWeight(y) + this.pose.values.mouth * 0.014 * jaw;
      const dx = (pX + this.pose.values.neck * 7) * head;
      const drawW = baseW * widthScale;
      const dstX = centerX - drawW * 0.5 + dx;

      ctx.drawImage(
        texture,
        0,
        y * srcH,
        srcW,
        (next - y) * srcH,
        dstX * dpr,
        top,
        drawW * dpr,
        bottom - top
      );
    }

    ctx.restore();
  }
}

class Live2DStage {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.actors = new Map();
    this.images = new Map();
    this.pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.lastTime = performance.now();
    this.rafId = null;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.zoom = 1;
    this.targetZoom = 1;
    this.slots = 1;
    this.castKey = '';
    this.stageW = 1280;
    this.stageH = 720;

    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
    window.addEventListener('mousemove', (e) => {
      this.pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.targetY = (e.clientY / window.innerHeight) * 2 - 1;
    });

    this.preloadAll();
    this.start();
  }

  handleResize() {
    const rect = this.canvas.parentElement?.getBoundingClientRect();
    this.stageW = rect?.width || window.innerWidth;
    this.stageH = rect?.height || window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(this.stageW * this.dpr);
    this.canvas.height = Math.round(this.stageH * this.dpr);
  }

  preloadAll() {
    this.images = new window.LazyCharacterImages();
  }

  ensureActor(id) {
    if (!this.actors.has(id)) {
      const img = this.images.get(id);
      if (!img) return null;
      this.actors.set(id, new Live2DSpriteActor(this.canvas, id, img));
    }
    return this.actors.get(id);
  }

  setSceneActors(actorList, speakerId) {
    const castKey = actorList.map(({ id }) => id).join(',');
    const changed = castKey !== this.castKey;
    this.castKey = castKey;
    this.slots = Math.max(1, actorList.length);
    const present = new Set();
    actorList.forEach((item) => {
      const actor = this.ensureActor(item.id);
      if (!actor) return;
      present.add(item.id);
      actor.setState({
        x: item.x ?? 0,
        snap: changed,
        active: speakerId ? item.id === speakerId : item.active !== false,
        emotion: item.emotion || 'neutral',
        form: item.form || 'default',
        label: item.label || '',
        visible: true,
      });
    });

    this.actors.forEach((actor, id) => {
      if (!present.has(id)) {
        actor.setState({ visible: false, active: false });
        if (changed) actor.currentAlpha = 0;
      }
    });
  }

  setSpeaking(speakerId, isSpeaking, level) {
    this.actors.forEach((actor, id) => {
      const active = isSpeaking && id === speakerId;
      actor.speaking = active;
      actor.speakingLevel = active ? level : 0;
    });
  }

  clear(immediate = false) {
    this.castKey = '';
    this.actors.forEach((actor) => {
      actor.setState({ visible: false, active: false });
      actor.speaking = false;
      actor.speakingLevel = 0;
      if (immediate) {
        actor.currentAlpha = 0;
        actor.targetAlpha = 0;
      }
    });
    if (immediate) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  start() {
    this._needsClear = false;
    const isOccluded = () =>
      document.hidden ||
      Boolean(window.vnEngine?.atlas?.isOpen) ||
      Boolean(document.querySelector('.modal-backdrop:not(.hidden)'));

    const tick = (now) => {
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      if (isOccluded()) {
        this.rafId = requestAnimationFrame(tick);
        return;
      }

      const t = now / 1000;
      let anyVisible = false;
      this.actors.forEach((actor) => {
        if (actor.currentAlpha > 0.004 || actor.targetAlpha > 0.004) anyVisible = true;
      });
      if (!anyVisible) {
        if (this._needsClear) {
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
          this._needsClear = false;
        }
        this.rafId = requestAnimationFrame(tick);
        return;
      }

      // 平滑鼠标跟踪与预览缩放过渡（正片舞台 zoom 恒为 1）
      this.pointer.x += (this.pointer.targetX - this.pointer.x) * Math.min(1, dt * 4.5);
      this.pointer.y += (this.pointer.targetY - this.pointer.y) * Math.min(1, dt * 4.5);
      this.zoom += (this.targetZoom - this.zoom) * Math.min(1, dt * 6.0);

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this._needsClear = true;

      // 非说话者先绘制，说话者在最上层
      const list = Array.from(this.actors.values());
      list.sort((a, b) => (a.active === b.active ? 0 : a.active ? 1 : -1));
      list.forEach((actor) => {
        actor.update(dt, t, this.pointer);
        actor.draw(this.stageW, this.stageH, this.dpr, this.zoom, this.slots);
      });

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }
}

window.Live2DStage = Live2DStage;
