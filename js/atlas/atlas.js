import { storyPawn, settlePawn } from './pawn-states.js?v=20261227w';
import { districtSlot } from './district-rooms.js?v=20261227o';
import { roomSlot } from './open-rooms.js?v=20261227o';
/**
 * VolumeAtlas — 共享 96×72 阿卡姆/密大 3D 沙盘、昼夜光照、多卷切换与考据图纸视图
 */
import * as T from '../../assets/vendor/three/three.module.min.js';
import { VOLUMES_ATLAS, REGIONS, STOP_ANCHORS, LIGHTING_MOODS } from './places.js?v=20261230n';
import { buildRegionMap, buildInteriorMap } from './scenery.js?v=20261228m';
import { buildCharacterPawn, setFoliageSeason } from './models.js?v=20261228h';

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
    this.$stops = document.getElementById('atlas-stops');
    this.$chapters = document.getElementById('atlas-chapters');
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
  }

  initScene() {
    try {
      const gl = this.$canvas.getContext('webgl2') || this.$canvas.getContext('webgl');
      if (!gl) throw new Error('WebGL unavailable');
      this.renderer = new T.WebGLRenderer({ canvas: this.$canvas, antialias: true, alpha: false });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = T.PCFSoftShadowMap;
      this.renderer.toneMapping = T.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.06;

      this.scene = new T.Scene();
      this.scene.background = new T.Color(0x6f8b96);
      this.scene.fog = new T.Fog(0x76919a, 82, 235);
      this.camera = new T.PerspectiveCamera(36, 16 / 9, 0.2, 380);

      this.hemi = new T.HemisphereLight(0xf4f0e4, 0x5c5342, 1.05);
      this.scene.add(this.hemi);

      this.keyLight = new T.DirectionalLight(0xfff0d4, 2.35);
      this.keyLight.position.set(34, 48, 28);
      this.keyLight.castShadow = true;
      this.keyLight.shadow.mapSize.set(2048, 2048);
      this.keyLight.shadow.camera.near = 4;
      this.keyLight.shadow.camera.far = 175;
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
      this.initWeather();
      this.$fallback.hidden = true;
    } catch (err) {
      console.warn('[VolumeAtlas] WebGL fallback:', err);
      this.webglReady = false;
      this.$canvas.style.display = 'none';
      this.$fallback.hidden = false;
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

    if (!this.weatherPoints) return;
    // 纯雾天气仅使用灰白雾蒙蒙滤镜与远景雾效，不显示粒子点
    if (this.weatherType === 'none' || this.weatherType === 'fog') {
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
    this.weatherPoints.position.set(this.focus.x, 0, this.focus.z);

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
    this.scene.background.setHex(m.bg);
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
      btn.className = 'atlas-chapter-btn';
      btn.dataset.idx = String(idx);
      btn.dataset.id = ch.id;
      btn.innerHTML = `
        <div class="atlas-chapter-id">${shortChapterLabel(ch)}</div>
        <div class="atlas-chapter-name">${ch.title}</div>
        <div class="atlas-chapter-time">${ch.date}</div>
      `;
      btn.addEventListener('click', () => {
        this.selectChapter(idx, 0, false, true);
        window.VNRouter?.sync(`atlas/${this.volumeId}/${ch.id}`, true);
      });
      this.$chapters.appendChild(btn);
    });
  }

  bindUI() {
    document.getElementById('btn-atlas-enter').addEventListener('click', () => {
      const chapter = this.volumeData.chapters[this.chapterIdx];
      if (!chapter) return;
      this.close();
      this.onEnterChapter(chapter.id, this.volumeId);
    });

    document.getElementById('btn-atlas-back').addEventListener('click', () => {
      this.close();
      this.onClose();
    });

    document.getElementById('btn-atlas-overview')?.addEventListener('click', () => {
      this.overviewCity();
    });

    document.getElementById('btn-atlas-reset-cam').addEventListener('click', () => {
      this.recenterCamera(false);
    });

    document.getElementById('btn-atlas-ref')?.addEventListener('click', () => {
      this.$mapRefModal?.classList.remove('hidden');
    });

    window.addEventListener('resize', () => { if (this.isOpen) this.resize(); });

    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      if (this.$mapRefModal && !this.$mapRefModal.classList.contains('hidden')) {
        if (e.key === 'Escape') this.$mapRefModal.classList.add('hidden');
        return;
      }
      if (e.key === 'Escape') {
        if (!this.$drawer.classList.contains('hidden')) this.closeDrawer();
        else { this.close(); this.onClose(); }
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
        const bounds = this.currentInterior
          ? { minX: -4.5, maxX: 4.5, minZ: -3.2, maxZ: 3.2 }
          : (REGIONS[this.currentRegion]?.bounds || { minX: -14, maxX: 14, minZ: -8, maxZ: 8 });
        this.targetFocus.x = Math.max(bounds.minX, Math.min(bounds.maxX, this.targetFocus.x + moveX));
        this.targetFocus.z = Math.max(bounds.minZ, Math.min(bounds.maxZ, this.targetFocus.z + moveZ));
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
      // 允许平滑拉远至全城鸟瞰，一览整个 124×92 阿卡姆市环抱密大校区
      this.targetDist = Math.max(10.0, Math.min(112.0, this.targetDist + e.deltaY * 0.028));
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
      this.targetDist = 92;
    } else if (this.currentRegion === 'depths') {
      this.targetFocus.set(0, 0.8, 0);
      this.targetYaw = 0.05;
      this.targetPitch = 0.80;
      this.targetDist = 66;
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
    } else if (['mountain', 'meadowHill'].includes(this.currentRegion)) {
      this.targetFocus.set(0, 0.8, -1);
      this.targetYaw = 0.06;
      this.targetPitch = 0.76;
      this.targetDist = 62;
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
    this.targetYaw = 0.05;
    this.targetPitch = anchor.pitch ?? (stop.key === 'room' ? 1.14 : anchor.layout ? 1.09 : anchor.openRoom ? .83 : anchor.interior ? 0.54 : 0.6);
    this.targetDist = anchor.dist;
    const fx = anchor.interior ? 0 : anchor.cx;
    const fz = anchor.interior ? 0 : anchor.cz;
    const panelShift = anchor.openRoom && this.camera.aspect > 1.1 ? .85 : 0;
    this.targetFocus.set(fx + panelShift, 0.8, fz);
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

      this.currentRegion = nextRegion;
      this.currentInterior = nextInterior;
      this.applyLighting(
        stop.lighting || anchor.lighting,
        stop.weather ?? anchor.weather ?? null,
        Boolean(nextInterior),
        stop.season || anchor.season || null,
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
      stop.cast.forEach(([name, dx, dz, state = 'standing']) => {
        const [x,z,height,pose] = anchor.openRoom
          ? anchor.layout ? districtSlot(anchor.layout,dx,dz,state) : roomSlot(dx,dz,state)
          : [dx,dz,0,state];
        const pawn = storyPawn(this.pawnGroup,name,baseX+x,baseZ+z,pawnScale,pose);
        pawn.name = name;
        pawn.userData.pose = pose;
        pawn.position.y = height;
        settlePawn(pawn,pose,height);
      });

      this.recenterCamera(snapCamera);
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
    if (!this.isOpen) { this.rafId = null; return; }
    this.updateCamera();
    this.updateWeather();
    this.renderer.render(this.scene, this.camera);
    this.rafId = requestAnimationFrame(() => this.loop());
  }
}

window.VolumeAtlas = VolumeAtlas;
