import {syncCanonSunset} from './canon-art-states.js?v=20261228a';
import {syncSimonApartment} from './simon-companion.js?v=20270102final';
import { storyPawn, settlePawn } from './pawn-states.js?v=20270102simon';
import { districtSlot } from './district-rooms.js?v=20270103vert2';
import { roomSlot } from './open-rooms.js?v=20270103vert1';
/**
 * VolumeAtlas — 共享 96×72 阿卡姆/密大 3D 沙盘、昼夜光照、多卷切换与考据图纸视图
 */
import * as T from '../../assets/vendor/three/three.module.min.js';
import { VOLUMES_ATLAS, REGIONS, STOP_ANCHORS, LIGHTING_MOODS } from './places.js?v=20270103vert5';
import { buildRegionMap, buildInteriorMap } from './scenery.js?v=20270103vert4';
import { buildCharacterPawn, setFoliageSeason, setFoliageAnomaly } from './models.js?v=20270102simon';

const OUTDOOR_PAWN_SCALE = 0.68;
const INTERIOR_PAWN_SCALE = 1.0;

function shortChapterLabel(ch) {
  if (!ch?.id) return '';
  if (ch.id.includes('.interlude')) return '幕间';
  return ch.id;
}

class VolumeAtlas {
  constructor(options = {}) {
    this.onEnterChapter = options.onEnterChapter || (() => {});
    this.onChapterChange = options.onChapterChange || (() => {});
    this.onClose = options.onClose || (() => {});

    this.$screen = document.getElementById('atlas-screen');
    this.$viewport = document.getElementById('atlas-viewport');
    this.$canvas = document.getElementById('atlas-canvas');
    this.$fx = document.getElementById('atlas-fx');
    this.$fxLabel = document.getElementById('atlas-fx-label');
    this.$fallback = document.getElementById('atlas-fallback');
    this.$drawer = document.getElementById('atlas-drawer');
    this.$drawerId = document.getElementById('atlas-drawer-id');
    this.$drawerDate = document.getElementById('atlas-drawer-date');
    this.$drawerTitle = document.getElementById('atlas-drawer-title');
    this.$drawerSummary = document.getElementById('atlas-drawer-summary');
    this.$voiceCount = document.getElementById('atlas-voice-count');
    this.$voiceFill = document.getElementById('atlas-voice-fill');
    this._voiceProgSeq = 0;
    this.$stops = document.getElementById('atlas-stops');
    this.$chapters = document.getElementById('atlas-chapters');
    this.$refBtn = document.getElementById('btn-atlas-ref');
    this.$mapRefModal = document.getElementById('modal-map-ref');

    this.volumeId = 'vol1';
    this.volumeData = VOLUMES_ATLAS.vol1;
    this.chapterIdx = 0;
    this.stopIdx = 0;
    this.currentRegion = null;
    this.currentInterior = null;
    this.activeGroup = null;
    this.pawnGroup = new T.Group();
    this.regionCache = new Map();
    this.interiorCache = new Map();

    this.webglReady = false;
    this.isOpen = false;
    this.transitionTimer = null;
    this.transitionToken = 0;
    this.rafId = null;

    this.focus = new T.Vector3(0, 0.8, 0);
    this.targetFocus = new T.Vector3(0, 0.8, 0);
    this.yaw = 0.05;
    this.targetYaw = 0.05;
    this.pitch = 0.58;
    this.targetPitch = 0.58;
    this.dist = 18.5;
    this.targetDist = 18.5;

    this.dragging = false;
    this.dragMode = 'pan';
    this.downX = 0;
    this.downY = 0;
    this.dragX = 0;
    this.dragY = 0;
    this.moved = false;

    this.buildChapterStrip();
    this.initScene();
    this.bindUI();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
      } else if (this.isOpen && this.webglReady && !this.rafId) {
        this.loop();
      }
    });
  }

  initScene() {
    try {
      const gl = this.$canvas.getContext('webgl2') || this.$canvas.getContext('webgl');
      if (!gl) throw new Error('WebGL unavailable');
      this.renderer = new T.WebGLRenderer({ canvas: this.$canvas, antialias: true, alpha: false });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = T.PCFSoftShadowMap;
      this.renderer.toneMapping = T.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.06;

      this.scene = new T.Scene();
      this.scene.background = new T.Color(0x050709);
      this.scene.fog = new T.Fog(0x161c22, 72, 195);
      this.camera = new T.PerspectiveCamera(36, 16 / 9, 0.2, 380);

      this.hemi = new T.HemisphereLight(0xf4f0e4, 0x5c5342, 1.05);
      this.scene.add(this.hemi);

      this.keyLight = new T.DirectionalLight(0xfff0d4, 2.35);
      this.keyLight.position.set(34, 48, 28);
      this.keyLight.castShadow = true;
      this.keyLight.shadow.mapSize.set(2048, 2048);
      this.keyLight.shadow.camera.near = 4;
      this.keyLight.shadow.camera.far = 220;
      const d = 64;
      this.keyLight.shadow.camera.left = -d;
      this.keyLight.shadow.camera.right = d;
      this.keyLight.shadow.camera.top = d;
      this.keyLight.shadow.camera.bottom = -d;
      this.keyLight.shadow.bias = -0.0005;
      this.scene.add(this.keyLight);

      this.rimLight = new T.DirectionalLight(0x9ac0ce, 0.65);
      this.rimLight.position.set(-28, 16, -24);
      this.scene.add(this.rimLight);

      this.scene.add(this.pawnGroup);
      this.webglReady = true;
      this.initVoidSkirt();
      this.initWeather();
      this.initColourEffects();
      this.$fallback.hidden = true;
    } catch (err) {
      console.warn('[VolumeAtlas] WebGL fallback:', err);
      this.webglReady = false;
      this.$canvas.style.display = 'none';
      this.$fallback.hidden = false;
    }
  }

  // 全局沙盘虚空边缘羽化裙边：所有卷统一过渡到深黑虚空 (#050709)，单张圆角矩形 SDF 贴图避免四角接缝与色偏
  initVoidSkirt() {
    this.voidSkirtGroup = new T.Group();
    this.voidSolidMat = new T.MeshBasicMaterial({
      color: 0x050709, side: T.DoubleSide, fog: false, toneMapped: false,
    });
    this.voidFadeTex = null;
    this.voidSkirtMat = null;
    this.scene.add(this.voidSkirtGroup);
  }

  updateVoidSkirt() {
    if (!this.voidSkirtGroup) return;
    while (this.voidSkirtGroup.children.length) {
      const c = this.voidSkirtGroup.children[0];
      c.geometry?.dispose?.();
      this.voidSkirtGroup.remove(c);
    }
    if (this.voidFadeTex) { this.voidFadeTex.dispose(); this.voidFadeTex = null; }
    if (this.voidSkirtMat) { this.voidSkirtMat.dispose(); this.voidSkirtMat = null; }

    const regCfg = this.currentInterior ? null : REGIONS[this.currentRegion];
    const sz = this.currentInterior ? [14, 10] : (regCfg?.size || [48, 36]);
    const [w, d] = sz;
    const feather = this.currentInterior ? 4.2 : Math.min(16, Math.max(8, Math.min(w, d) * 0.22));
    const apron = 110;
    const y = this.currentInterior ? 0.14 : (regCfg?.skirtY ?? 0.26);
    const totalW = w + feather * 2;
    const totalD = d + feather * 2;

    // 单张无缝圆角矩形 SDF 羽化遮罩（sRGB + toneMapped:false 确保纯黑 #050709 无灰蓝偏色）
    const texW = 256, texH = Math.max(128, Math.round(256 * (totalD / totalW)));
    const canvas = document.createElement('canvas');
    canvas.width = texW; canvas.height = texH;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(texW, texH);
    const data = img.data;
    const rx = (w * 0.5) / (totalW * 0.5);
    const rz = (d * 0.5) / (totalD * 0.5);
    const padX = feather / (totalW * 0.5);
    const padZ = feather / (totalD * 0.5);
    const innerX = Math.max(0.1, rx - padX * 0.28);
    const innerZ = Math.max(0.1, rz - padZ * 0.28);
    const edgeW = Math.max(0.08, 1.0 - innerX);
    const edgeH = Math.max(0.08, 1.0 - innerZ);

    for (let py = 0; py < texH; py++) {
      const nz = Math.abs((py / (texH - 1)) * 2 - 1);
      for (let px = 0; px < texW; px++) {
        const nx = Math.abs((px / (texW - 1)) * 2 - 1);
        const tx = Math.max(0, (nx - innerX) / edgeW);
        const tz = Math.max(0, (nz - innerZ) / edgeH);
        const dist = Math.min(1, Math.hypot(tx, tz));
        // smoothstep 羽化
        const s = dist * dist * (3 - 2 * dist);
        const idx = (py * texW + px) * 4;
        data[idx] = 5;
        data[idx + 1] = 7;
        data[idx + 2] = 9;
        data[idx + 3] = Math.round(s * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
    this.voidFadeTex = new T.CanvasTexture(canvas);
    this.voidFadeTex.colorSpace = T.SRGBColorSpace;
    this.voidSkirtMat = new T.MeshBasicMaterial({
      map: this.voidFadeTex, transparent: true, depthWrite: false,
      side: T.DoubleSide, fog: false, toneMapped: false,
    });
    const frame = new T.Mesh(new T.PlaneGeometry(totalW, totalD), this.voidSkirtMat);
    frame.rotation.x = -Math.PI / 2;
    frame.position.y = y;
    this.voidSkirtGroup.add(frame);

    const addSolid = (px, pz, sw, sd) => {
      const m = new T.Mesh(new T.PlaneGeometry(sw, sd), this.voidSolidMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(px, y - 0.02, pz);
      this.voidSkirtGroup.add(m);
    };
    const ow = totalW + apron * 2;
    addSolid(0, totalD / 2 + apron / 2 - 0.5, ow, apron);
    addSolid(0, -(totalD / 2 + apron / 2 - 0.5), ow, apron);
    addSolid(totalW / 2 + apron / 2 - 0.5, 0, apron, totalD + 2);
    addSolid(-(totalW / 2 + apron / 2 - 0.5), 0, apron, totalD + 2);
  }

  getCameraLimits() {
    if (this.currentInterior) {
      return { minX: -4.2, maxX: 4.2, minZ: -3.0, maxZ: 3.0, minDist: 7.5, maxDist: 22.0 };
    }
    const reg = REGIONS[this.currentRegion];
    const [w, d] = reg?.size || [48, 36];
    const b = reg?.bounds || { minX: -w * 0.4, maxX: w * 0.4, minZ: -d * 0.4, maxZ: d * 0.4 };
    const ratio = 0.78;
    const cap = (this.currentRegion === 'mountain' || this.currentRegion === 'dreamlands') ? 98.0
      : (this.currentRegion === 'jianghaiSchool' || this.currentRegion === 'jianghaiAlt') ? 92.0 : 76.0;
    const maxDist = Math.min(cap, Math.max(28.0, Math.max(w, d) * 0.92));
    return {
      minX: b.minX * ratio, maxX: b.maxX * ratio,
      minZ: b.minZ * ratio, maxZ: b.maxZ * ratio,
      minDist: 10.0, maxDist,
    };
  }

  clampCameraTargets() {
    const lim = this.getCameraLimits();
    this.targetFocus.x = Math.max(lim.minX, Math.min(lim.maxX, this.targetFocus.x));
    this.targetFocus.z = Math.max(lim.minZ, Math.min(lim.maxZ, this.targetFocus.z));
    this.targetDist = Math.max(lim.minDist, Math.min(lim.maxDist, this.targetDist));
  }

  // 第五卷星之彩专属：电影《湮灭》式油膜混沌折射光幕（GLSL）+ 局部渐浓孢子云
  initColourEffects() {
    this.anomalyCenter = new T.Vector3(0, 0, 0);
    this.anomalyRadius = 11.0;
    this.sporeLevel = 0.0;

    // 柔光圆形孢子精灵贴图
    const spCanvas = document.createElement('canvas');
    spCanvas.width = 64; spCanvas.height = 64;
    const spCtx = spCanvas.getContext('2d');
    const rg = spCtx.createRadialGradient(32, 32, 1, 32, 32, 30);
    rg.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    rg.addColorStop(0.32, 'rgba(255,255,255,0.68)');
    rg.addColorStop(0.72, 'rgba(255,255,255,0.16)');
    rg.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    spCtx.fillStyle = rg;
    spCtx.fillRect(0, 0, 64, 64);
    const sporeTex = new T.CanvasTexture(spCanvas);
    sporeTex.colorSpace = T.SRGBColorSpace;

    // 高上限局部孢子池（用 setDrawRange 按 sporeLevel 控制随时间递增的浓度）
    this.maxSpores = 560;
    const pos = new Float32Array(this.maxSpores * 3);
    const col = new Float32Array(this.maxSpores * 3);
    const seed = new Float32Array(this.maxSpores);
    const palette = [
      new T.Color(0x2890ff), // 钴蓝
      new T.Color(0x32f6f0), // 虹青
      new T.Color(0xd23cff), // 紫外洋红
      new T.Color(0x52f284), // 酸绿
      new T.Color(0xff8a62), // 珊瑚橙
      new T.Color(0xeef2ff), // 珠光白紫
    ];
    for (let i = 0; i < this.maxSpores; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.6 + Math.pow(Math.random(), 0.72) * 10.5;
      pos[i * 3]     = Math.cos(a) * r;
      pos[i * 3 + 1] = 0.3 + Math.random() * 20;
      pos[i * 3 + 2] = Math.sin(a) * r;
      const c = palette[i % palette.length];
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      seed[i] = Math.random() * Math.PI * 2;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    geo.setDrawRange(0, 0);
    const mat = new T.PointsMaterial({
      size: 0.9, map: sporeTex, vertexColors: true, transparent: true, opacity: 0.75,
      blending: T.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false,
    });
    this.colourPoints = new T.Points(geo, mat);
    this.colourPoints.visible = false;
    this.colourSeed = seed;
    this.colourClock = 0;
    this.scene.add(this.colourPoints);

    // GLSL 《湮灭》油膜混沌折射光幕（域扭曲流动 + 肥皂泡虹彩余弦色板）
    this.shimmerUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
    };
    const shimmerVert = `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `;
    const shimmerFrag = `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      // 轻量化混沌域扭曲噪声，营造《湮灭》海报的油膜液态火焰感
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.03 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }
      // 《湮灭》色板：电光蓝、虹青、紫外洋红、酸绿与珠光白核心
      vec3 annihilationPalette(float t) {
        vec3 c1 = vec3(0.08, 0.45, 1.00);
        vec3 c2 = vec3(0.18, 0.98, 0.92);
        vec3 c3 = vec3(0.86, 0.22, 1.00);
        vec3 c4 = vec3(0.32, 0.96, 0.52);
        vec3 c5 = vec3(1.00, 0.52, 0.36);
        float p = fract(t) * 5.0;
        if (p < 1.0) return mix(c1, c2, p);
        if (p < 2.0) return mix(c2, c3, p - 1.0);
        if (p < 3.0) return mix(c3, c4, p - 2.0);
        if (p < 4.0) return mix(c4, c5, p - 3.0);
        return mix(c5, c1, p - 4.0);
      }

      void main() {
        vec2 uv = vUv;
        float rise = uTime * 0.42;
        vec2 st = vec2(uv.x * 5.0, uv.y * 2.6 - rise);
        vec2 q = vec2(fbm(st + vec2(0.0, 0.0)), fbm(st + vec2(3.2, 1.4 - rise * 0.4)));
        vec2 r = vec2(
          fbm(st + 2.4 * q + vec2(1.7, 9.2 - rise * 0.5)),
          fbm(st + 2.4 * q + vec2(8.3, 2.8 - rise * 0.7))
        );
        float chaos = fbm(st + 2.1 * r);

        // 竖向升腾火焰状丝缕，保留鲜明油膜色阶避免叠加过曝发白
        float strands = pow(max(0.0, chaos), 1.48) * 1.35;
        float xFade = pow(sin(clamp(uv.x, 0.0, 1.0) * 3.14159265), 1.55);
        float yFade = smoothstep(0.0, 0.16, uv.y) * smoothstep(1.0, 0.22, uv.y);

        // 中心保留电光蓝-紫外洋红-虹青混沌脉络，仅极小核心微泛珠光
        float core = exp(-pow((uv.x - 0.5) * 3.8, 2.0)) * smoothstep(0.92, 0.12, uv.y);
        float hueShift = chaos * 2.5 + q.x * 1.6 - r.y * 1.2 + uv.y * 0.9 + uTime * 0.18;
        vec3 col = annihilationPalette(hueShift);
        col = mix(col, vec3(0.76, 0.88, 1.0), clamp(core * pow(chaos, 2.2) * 0.42, 0.0, 0.46));

        // 边缘视角羽化，彻底消除圆柱外轮廓硬边
        float facing = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float edgeSoft = smoothstep(0.04, 0.58, facing);
        float alpha = (strands * 0.52 + core * 0.16) * xFade * yFade * edgeSoft;
        alpha *= uIntensity * 0.82;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col * (0.72 + core * 0.35), clamp(alpha, 0.0, 0.72));
      }
    `;
    const shimmerMat = new T.ShaderMaterial({
      uniforms: this.shimmerUniforms,
      vertexShader: shimmerVert,
      fragmentShader: shimmerFrag,
      transparent: true,
      depthWrite: false,
      blending: T.NormalBlending,
      side: T.DoubleSide,
    });

    this.colourVortex = new T.Group();
    // 3 张交错折射光幕（类似《湮灭》海报林间升腾的混乱色彩裂口，NormalBlending 保留高饱和色阶）
    [0, Math.PI / 3, -Math.PI / 3].forEach((rotY) => {
      const plane = new T.Mesh(new T.PlaneGeometry(16, 25, 1, 1), shimmerMat);
      plane.position.y = 11.4;
      plane.rotation.y = rotY;
      this.colourVortex.add(plane);
    });
    // 外层羽化折射光柱壳体
    const shell = new T.Mesh(new T.CylinderGeometry(3.6, 6.8, 24, 36, 1, true), shimmerMat);
    shell.position.y = 11.2;
    this.colourVortex.add(shell);
    this.colourVortex.visible = false;
    this.scene.add(this.colourVortex);

    // 地面油膜虹彩污染圆池（仅覆盖受影响的一小块区域）
    const poolFrag = `
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float dist = length(p);
        if (dist > 1.0) discard;
        float ang = atan(p.y, p.x);
        float swirl = sin(dist * 9.0 - uTime * 1.4 + ang * 3.0) * 0.5 + 0.5;
        float ripple = cos(dist * 15.0 - uTime * 2.1 - ang * 2.0) * 0.5 + 0.5;
        float h = fract(dist * 1.6 + swirl * 0.55 + ripple * 0.35 + uTime * 0.14);
        vec3 col = 0.55 + 0.45 * cos(6.28318 * (h + vec3(0.02, 0.34, 0.68)));
        float mask = pow(1.0 - dist, 1.85) * (0.45 + 0.55 * swirl);
        float alpha = mask * uIntensity * 0.58;
        gl_FragColor = vec4(col, alpha);
      }
    `;
    const poolMat = new T.ShaderMaterial({
      uniforms: this.shimmerUniforms,
      vertexShader: shimmerVert,
      fragmentShader: poolFrag,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
    });
    this.colourPool = new T.Mesh(new T.PlaneGeometry(1, 1), poolMat);
    this.colourPool.rotation.x = -Math.PI / 2;
    this.colourPool.position.y = 0.14;
    this.colourPool.visible = false;
    this.scene.add(this.colourPool);
  }

  updateColourEffects() {
    const mode = this.weatherType;
    if (!this.colourPoints || !this.colourVortex || !this.shimmerUniforms) return;
    if (mode !== 'colour_spores' && mode !== 'colour_ascent') return;
    this.colourClock += 0.016;
    const t = this.colourClock;
    const ascent = mode === 'colour_ascent';
    const lvl = Math.max(0.08, Math.min(1.0, this.sporeLevel || 0.25));
    const maxR = Math.max(5.5, this.anomalyRadius * 0.88);

    // 严格锚定在受影响的那一小块区域，不再随镜头拖动满地图漂移
    this.colourPoints.position.set(this.anomalyCenter.x, 0, this.anomalyCenter.z);
    const activeCount = Math.max(18, Math.round(this.maxSpores * lvl));
    this.colourPoints.geometry.setDrawRange(0, activeCount);

    const attr = this.colourPoints.geometry.getAttribute('position');
    const arr = attr.array;
    const seed = this.colourSeed;
    for (let i = 0; i < activeCount; i++) {
      const i3 = i * 3;
      let x = arr[i3], y = arr[i3 + 1], z = arr[i3 + 2];
      if (ascent) {
        const ang = Math.atan2(z, x) + 0.032 + 0.014 * Math.sin(t * 2.2 + seed[i]);
        const rad = Math.max(0.6, Math.hypot(x, z) * 0.994);
        x = Math.cos(ang) * rad;
        z = Math.sin(ang) * rad;
        y += 0.15 + 0.08 * Math.sin(t * 3.1 + seed[i]);
        if (y > 26 || rad < 0.7) {
          const na = Math.random() * Math.PI * 2;
          const nr = 1.0 + Math.random() * maxR;
          x = Math.cos(na) * nr; z = Math.sin(na) * nr; y = 0.25;
        }
      } else {
        y += 0.018 + 0.025 * lvl + 0.01 * Math.sin(t * 1.4 + seed[i]);
        x += Math.sin(t * 0.8 + seed[i]) * 0.026;
        z += Math.cos(t * 0.7 + seed[i]) * 0.024;
        const r = Math.hypot(x, z);
        if (y > 14 + 8 * lvl || r > maxR * 1.08) {
          const na = Math.random() * Math.PI * 2;
          const nr = 0.5 + Math.random() * maxR;
          x = Math.cos(na) * nr; z = Math.sin(na) * nr; y = 0.3;
        }
      }
      arr[i3] = x; arr[i3 + 1] = y; arr[i3 + 2] = z;
    }
    attr.needsUpdate = true;
    this.colourPoints.material.size = ascent ? 1.05 : (0.50 + 0.48 * lvl);
    this.colourPoints.material.opacity = ascent ? 0.92 : (0.34 + 0.52 * lvl);

    // GLSL 《湮灭》光幕与地面折射池
    this.shimmerUniforms.uTime.value = t;
    this.shimmerUniforms.uIntensity.value = ascent ? 1.0 : Math.min(0.45, 0.12 + lvl * 0.35);

    this.colourPool.position.set(this.anomalyCenter.x, 0.14, this.anomalyCenter.z);
    const poolSize = this.anomalyRadius * 1.95;
    this.colourPool.scale.set(poolSize, poolSize, 1);

    if (ascent) {
      this.colourVortex.position.set(this.anomalyCenter.x, 0, this.anomalyCenter.z);
      this.colourVortex.rotation.y = Math.sin(t * 0.25) * 0.22;
    }
  }

  initWeather() {
    const count = 360;
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 58;
      pos[i * 3 + 1] = Math.random() * 26;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 58;
      seed[i] = Math.random() * Math.PI * 2;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    const mat = new T.PointsMaterial({
      color: 0xf0f6ff,
      size: 0.34,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    this.weatherPoints = new T.Points(geo, mat);
    this.weatherPoints.visible = false;
    this.weatherSeed = seed;
    this.weatherType = 'none';
    this.weatherClock = 0;
    this.scene.add(this.weatherPoints);
  }

  setWeather(type = 'none') {
    this.weatherType = type || 'none';
    const fogVeil = document.getElementById('atlas-fog-veil');
    const hasFog = this.weatherType === 'fog' || this.weatherType === 'snow_fog';
    if (fogVeil) fogVeil.classList.toggle('active', hasFog);

    const colourVeil = document.getElementById('atlas-colour-veil');
    const isSpores = this.weatherType === 'colour_spores';
    const isAscent = this.weatherType === 'colour_ascent';
    if (colourVeil) {
      colourVeil.classList.toggle('subtle', isSpores);
      colourVeil.classList.toggle('active', isAscent);
    }
    if (this.colourPoints) this.colourPoints.visible = isSpores || isAscent;
    if (this.colourVortex) this.colourVortex.visible = isAscent;
    if (this.colourPool) this.colourPool.visible = isSpores || isAscent;

    if (!this.weatherPoints) return;
    // 纯雾或星之彩天气使用各自专属通道，关闭普通单色天气粒子
    if (this.weatherType === 'none' || this.weatherType === 'fog' || isSpores || isAscent) {
      this.weatherPoints.visible = false;
      return;
    }
    const mat = this.weatherPoints.material;
    if (this.weatherType === 'snow' || this.weatherType === 'snow_fog') {
      mat.color.setHex(0xf2f7ff);
      mat.size = 0.34;
      mat.opacity = 0.82;
    } else if (this.weatherType === 'rain' || this.weatherType === 'drizzle') {
      mat.color.setHex(0x9ec8e8);
      mat.size = this.weatherType === 'drizzle' ? 0.20 : 0.25;
      mat.opacity = this.weatherType === 'drizzle' ? 0.55 : 0.74;
    } else if (this.weatherType === 'spores') {
      mat.color.setHex(0x66f5e8);
      mat.size = 0.30;
      mat.opacity = 0.72;
    } else if (this.weatherType === 'ash') {
      mat.color.setHex(0xff7452);
      mat.size = 0.28;
      mat.opacity = 0.70;
    } else if (this.weatherType === 'leaves') {
      mat.color.setHex(0xd9924c);
      mat.size = 0.36;
      mat.opacity = 0.80;
    } else {
      this.weatherPoints.visible = false;
      return;
    }
    this.weatherPoints.visible = true;
  }

  updateWeather() {
    if (!this.weatherPoints || !this.weatherPoints.visible) return;
    this.weatherClock += 0.016;
    const attr = this.weatherPoints.geometry.getAttribute('position');
    const arr = attr.array;
    const seed = this.weatherSeed;
    const t = this.weatherClock;
    const w = this.weatherType;
    this.weatherPoints.position.set(this.focus.x, Math.min(0, this.focus.y - 4.0), this.focus.z);

    for (let i = 0; i < seed.length; i++) {
      const i3 = i * 3;
      let x = arr[i3], y = arr[i3 + 1], z = arr[i3 + 2];
      if (w === 'snow' || w === 'snow_fog') {
        y -= 0.065;
        x += Math.sin(t * 0.9 + seed[i]) * 0.028;
        z += Math.cos(t * 0.7 + seed[i]) * 0.022;
        if (y < 0.2) { y = 25.5; x = (Math.random() - 0.5) * 58; z = (Math.random() - 0.5) * 58; }
      } else if (w === 'fog') {
        x += 0.036 + Math.sin(t * 0.35 + seed[i]) * 0.015;
        y = Math.min(9.5, Math.max(0.8, y + Math.sin(t * 0.4 + seed[i]) * 0.012));
        if (x > 29) { x = -29; y = 1.0 + Math.random() * 8.0; z = (Math.random() - 0.5) * 58; }
      } else if (w === 'rain' || w === 'drizzle') {
        y -= w === 'drizzle' ? 0.28 : 0.42;
        x -= w === 'drizzle' ? 0.04 : 0.08;
        if (y < 0.2) { y = 25.5; x = (Math.random() - 0.5) * 58; z = (Math.random() - 0.5) * 58; }
      } else if (w === 'leaves') {
        y -= 0.042;
        x += Math.sin(t * 1.1 + seed[i]) * 0.048;
        z += Math.cos(t * 0.8 + seed[i]) * 0.032;
        if (y < 0.2) { y = 24.0; x = (Math.random() - 0.5) * 58; z = (Math.random() - 0.5) * 58; }
      } else if (w === 'spores') {
        y += 0.025;
        x += Math.sin(t * 0.6 + seed[i]) * 0.02;
        if (y > 24.0) { y = 0.4; x = (Math.random() - 0.5) * 58; z = (Math.random() - 0.5) * 58; }
      } else if (w === 'ash') {
        y += 0.032;
        x += Math.sin(t * 0.8 + seed[i]) * 0.032;
        if (y > 24.0) { y = 0.4; x = (Math.random() - 0.5) * 58; z = (Math.random() - 0.5) * 58; }
      }
      arr[i3] = x; arr[i3 + 1] = y; arr[i3 + 2] = z;
    }
    attr.needsUpdate = true;
  }

  applyLighting(modeKey, weatherOverride = null, isInterior = false, seasonOverride = null) {
    if (!this.webglReady) return;
    const m = LIGHTING_MOODS[modeKey] || LIGHTING_MOODS.day;
    // 沙盘外围虚空统一保持深黑，与羽化边缘自然融合
    this.scene.background.setHex(0x050709);
    this.scene.fog.color.setHex(m.fog);
    this.hemi.color.setHex(m.hemiSky);
    this.hemi.groundColor.setHex(m.hemiGround);
    this.hemi.intensity = m.hemiInt;
    this.keyLight.color.setHex(m.keyColor);
    this.keyLight.intensity = m.keyInt;
    this.keyLight.position.set(...m.keyPos);
    this.rimLight.color.setHex(m.rimColor);
    this.rimLight.intensity = m.rimInt;
    const effectiveWeather = isInterior ? 'none' : (weatherOverride ?? m.weather ?? 'none');
    this.denseFog = !isInterior && (Boolean(m.denseFog) || effectiveWeather === 'fog' || effectiveWeather === 'snow_fog');
    const season = seasonOverride || m.season || (effectiveWeather === 'snow' || effectiveWeather === 'snow_fog' ? 'winter' : 'autumn');
    setFoliageSeason(season);
    this.setWeather(effectiveWeather);
  }

  setVolume(volumeId) {
    const next = VOLUMES_ATLAS[volumeId] || VOLUMES_ATLAS.vol1;
    if (this.volumeId === next.id && this.$chapters.children.length === next.chapters.length) return;
    this.volumeId = next.id;
    this.volumeData = next;
    this.buildChapterStrip();
  }

  buildChapterStrip() {
    this.$chapters.innerHTML = '';
    this.$chapters.setAttribute('aria-label', `${this.volumeData.title}各小节`);
    this.volumeData.chapters.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isFanfic = Boolean(window.isFanficChapter?.(ch, this.volumeId, this.volumeData?.chapters));
      btn.className = isFanfic ? 'atlas-chapter-btn is-fanfic' : 'atlas-chapter-btn';
      if (isFanfic) btn.dataset.fanfic = 'true';
      btn.dataset.idx = String(idx);
      btn.dataset.id = ch.id;
      btn.innerHTML = `
        <div class="atlas-chapter-id">${shortChapterLabel(ch)}</div>
        <div class="atlas-chapter-name">${ch.title}</div>
        <div class="atlas-chapter-time">${ch.date}</div>
      `;
      btn.addEventListener('click', () => {
        const proceed = () => {
          this.selectChapter(idx, 0, false, true);
          window.VNRouter?.sync(`atlas/${this.volumeId}/${ch.id}`, true);
        };
        proceed();
      });
      this.$chapters.appendChild(btn);
    });
  }

  bindUI() {
    document.getElementById('btn-atlas-enter').addEventListener('click', () => {
      const chapter = this.volumeData.chapters[this.chapterIdx];
      if (!chapter) return;
      const enter = () => {
        this.close();
        this.onEnterChapter(chapter.id, this.volumeId);
      };
      enter();
    });

    document.getElementById('btn-atlas-back').addEventListener('click', () => {
      this.onClose();
    });

    document.getElementById('btn-atlas-overview')?.addEventListener('click', () => {
      this.overviewCity();
    });

    document.getElementById('btn-atlas-reset-cam').addEventListener('click', () => {
      this.recenterCamera(false);
    });

    document.getElementById('btn-atlas-ref')?.addEventListener('click', () => {
      if (this.currentRegion !== 'arkham') return;
      this.$mapRefModal?.classList.remove('hidden');
    });

    window.addEventListener('resize', () => { if (this.isOpen) this.resize(); });

    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      if (document.getElementById('archive')?.open) return;
      if (this.$mapRefModal && !this.$mapRefModal.classList.contains('hidden')) {
        if (e.key === 'Escape') this.$mapRefModal.classList.add('hidden');
        return;
      }
      if (e.key === 'Escape') {
        if (!this.$drawer.classList.contains('hidden')) this.closeDrawer();
        else this.onClose();
      } else if (e.key === 'ArrowRight' && this.chapterIdx < this.volumeData.chapters.length - 1) {
        this.selectChapter(this.chapterIdx + 1, 0, false, true);
      } else if (e.key === 'ArrowLeft' && this.chapterIdx > 0) {
        this.selectChapter(this.chapterIdx - 1, 0, false, true);
      }
    });

    this.$viewport.addEventListener('contextmenu', (e) => e.preventDefault());

    this.$viewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      this.dragging = true;
      this.dragMode = (e.button === 2 || e.shiftKey) ? 'orbit' : 'pan';
      this.downX = this.dragX = e.clientX;
      this.downY = this.dragY = e.clientY;
      this.moved = false;
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.dragging || !this.isOpen) return;
      const dx = e.clientX - this.dragX;
      const dy = e.clientY - this.dragY;
      this.dragX = e.clientX;
      this.dragY = e.clientY;
      if (Math.hypot(e.clientX - this.downX, e.clientY - this.downY) > 6) this.moved = true;

      if (this.dragMode === 'orbit') {
        this.targetYaw -= dx * 0.0055;
        this.targetPitch = Math.max(0.32, Math.min(1.24, this.targetPitch + dy * 0.0045));
      } else {
        const panSpeed = this.dist * 0.00145;
        const cos = Math.cos(this.yaw), sin = Math.sin(this.yaw);
        const moveX = (-dx * cos - dy * sin) * panSpeed;
        const moveZ = (dx * sin - dy * cos) * panSpeed;
        this.targetFocus.x += moveX;
        this.targetFocus.z += moveZ;
        this.clampCameraTargets();
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (!this.dragging) return;
      const wasClick = !this.moved;
      this.dragging = false;
      if (wasClick && this.isOpen && !this.$drawer.classList.contains('hidden')) {
        if (!e.target.closest('#atlas-drawer, #atlas-dock, #atlas-topbar, .modal-backdrop')) {
          this.closeDrawer();
        }
      }
    });

    this.$viewport.addEventListener('wheel', (e) => {
      if (!this.isOpen) return;
      e.preventDefault();
      this.targetDist += e.deltaY * 0.028;
      this.clampCameraTargets();
    }, { passive: false });
  }

  open(chapterId = '1.1', volumeId = null, showDrawer = false) {
    const inferredVol = volumeId || window.getVolumeByChapterId(chapterId).id;
    this.setVolume(inferredVol);
    const foundIdx = this.volumeData.chapters.findIndex((c) => c.id === chapterId);
    const idx = foundIdx >= 0 ? foundIdx : 0;

    this.isOpen = true;
    this.$screen.classList.remove('hidden');
    if (!showDrawer) this.closeDrawer();
    this.resize();
    this.selectChapter(idx, 0, true, showDrawer);
    if (this.webglReady && !this.rafId) this.loop();
  }

  openDrawer() { this.$drawer.classList.remove('hidden'); }
  closeDrawer() { this.$drawer.classList.add('hidden'); }

  updateRefButton() {
    if (!this.$refBtn) return;
    const isArkham = this.currentRegion === 'arkham';
    this.$refBtn.hidden = !isArkham;
    if (!isArkham && this.$mapRefModal && !this.$mapRefModal.classList.contains('hidden')) {
      this.$mapRefModal.classList.add('hidden');
    }
  }

  close() {
    this.isOpen = false;
    this.transitionToken++;
    clearTimeout(this.transitionTimer);
    this.$fx.hidden = true;
    this.closeDrawer();
    this.$screen.classList.add('hidden');
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  scrollChapterToCenterLeft(btn) {
    const strip = this.$chapters;
    if (!btn || !strip) return;
    const targetLeft = Math.max(0, btn.offsetLeft - strip.clientWidth * 0.30 + btn.offsetWidth * 0.5);
    strip.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }

  overviewCity() {
    if (!this.webglReady) return;
    // 若当前在室内剖面，切回所在大区室外全景（默认阿卡姆）
    if (this.currentInterior) {
      const outdoor = this.currentRegion || 'arkham';
      if (this.activeGroup) this.scene.remove(this.activeGroup);
      if (!this.regionCache.has(outdoor)) {
        this.regionCache.set(outdoor, buildRegionMap(outdoor));
      }
      this.activeGroup = this.regionCache.get(outdoor);
      this.scene.add(this.activeGroup);
      this.currentInterior = null;
      this.applyLighting('day');
    }
    this.closeDrawer();
    if (this.currentRegion === 'arkham') {
      this.targetFocus.set(-4, 0.6, -4);
      this.targetYaw = 0.06;
      this.targetPitch = 0.84;
      this.targetDist = 76;
    } else if (this.currentRegion === 'depths') {
      this.targetFocus.set(0, -1.8, 0);
      this.targetYaw = 0.16;
      this.targetPitch = 0.56;
      this.targetDist = 74;
    } else if (this.currentRegion === 'jianghai') {
      this.targetFocus.set(-2, 0.8, 0);
      this.targetYaw = 0.05;
      this.targetPitch = 0.80;
      this.targetDist = 62;
    } else if (this.currentRegion === 'cretaceous') {
      this.targetFocus.set(0, 0.8, 0);
      this.targetYaw = 0.06;
      this.targetPitch = 0.78;
      this.targetDist = 68;
    } else if (this.currentRegion === 'elderCity' || this.currentRegion === 'australia1935') {
      this.targetFocus.set(0, 1.0, -1);
      this.targetYaw = 0.06;
      this.targetPitch = 0.72;
      this.targetDist = 66;
    } else if (['ancientYan', 'salem'].includes(this.currentRegion)) {
      this.targetFocus.set(0, 0.8, -1);
      this.targetYaw = 0.06;
      this.targetPitch = 0.76;
      this.targetDist = 58;
    } else if (this.currentRegion === 'shallowDream') {
      this.targetFocus.set(0, 7.0, -2);
      this.targetYaw = 0.08;
      this.targetPitch = 0.46;
      this.targetDist = 48;
    } else if (this.currentRegion === 'dreamlands') {
      this.targetFocus.set(0, 2.5, 0);
      this.targetYaw = 0.06;
      this.targetPitch = 0.68;
      this.targetDist = 92;
    } else if (this.currentRegion === 'jianghaiSchool') {
      this.targetFocus.set(-2, 1.5, 1);
      this.targetYaw = 0.05;
      this.targetPitch = 0.72;
      this.targetDist = 88;
    } else if (this.currentRegion === 'jianghaiAlt') {
      this.targetFocus.set(0, 2.0, 2);
      this.targetYaw = 0.05;
      this.targetPitch = 0.68;
      this.targetDist = 90;
    } else if (this.currentRegion === 'chicago') {
      this.targetFocus.set(0, 2.5, 0);
      this.targetYaw = 0.08;
      this.targetPitch = 0.68;
      this.targetDist = 66;
    } else if (this.currentRegion === 'harvard') {
      this.targetFocus.set(0, 1.8, 0);
      this.targetYaw = 0.06;
      this.targetPitch = 0.72;
      this.targetDist = 62;
    } else if (this.currentRegion === 'mountain') {
      this.targetFocus.set(0, 3.2, 6);
      this.targetYaw = 0.08;
      this.targetPitch = 0.56;
      this.targetDist = 92;
    } else if (this.currentRegion === 'meadowHill') {
      this.targetFocus.set(0, 2.2, 0);
      this.targetYaw = 0.08;
      this.targetPitch = 0.56;
      this.targetDist = 60;
    } else if (this.currentRegion === 'boardGameShop') {
      this.targetFocus.set(0, 1.2, 0);
      this.targetYaw = 0.06;
      this.targetPitch = 0.56;
      this.targetDist = 22;
    } else if (this.currentRegion === 'kadathSunset') {
      this.targetFocus.set(0, 6.0, -2);
      this.targetYaw = 0.16;
      this.targetPitch = 0.38;
      this.targetDist = 72;
    } else if (this.currentRegion === 'pineMotel') {
      this.targetFocus.set(-2, 2.6, -2);
      this.targetYaw = 0.20;
      this.targetPitch = 0.44;
      this.targetDist = 42;
    } else if (this.currentRegion === 'beihuangSafeHouse') {
      this.targetFocus.set(0, 1.8, -1.0);
      this.targetYaw = 0.08;
      this.targetPitch = 0.48;
      this.targetDist = 30;
    } else if (this.currentRegion === 'arkhamAirfield') {
      this.targetFocus.set(-2, 2.5, 0);
      this.targetYaw = 0.22;
      this.targetPitch = 0.42;
      this.targetDist = 56;
    } else if (['jianghaiUni', 'wreck', 'quail'].includes(this.currentRegion)) {
      this.targetFocus.set(0, 0.8, 0);
      this.targetYaw = 0.06;
      this.targetPitch = 0.78;
      this.targetDist = 46;
    } else {
      this.targetFocus.set(0, 0.6, 0);
      this.targetYaw = 0.05;
      this.targetPitch = 0.72;
      this.targetDist = 34;
    }
  }

  recenterCamera(snap = false) {
    const stop = this.volumeData.chapters[this.chapterIdx]?.stops[this.stopIdx];
    const anchor = stop ? STOP_ANCHORS[stop.key] : null;
    if (!anchor) return;
    this.targetYaw = anchor.yaw ?? 0.05;
    this.targetPitch = anchor.pitch ?? (stop.key === 'room' ? 1.14 : anchor.layout ? 1.09 : anchor.openRoom ? .83 : anchor.interior ? 0.54 : 0.6);
    this.targetDist = anchor.dist;
    const fx = anchor.interior ? 0 : anchor.cx;
    const fz = anchor.interior ? 0 : anchor.cz;
    const drawerOpen = Boolean(this.$drawer && !this.$drawer.classList.contains('hidden'));
    const shiftAmt = (this.camera.aspect > 1.1)
      ? (drawerOpen
          ? (anchor.openRoom ? 1.15 : Math.min(3.6, this.targetDist * 0.085))
          : (anchor.openRoom ? 0.85 : 0))
      : 0;
    const shiftX = Math.cos(this.targetYaw) * shiftAmt;
    const shiftZ = -Math.sin(this.targetYaw) * shiftAmt;
    const baseElev = anchor.baseY ?? anchor.floorY ?? 0;
    const fy = anchor.interior ? 0.8 : (anchor.fy ?? (baseElev + 0.8));
    this.targetFocus.set(fx + shiftX, fy, fz + shiftZ);
    if (snap) {
      this.focus.copy(this.targetFocus);
      this.yaw = this.targetYaw;
      this.pitch = this.targetPitch;
      this.dist = this.targetDist;
    }
  }

  selectChapter(chapterIdx, stopIdx = 0, instant = false, showDrawer = true) {
    this.chapterIdx = chapterIdx;
    const chapter = this.volumeData.chapters[chapterIdx];
    if (!chapter) return;

    this.$chapters.querySelectorAll('.atlas-chapter-btn').forEach((btn, i) => {
      const active = i === chapterIdx;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
      if (active) this.scrollChapterToCenterLeft(btn);
    });

    this.$drawerId.textContent = shortChapterLabel(chapter);
    this.$drawerDate.textContent = chapter.date;
    this.$drawerTitle.textContent = chapter.title;
    this.$drawerSummary.textContent = chapter.summary || '';

    this.$stops.innerHTML = '';
    if (chapter.stops.length > 1) {
      chapter.stops.forEach((stop, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `atlas-stop-btn ${i === stopIdx ? 'active' : ''}`;
        b.textContent = stop.label;
        b.addEventListener('click', () => this.selectStop(i, false));
        this.$stops.appendChild(b);
      });
    }

    if (showDrawer) this.openDrawer();
    this.selectStop(stopIdx, instant);
    this.updateVoiceProgress(chapter.id);
    this.onChapterChange(chapter.id, this.volumeId);
  }

  async updateVoiceProgress(chapterId) {
    if (!this.$voiceCount || !this.$voiceFill) return;
    const seq = ++this._voiceProgSeq;
    this.$voiceCount.textContent = '加载中…';
    this.$voiceFill.style.width = '0%';
    let total, voiced;
    try {
      ({ total, voiced } = await window.chapterVoiceProgress(chapterId));
    } catch (error) {
      if (seq !== this._voiceProgSeq) return;
      console.warn('[Atlas] 配音进度加载失败', error);
      this.$voiceCount.textContent = '暂不可用';
      return;
    }
    if (seq !== this._voiceProgSeq) return;
    if (!total) {
      this.$voiceCount.textContent = '无对话';
      return;
    }
    const pct = Math.round((voiced / total) * 100);
    this.$voiceCount.textContent = voiced === 0
      ? `0 / ${total} · 待配音`
      : `${voiced} / ${total} · ${pct}%`;
    this.$voiceFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  }

  selectStop(stopIdx, instant = false) {
    this.stopIdx = stopIdx;
    const chapter = this.volumeData.chapters[this.chapterIdx];
    const stop = chapter?.stops[stopIdx];
    if (!stop) return;
    const anchor = STOP_ANCHORS[stop.key];
    if (!anchor) return;

    this.$stops.querySelectorAll('.atlas-stop-btn').forEach((b, i) => {
      b.classList.toggle('active', i === stopIdx);
    });

    const nextRegion = anchor.region;
    const nextInterior = anchor.interior ? stop.key : null;

    const applyScene = (snapCamera) => {
      if (!this.webglReady) {
        document.getElementById('atlas-fb-title').textContent = `${shortChapterLabel(chapter)} · ${chapter.title}`;
        document.getElementById('atlas-fb-place').textContent = `${stop.label} · ${chapter.date}`;
        return;
      }

      const needSwap = nextInterior
        ? this.currentInterior !== nextInterior
        : (this.currentInterior !== null || this.currentRegion !== nextRegion);

      if (needSwap) {
        if (this.activeGroup) this.scene.remove(this.activeGroup);
        if (nextInterior) {
          if (!this.interiorCache.has(nextInterior)) {
            this.interiorCache.set(nextInterior, buildInteriorMap(nextInterior));
          }
          this.activeGroup = this.interiorCache.get(nextInterior);
        } else {
          if (!this.regionCache.has(nextRegion)) {
            this.regionCache.set(nextRegion, buildRegionMap(nextRegion));
          }
          this.activeGroup = this.regionCache.get(nextRegion);
        }
        this.scene.add(this.activeGroup);
      }

      for (const prop of this.activeGroup.userData.festivalProps || []) prop.visible=stop.sceneState !== 'aftermath';
      this.currentRegion = nextRegion;
      this.currentInterior = nextInterior;
      this.updateRefButton();
      this.updateVoidSkirt();
      this.anomalyCenter.set(anchor.cx || 0, 0, anchor.cz || 0);
      this.anomalyRadius = stop.anomalyRadius || 11.0;
      this.sporeLevel = stop.sporeLevel ?? (stop.weather === 'colour_ascent' ? 1.0 : stop.weather === 'colour_spores' ? 0.45 : 0.0);
      this.applyLighting(
        stop.lighting || anchor.lighting,
        stop.weather ?? anchor.weather ?? null,
        Boolean(nextInterior),
        stop.season || anchor.season || null,
      );
      setFoliageAnomaly(
        nextInterior ? 'none' : (stop.anomaly || 'none'),
        this.activeGroup,
        nextInterior ? null : this.anomalyCenter,
        this.anomalyRadius,
      );

      while (this.pawnGroup.children.length) this.pawnGroup.remove(this.pawnGroup.children[0]);
      const baseX = nextInterior ? 0 : anchor.cx;
      const baseZ = nextInterior ? 0 : anchor.cz;
      const pawnScale = anchor.openRoom ? .55 : nextInterior ? INTERIOR_PAWN_SCALE : OUTDOOR_PAWN_SCALE;
      const debris = this.activeGroup.userData.fallenLight;
      if (debris) {
        debris.visible = ['wreck','passage','study'].includes(anchor.layout);
        this.activeGroup.userData.hallLamp.visible = !debris.visible;
      }
      syncSimonApartment(this.activeGroup,chapter.id,stop);
      syncCanonSunset(this.activeGroup,stop);
      stop.cast.forEach(([name, dx, dz, state = 'standing', yOverride = null]) => {
        const baseY = anchor.baseY ?? 0;
        const [x,z,localH,pose] = anchor.openRoom
          ? anchor.layout ? districtSlot(anchor.layout,dx,dz,state) : roomSlot(dx,dz,state)
          : [dx,dz,stop.floorY ?? anchor.floorY ?? 0,state];
        const height = yOverride ?? (anchor.openRoom ? baseY + localH : localH);
        const pawn = storyPawn(this.pawnGroup,name,baseX+x,baseZ+z,pawnScale,pose);
        pawn.name = name;
        pawn.userData.pose = pose;
        pawn.position.y = height;
        settlePawn(pawn,pose,height);
      });

      this.recenterCamera(snapCamera);
      this.clampCameraTargets();
      if (snapCamera) {
        this.focus.copy(this.targetFocus);
        this.dist = this.targetDist;
      }
      this.updateCamera();
      this.renderer.render(this.scene, this.camera);
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const regionChanged = Boolean(this.currentRegion) && this.currentRegion !== nextRegion;
    const interiorChanged = this.currentInterior !== nextInterior;

    if (!instant && !reduced && regionChanged) {
      const mode = (nextRegion === 'pacific' || this.currentRegion === 'pacific') ? 'takeoff' : 'mist';
      this.playTransition(mode, REGIONS[nextRegion].label, () => applyScene(true));
    } else if (!instant && !reduced && interiorChanged) {
      if (nextInterior) this.targetDist = Math.max(10.5, this.dist - 3.2);
      this.playTransition('interior', '', () => applyScene(true), 420, 520);
    } else {
      applyScene(instant);
    }
  }

  playTransition(mode, label, onSwap, swapMs = 520, endMs = 640) {
    const token = ++this.transitionToken;
    clearTimeout(this.transitionTimer);
    this.$fx.className = `mode-${mode}`;
    this.$fxLabel.textContent = label;
    this.$fx.hidden = false;

    this.transitionTimer = setTimeout(() => {
      if (token !== this.transitionToken) return;
      onSwap();
      this.transitionTimer = setTimeout(() => {
        if (token !== this.transitionToken) return;
        this.$fx.hidden = true;
        this.$fx.className = '';
      }, endMs);
    }, swapMs);
  }

  resize() {
    if (!this.webglReady) return;
    const rect = this.$viewport.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  updateCamera() {
    this.focus.lerp(this.targetFocus, 0.09);
    this.yaw += (this.targetYaw - this.yaw) * 0.095;
    this.pitch += (this.targetPitch - this.pitch) * 0.095;
    this.dist += (this.targetDist - this.dist) * 0.095;

    const aspect = this.camera.aspect || 1.6;
    const responsiveDist = aspect < 1.1 ? this.dist * (1.28 / Math.max(0.55, aspect)) : this.dist;
    this.scene.fog.near = this.denseFog ? Math.max(4, responsiveDist - 4) : responsiveDist + 24;
    this.scene.fog.far = this.denseFog ? responsiveDist + 36 : responsiveDist + 78;

    const cx = this.focus.x + Math.sin(this.yaw) * Math.cos(this.pitch) * responsiveDist;
    const cy = this.focus.y + Math.sin(this.pitch) * responsiveDist;
    const cz = this.focus.z + Math.cos(this.yaw) * Math.cos(this.pitch) * responsiveDist;
    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(this.focus.x, this.focus.y + 0.1, this.focus.z);
  }

  loop() {
    if (!this.isOpen || document.hidden || this.bookMotionHold) { this.rafId = null; return; }
    this.updateCamera();
    this.updateWeather();
    this.updateColourEffects();
    this.renderer.render(this.scene, this.camera);
    this.rafId = requestAnimationFrame(() => this.loop());
  }
}

window.VolumeAtlas = VolumeAtlas;
