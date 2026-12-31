// 场景的音乐与声场默认值。剧情 cue 的音乐/静音以及 node.reverb 显式覆盖优先。
(() => {
  const presets = {
    outdoor: { wet: 0, decay: .12 }, vehicle: { wet: .065, decay: .22 },
    sky: { wet: .11, decay: .85 },
    room: { wet: .09, decay: .55 }, hall: { wet: .15, decay: 1.25 },
    cave: { wet: .18, decay: 1.9 }, abyss: { wet: .28, decay: 2.8 },
    dry: { wet: 0, decay: .12 },
    comms: { wet: .24, decay: .65, remote: true },
    eldritch: { wet: .92, decay: 3.8, eldritch: true },
  };
  const groups = [
    ['vehicle','ny_transit',/车内|夜车|列车包厢|班车|机舱|客舱|(^|[_ -])(car|lateCar|train|plane|bus)([_ -]|$)/i],
    ['cave','dark_archive',/洞穴|地底|地下隧道|玄武岩|恩凯|nkai|tunnel|cavern/],
    ['hall','reading_room',/图书馆|档案馆|藏书|library|archive/],
    ['hall','dark_archive',/神庙|教堂|议会|大殿|temple|cathedral|council/],
    ['room','cafe_autumn',/咖啡|酒吧|餐厅|茶餐厅|cafe|speakeasy|cafeteria|rowing/],
    ['room','warm_dorm',/宿舍|卧室|家中|客房|卧铺|dorm|home|bedroom|cabin/],
    ['room','hospital_quiet',/医院|病房|诊室|hospital|ward|medical/],
    ['room','alchemy_class',/教室|课堂|实验室|class|laboratory/],
    ['room','noir_investigation',/办公室|客厅|门厅|室内|office|hall|parlor|foyer|studio|shop|room/],
    ['outdoor','cosmic_dread',/梦境|虚空|宇宙|星海|dream|cosmos|void/],
    ['outdoor','field_notes',/山|湖|河|森林|荒野|草甸|林地|forest|meadow|lake|river|hill|wasteland/],
  ];
  for (const [key,bg] of Object.entries(BACKGROUNDS)) {
    const group=groups.find(([, , re])=>re.test(key+' '+bg.label));
    bg.audio={ bgm:group?.[1] || 'mystery_campus', reverb:group?.[0] || 'outdoor', ...bg.audio };
  }
  const authoredDefaults=[
    ['fair','shanghai_afternoon','hall'],
    ['library','reading_room','hall'],
    ['archive archive_horror gallery_dark gallery_clock art_gallery art_gallery_night security_room','dark_archive','hall'],
    ['underground_class roundHall auditorium','alchemy_class','hall'],
    ['geology press li_office','noir_investigation','room'],
    ['shelter chalkRoom','dark_archive','room'],
    ['corridor foyer mansionLit brokenLobby pickman_hall pickman_manor','dark_archive','hall'],
    ['manor redHill','night_prowl','outdoor'],
    ['library_night','moonlight_hall','outdoor'],
    ['winterQuay snowRiverBank riverWalk','winter_river','outdoor'],
    ['jianghai_station jianghai_station_summer jianghai_summer jianghai_winter jianghai_uni','shanghai_afternoon','outdoor'],
    ['cangshan_farmhouse shen_living ancient_yan_shao','warm_dorm','room'],
    ['cangshan_temple yith_yan_tomb','ancient_rite','hall'],
    ['yith_chamber yith_exchange pnakotus_library yith_library_interior','echoes_of_time','hall'],
    ['pnakotus_citadel elder_city knyan_tsath','echoes_of_time','outdoor'],
    ['yith_medical','hospital_quiet','room'],
    ['yith_medical_ruined exhibition_battle gallery_fire_private','tense_horror','hall'],
    ['pnakotus_siege hunting_horrors_dome','clash_defiant','outdoor'],
    ['cretaceous_storm','tense_horror','outdoor'],
    ['cretaceous_night','cosmic_dread','outdoor'],
    ['polyp_ruins nkai_temple salem_dungeon salem_cellar','rites','cave'],
    ['yoth_wasteland australia_1935 surface_night','ossuary_rest','outdoor'],
    ['tsath_council','ancient_rite','hall'],
    ['tsath_palace','cambodian_odyssey','room'],
    ['tsath_arena','ancient_rite','outdoor'],
    ['walpurgis_night salem_1692','rites','outdoor'],
    ['meadow_june forest_rescue_light','field_notes','outdoor'],
    ['shen_warehouse shen_ashes_night','noir_investigation','outdoor'],
    ['shen_fire jianghai_infected_grass colour_departure','colorless_aura','outdoor'],
    ['boardgame_shop','prelude_in_c','room'],
    ['memory_classroom','shadowlands_horizon','room'],
    ['dream_marble_steps','cosmic_dread','abyss'],
    ['dreamlands_moon','cosmic_dread','hall'],
    ['dreamlands_sky','echoes_of_time','sky'],
    ['kadath_onyx_cliffs','cosmic_dread','sky'],
    ['dream_abyss_sea','cosmic_dread','abyss'],
    ['olathoe_ruins inganok_wreck','frozen_star','outdoor'],
    ['olathoe_temple','lost_frontier','hall'],
    ['inganok_kitchen inganok_cabin','warm_dorm','room'],
    ['highway_rear_seat','noir_investigation','vehicle'],
    ['chicago_washroom derelict_ward harvard_vault aspinwall_lobby','dark_archive','hall'],
    ['hospital_consultation','hospital_quiet','room'],
    ['sedan_night','noir_investigation','vehicle'],
    ['train_tsath knyan_train','echoes_of_time','vehicle'],
    ['train_wreck','ossuary_rest','vehicle'],
    ['train_washroom','dark_archive','room'],
    ['iron_door_corridor','tense_horror','hall'],
    ['uncanny_washroom uncanny_washroom_quiet','tense_horror','room'],
    ['wardHall','hospital_quiet','hall'],
    ['jianghai_ward','hospital_quiet','room'],
    ['jianghai_teahouse','shanghai_afternoon','room'],
    ['jianghai_billiards','cafe_autumn','room'],
    ['harvard_conservation','reading_room','room'],
    ['shen_studio','noir_investigation','hall'],
    ['beihuang_dorm_night','eastern_thought','room'],
    ['sedan_town','ny_transit','vehicle'],
    ['plane car','ny_transit','vehicle'],
    ['tunnel','dark_archive','cave'],
    ['dream yog_cosmos','cosmic_dread','abyss'],
    ['hospital','hospital_quiet','room'],
    ['dorm home','warm_dorm','room'],
    ['cafeteria garden_cafe','cafe_autumn','room'],
    ['science_class astronomy_class','alchemy_class','room'],
    ['campus campus_spring campus_summer miskatonic_winter arkham_gate','mystery_campus','outdoor'],
    ['southAlley road_night','noir_investigation','outdoor'],
    ['road_spring road_town cangshan_trail meadow_hill gondwana_lake binger_town forest','field_notes','outdoor'],
    ['jianghai_roof','moonlight_hall','outdoor'],
  ];
  for (const [keys,bgm,reverb] of authoredDefaults) for (const key of keys.split(' ')) {
    if (BACKGROUNDS[key]) BACKGROUNDS[key].audio={bgm,reverb};
  }
  // 在新的地点回到地点默认；同一地点内剧情 cue 的情绪音乐持续，显式 null 保持静音。
  window.sceneAudioPatch=(stage,patch)=>{
    const clearReverb=(patch.bg !== undefined && patch.bg !== stage.bg && patch.reverb === undefined)
      ? { reverb: undefined } : {};
    if (patch.bgm !== undefined) return { musicIntent:'plot', sceneMusicBase:undefined, ...clearReverb };
    if (patch.bg !== undefined && patch.bg !== stage.bg) {
      const bgm=BACKGROUNDS[patch.bg]?.audio?.bgm ?? null;
      return { bgm, sceneMusicBase:bgm, musicIntent:'scene', ...clearReverb };
    }
    return {};
  };
  const finish=window.finishBlocking;
  window.finishBlocking=pages=>finish(pages).map(page=>{
    if (page.musicIntent === 'scene' && page.bgm !== undefined && page.bgm !== page.sceneMusicBase) page.musicIntent='plot';
    if (page.musicIntent === 'scene' || page.bgm === undefined) {
      page.bgm=BACKGROUNDS[page.bg]?.audio?.bgm ?? null;
    }
    return page;
  });

  class SceneAcoustics {
    constructor() {
      this.profile='dry'; this.sources=new WeakMap(); this.impulses=new Map();
      this.routedCount=0;
    }
    apply(node,manager) {
      this.manager=manager;
      const bg=BACKGROUNDS[node.bg];
      const isRemote=!node.inPerson && Boolean(node.remote || node.phoneCall || node.speaker==='nelson_pickman' || node.speaker==='yith_broadcast');
      this.eldritchActive=Boolean(node.dialogue && node.speaker==='hunger');
      this.remoteActive=!this.eldritchActive && isRemote && Boolean(node.dialogue);
      const name=this.eldritchActive ? 'eldritch'
        : this.remoteActive ? 'comms'
        : (node.reverb ?? (node.stageOnly || !bg ? 'dry' : bg.audio?.reverb) ?? 'outdoor');
      this.setProfile(presets[name] ? name : 'dry');
      if (node.bgm === undefined) manager.playBGM(bg?.audio?.bgm ?? null);
    }
    setProfile(name) {
      this.profile=name;
      if (!this.ctx) return;
      const {wet,decay}=presets[name];
      const time=this.ctx.currentTime;
      this.wet.gain.setTargetAtTime(wet,time,.09);
      if (this.decay !== decay) {
        this.convolver.buffer=this.impulse(decay);
        this.decay=decay;
      }
    }
    impulse(seconds) {
      if (this.impulses.has(seconds)) return this.impulses.get(seconds);
      const length=Math.ceil(this.ctx.sampleRate*seconds);
      const buffer=this.ctx.createBuffer(2,length,this.ctx.sampleRate);
      let seed=12731;
      for (let c=0;c<2;c++) {
        const data=buffer.getChannelData(c);
        for (let i=0;i<length;i++) {
          seed=(Math.imul(seed,1664525)+1013904223)|0;
          data[i]=(seed/2147483648)*Math.pow(1-i/length,3.8);
        }
      }
      this.impulses.set(seconds,buffer);
      return buffer;
    }
    release(audio) {
      this.sources.get(audio)?.disconnect();
      this.sources.delete(audio);
    }
    _makeDistortionCurve(amount=16) {
      const n=256, curve=new Float32Array(n), deg=Math.PI/180;
      for (let i=0;i<n;i++) {
        const x=(i*2)/n-1;
        curve[i]=((3+amount)*x*20*deg)/(Math.PI+amount*Math.abs(x));
      }
      return curve;
    }
    _ensureGraph(ctx) {
      if (this.ctx === ctx && this.convolver) return;
      this.ctx=ctx;
      this.convolver=ctx.createConvolver();
      this.wet=ctx.createGain();
      this.convolver.connect(this.wet); this.wet.connect(ctx.destination);
      // 远程通讯失真链路（高通/低通电话频带 + 轻度软削波）
      this.commsHp=ctx.createBiquadFilter();
      this.commsHp.type='highpass'; this.commsHp.frequency.value=360; this.commsHp.Q.value=.7;
      this.commsLp=ctx.createBiquadFilter();
      this.commsLp.type='lowpass'; this.commsLp.frequency.value=2850; this.commsLp.Q.value=.8;
      this.commsDrive=ctx.createWaveShaper();
      this.commsDrive.curve=this._makeDistortionCurve(14);
      this.commsDrive.oversample='2x';
      this.commsGain=ctx.createGain();
      this.commsGain.gain.value=.92;
      this.commsHp.connect(this.commsLp);
      this.commsLp.connect(this.commsDrive);
      this.commsDrive.connect(this.commsGain);
      this.commsGain.connect(ctx.destination);
      this.commsGain.connect(this.convolver);
      // 饥饿的意识：极重度扭曲、低通模糊、诡异相位颤动与多重深渊回声混响
      this.eldritchHp=ctx.createBiquadFilter();
      this.eldritchHp.type='highpass'; this.eldritchHp.frequency.value=130; this.eldritchHp.Q.value=.8;
      this.eldritchLp=ctx.createBiquadFilter();
      this.eldritchLp.type='lowpass'; this.eldritchLp.frequency.value=1320; this.eldritchLp.Q.value=2.1;
      this.eldritchDrive=ctx.createWaveShaper();
      this.eldritchDrive.curve=this._makeDistortionCurve(115);
      this.eldritchDrive.oversample='4x';
      this.eldritchPostLp=ctx.createBiquadFilter();
      this.eldritchPostLp.type='lowpass'; this.eldritchPostLp.frequency.value=1650; this.eldritchPostLp.Q.value=1.4;
      this.eldritchDry=ctx.createGain();
      this.eldritchDry.gain.value=.28;
      this.eldritchWetSend=ctx.createGain();
      this.eldritchWetSend.gain.value=1.15;
      // 轻微失谐颤动延迟（非人异质感）
      this.eldritchWobble=ctx.createDelay(.1);
      this.eldritchWobble.delayTime.value=.024;
      this.eldritchLfo=ctx.createOscillator();
      this.eldritchLfo.type='sine'; this.eldritchLfo.frequency.value=2.4;
      this.eldritchLfoDepth=ctx.createGain();
      this.eldritchLfoDepth.gain.value=.0055;
      this.eldritchLfo.connect(this.eldritchLfoDepth);
      this.eldritchLfoDepth.connect(this.eldritchWobble.delayTime);
      this.eldritchLfo.start();
      // 双重反馈回声（拖尾与重叠模糊感）
      this.eldritchEcho1=ctx.createDelay(.5); this.eldritchEcho1.delayTime.value=.095;
      this.eldritchFb1=ctx.createGain(); this.eldritchFb1.gain.value=.48;
      this.eldritchEcho2=ctx.createDelay(.5); this.eldritchEcho2.delayTime.value=.185;
      this.eldritchFb2=ctx.createGain(); this.eldritchFb2.gain.value=.42;
      this.eldritchHp.connect(this.eldritchLp);
      this.eldritchLp.connect(this.eldritchDrive);
      this.eldritchDrive.connect(this.eldritchPostLp);
      this.eldritchPostLp.connect(this.eldritchWobble);
      this.eldritchPostLp.connect(this.eldritchEcho1);
      this.eldritchEcho1.connect(this.eldritchFb1); this.eldritchFb1.connect(this.eldritchEcho1);
      this.eldritchEcho1.connect(this.eldritchEcho2);
      this.eldritchEcho2.connect(this.eldritchFb2); this.eldritchFb2.connect(this.eldritchEcho2);
      this.eldritchWobble.connect(this.eldritchDry);
      this.eldritchDry.connect(ctx.destination);
      this.eldritchWobble.connect(this.eldritchWetSend);
      this.eldritchEcho1.connect(this.eldritchWetSend);
      this.eldritchEcho2.connect(this.eldritchWetSend);
      this.eldritchWetSend.connect(this.convolver);
      this.setProfile(this.profile);
    }
    connectNode(node, isRemote=null, isEldritch=null) {
      const ctx=this.manager?.ctx;
      if (!node || !ctx || ctx.state !== 'running') return false;
      try {
        this._ensureGraph(ctx);
        const eldritch = isEldritch === null ? this.eldritchActive : Boolean(isEldritch);
        const remote = isRemote === null ? this.remoteActive : Boolean(isRemote);
        if (eldritch) {
          node.connect(this.eldritchHp);
        } else if (remote) {
          node.connect(this.commsHp);
        } else {
          node.connect(ctx.destination);
          node.connect(this.convolver);
        }
        this.routedCount++;
        return true;
      } catch (error) {
        console.warn('场景混响保持干声：',error.message);
        return false;
      }
    }
    route(audio) {
      const ctx=this.manager?.ctx;
      // 浏览器 TTS 不提供音频流；未解锁或不支持 WebAudio 时维持原有干声播放。
      if (!audio || !ctx || ctx.state !== 'running' || this.sources.has(audio)) return false;
      const url=new URL(audio.currentSrc || audio.src,window.location.href);
      if (/^https?:$/.test(url.protocol) && url.origin !== window.location.origin && audio.crossOrigin !== 'anonymous') return false;
      try {
        this._ensureGraph(ctx);
        const source=ctx.createMediaElementSource(audio);
        if (this.eldritchActive) {
          source.connect(this.eldritchHp);
        } else if (this.remoteActive) {
          source.connect(this.commsHp);
        } else {
          source.connect(ctx.destination);
          source.connect(this.convolver);
        }
        this.sources.set(audio,source); this.routedCount++;
        const release=()=>this.release(audio);
        audio.addEventListener('ended',release,{once:true});
        audio.addEventListener('error',release,{once:true});
        return true;
      } catch (error) {
        console.warn('场景混响保持干声：',error.message);
        return false;
      }
    }
  }
  window.SCENE_REVERBS=presets;
  window.SceneAcoustics=new SceneAcoustics();
  const sfx=AudioManager.prototype.playSFX;
  AudioManager.prototype.playSFX=function(type, options) {
    const result=sfx.call(this,type,options);
    const target=options?.layer ? this._lastCue : this.activeCue;
    if (target) window.SceneAcoustics.route(target);
    return result;
  };
  const stopSFX=AudioManager.prototype.stopSFX;
  AudioManager.prototype.stopSFX=function() {
    window.SceneAcoustics.release(this.activeCue);
    return stopSFX.call(this);
  };
  if (window.VoiceManager) {
    const stop=VoiceManager.prototype.stop;
    VoiceManager.prototype.stop=function() {
      window.SceneAcoustics.release(this.currentAudio);
      return stop.call(this);
    };
    const voice=VoiceManager.prototype.playAudioUrl;
    VoiceManager.prototype.playAudioUrl=function(url, fallbackUrl) {
      const result=voice.call(this,url,fallbackUrl);
      if (this.currentAudio) window.SceneAcoustics.route(this.currentAudio);
      return result;
    };
  }
})();
