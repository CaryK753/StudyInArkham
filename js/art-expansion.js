// 原著 main：第四卷场景细分；第五卷仅筹备美术，不改变开放状态。
(() => {
  const backgrounds = {
    yith_exchange:['yith-exchange','纳克特 · 玄武岩交换室'],
    yith_library_interior:['yith-library-interior','纳克特 · 中央档案馆内部'],
    yith_medical:['yith-medical','纳克特 · 停滞块医疗点'],
    li_office:['li-office','江海 · 李华的办公桌'],
    walpurgis_night:['walpurgis-night','五朔节 · 白石与篝火'],
    salem_cellar:['salem-cellar','马瑟庄园 · 地窖密室'],
    cretaceous_storm:['cretaceous-storm','白垩纪 · 风暴密林'],
    cretaceous_night:['cretaceous-night','白垩纪 · 内海夜航'],
    pnakotus_siege:['pnakotus-siege','纳克特 · 电弧城防'],
    yith_medical_ruined:['yith-medical-ruined','纳克特 · 医疗点激战'],
    hunting_horrors_dome:['hunting-horrors-dome','草甸山 · 恐怖猎手围攻'],
    forest_rescue_light:['forest-rescue-light','草甸山 · 林缘的赛特之光'],
    jianghai_summer:['jianghai-summer','江海 · 夏日街道'],
    jianghai_uni:['jianghai-uni','江海大学 · 夏日校园'],
    shen_warehouse:['shen-warehouse','沈山工作室 · 废厂外'],
    shen_studio:['shen-studio','沈山工作室 · 蒙布雕塑'],
  };
  for (const [id,[file,label]] of Object.entries(backgrounds)) {
    BACKGROUNDS[id]={src:'assets/bg/bg-'+file+'.webp',label,particle:null};
  }
  const cast = {
    cotton_mather:['cotton-mather',1.55,.50,.083,'塞勒姆 · 逃亡同伴'],
    kasha:['kasha-injured',.86,.49,.15,'1692 · 牢房中的少女'],
    oberon:['oberon',1.65,.50,.079,'五朔节 · 对峙'],
    keziah:['keziah',1.35,.60,.104,'凯夏 · 老年人形'],
    qi_yan:['qi-yan',.94,.50,.11,'第五卷 · 美术筹备'],
  };
  for(const [id,[file,scale,x,eyes,tag]] of Object.entries(cast)) {
    const role=DIALOGUE_PORTRAITS[id] || {name:'齐颜',color:'#708384'};
    const sprite='assets/sprites/'+file+'.webp';
    CHARACTERS[id]={id,name:role.name,title:role.name,color:role.color,sprite,
      scale,build:1,offsetY:0,face:{eyes,mouth:eyes+.055},avatar:{x,span:.32},
      live2d:{breathSpeed:1.2,breathAmp:.0015,trackStrength:5},
      voice:{providerVoiceId:''},tag,bio:'',artVolume:id==='qi_yan'?'第五卷':'第四卷'};
    if(!DIALOGUE_PORTRAITS[id]) DIALOGUE_PORTRAITS[id]={...role,src:sprite};
  }
  CHARACTERS.cotton_mather.offsetY=.50;
  CHARACTERS.oberon.offsetY=.57;
  CHARACTERS.keziah.offsetY=.47;
  CHARACTERS.qi_yan.bio='原著未细写外貌；此为本项目第五卷改编设计，尚在美术筹备阶段。';
  const variants = [
    ['li_hua','field_injury','li-hua-field','野外负伤',.13,.5],
    ['yan_liang','summer','yan-liang-summer','夏日便装',.13,.5],
    ['charlie','salem_torn','charlie-salem-torn','塞勒姆脱险 · 破损衣装',.13,.5],
    ['grace','unarmed','grace-unarmed','卸下装备',.13,.5],
    ['shen_shan','weary','shen-shan-weary','工作室 · 疲惫',.13,.5],
    ['shao_yang','summer','shao-summer','夏日轻装',.13,.5],
    ['shao_tang','worried','shao-tang-worried','忧虑',.15,.5],
  ];
  for(const [id,key,file,label,eyes,x] of variants) {
    const actor=CHARACTERS[id];
    if(!actor) throw new Error('美术形态缺少角色注册: '+id);
    actor.forms ||= {default:{label:'日常'}};
    actor.forms[key]={sprite:'assets/sprites/'+file+'.webp',label,
      face:{eyes,mouth:eyes+.065},avatar:{x,span:.34},scale:actor.scale,build:actor.build};
  }
  CHARACTERS.yith_1096.forms.injured={...CHARACTERS.yith_1096.forms.default,
    sprite:'assets/sprites/yith-1096-injured.webp',label:'头部触手 · 停滞块固定',
    avatar:{x:.67,span:.38},face:{eyes:.11,mouth:.24}};
  CHARACTERS.keziah.forms={default:{label:'老年人形'},serpent:{
    sprite:'assets/sprites/keziah-serpent.webp',label:'奈哈比 · 蛇人真身',
    avatar:{x:.63,span:.40},face:{eyes:.115,mouth:.15},scale:1.35,offsetY:.47}};
  for(const id of ['shao_yang','yith_1925']) {
    CHARACTERS[id].forms.flight={sprite:'assets/sprites/pterosaur.webp',
      label:'精神转换 · 翼龙',creature:true,scale:.9,offsetY:-.14,
      avatar:{x:.64,span:.50},face:{eyes:.23,mouth:.38}};
  }
  for(const [id,file,label] of [
    ['medicalKit','medical-kit','安取出的医疗包'],
    ['pocketCannon','pocket-cannon','手电筒式小型电击炮'],
    ['butterflyWeight','butterfly-weight','玻璃镇纸中的蝴蝶'],
    ['summerDossier','summer-dossier','江海调查 · 档案美术筹备'],
  ]) storyProps[id]={src:'assets/props/prop-'+file+'.webp',label};
  storyIllustrations.jeanCare={src:'assets/cg/cg-3-jean-care.webp',label:'安为让包扎'};
  storyIllustrations.pterosaurFlight={src:'assets/cg/cg-4-pterosaur-flight.webp',label:'翼龙夜航 · 藤网中的三具伊斯躯体'};
  storyIllustrations.dexterBargain={src:'assets/cg/cg-4-dexter-bargain.webp',label:'黑暗中的交易 · 拒绝离去的银黑蛇龙'};

  const chapter=id=>STORY_CHAPTERS_VOL4.find(c=>c.id===id);
  chapter('4.4').stage.bg='yith_exchange';
  Object.assign(chapter('4.4').cues[0][1],{bg:'yith_exchange',cutaway:'yithConclave'});
  chapter('4.4').cues.push(['宏伟高大的建筑均匀有律地分布',
    {bg:'pnakotus_citadel',location:'纳克特 · 城市落日'}]);
  chapter('4.5').cues[0][1].bg='yith_library_interior';
  chapter('4.5').cues[1][1].bg='yith_library_interior';
  chapter('4.7').stage.bg='cretaceous_storm';
  // 野外炮台不是手持电击器；这一页用已有事件 CG 展示。
  chapter('4.8').cues[0][1].prop=null;
  chapter('4.8').cues[0][1].cutaway='polypAmbush';
  chapter('4.8').cues[1][1].cutaway=null;
  chapter('4.8').cues[2][1].bg='cretaceous_night';
  chapter('4.8').cues[3][1].bg='pnakotus_siege';
  chapter('4.9').stage.bg='pnakotus_siege';
  chapter('4.10').stage.bg='yith_medical';
  chapter('4.18').stage.bg='li_office';
  chapter('4.20').stage.bg='walpurgis_night';
  chapter('4.21').stage.bg='walpurgis_night';
  for(const cue of chapter('4.22').cues) {
    if(cue[1].bg==='meadow_hill') cue[1].bg='walpurgis_night';
  }
  chapter('4.23').cues.unshift(['架子簇拥的尽头有一张低矮的桌子',
    {bg:'salem_cellar',location:'1692 · 马瑟庄园地窖密室'}]);
  chapter('4.23').cues.find(c=>c[0]==='“西蒙…道…尔？”')[1].bg='salem_cellar';
  chapter('4.26').stage.bg='yith_medical';
  chapter('4.26').cues.unshift(['没有一名伊斯表现出慌张',
    {bg:'yith_medical_ruined',location:'纳克特 · 医疗点激战'}]);
  for(const id of ['4.24','4.25']) {
    for(const cue of chapter(id).cues) {
      if(cue[1].bg==='meadow_hill') cue[1].bg='walpurgis_night';
    }
  }
  for(const c of STORY_CHAPTERS_VOL4) {
    const stages=[c.stage,...c.cues.map(cue=>cue[1])];
    for(const stage of stages) {
      if(stage.bg==='yith_chamber' && /交换室/.test(stage.location||'')) stage.bg='yith_exchange';
      if(stage.bg==='yith_chamber' && /医院|水箱/.test(stage.location||'')) stage.bg='yith_medical';
    }
  }
  const fifth=id=>STORY_CHAPTERS_VOL5.find(c=>c.id===id);
  fifth('5.7').stage.bg='shen_warehouse';
  fifth('5.7').stage.location='江海郊外 · 沈山工作室';
  fifth('5.7').cues.push(['进入视野的是各种各样被白布蒙着的物体',
    {bg:'shen_studio',location:'沈山工作室 · 雕塑之间'}]);
  fifth('5.11').stage.bg='jianghai_uni';
})();

window.artResourceVolume = (key,src,label) => {
  const s=key+' '+src+' '+label;
  if(/jianghai-summer|jianghai-uni|shen-warehouse|shen-studio|butterfly-weight|summer-dossier/.test(s)) return '第五卷';
  if(/medical-kit/.test(s)) return '第三卷';
  if(/cretaceous|li-office|walpurgis|hunting-horrors|forest-rescue|pocket-cannon/.test(s)) return '第四卷';
};

window.expandedArtForm = (id,key,n) => {
  if(key==='4.19' && id==='grace' && n>=158 && n<4221) return 'unarmed';
  if(key==='4.23' && id==='charlie' && n<6811) return 'salem_torn';
  if(key==='4.16' && id==='charlie') {
    if(n>=8110) return 'ghoul';
    if(n>=5100) return 'ghoul_human';
    if(n<665 || n>=1960) return 'worn';
  }
  if(id==='charlie' && (key==='4.24' || key==='4.25' || key==='4.23' && n>=6811)) return 'ghoul_human';
  if(id==='dan' && (key==='4.24' || key==='4.25' || key==='4.22' && n>=3120)) return 'crystal';
  if(key==='4.8' && n>=4548 && n<6219 && ['shao_yang','yith_1925'].includes(id)) return 'flight';
  if(id==='yith_1096' && ['4.8','4.10','4.26'].includes(key)) return 'injured';
  if(id==='keziah' && ['4.22','4.24','4.25'].includes(key)) return 'serpent';
};
window.expandedArtPage = page => {
  if(page.chapterId==='4.4' && page.offset<124) {
    page.bg=null;page.location='';page.stageOnly=true;
  }
  if(page.chapterId==='4.16' && page.offset<5926 && page.speaker==='kasha') page.remote=true;
  if(page.chapterId==='4.8' && page.bg==='cretaceous_night' && page.offset>=4548 && page.offset<4873) {
    page.prop=page.cinema=null;
    page.cutaway='pterosaurFlight';
  } else if(page.chapterId==='4.8' && page.bg==='cretaceous_night' && page.cutaway==='pterosaurFlight') {
    page.cutaway=null;
  }
  if(page.chapterId==='4.25' && page.offset>=4170 && page.offset<4770) {
    page.prop=page.cinema=null;
    page.cutaway='dexterBargain';
  } else if(page.chapterId==='4.25' && page.offset>=4770 && page.cutaway==='dexterBargain') {
    page.cutaway=null;
  }
  if(page.chapterId==='4.25' && page.offset>=5312) {
    page.bg='forest_rescue_light';page.location='草甸山 · 林缘的光';
  }
  if(page.chapterId==='4.21' && page.offset>=1272 && page.offset<1812) {
    page.bg='hunting_horrors_dome';page.location='草甸山 · 古老封锁线';
  }
  if(page.chapterId==='5.7' && page.text.includes('玻璃镇纸的中央')) {
    page.prop='butterflyWeight';page.cutaway=page.cinema=null;
  }
  const k=page.chapterId+':'+page.offset;
  const inserts={
    '3.8:5174':['prop','medicalKit'],
    '3.8:5207':['cutaway','jeanCare'],
    '4.19:3950':['prop','pocketCannon'],
  };
  const insert=inserts[k] || (page.chapterId==='3.8' && page.text.includes('安徒劳地为让绑好绷带')
    ? ['cutaway','jeanCare'] : null);
  if(insert) {
    page.prop=page.cutaway=page.cinema=null;
    page[insert[0]]=insert[1];
  }
};

// 蛇人在这场对峙中没有直接台词；按可见的行动加入舞台，而不伪造对白。
window.expandedArtBlocking = pages => {
  for(const p of pages) {
    const revealed=p.chapterId==='4.24' && p.offset>=593 || p.chapterId==='4.22' && p.offset>=3990;
    if(revealed && p.bg==='exhibition_battle' && !p.cutaway && !p.prop && !p.cinema
        && !p.stageOnly && !p.remote && p.actors.length<3 && !p.actors.some(a=>a.id==='keziah')) {
      p.actors.push({id:'keziah',form:'serpent',emotion:'neutral',active:!p.speaker,x:0});
      p.shot=null;
      p.actors.forEach((a,i)=>{a.x=(i+.5)*2/p.actors.length-1;a.active=!p.speaker||p.speaker===a.id;});
    }
  }
  return pages;
};
