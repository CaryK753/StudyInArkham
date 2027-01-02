/**
 * AudioManager — 授权与原创配乐淡入淡出、公开录音音效和背景氛围回退
 */
window.BGM_TRACKS = {
  carolDistant: { label: 'The Carol of the Old Ones · HPLHS', src: 'assets/bgm/carol-distant.mp3' },
  crowsPrelude: { label: 'Crows Over The City · Carlos Viola', src: 'assets/bgm/crows-prelude.mp3' },
  diesPrelude: { label: "Dies irae · Giuseppe Verdi", src: "assets/bgm/dies-irae-prelude.mp3?v=4", loop: false },
  mystery_campus: {
    label: 'Comfortable Mystery · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/mystery_campus.mp3',
    fallbackMood: 'mystery',
  },
  dark_archive: {
    label: 'Dark Hallway · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/dark_archive.mp3',
    fallbackMood: 'archive',
  },
  cosmic_dread: {
    label: 'Deep Noise · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/cosmic_dread.mp3',
    fallbackMood: 'dread',
  },
  tense_horror: {
    label: 'An Upsetting Theme · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/tense_horror.mp3',
    fallbackMood: 'tense',
  },
  warm_dorm: {
    label: 'Fresh Air · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/warm_dorm.mp3',
    fallbackMood: 'warm',
  },
  reading_room: {
    label: '阅览室 · 原创室内乐',
    src: 'assets/bgm/reading_room.mp3',
    fallbackMood: 'mystery',
  },
  field_notes: {
    label: '林间笔记 · 原创室内乐',
    src: 'assets/bgm/field_notes.mp3',
    fallbackMood: 'warm',
  },
  threshold: {
    label: '阈限 · 原创室内乐',
    src: 'assets/bgm/threshold.mp3',
    fallbackMood: 'dread',
  },
  shanghai_afternoon: {
    label: 'Evening Fall (Piano) · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/shanghai_afternoon.mp3',
    fallbackMood: 'warm',
  },
  ny_transit: {
    label: 'Night on the Docks (Sax) · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/ny_transit.mp3',
    fallbackMood: 'mystery',
  },
  hospital_quiet: {
    label: 'Touching Moments Two · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/hospital_quiet.mp3',
    fallbackMood: 'warm',
  },
  alchemy_class: {
    label: 'Mysterioso March · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/alchemy_class.mp3',
    fallbackMood: 'archive',
  },
  night_prowl: {
    label: 'Private Reflection · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/night_prowl.mp3',
    fallbackMood: 'dread',
  },
  cafe_autumn: {
    label: 'Smooth Lovin · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/cafe_autumn.mp3',
    fallbackMood: 'warm',
  },
  jazz_speakeasy: {
    label: 'Dances and Dames · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/jazz_speakeasy.mp3',
    fallbackMood: 'warm',
  },
  noir_investigation: {
    label: 'Covert Affair · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/noir_investigation.mp3',
    fallbackMood: 'mystery',
  },
  winter_river: {
    label: 'Winter Reflections · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/winter_river.mp3',
    fallbackMood: 'warm',
  },
  carter_dread: {
    label: 'Oppressive Gloom · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/carter_dread.mp3',
    fallbackMood: 'dread',
  },
  sneaky_snitch: {
    label: 'Sneaky Snitch · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/sneaky_snitch.mp3',
    fallbackMood: 'mystery',
  },
  ossuary_rest: {
    label: 'Ossuary 5 - Rest · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/ossuary_rest.mp3',
    fallbackMood: 'dread',
  },
  floating_cities: {
    label: 'Floating Cities · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/floating_cities.mp3',
    fallbackMood: 'mystery',
  },
  eastern_thought: {
    label: 'Eastern Thought · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/eastern_thought.mp3',
    fallbackMood: 'warm',
  },
  curse_scarab: {
    label: 'Curse of the Scarab · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/curse_scarab.mp3',
    fallbackMood: 'archive',
  },
  ritual: {
    label: 'Ritual · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/ritual.mp3',
    fallbackMood: 'dread',
  },
  dreamy_flashback: {
    label: 'Dreamy Flashback · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/dreamy_flashback.mp3',
    fallbackMood: 'warm',
  },
  anguish: {
    label: 'Anguish · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/anguish.mp3',
    fallbackMood: 'tense',
  },
  moonlight_hall: {
    label: 'Moonlight Hall · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/moonlight_hall.mp3',
    fallbackMood: 'archive',
  },
  ishikari_lore: {
    label: 'Ishikari Lore · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/ishikari_lore.mp3',
    fallbackMood: 'warm',
  },
  gymnopedie_no1: {
    label: 'Gymnopedie No 1 · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/gymnopedie_no1.mp3',
    fallbackMood: 'warm',
  },
  enchanted_valley: {
    label: 'Enchanted Valley · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/enchanted_valley.mp3',
    fallbackMood: 'warm',
  },
  clash_defiant: {
    label: 'Clash Defiant · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/clash_defiant.mp3',
    fallbackMood: 'tense',
  },
  echoes_of_time: {
    label: 'Echoes of Time · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/echoes_of_time.mp3',
    fallbackMood: 'dread',
  },
  unseen_horrors: {
    label: 'Unseen Horrors · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/unseen_horrors.mp3',
    fallbackMood: 'tense',
  },
  rites: {
    label: 'Rites · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/rites.mp3',
    fallbackMood: 'archive',
  },
  ancient_rite: {
    label: 'Ancient Rite · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/ancient_rite.mp3',
    fallbackMood: 'tense',
  },
  prelude_in_c: {
    label: 'Prelude in C (BWV 846, Bach) · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/prelude_in_c.mp3',
    fallbackMood: 'warm',
  },
  danse_macabre: {
    label: 'Danse Macabre (Saint-Saëns) · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/danse_macabre.mp3',
    fallbackMood: 'tense',
  },
  shenyang: {
    label: 'Shenyang · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/shenyang.mp3',
    fallbackMood: 'warm',
  },
  frozen_star: {
    label: 'Frozen Star · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/frozen_star.mp3',
    fallbackMood: 'dread',
  },
  lost_frontier: {
    label: 'Lost Frontier · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/lost_frontier.mp3',
    fallbackMood: 'archive',
  },
  ghost_processional: {
    label: 'Ghost Processional · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/ghost_processional.mp3',
    fallbackMood: 'dread',
  },
  colorless_aura: {
    label: 'Colorless Aura · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/colorless_aura.mp3',
    fallbackMood: 'dread',
  },
  cambodian_odyssey: {
    label: 'Cambodian Odyssey · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/cambodian_odyssey.mp3',
    fallbackMood: 'mystery',
  },
  gymnopedie_no2: {
    label: 'Gymnopedie No 2 (Satie) · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/gymnopedie_no2.mp3',
    fallbackMood: 'warm',
  },
  shadowlands_horizon: {
    label: 'Shadowlands 1 - Horizon · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/shadowlands_horizon.mp3',
    fallbackMood: 'dread',
  },
  bossa_cafe: {
    label: 'BossaBossa · Kevin MacLeod (CC-BY 4.0)',
    src: 'assets/bgm/bossa_cafe.mp3',
    fallbackMood: 'warm',
  },
};

const recordedCues = {
  plane: { src: 'assets/sfx/plane.wav', volume: 0.29 },
  horn: { src: 'assets/sfx/horn.wav', volume: 0.18 },
  bells: { src: 'assets/sfx/bells.wav', volume: 0.23 },
  clock: { src: 'assets/sfx/clock.wav', volume: 0.24 },
  storm: { src: 'assets/sfx/storm.wav', volume: 0.30 },
  wave: { src: 'assets/sfx/wave.wav', volume: 0.22 },
  birds: { src: 'assets/sfx/birds.wav', volume: 0.26 },
  night: { src: 'assets/sfx/night.wav', volume: 0.23 },
  crow: { src: 'assets/sfx/crow.wav', volume: 0.18 },
  hinge: { src: 'assets/sfx/hinge.wav', volume: 0.23 },
  sip: { src: 'assets/sfx/sip.wav', volume: 0.21 },
  knock: { src: 'assets/sfx/knock.wav', volume: 0.22 },
  page: { src: 'assets/sfx/page.wav', volume: 0.34 },
  chapter_enter: { src: 'assets/sfx/chapter_enter.wav', volume: 0.28 },
  door: { src: 'assets/sfx/door.wav', volume: 0.21 },
  steps: { src: 'assets/sfx/steps.wav', volume: 0.22 },
  school: { src: 'assets/sfx/school.wav', volume: 0.20 },
  chimes: { src: 'assets/sfx/chimes.wav', volume: 0.16 },
  wind: { src: 'assets/sfx/wind.wav', volume: 0.17 },
  ink: { src: 'assets/sfx/ink.wav', volume: 0.18 },
  rain: { src: 'assets/sfx/rain.wav', volume: 0.24 },
  glass: { src: 'assets/sfx/glass.wav', volume: 0.20 },
  pour: { src: 'assets/sfx/pour.wav', volume: 0.22 },
  fire: { src: 'assets/sfx/fire.wav', volume: 0.18 },
  dog: { src: 'assets/sfx/dog.wav', volume: 0.20 },
  thunder: { src: 'assets/sfx/thunder.wav', volume: 0.28 },
  cat: { src: 'assets/sfx/cat.wav', volume: 0.20 },
  cat_tabby: { src: 'assets/sfx/cat_tabby.wav', volume: 0.24 },
  applause: { src: 'assets/sfx/applause.wav', volume: 0.20 },
  tick: { src: 'assets/sfx/tick.wav', volume: 0.18 },
  alarm: { src: 'assets/sfx/alarm.wav', volume: 0.20 },
  train: { src: 'assets/sfx/train.wav', volume: 0.24 },
  drip: { src: 'assets/sfx/drip.wav', volume: 0.18 },
  breath: { src: 'assets/sfx/breath.wav', volume: 0.20 },
  siren: { src: 'assets/sfx/siren.wav', volume: 0.14 },
  burst: { src: 'assets/sfx/burst.wav', volume: 0.24 },
  frogs: { src: 'assets/sfx/frogs.wav', volume: 0.22 },
  crickets: { src: 'assets/sfx/crickets.wav', volume: 0.20 },
  yith_swap: { src: 'assets/sfx/yith_swap.wav', volume: 0.24 },
  lightning_gun: { src: 'assets/sfx/lightning_gun.wav', volume: 0.26 },
  polyp_whistle: { src: 'assets/sfx/polyp_whistle.wav', volume: 0.22 },
  toxic_hiss: { src: 'assets/sfx/toxic_hiss.wav', volume: 0.22 },
  ritual_drum: { src: 'assets/sfx/ritual_drum.wav', volume: 0.28 },
  rope_bind: { src: 'assets/sfx/rope_bind.wav', volume: 0.22 },
  tape_click: { src: 'assets/sfx/tape_click.wav', volume: 0.24 },
  hall_steps: { src: 'assets/sfx/hall_steps.wav', volume: 0.22 },
  cough: { src: 'assets/sfx/cough.wav', volume: 0.20 },
  engine: { src: 'assets/sfx/engine.wav', volume: 0.20 },
  drone_rotor: { src: 'assets/sfx/drone_rotor.wav', volume: 0.22 },
  typing: { src: 'assets/sfx/typing.wav', volume: 0.18 },
  colour_shimmer: { src: 'assets/sfx/colour_shimmer.wav', volume: 0.22 },
  billiard_clack: { src: 'assets/sfx/billiard_clack.wav', volume: 0.25 },
  dice_roll: { src: 'assets/sfx/dice_roll.wav', volume: 0.24 },
  msg_ping: { src: 'assets/sfx/msg_ping.wav', volume: 0.20 },
  yith_click: { src: 'assets/sfx/yith_click.wav', volume: 0.24 },
  elder_pipe: { src: 'assets/sfx/elder_pipe.wav', volume: 0.22 },
  chuckle: { src: 'assets/sfx/chuckle.wav', volume: 0.20 },
  cave_rumble: { src: 'assets/sfx/cave_rumble.mp3', volume: 0.28 },
  shimmer_swell: { src: 'assets/sfx/shimmer_swell.mp3', volume: 0.24 },
  porcelain_shatter: { src: 'assets/sfx/porcelain_shatter.mp3', volume: 0.28 },
  elder_chant: { src: 'assets/sfx/elder_chant.mp3', volume: 0.22 },
  steam_hiss: { src: 'assets/sfx/steam_hiss.mp3', volume: 0.24 },
  wooden_creak: { src: 'assets/sfx/wooden_creak.mp3', volume: 0.22 },
  heavy_breath_run: { src: 'assets/sfx/heavy_breath_run.mp3', volume: 0.24 },
  portal_rift: { src: 'assets/sfx/portal_rift.mp3', volume: 0.26 },
  gramophone_static: { src: 'assets/sfx/gramophone_static.mp3', volume: 0.22 },
  mud_slide: { src: 'assets/sfx/mud_slide.mp3', volume: 0.26 },
  paper_tear: { src: 'assets/sfx/paper_tear.mp3', volume: 0.24 },
  clock_chime_midnight: { src: 'assets/sfx/clock_chime_midnight.mp3', volume: 0.26 },
  footsteps_snow: { src: 'assets/sfx/footsteps_snow.mp3', volume: 0.22 },
  phone_ring_vintage: { src: 'assets/sfx/phone_ring_vintage.mp3', volume: 0.24 },
  phone_hangup: { src: 'assets/sfx/phone_hangup.mp3', volume: 0.24 },
  camera_shutter_vintage: { src: 'assets/sfx/camera_shutter_vintage.mp3', volume: 0.24 },
  glass_clink_cafe: { src: 'assets/sfx/glass_clink_cafe.mp3', volume: 0.20 },
  fire_crackle_hearth: { src: 'assets/sfx/fire_crackle_hearth.mp3', volume: 0.20 },
  horse_carriage: { src: 'assets/sfx/horse_carriage.mp3', volume: 0.22 },
  wax_crack: { src: 'assets/sfx/wax_crack.mp3', volume: 0.26 },
  whisper_void: { src: 'assets/sfx/whisper_void.mp3', volume: 0.20 },
  monster_growl_deep: { src: 'assets/sfx/monster_growl_deep.mp3', volume: 0.26 },
  elder_pipe_echo: { src: 'assets/sfx/elder_pipe_echo.mp3', volume: 0.22 },
  mind_surge: { src: 'assets/sfx/mind_surge.mp3', volume: 0.26 },
  table_slam: { src: 'assets/sfx/table_slam.mp3', volume: 0.28 },
  hall_dread_drone: { src: 'assets/sfx/hall_dread_drone.mp3', volume: 0.24 },
  class_murmur: { src: 'assets/sfx/class_murmur.mp3', volume: 0.16 },
  crowd_chatter: { src: 'assets/sfx/crowd_chatter.mp3', volume: 0.18 },
};

class AudioManager {
  constructor() {
    let savedVol = 0.42;
    let savedMuted = false;
    try {
      const sv = localStorage.getItem('vividnovel_bgm_volume');
      if (sv !== null && Number.isFinite(Number(sv))) savedVol = Math.max(0, Math.min(1, Number(sv)));
      savedMuted = localStorage.getItem('vividnovel_bgm_muted') === '1';
    } catch { /* ignore */ }
    this.volume = savedVol;
    this.muted = savedMuted;
    this.effectsMuted = false;
    this.activeCue = null;
    this._lastCue = null;
    if (this.ctx && this.ctx.state === 'suspended' && this.userUnlocked) {
      // 首次点击后 AudioContext 可能尚在异步 resume，略作等待即可走 WebAudio 立即出声
      this.ctx.resume().catch(() => {});
    }
    this.activeBufferSource = null;
    this.layeredCues = new Set();
    this.layeredBufferSources = new Set();
    this.uiBufferSources = new Set();
    this.activeSfxFinish = null;
    this.sfxGen = 0;
    this.currentKey = null;
    this.currentAudio = null;
    this.fadeTimer = null;
    this.fading = new Set();
    this.ctx = null;
    this.ambientNodes = [];
    this.userUnlocked = false;
    this.bgmPaused = false;
    this.preloadedAudio = new Set();
    this.blobUrls = new Map();
    this.buffers = new Map();
    this.bufferPromises = new Map();
    this.inflightAudio = new Map();
  }

  getBuffer(url, fallbackUrl = null) {
    if (!url || !this.ctx) return Promise.resolve(null);
    const cacheKey = fallbackUrl || url;
    if (this.buffers.has(cacheKey)) return Promise.resolve(this.buffers.get(cacheKey));
    if (this.bufferPromises.has(cacheKey)) return this.bufferPromises.get(cacheKey);
    const task = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .catch((err) => {
        if (fallbackUrl && fallbackUrl !== url) {
          return fetch(fallbackUrl).then((res) => {
            if (!res.ok) throw err;
            return res.arrayBuffer();
          });
        }
        throw err;
      })
      .then((arr) => this.ctx.decodeAudioData(arr))
      .then((buf) => {
        this.buffers.set(cacheKey, buf);
        return buf;
      })
      .catch(() => null)
      .finally(() => {
        this.bufferPromises.delete(cacheKey);
      });
    this.bufferPromises.set(cacheKey, task);
    return task;
  }

  resolveSrc(src) {
    return (src && this.blobUrls.get(src)) || src;
  }

  preloadAsset(src, timeoutMs = 15000) {
    if (!src) return Promise.resolve(true);
    if (this.blobUrls.has(src)) return Promise.resolve(true);
    if (this.inflightAudio.has(src)) return this.inflightAudio.get(src);
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    const task = fetch(src, { signal: controller?.signal })
      .then(async (res) => {
        if (!res.ok) return false;
        const blob = await res.blob();
        if (!blob || blob.size === 0) return false;
        if (!this.blobUrls.has(src)) {
          this.blobUrls.set(src, URL.createObjectURL(blob));
        }
        this.preloadedAudio.add(src);
        return true;
      })
      .catch(() => false)
      .finally(() => {
        if (timer) clearTimeout(timer);
        this.inflightAudio.delete(src);
      });
    this.inflightAudio.set(src, task);
    return task;
  }

  unlock() {
    this.userUnlocked = true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !this.ctx) this.ctx = new AC();
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch {
      // ignore
    }
    if (this.currentKey && !this.muted && !this.bgmPaused && this.currentAudio && this.currentAudio.paused && !this.currentAudio.ended) {
      const a = this.currentAudio;
      a.play().then(() => {
        if (this.currentAudio === a && a.volume < this.musicLevel * 0.9) {
          this.fadeTo(a, this.musicLevel, 900);
        }
      }).catch(() => {});
    }
  }

  get musicLevel() {
    return this.volume * (this.currentAudio?.sceneGain ?? 1);
  }

  setSceneGain(value) {
    const audio = this.currentAudio;
    if (!audio || audio.sceneGain === value) return;
    audio.sceneGain = value;
    if (!audio.paused) this.fadeTo(audio, this.musicLevel, 1100);
  }

  setVolume(val) {
    const next = Math.max(0, Math.min(1, Number(val)));
    if (!Number.isFinite(next)) return this.volume;
    this.volume = next;
    // 立即终止正在进行的淡入定时器，防止拖动滑块时被旧定时器覆盖
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.currentAudio) {
      this.currentAudio.volume = this.musicLevel;
      this.currentAudio.muted = this.muted;
    }
    for (const { master } of this.ambientNodes) {
      try { master.gain.value = 0.03 * this.volume; } catch { /* ignore */ }
    }
    try { localStorage.setItem('vividnovel_bgm_volume', String(this.volume)); } catch { /* ignore */ }
    return this.volume;
  }

  pauseBGM() {
    this.bgmPaused = true;
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.currentAudio && !this.currentAudio.paused) {
      this.currentAudio.pause();
    }
    for (const audio of this.fading) {
      if (!audio.paused) audio.pause();
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  resumeBGM() {
    this.bgmPaused = false;
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.currentKey && !this.muted && this.currentAudio && this.currentAudio.paused && !this.currentAudio.ended) {
      const a = this.currentAudio;
      a.play().then(() => {
        if (!this.bgmPaused && this.currentAudio === a && a.volume < this.musicLevel * 0.9) {
          this.fadeTo(a, this.musicLevel, 600);
        }
      }).catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.currentAudio) this.currentAudio.muted = this.muted;
    for (const audio of this.fading) audio.muted = this.muted;
    if (this.muted) this.stopAmbientFallback();
    try { localStorage.setItem('vividnovel_bgm_muted', this.muted ? '1' : '0'); } catch { /* ignore */ }
    return this.muted;
  }

  playBGM(key) {
    if (!key) {
      this.fadeOutCurrent();
      this.currentKey = null;
      return;
    }
    if (this.currentKey === key) return;
    const track = window.BGM_TRACKS[key];
    if (!track) return;

    this.currentKey = key;
    this.fadeOutCurrent();
    this.stopAmbientFallback();

    const resolvedSrc = this.resolveSrc(track.src);
    const audio = new Audio(resolvedSrc);
    audio.preload = 'auto';
    audio.loop = track.loop !== false;
    audio.muted = this.muted;
    audio.volume = 0;
    this.currentAudio = audio;
    let retriedRaw = resolvedSrc === track.src;

    const handleFailure = () => {
      if (this.currentAudio !== audio) return;
      if (!retriedRaw) {
        retriedRaw = true;
        audio.src = track.src;
        audio.load();
        audio.play().then(() => {
          if (this.currentAudio === audio) this.fadeTo(audio, this.musicLevel, 1400);
        }).catch(() => {});
        return;
      }
      this.startAmbientFallback(track.fallbackMood);
    };
    audio.onerror = handleFailure;

    const startPlay = () => {
      if (this.bgmPaused) return;
      audio
        .play()
        .then(() => {
          if (this.currentAudio === audio) this.fadeTo(audio, this.musicLevel, 1400);
        })
        .catch((err) => {
          if (err?.name === 'NotAllowedError') return; // 等待首次点击 unlock 重试
          if (!retriedRaw && this.currentAudio === audio) handleFailure();
        });
    };
    startPlay();
  }

  fadeOutCurrent() {
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    if (!this.currentAudio) return;
    const old = this.currentAudio;
    if (this.fading.has(old)) return;
    this.fading.add(old);
    const startVol = old.volume;
    let step = 0;
    const steps = 16;
    const timer = setInterval(() => {
      step++;
      old.volume = Math.max(0, startVol * (1 - step / steps));
      if (step >= steps) {
        clearInterval(timer);
        old.pause();
        old.removeAttribute('src');
        this.fading.delete(old);
      }
    }, 45);
  }

  fadeTo(audio, target, duration) {
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const start = audio.volume;
    const steps = Math.max(1, Math.floor(duration / 50));
    let i = 0;
    this.fadeTimer = setInterval(() => {
      if (this.currentAudio !== audio) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
        return;
      }
      i++;
      const dest = this.musicLevel;
      audio.volume = Math.max(0, Math.min(1, start + (dest - start) * (i / steps)));
      if (i >= steps) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }, 50);
  }

  startAmbientFallback(mood) {
    if (this.muted || !this.ctx) return;
    try {
      const baseFreqs =
        mood === 'dread' ? [55, 61.74] : mood === 'tense' ? [73.42, 87.31] : mood === 'warm' ? [196, 246.94] : [110, 130.81];
      const master = this.ctx.createGain();
      master.gain.value = 0.03 * this.volume;
      master.connect(this.ctx.destination);
      const oscs = baseFreqs.map((f) => {
        const osc = this.ctx.createOscillator();
        osc.type = mood === 'warm' ? 'sine' : 'triangle';
        osc.frequency.value = f;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = mood === 'warm' ? 600 : 280;
        osc.connect(filter);
        filter.connect(master);
        osc.start();
        return osc;
      });
      this.ambientNodes = [{ master, oscs }];
    } catch {
      // ignore
    }
  }

  stopAmbientFallback() {
    this.ambientNodes.forEach(({ master, oscs }) => {
      try {
        oscs.forEach((o) => o.stop());
        master.disconnect();
      } catch {
        // ignore
      }
    });
    this.ambientNodes = [];
  }

  toggleEffects() {
    this.effectsMuted = !this.effectsMuted;
    if (this.effectsMuted) this.stopSFX();
    return this.effectsMuted;
  }

  stopSFX() {
    this.sfxGen++;
    this.activeCue?.pause();
    this.activeCue = null;
    this._lastCue = null;
    if (this.ctx && this.ctx.state === 'suspended' && this.userUnlocked) {
      // 首次点击后 AudioContext 可能尚在异步 resume，略作等待即可走 WebAudio 立即出声
      this.ctx.resume().catch(() => {});
    }
    if (this.activeBufferSource) {
      try { this.activeBufferSource.stop(); } catch { /* ignore */ }
      this.activeBufferSource = null;
    }
    this.activeSfxFinish?.();
    this.activeSfxFinish = null;
    for (const c of this.layeredCues) {
      try { c.pause(); } catch { /* ignore */ }
    }
    this.layeredCues.clear();
    for (const src of this.layeredBufferSources) {
      try { src.stop(); } catch { /* ignore */ }
    }
    this.layeredBufferSources.clear();
  }

  playSFX(type, options = {}) {
    const cue = recordedCues[type];
    if (!cue || this.effectsMuted) return Promise.resolve();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    const layered = Boolean(options.layer);
    const keepOnStop = Boolean(options.keepOnStop);
    const gen = (layered || keepOnStop) ? this.sfxGen : ++this.sfxGen;
    this._lastCue = null;
    if (this.ctx && this.ctx.state === 'suspended' && this.userUnlocked) {
      // 首次点击后 AudioContext 可能尚在异步 resume，略作等待即可走 WebAudio 立即出声
      this.ctx.resume().catch(() => {});
    }
    if (!layered && !keepOnStop) {
      this.activeCue?.pause();
      this.activeCue = null;
      if (this.activeBufferSource) {
        try { this.activeBufferSource.stop(); } catch { /* ignore */ }
        this.activeBufferSource = null;
      }
      this.activeSfxFinish?.();
      this.activeSfxFinish = null;
    }
    const resolvedSrc = this.resolveSrc(cue.src);
    const maxWaitMs = 3500;

    // 优先使用已解锁的 WebAudio AudioContext 播放解码缓冲，彻底规避“自动”模式 setTimeout 下 new Audio().play() 被浏览器拦截导致的漏放
    if (this.ctx && (this.ctx.state === 'running' || (options.preferWebAudio && this.userUnlocked))) {
      return new Promise((resolve) => {
        let settled = false;
        let capTimer = null;
        const finish = () => {
          if (settled) return;
          settled = true;
          if (capTimer) clearTimeout(capTimer);
          if (!layered && this.activeSfxFinish === finish) this.activeSfxFinish = null;
          resolve();
        };
        if (!layered) this.activeSfxFinish = finish;
        capTimer = setTimeout(finish, maxWaitMs);
        const ready = this.ctx.state === 'running'
          ? Promise.resolve()
          : this.ctx.resume().catch(() => {});
        ready.then(() => this.getBuffer(resolvedSrc, cue.src)).then((buf) => {
          if (settled || (!layered && !keepOnStop && gen !== this.sfxGen)) { finish(); return; }
          if (!buf || !this.ctx || this.ctx.state !== 'running') {
            this._playSFXElement(cue, resolvedSrc, layered || keepOnStop, finish);
            return;
          }
          try {
            const source = this.ctx.createBufferSource();
            source.buffer = buf;
            const gain = this.ctx.createGain();
            gain.gain.value = cue.volume;
            source.connect(gain);
            if (!window.SceneAcoustics?.connectNode?.(gain, false)) {
              gain.connect(this.ctx.destination);
            }
            const onEnd = () => {
              this.layeredBufferSources.delete(source);
              this.uiBufferSources.delete(source);
              if (this.activeBufferSource === source) this.activeBufferSource = null;
              try { source.disconnect(); gain.disconnect(); } catch { /* ignore */ }
              finish();
            };
            source.onended = onEnd;
            if (keepOnStop) this.uiBufferSources.add(source);
            else if (layered) this.layeredBufferSources.add(source);
            else this.activeBufferSource = source;
            source.start(0);
          } catch {
            this._playSFXElement(cue, resolvedSrc, layered, finish);
          }
        });
      });
    }

    return new Promise((resolve) => {
      let settled = false;
      const capTimer = setTimeout(() => { if (!settled) { settled = true; resolve(); } }, maxWaitMs);
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(capTimer);
        if (!layered && this.activeSfxFinish === finish) this.activeSfxFinish = null;
        resolve();
      };
      if (!layered) this.activeSfxFinish = finish;
      this._playSFXElement(cue, resolvedSrc, layered, finish);
    });
  }

  _playSFXElement(cue, resolvedSrc, layered, finish) {
    const audio = new Audio(resolvedSrc);
    audio.preload = 'auto';
    audio.volume = cue.volume;
    let retriedRaw = resolvedSrc === cue.src;
    const cleanup = () => {
      this.layeredCues.delete(audio);
      if (this.activeCue === audio) this.activeCue = null;
      if (this._lastCue === audio) this._lastCue = null;
      finish?.();
    };
    const retryRaw = () => {
      if (retriedRaw) { cleanup(); return; }
      retriedRaw = true;
      audio.src = cue.src;
      audio.load();
      audio.play().catch(cleanup);
    };
    audio.addEventListener('ended', cleanup, { once: true });
    audio.addEventListener('error', retryRaw, { once: true });
    this._lastCue = audio;
    if (layered) this.layeredCues.add(audio);
    else this.activeCue = audio;
    audio.play().catch((err) => {
      if (err?.name === 'NotAllowedError') { cleanup(); return; }
      retryRaw();
    });
  }
}

window.recordedCues = recordedCues;
window.AudioManager = AudioManager;
