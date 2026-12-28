// 第六卷后半段：按原著main的空间和物品描述替换通用背景，保留原始文本与偏移。
(() => {
  const bg=(key,file,label,bgm,reverb)=>{
    BACKGROUNDS[key]={src:'assets/bg/'+file+'.webp',label,particle:'dust',audio:{bgm,reverb}};
  };
  bg('chicago_spanish','bg-chicago-spanish-restaurant','芝加哥 · 西班牙餐厅二楼','jazz_speakeasy','room');
  bg('chicago_washroom','bg-chicago-restaurant-washroom','西班牙餐厅 · 男洗手间','tense_horror','room');
  bg('widener_front','bg-widener-library-front','哈佛 · 威德纳图书馆门前','noir_investigation','outdoor');
  bg('harvard_vault','bg-harvard-secure-vault','哈佛 · 地下书库与玻璃展柜','dark_archive','hall');
  bg('harvard_conservation','bg-harvard-conservation-room','哈佛 · 地下修复工作室','noir_investigation','room');
  bg('aspinwall_lobby','bg-aspinwall-law-lobby','芝加哥 · 阿斯平沃尔律所大堂','noir_investigation','hall');
  bg('beihuang_dorm_night','bg-beihuang-dorm-night','北荒市 · 大学宿舍楼下','tense_horror','outdoor');
  bg('dreamlands_sky','bg-dreamlands-sky','幻梦境 · 高空云海','echoes_of_time','outdoor');
  bg('kadath_onyx_cliffs','bg-kadath-onyx-cliffs','卡达斯外围 · 缟玛瑙峭壁','cosmic_dread','outdoor');
  bg('dream_abyss_sea','bg-dreamlands-abyss-sea','幻梦境 · 玄武岩柱后的海上深渊','cosmic_dread','outdoor');
  const sprite='assets/sprites/juno-conservator.webp';
  const form={sprite,label:'书籍修复员',face:{eyes:.135,mouth:.195},avatar:{x:.56,span:.34}};
  CHARACTERS.juno={id:'juno',name:'朱诺',title:'混沌元素 · 书籍修复员',color:'#708b87',sprite,
    scale:.96,build:1,offsetY:.03,face:form.face,avatar:form.avatar,
    live2d:{breathSpeed:1.15,breathAmp:.0015,trackStrength:3},voice:{providerVoiceId:''},
    forms:{default:form},artVolume:'第六卷',tag:'第六卷 · 原著角色',
    bio:'参与哈佛《死灵之书》修复，微笑接待查理和格蕾。具体年龄、五官、盘发和工作围裙为改编设计。'};
  DIALOGUE_PORTRAITS.juno={name:'朱诺',color:'#708b87',src:sprite};
  DIALOGUE_PORTRAITS.randolph_carter={name:'伦道夫·卡特',color:'#d4b072',src:'assets/portraits/extra.svg'};
  DIALOGUE_PORTRAITS.wainscott={name:'韦恩斯科特',color:'#c4a66d',src:'assets/portraits/extra.svg'};
  DIALOGUE_PORTRAITS.reed={name:'亚历山大·里德',color:'#6b7785',src:'assets/portraits/extra.svg'};
  DIALOGUE_PORTRAITS.morris={name:'莫里斯',color:'#8f6b58',src:'assets/portraits/extra.svg'};
  DIALOGUE_PORTRAITS.chaos_investigator={name:'混沌元素调查员',color:'#6b7d85',src:'assets/portraits/extra.svg'};
  DIALOGUE_PORTRAITS.chaos_deputy={name:'混沌元素副手',color:'#78848c',src:'assets/portraits/extra.svg'};
  DIALOGUE_PORTRAITS.pickman_dispatch={name:'皮克曼零号专线',color:'#9c896a',src:'assets/portraits/extra.svg'};
  storyProps.harvardBook={src:'assets/props/prop-harvard-restored-book.webp',label:'哈佛复本 · 修复后的暗色羊皮封面'};
  storyProps.bindingTools={src:'assets/props/prop-bookbinding-tools.webp',label:'监控记录 · 装订胶、薄膜与修复工具'};
  storyIllustrations.appleWard={src:'assets/cg/cg-6-apples-empty-ward.webp',label:'圣玛丽副楼 · 滚来的苹果与空病房'};
  storyIllustrations.nightgauntChase={src:'assets/cg/cg-6-nightgaunt-chase.webp',label:'玄武岩柱间 · 夏塔克与无面夜魇'};
  BACKGROUNDS.derelict_ward={src:storyIllustrations.appleWard.src,label:'圣玛丽副楼 · 木板封窗的空病房',particle:'dust',audio:{bgm:'dark_archive',reverb:'room'}};
  const six=id=>window.STORY_CHAPTERS_VOL6.find(ch=>ch.id===id);
  for (const [at,id] of window.volumeSpeakers['6.12']) {
    if (id==='clerk' && at>=5714 && at<9832) window.volumeSpeakers['6.12'].set(at,'juno');
  }
  const consult=six('6.12');
  for (const [anchor,patch] of consult.cues) {
    if (anchor==='“这里这里，密大的调查员。”') {
      // 此页仍在图书馆门前，直到进入地下书库才切换内部背景。
      patch.cast=['charlie','grace','juno'];patch.bg='widener_front';
      patch.location='哈佛 · 威德纳图书馆前';
    }
    if (patch.location==='哈佛 · 午后校园') patch.bg='widener_front';
    if (patch.location?.includes('阿斯平沃尔律所')) patch.bg='aspinwall_lobby';
  }
  consult.cues.push(
    ['阿斯平沃尔律师事务所，全芝加哥最负盛名的律所',{bg:'aspinwall_lobby',location:'芝加哥 · 阿斯平沃尔律所大堂',cast:[]}],
    ['换了几个电梯，穿过曲折的走廊',{bg:'harvard_vault',location:'哈佛 · 地下书库',cast:['charlie','grace','juno']}],
    ['说着朱诺将手指按在了门上',{bg:'harvard_conservation',location:'哈佛 · 地下修复工作室',cast:['charlie','grace','juno']}],
    ['简森.德雷克的病房中空空如也',{}],
    ['播放的监控视频是俯视视角',{}],
  );
  const dinner=six('6.interlude104');
  dinner.stage.bg='chicago_spanish';
  for (const [,patch] of dinner.cues) {
    if (patch.bg==='garden_cafe') patch.bg='chicago_spanish';
    if (patch.location==='西班牙餐厅 · 男洗手间') patch.bg='chicago_washroom';
    if (patch.location?.includes('宿舍楼下')) patch.bg='beihuang_dorm_night';
  }
  six('6.9').cues.push(
    ['只见玄武岩柱后的海面上',{bg:'dream_abyss_sea',location:'幻梦境 · 玄武岩海面'}],
    ['邵杨一拽缰绳，夏塔克鸟的身体向右',{}],
  );
  const pageArt=window.expandedArtPage;
  window.expandedArtPage=page=>{
    pageArt?.(page);
    const {chapterId:id,offset:n,text=''}=page;
    const show=(field,key)=>{
      page.prop=page.cutaway=page.cinema=null;page[field]=key;page.shot=null;
    };
    if (id==='6.9' && n>=8040 && n<8712) {
      page.bg='dream_abyss_sea';page.location='幻梦境 · 玄武岩柱与海上深渊';
    }
    if (id==='6.9' && text.includes('邵杨一拽缰绳，夏塔克鸟的身体向右')) show('cutaway','nightgauntChase');
    if (id==='6.12') {
      if (n>=4523 && n<4640) {page.bg='derelict_ward';page.location='圣玛丽副楼 · 空病房';}
      if (page.speaker==='juno') page.speakerLabel=n<5890 ? '混沌元素的女子' : '朱诺';
      if (text.includes('简森.德雷克的病房中空空如也')) show('cutaway','appleWard');
      if (text.includes('播放的监控视频是俯视视角')) show('prop','bindingTools');
      if (page.prop==='necronomicon' || text.includes('暗色羊皮制成的封面')) show('prop','harvardBook');
    }
    if (id==='6.13' && page.prop==='necronomicon') show('prop','harvardBook');
    if (id==='6.17' && text.includes('The Star Seed……星之种')) show('prop','bestiary');
    if (id==='6.18' && text.includes('挂着一枚邵杨再熟悉不过的图鲁金属旧印')) show('prop','elderSign');
    if (id==='6.19' && n>=2381 && n<2820) {page.feature='shantak';page.prop=page.cutaway=page.cinema=null;}
    if (id==='6.20' && text.includes('阿米蒂奇亲手升级过的图鲁金属旧印')) show('prop','elderSign');
    if (id==='6.21' && text.includes('恶物——不可侵！！')) show('prop','elderSign');
    if (id==='6.21' && page.speaker==='pickman_dispatch') page.remote=true;
    if (id==='6.24' && text.includes('（不是梦！！真他妈不是梦！！）')) show('cutaway','appleWard');
    if (id==='6.26' && text.includes('用库房里仅剩的一点昆扬图鲁金属边角料')) show('prop','elderSign');
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for (const p of pages) {
      if (['appleWard','nightgauntChase'].includes(p.cutaway)) {p.actors=[];p.shot=null;}
      if (p.chapterId==='6.19' && p.feature==='shantak' && !p.cutaway && !p.prop) {
        p.actors=[{id:'shantak',form:'default',x:0,active:true,emotion:'neutral'}];p.shot=null;
      }
      if (p.chapterId==='6.19' && p.bg==='sedan_night' && !p.cutaway && !p.prop && !p.cinema) {
        p.actors=[
          {id:'aurora',form:'default',x:-0.44,active:p.speaker==='aurora',emotion:p.speaker==='aurora'?p.emotion:'neutral'},
          {id:'shao_yang',form:'default',x:0.44,active:p.speaker!=='aurora',emotion:p.speaker==='shao_yang'?p.emotion:'neutral'},
        ];
        p.shot=null;
      }
      if (p.chapterId==='6.12' && p.offset>=5714 && p.offset<9832 && !p.remote && !p.prop && !p.cutaway && !p.cinema) {
        p.actors=['charlie','grace','juno'].map((id,i)=>({id,x:(i-1)*.65,
          form:window.expandedArtForm?.(id,p.chapterId,p.offset)||'default',
          emotion:p.speaker===id ? p.emotion : 'neutral',active:p.speaker===id}));
        p.shot=null;
      }
    }
    const meowAt=pages.findIndex(p=>p.chapterId==='6.1' && (p.text||'').includes('猫歪着头看着邵杨，叫了一声喵'));
    if (meowAt>=0 && !pages.some(p=>p.id==='6.1:stray-meow')) {
      const ref=pages[meowAt];
      pages.splice(meowAt,0,{
        ...ref,
        id:'6.1:stray-meow',
        sourceSpan:false, // 独立拟声演出页，不占用原著文本区间。
        offset:Math.max(0,(ref.offset||0)-1),
        text:'“喵呜～”',
        dialogue:true,
        thought:false,
        speaker:'ulthar_cat',
        speakerLabel:'流浪猫',
        avatarSpeaker:'ulthar_cat',
        avatarForm:'default',
        speakerForm:'default',
        emotion:'neutral',
        sfx:'cat',
        cue:null,
        prop:null,
        cutaway:null,
        cinema:null,
        shot:null,
        transition:false,
        actors:[{id:'shao_yang',form:'default',x:0,active:false,emotion:'neutral'}],
      });
    }
    return pages;
  };
  const artVolume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>{
    if (/juno-conservator|chicago-spanish|chicago-restaurant|harvard-|widener-library|aspinwall-law|beihuang-dorm|dreamlands-abyss|dreamlands-sky|kadath-onyx-cliffs|bookbinding-tools|apples-empty-ward|nightgaunt-chase/.test(src||'')) return '第六卷';
    return artVolume?.(key,src,label);
  };
})();
