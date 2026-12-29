// 第六卷原著美术接续：形似少年邵杨的西蒙、线索物品与完整场景。
(() => {
  const sprite=file=>'assets/sprites/'+file+'.webp';
  const simon=CHARACTERS.simon_doyle;
  for(const [key,file] of [['human','simon-shao-echo'],['human_sign','simon-shao-echo-oldsign'],['human_bound','simon-shao-echo-bound']]) {
    Object.assign(simon.forms[key],{sprite:sprite(file),face:{eyes:key==='human_bound'?.108:.142,mouth:key==='human_bound'?.157:.207},avatar:{x:.50,span:.36}});
  }
  simon.bio='寄宿在邵杨心脏中的星之种。幻梦境中化作黑色小蛇随行；番外线以十六七岁的人形出现，面容酷似少年邵杨，浅琥珀色眼瞳如同玻璃弹珠，正在笨拙地学习人类的日常举动。';
  const carterSprite=sprite('randolph-carter');
  const carterForm={sprite:carterSprite,label:'夕阳之城 · 梦行者',face:{eyes:.128,mouth:.181},avatar:{x:.53,span:.38}};
  const previousCarter=CHARACTERS.randolph_carter||{};
  CHARACTERS.randolph_carter={...previousCarter,id:'randolph_carter',name:'伦道夫·卡特',title:'夕阳之城的梦行者',color:'#b69769',sprite:carterSprite,
    scale:1.06,build:.98,offsetY:.03,face:carterForm.face,avatar:carterForm.avatar,
    live2d:previousCarter.live2d||{breathSpeed:1.1,breathAmp:.0015,trackStrength:3},voice:previousCarter.voice||{providerVoiceId:''},
    forms:{...previousCarter.forms,default:carterForm},artVolume:'第六卷',tag:'第六卷 · 原著角色',
    bio:'夕阳之城是伦道夫·卡特心中的梦。6.14结尾揭示其身份；年龄、五官与浅色旅行西装为改编设计。'};
  DIALOGUE_PORTRAITS.randolph_carter={name:'伦道夫·卡特',color:'#b69769',src:carterSprite};
  const bg=(key,file,label,bgm,reverb)=>BACKGROUNDS[key]={src:'assets/bg/'+file+'.webp',label,particle:'dust',audio:{bgm,reverb}};
  bg('arkham_bus_day','bg-arkham-bus-day','阿卡姆汽车站 · 上午阴凉处','cafe_autumn','outdoor');
  bg('arkham_bus_sunset','bg-arkham-bus-sunset','阿卡姆汽车站 · 金红夕阳','echoes_of_time','outdoor');
  bg('arkham_rose_camp','bg-arkham-rose-camp','阿卡姆野外 · 玫瑰色星夜营地','echoes_of_time','outdoor');
  bg('sunset_city_vista','bg-sunset-city-terrace','夕阳之城 · 大理石露台与金银喷泉','floating_cities','outdoor');
  bg('sealed_observation_room','bg-sealed-observation-room','未知密封室 · 手表微光','dark_archive','room');
  bg('uncanny_washroom','bg-6-uncanny-washroom','异变空间 · 碎镜与蒸汽盥洗室','tense_horror','room');
  bg('uncanny_washroom_quiet','bg-6-uncanny-washroom-quiet','异变盥洗室 · 关水后不散的镜雾','tense_horror','room');
  bg('iron_door_corridor','bg-iron-door-corridor','异变长廊 · 无尽铁门','cosmic_dread','hall');
  bg('private_study_sign','bg-private-study-oldsign','公寓书房 · 笔记上的旧印','dark_archive','room');
  bg('private_study_clear','bg-private-study-clear','公寓书房 · 取回旧印后','dark_archive','room');
  bg('dream_water_tunnel','bg-dream-water-tunnel','幻梦境 · 奔腾水流形成的隧道','cosmic_dread','abyss');
  bg('apartment_dining_empty','bg-apartment-dining-empty','江海公寓 · 夜间空餐桌','night_prowl','room');
  bg('apartment_dining_meal','bg-apartment-dining-meal','江海公寓 · 两碗长寿面','warm_dorm','room');
  for(const [key,file,label] of [
    ['speciesWatchZero','prop-species-watch-zero','智能手表 · 00:00:00与10%电量'],
    ['speciesWatchBack','prop-species-watch-back','手表背面 · SPECIES标志'],
    ['speciesWatchCode','prop-species-watch-code','智能手表 · 23:14:32与3%电量'],
    ['repeatedDiary','prop-repeated-diary','同样的日记 · 不同的日期'],
    ['speciesRecord','prop-species-record','SPECIES病历 · 邵杨，17岁'],
    ['prohibitionPaper','prop-prohibition-newspaper','禁酒令旧报纸 · 透视的洞口'],
    ['starSeedPlate','prop-star-seed-textbook','怪物之锤 · 星之种插画页'],
  ]) storyProps[key]={src:'assets/props/'+file+'.webp',label};
  storyIllustrations.catBitesAwake={src:'assets/cg/cg-6-cat-bites-awake.webp',label:'夕阳汽车站 · 黑猫咬醒'};
  storyIllustrations.bloodTap={src:'assets/cg/cg-6-blood-tap.webp',label:'漆黑厨房 · 水龙头中的红色液体'};
  storyIllustrations.doorwayBloodMoon={src:'assets/cg/cg-6-doorway-fireball-v3.webp',label:'书房门口 · 阴影中的邵杨与血红火球'};
  const six=id=>STORY_CHAPTERS_VOL6.find(c=>c.id===id);
  six('6.1').stage.bg='arkham_bus_day';six('6.1').stage.sfx='engine';
  six('6.10').stage.bg='dream_water_tunnel';six('6.10').stage.cast=[];
  for(const [,patch] of six('6.10').cues) if(patch.bg==='road_night') patch.bg='arkham_rose_camp';
  six('6.extra').stage.bg=null;
  six('6.extra').cues.push(
    ['眼前一片黑暗，唯一微弱的光芒来自你的手腕',{bg:'sealed_observation_room',reverb:'room'}],
    ['不知怎么，你有了这样的幻想',{bg:'sealed_observation_room',effectSpan:null,reverb:'room'}],
  );
  for(const [id,anchors] of Object.entries({
    '6.14':['“这报纸上有个洞啊。”','邵杨的手指上冒出了血珠','他是伦道夫.卡特'],
    '6.extra':['那是一只智能手表','手表整体呈黑色','你把手表的时间调到了23：14：32。'],
    '6.16.alt':['那是旧印。','西蒙走了过去，拿起旧印戴上','同样的内容，不同的日期。','“SPECIES医疗中心'],
  })) for(const anchor of anchors) six(id).cues.push([anchor,{}]);
  const pageArt=window.expandedArtPage;
  window.expandedArtPage=p=>{
    pageArt?.(p);
    const {chapterId:id,offset:n,text:t}=p;
    const show=(field,key)=>{p.prop=p.cutaway=p.cinema=null;p[field]=key;p.shot=null;};
    if(id==='6.10' && n<296) {p.bg='dream_water_tunnel';p.location='幻梦境 · 水流隧道';p.reverb='abyss';p.actors=[];}
    if(id==='6.14') {
      if(n>=3244 && n<3550) show('prop','starSeedPlate');
      if(n>=3779 && n<4935) {p.bg='arkham_bus_sunset';p.location='阿卡姆汽车站 · 夕阳';p.reverb='outdoor';}
      if(t.includes('“这报纸上有个洞啊。”')) show('prop','prohibitionPaper');
      if(t.includes('邵杨的手指上冒出了血珠')) show('cutaway','catBitesAwake');
      if(n>=4935) {p.bg='sunset_city_vista';p.location='幻梦境 · 夕阳之城';p.reverb='outdoor';p.actors=[];}
      if(t.includes('他是伦道夫.卡特')) p.feature='randolph_reveal';
    }
    if(id==='6.extra') {
      if(t.includes('那是一只智能手表')) show('prop','speciesWatchZero');
      if(n===1360) show('prop','speciesWatchBack');
      if(t.includes('你把手表的时间调到了23：14：32。')) show('prop','speciesWatchCode');
    }
    if(id==='6.15.alt' && n>=3372) p.bg=n<5540?'apartment_dining_empty':'apartment_dining_meal';
    if(id==='6.16.alt') {
      if(n<538 || n>=918 && n<1171) p.bg='apartment_dining_meal';
      if(n>=2638 && n<3169) {p.bg=n<2777?'uncanny_washroom':'uncanny_washroom_quiet';p.reverb='room';}
      if(n>=1884 && n<2638 || n>=3186 && n<3636) {p.bg='iron_door_corridor';p.reverb='hall';}
      if(n>=3636) {p.bg=n<3745?'private_study_sign':'private_study_clear';p.reverb='room';}
      if(t.includes('从水龙头中流出了深红色的，粘稠的液体。')) show('cutaway','bloodTap');
      if(n>=4171 && n<4303) show('prop','repeatedDiary');
      if(n>=4966 && n<5058) show('prop','speciesRecord');
      if(n>=5086) show('cutaway','doorwayBloodMoon');
    }
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for(const p of pages) {
      if(['catBitesAwake','bloodTap','doorwayBloodMoon'].includes(p.cutaway)) {p.actors=[];p.shot=null;}
      if(p.chapterId==='6.10' && p.offset<296) {p.actors=[];p.shot=null;}
      if(p.chapterId==='6.14' && p.offset>=4935) {
        p.actors=p.feature==='randolph_reveal'?[{id:'randolph_carter',form:'default',x:0,active:true,emotion:'neutral'}]:[];
        p.shot=null;
      }
      if(p.prop && ['speciesWatchZero','speciesWatchBack','speciesWatchCode','repeatedDiary','speciesRecord','prohibitionPaper','starSeedPlate'].includes(p.prop)) {p.actors=[];p.shot=null;}
    }
    return pages;
  };
  const artVolume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>/simon-shao-echo|randolph-carter|arkham-bus-|arkham-rose-camp|sunset-city-terrace|sealed-observation|iron-door-corridor|6-uncanny-washroom|private-study-|dream-water-tunnel|apartment-dining-|species-watch-|species-record|repeated-diary|prohibition-newspaper|star-seed-textbook|cat-bites-awake|blood-tap|doorway-(?:blood-moon|fireball)/.test(src||'')?'第六卷':artVolume?.(key,src,label);
})();
