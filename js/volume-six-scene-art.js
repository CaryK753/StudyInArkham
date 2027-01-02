// 同人专属背景与事件状态（第六版 V6），保留匹配CG区间。
(() => {
  const bg=(key,file,label,bgm,reverb)=>BACKGROUNDS[key]={src:'assets/bg/'+file+'.webp',
    label:label,particle:null,audio:{bgm,reverb},fanfic:true};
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
  bg('station_clipping','bg-station-clipping','剪报里的车站','ossuary_rest','room');
  bg('last_window','bg-last-window','最后一扇窗','ossuary_rest','room');
  bg('fourth_landing','bg-fourth-landing','居民楼 · 四楼缓步台','noir_investigation','hall');
  bg('airport_lounge','bg-airport-lounge','阿卡姆机场 · 候机室','reading_room','hall');
  const cell='assets/cg/cg-6-fanfic-empty-steel-cell.webp';
  BACKGROUNDS.empty_steel_cell={src:cell,label:'全钢关押室',particle:null,audio:{bgm:'dark_archive',reverb:'room'},fanfic:true};
  storyIllustrations.fanficEmptyCell={src:cell,label:'空锁链与紫青封蜡',fanfic:true};
  storyProps.trackingWatch={src:'assets/props/prop-tracking-pocket-watch.webp',label:'超维折光银怀表',fanfic:true};
  storyProps.secretSealWax={src:'assets/props/prop-secret-seal-wax.webp',label:'紫青封蜡残屑',fanfic:true};
  const six=id=>STORY_CHAPTERS_VOL6.find(c=>c.id===id);
  six('6.20').stage.bg='pine_motel_rain';six('6.21').stage.bg='pine_corridor_intact';
  six('6.22').stage.bg='secret_council_room';six('6.23').stage.bg='plane';
  for(const [key,anchors] of Object.entries({
    '6.20':['咔哒。浴室门开了。','他左手撑伞，右手掌心托着一枚银质怀表。','（真追过来了。'],
    '6.21':['他低头看了一眼左手掌心那枚银质怀表','砰的一声闷响。','淡蓝色的火苗呼地蹿了起来','砰。砰。'],
    '6.23':['画面跳了一下。','他手上托着一小片紫色的蜡。','他们把剩下的谈话挪到了楼上的阅览室。','证人休息室门外，有两名皮克曼基金会的特派员。'],
  })) for(const anchor of anchors) {
    if(!six(key).cues.some(([x])=>x===anchor)) six(key).cues.push([anchor,{}]);
  }
  const previous=window.expandedArtPage;
  window.expandedArtPage=p=>{
    previous?.(p);const {chapterId:key,offset:n}=p;
    if(key==='6.26' && n>=10494 && n<12392) p.contScene='airport_lounge';
    if(key==='6.17' && n>=119 && n<399) p.contScene='station_clipping';
    if(key==='6.19' && n>=3559 && n<3829) p.contScene='last_window';
    if(key==='6.25' && n>=3363 && n<4128) p.contScene='fourth_landing';
    if(['6.17','6.18','6.19'].includes(key) && p.speaker==='future_shao'){
      p.avatarSpeaker='whistle';p.avatarForm='default';p.stageBody='whistle';
    }
    if(['6.18','6.19'].includes(key)) {
      if(p.bg==='iron_door_corridor') p.bg='mirror_apartment_corridor';
      if(p.bg==='private_study_clear') p.bg='mirror_private_library';
    }
    if(key==='6.20') {
      if(n>=7237 && n<7370) {p.prop='trackingWatch';p.cutaway=p.cinema=p.shot=null;}
      if(p.speaker==='clerk') p.speakerLabel='旅馆前台';
    }
    if(key==='6.21') {
      if(n>=651 && n<910) {p.prop='trackingWatch';p.cutaway=p.cinema=p.shot=null;}
      if(n>=2827 && n<3984) p.effectSpan={id:'pine-room-fire',effect:'fire'};
    }
    if(key==='6.23') {
      if(n>=6754 && n<6940) {p.cutaway='fanficEmptyCell';p.prop=p.cinema=p.shot=null;}
      if(n>=7080 && n<7340) {p.prop='secretSealWax';p.cutaway=p.cinema=p.shot=null;}
    }
    if(['reed','wainscott','morris','chaos_investigator'].includes(p.speaker)) {
      p.speakerLabel=CHARACTERS[p.speaker].name;p.avatarSpeaker=p.speaker;p.avatarForm=window.expandedArtForm(p.speaker,key,n)||'default';
    }
    if(p.speaker==='beth') p.speakerLabel='贝丝';
    if(p.speaker==='cressida') p.speakerLabel='克雷西达';
    if(key==='6.22' && p.speaker==='chaos_deputy') p.speakerLabel='年轻调查员';
    if(key==='6.21' && p.speaker==='staff' && n>=5921 && n<6250) p.speakerLabel='贝克';
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for(const p of pages) {
      const key=p.chapterId,n=p.offset;
      if(['station_clipping','last_window'].includes(p.bg)){p.actors=[];p.shot=null;continue;}
      if(!['6.17','6.18','6.19','6.20','6.21','6.22','6.23'].includes(key)) continue;
      if(p.cutaway || p.prop || p.cinema || p.remote || p.stageOnly) {p.actors=[];p.shot=null;continue;}
      if(key==='6.21' && p.speaker==='morris') p.actors=n<2827?[{id:'morris'}]:[{id:'shao_yang'},{id:'morris'}];
      if(key==='6.22') {
        const other={reed:n>=7373?'wainscott':'dyer',chaos_investigator:'grace',wainscott:'reed',dyer:'reed',grace:'chaos_investigator',charlie:'reed',carter:'dyer',armitage:'reed',stewart:'wainscott'}[p.speaker];
        if(other) p.actors=[{id:other},{id:p.speaker}];
        if(n<7373) p.actors=p.actors.filter(a=>a.id!=='wainscott');
      }
      if(key==='6.23' && ['morris','reed','wainscott'].includes(p.speaker)) p.actors=[{id:p.speaker==='morris'?'shao_yang':p.speaker==='reed'?'wainscott':'reed'},{id:p.speaker}].filter((a,i,arr)=>arr.findIndex(b=>a.id===b.id)===i);
      if(key==='6.23' && n>=5871) p.actors=p.actors.filter(a=>a.id!=='morris');
      if(key==='6.21' && n>=6566) p.actors=p.actors.filter(a=>a.id!=='morris');
      // 电话只给头像，现场发言才加入站位。沿用原说话人 ID 供语音匹配。
      const speaker=p.avatarSpeaker||p.speaker;
      if(key==='6.18' && n>=1845 && n<=3935){
        p.actors=[{id:'shao_yang'},{id:'whistle'}];
      } else if((speaker==='whistle' && key==='6.17') ||
         (speaker==='beth' && key!=='6.20') || speaker==='cressida'){
        p.actors=[...p.actors.filter(a=>a.id!==speaker).slice(-1),{id:speaker}];
      }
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
  window.artResourceVolume=(key,src,label)=>/bg-(station-clipping|last-window|fourth-landing|airport-lounge)|shao-whistle|chaos-deputy|sprites\/(beth|cressida)\.webp|reed-senior|morris-|chaos-female|wainscott-|shao-motel-white|shao-hearing-hoodie|shao-dream-consciousness|bg-pine-|bg-mirror-|bg-secret-|tracking-pocket-watch|secret-seal-wax|fanfic-empty-steel/.test(src||'')?'第六卷':volume?.(key,src,label);
})();
