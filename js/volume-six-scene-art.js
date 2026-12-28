// 同人专属背景与事件状态，放在既有CG层之后，保留其六张CG区间。
(() => {
  const bg=(key,file,label,bgm,reverb)=>BACKGROUNDS[key]={src:'assets/bg/'+file+'.webp',
    label:'同人续写 · '+label,particle:null,audio:{bgm,reverb},fanfic:true};
  bg('pine_motel_rain','bg-pine-motel-rain','老松树旅馆 · 雨夜停车场','noir_investigation','outdoor');
  bg('pine_room_lit','bg-pine-room-lit','204室 · 开灯','reading_room','room');
  bg('pine_room_dark','bg-pine-room-dark','204室 · 电视微光','tense_horror','room');
  bg('pine_corridor_intact','bg-pine-corridor-intact','二楼走廊 · 完整房门','unseen_horrors','hall');
  bg('pine_corridor_breached','bg-pine-corridor-breached','二楼走廊 · 204门被撞开','clash_defiant','hall');
  bg('pine_corridor_burnt','bg-pine-corridor-burnt','二楼走廊 · 焦损与碎灯','noir_investigation','hall');
  bg('mirror_apartment_corridor','bg-mirror-apartment-corridor','镜面夹层 · 血水公寓走廊','dark_archive','hall');
  bg('mirror_private_library','bg-mirror-private-library','镜面夹层 · 红日私人图书室','ossuary_rest','room');
  bg('secret_council_room','bg-secret-council-room','行政楼三层 · 深夜会议室','noir_investigation','room');
  bg('secret_hearing_room','bg-secret-hearing-room','行政楼地下 · 石室听证','noir_investigation','hall');
  const cell='assets/cg/cg-6-fanfic-empty-steel-cell.webp';
  BACKGROUNDS.empty_steel_cell={src:cell,label:'同人续写 · 全钢关押室',particle:null,audio:{bgm:'dark_archive',reverb:'room'},fanfic:true};
  storyIllustrations.fanficEmptyCell={src:cell,label:'同人续写 · 空锁链与紫青封蜡',fanfic:true};
  storyProps.trackingWatch={src:'assets/props/prop-tracking-pocket-watch.webp',label:'同人续写 · 超维折光银怀表',fanfic:true};
  storyProps.secretSealWax={src:'assets/props/prop-secret-seal-wax.webp',label:'同人续写 · 紫青封蜡残屑',fanfic:true};
  const six=id=>STORY_CHAPTERS_VOL6.find(c=>c.id===id);
  six('6.20').stage.bg='pine_motel_rain';six('6.21').stage.bg='pine_corridor_intact';
  six('6.22').stage.bg='secret_council_room';six('6.23').stage.bg='secret_hearing_room';
  for(const [key,anchors] of Object.entries({
    '6.20':['咔哒。浴室门开了。','他左手撑伞，右手掌心托着一枚','（真追过来了。'],
    '6.21':['他低头看了一眼左手掌心那枚银质怀表','老旧的黄铜门锁像酥脆饼干一样崩碎','走廊头顶那排本就老化','他早就把烧焦的鸭舌帽甩在地上'],
    '6.23':['格蕾从口袋里摸出一把金属小镊子','戴尔快步上前','防爆钢门','评估室的磨砂玻璃门准时打开'],
  })) for(const anchor of anchors) six(key).cues.push([anchor,{}]);
  const previous=window.expandedArtPage;
  window.expandedArtPage=p=>{
    previous?.(p);const {chapterId:key,offset:n}=p;
    if(['6.18','6.19'].includes(key)) {
      if(p.bg==='iron_door_corridor') p.bg='mirror_apartment_corridor';
      if(p.bg==='private_study_clear') p.bg='mirror_private_library';
    }
    if(key==='6.20') {
      p.bg=n<1245?'pine_motel_rain':n<6650?'pine_room_lit':'pine_room_dark';
      p.reverb=n<1245?'outdoor':'room';
      if(n>=6934 && n<7030) {p.prop='trackingWatch';p.cutaway=p.cinema=p.shot=null;}
      if(p.speaker==='clerk') p.speakerLabel='旅馆前台';
    }
    if(key==='6.21') {
      p.bg=n<1045?'pine_corridor_intact':n<2328?'pine_corridor_breached':'pine_corridor_burnt';
      if(n>=602 && n<856) {p.prop='trackingWatch';p.cutaway=p.cinema=p.shot=null;}
      if(n>=1633 && n<2328) p.effectSpan={id:'pine-room-fire',effect:'fire'};
    }
    if(key==='6.22') p.bg='secret_council_room';
    if(key==='6.23') {
      if(n<4417) p.bg='secret_hearing_room';
      else if(n<6642) p.bg='empty_steel_cell';
      else p.bg=null;
      if(n>=4827 && n<5041) {p.prop='secretSealWax';p.cutaway=p.cinema=p.shot=null;}
      if(n>=4452 && n<4709) {p.cutaway='fanficEmptyCell';p.prop=p.cinema=p.shot=null;}
    }
    if(['reed','wainscott','morris','chaos_investigator'].includes(p.speaker)) {
      p.speakerLabel=p.speaker==='wainscott'&&key==='6.22'&&n<5319?'年轻男人':CHARACTERS[p.speaker].name;p.avatarSpeaker=p.speaker;p.avatarForm=window.expandedArtForm(p.speaker,key,n)||'default';
    }
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for(const p of pages) {
      const key=p.chapterId,n=p.offset;
      if(!['6.17','6.18','6.19','6.20','6.21','6.22','6.23'].includes(key)) continue;
      if(p.cutaway || p.prop || p.cinema || p.remote || p.stageOnly) {p.actors=[];p.shot=null;continue;}
      if(key==='6.21' && p.speaker==='morris') p.actors=n<1633?[{id:'morris'}]:[{id:'shao_yang'},{id:'morris'}];
      if(key==='6.22') {
        const other={reed:n>=4998?'wainscott':'dyer',chaos_investigator:'grace',wainscott:'reed',dyer:'reed',grace:'chaos_investigator',charlie:'reed',carter:'dyer',armitage:'reed',stewart:'wainscott'}[p.speaker];
        if(other) p.actors=[{id:other},{id:p.speaker}];
        if(n<4998) p.actors=p.actors.filter(a=>a.id!=='wainscott');
      }
      if(key==='6.23' && ['morris','reed','wainscott'].includes(p.speaker)) p.actors=[{id:p.speaker==='morris'?'shao_yang':p.speaker==='reed'?'wainscott':'reed'},{id:p.speaker}].filter((a,i,arr)=>arr.findIndex(b=>a.id===b.id)===i);
      if(key==='6.23' && n<3175) p.actors=p.actors.filter(a=>a.id!=='morris');
      if(key==='6.21' && n>=5587) p.actors=p.actors.filter(a=>a.id!=='morris');
      p.actors.forEach((a,i)=>{
        if(['6.22','6.23'].includes(key) && a.id==='chaosium_agent') a.id='reed';
        a.form=window.expandedArtForm(a.id,key,n)||a.form||'default';
        a.x=(i+.5)*2/p.actors.length-1;a.active=!p.speaker||a.id===(p.avatarSpeaker||p.speaker);a.emotion=a.active?(p.emotion||'neutral'):'neutral';
      });
      p.shot=null;
      if(p.speaker) p.speakerForm=window.expandedArtForm(p.speaker,key,n)||p.speakerForm;
    }
    return pages;
  };
  const volume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>/reed-senior|morris-|chaos-female|wainscott-|shao-motel-white|shao-hearing-hoodie|shao-dream-consciousness|bg-pine-|bg-mirror-|bg-secret-|tracking-pocket-watch|secret-seal-wax|fanfic-empty-steel/.test(src||'')?'第六卷':volume?.(key,src,label);
})();
