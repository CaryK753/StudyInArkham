// 第五卷缺口与第六卷原著美术；不改变第六卷开放状态。
(() => {
  const add=(id,name,file,volume,scale,eyes,x,bio,creature=false)=>{
    const sprite='assets/sprites/'+file+'.webp';
    const form={sprite,label:creature?'非人形态':'常态',creature,
      face:{eyes,mouth:eyes+.06},avatar:{x,span:creature ? .65 : .34}};
    CHARACTERS[id]={id,name,title:name,color:'#788d96',sprite,
      scale,build:1,offsetY:.03,creature,face:form.face,avatar:form.avatar,
      live2d:{breathSpeed:1.1,breathAmp:creature ? .0006 : .0015,trackStrength:3},
      voice:{providerVoiceId:''},artVolume:volume,tag:volume+' · 原著美术',bio,
      forms:{default:form}};
    DIALOGUE_PORTRAITS[id]={name,color:'#788d96',src:sprite};
  };
  add('uncle','大伯','cangshan-uncle','第五卷',1,.15,.50,
    '邵堂的父亲，因孩子在苍山遇险而担忧。具体五官、蓝色工作衬衫为改编设计。');
  add('kp','KP','kp-masked','第五卷',.94,.145,.49,
    '全身笼罩在斗篷下、鸟嘴面具遮面的守秘人，端坐仿佛雕像。不设定其真实面孔。',true);
  add('ulthar_cat','乌撒的猫','ulthar-black-cat','第六卷',.30,.26,.78,
    '乌撒的小黑猫，同行、吐槽、怕冷；与邵杨变成的灰毛黑纹狸花猫为不同个体。',true);
  add('shantak','夏塔克鸟','shantak-saddled','第六卷',.80,.40,.08,
    '小象大小的幼年夏塔克鸟：黑灰细鳞、似马似蜥蜴的头与膜翼。此形态为6.9加装鞍具后。',true);
  add('aurora','奥萝拉·阿斯平沃尔','aurora-aspinwall','第六卷',.98,.16,.50,
    '二十几岁，茶色披肩长发，西装前襟绣银色藤蔓。具体五官为改编设计。');
  CHARACTERS.kp.forms.default.label='鸟嘴面具 · 端坐';
  CHARACTERS.kp.scale=.82;
  CHARACTERS.kp.forms.default.alignBaseline=true;
  CHARACTERS.shantak.forms.default.label='飞行训练 · 鞍具';
  CHARACTERS.shantak.forms.default.alignBaseline=true;
  CHARACTERS.shantak.offsetY=-.15;
  const forms=[
    ['shao_yang','tabby','shao-tabby','第六卷 · 狸花猫',.38,.19,.68,true],
    ['shao_yang','memory_shirt','shao-memory-shirt','第六卷 · 青灰短袖与牛仔裤',1,.15,.50,false],
    ['shao_yang','dream_robe','shao-dream-robe','第六卷 · 商船丝绸袍',1,.15,.50,false],
    ['shao_yang','dream_flight','shao-dream-flight','第六卷 · 防风斗篷与猫挎兜',1,.15,.50,false],
    ['joshua','cassock','joshua-cassock','第六卷 · 咨询室神甫袍',1,.15,.50,false],
  ];
  for(const [id,key,file,label,scale,eyes,x,creature] of forms) {
    CHARACTERS[id].forms ||= {default:{label:'日常'}};
    CHARACTERS[id].forms[key]={sprite:'assets/sprites/'+file+'.webp',label,scale,
      build:1,offsetY:creature?-.1:.03,creature,
      face:{eyes,mouth:eyes+.06},avatar:{x,span:creature ? .75 : .34}};
  }
  for(const [key,file,label] of [
    ['boardgame_shop','boardgame-shop','第五卷 · 桌游店烛光圆桌'],
    ['dream_marble_steps','dream-marble-steps','第六卷 · 虚空中逐阶出现的大理石台阶'],
    ['memory_classroom','jianghai-memory-classroom','第六卷 · 江海中学的记忆教室'],
    ['olathoe_ruins','olathoe-snow-ruins','第六卷 · 奥拉索尔白色废墟'],
    ['inganok_wreck','inganok-snow-wreck','第六卷 · 坠落雪原广场的黑帆商船'],
    ['inganok_kitchen','inganok-kitchen','第六卷 · 商船厨房'],
    ['inganok_cabin','inganok-guest-cabin','第六卷 · 黄金螺旋床柱的客舱'],
    ['hospital_consultation','hospital-consultation','第六卷 · 圣玛丽心理咨询室'],
    ['highway_rear_seat','highway-rear-seat','第六卷 · 夕阳公路的后排座位'],
    ['olathoe_temple','olathoe-temple-interior','第六卷 · 避风神庙与活火焰'],
  ]) BACKGROUNDS[key]={src:'assets/bg/bg-'+file+'.webp',label,particle:null};
  for(const [key,file,label] of [
    ['tabletopKit','tabletop-kit','人物卡、纸笔与骰子'],
    ['moonFruits','moon-fruits','迷魅森林月亮果（外形为改编设计）'],
    ['inganokEmblem','inganok-emblem','黑檀木上的黄金漩涡纹章'],
    ['primalWater','primal-water','原初之水 · 蓝墨水般的液体'],
    ['shantakEgg','shantak-egg','巨大的夏塔克鸟蛋（壳色为改编设计）'],
  ]) storyProps[key]={src:'assets/props/prop-'+file+'.webp',label};
  for(const [key,file,label] of [
    ['tabbyMirror','cg-6-tabby-mirror','镜中发现 · 我变成猫了'],
    ['templeWarmth','cg-6-temple-warmth','白色神庙 · 活火焰旁取暖'],
    ['shantakFlight','cg-6-shantak-flight','奥拉索尔 · 夏塔克飞行训练'],
  ]) storyIllustrations[key]={src:'assets/cg/'+file+'.webp',label};
  // 未采用的旧概念图保留文件，撤下不符合6.7原著的“海底船长室发现死灵书”。
  delete storyIllustrations.necronomiconWreck;
  delete storyProps.abyssCompass;
  delete BACKGROUNDS.abyss_wreck;
  const five=STORY_CHAPTERS_VOL5.find(c=>c.id==='5.break');
  five.stage.bg='boardgame_shop';
  five.cues.find(c=>c[0]==='对话发生在桌游店的房间里')[1].bg='boardgame_shop';
  const six=id=>STORY_CHAPTERS_VOL6.find(c=>c.id===id);
  Object.assign(six('6.1').stage,{bg:'road_town',location:'阿卡姆车站 · 阴凉处'});
  six('6.1').cues.push(['镜子里是一只圆脸',{cutaway:'tabbyMirror',prop:null}]);
  Object.assign(six('6.2').stage,{bg:'dorm',location:'密大 · 宿舍'});
  six('6.2').cues.push(
    ['已经跑到了哈尔西广场',{bg:'campus',location:'哈尔西广场 · 草坪'}],
    ['戴尔教授的办公室里',{bg:'geology',location:'戴尔教授的办公室'}],
    ['留着粉笔印的黑板',{bg:'memory_classroom',location:'江海中学 · 记忆'}],
  );
  Object.assign(six('6.3').stage,{bg:'dream_marble_steps',location:'浅梦 · 大理石台阶'});
  six('6.3').cues.push(['“你认为我们是在我的心城里？”',{bg:'memory_classroom',location:'江海中学 · 记忆'}]);
  six('6.3').cues.push(['穿的衣服是高中时代的',{bg:'memory_classroom',location:'江海中学 · 记忆'}]);
  six('6.5').cues.push(['他们站在无人的空地上',{bg:'olathoe_ruins',location:'幻梦境 · 奥拉索尔'}]);
  for(const id of ['6.6','6.7']) Object.assign(six(id).stage,{bg:'olathoe_ruins',location:'奥拉索尔 · 白色废墟'});
  Object.assign(six('6.6').stage,{bg:'olathoe_temple',location:'奥拉索尔 · 避风神庙'});
  six('6.7').cues.push(
    ['这是一艘小型的桨帆船',{bg:'inganok_wreck',location:'奥拉索尔 · 雪原商船'}],
    ['这是个类似厨房的舱室',{bg:'inganok_kitchen',location:'因伽诺克商船 · 厨房'}],
    ['走廊上最后一个可进入的舱室',{bg:'inganok_cabin',location:'因伽诺克商船 · 客舱'}],
    ['刚到厨房，猫便闪电似的溜到了角落',{bg:'inganok_kitchen',location:'因伽诺克商船 · 厨房'}],
  );
  Object.assign(six('6.8').stage,{bg:'inganok_kitchen',location:'因伽诺克商船 · 厨房'});
  six('6.8').cues.push(['向客舱走去',{bg:'inganok_cabin',location:'因伽诺克商船 · 客舱'}]);
  Object.assign(six('6.9').stage,{bg:'inganok_wreck',location:'奥拉索尔 · 飞行训练'});
  Object.assign(six('6.12').stage,{bg:'dorm',location:'密大 · 宿舍'});
  six('6.12').cues.push(
    ['穿过一条镶嵌蓝色玻璃的连廊后',{bg:'hospital_consultation',location:'圣玛丽 · 心理咨询室'}],
    ['带着邵杨走出房间',{bg:'hospital',location:'圣玛丽 · 走廊'}],
  );
  Object.assign(six('6.13').stage,{bg:'highway_rear_seat',location:'夕阳公路 · 车内后排'});
})();
const vol56PriorForm=window.expandedArtForm;
window.expandedArtForm=(id,key,n)=>{
  if(id==='shao_yang') {
    if(key==='6.1' && n>=4953 || key==='6.2' && n<6921 || key==='6.9' && n>=8712 && n<10056) return 'tabby';
    if(['6.3','6.6','6.7'].includes(key) || key==='6.2' && n>=6921 || key==='6.8' && n<855) return 'memory_shirt';
    if(key==='6.8') return n>=2601 && n<10488 ? 'memory_shirt' : 'dream_robe';
    if(key==='6.9') {
      if(n<428) return 'dream_flight';
      if(n<914) return 'simon_shoulder';
      if(n<1201) return 'memory_shirt';
      if(n<3203) return 'simon_shoulder';
      if(n<8712) return 'dream_flight';
      if(n<10056) return 'tabby';
      return 'memory_shirt';
    }
    if(key==='6.10' && n>=1400 && n<2800) return 'default';
    if(key==='6.11' && n<2200) return 'default';
    if(['6.13','6.interlude104'].includes(key)) return 'default';
  }
  if(id==='joshua' && key==='6.12' && n<3347) return 'cassock';
  return vol56PriorForm?.(id,key,n);
};
const vol56PriorPage=window.expandedArtPage;
window.expandedArtPage=page=>{
  vol56PriorPage?.(page);
  const {chapterId:key,offset:n,text}=page;
  // 4.interlude51 跨时通讯中伊斯1096为远程传讯，统一使用头像并触发远程失真混响
  if(key==='4.interlude51' && n===4070) page.remote=true;
  const show=(field,id)=>{page.prop=page.cutaway=page.cinema=null;page[field]=id;};
  if(key==='5.break' && text.includes('修改完自己的人物卡')) show('prop','tabletopKit');
  if(key==='6.5' && text.includes('不断颤抖挣扎的小蛇')) page.feature='simon_small';
  if(key==='6.6' && n===0) show('cutaway','templeWarmth');
  if(key==='6.6' && text.includes('小蛇突然仰起了脑袋')) page.feature='simon_small';
  if(key==='6.7' && text.includes('这个是夏塔克鸟的蛋')) show('prop','shantakEgg');
  if(key==='6.8' && text.includes('邵杨吃了点腌肉和月亮果')) show('prop','moonFruits');
  if(key==='6.8' && (text.includes('小蛇似乎是听进去了') || text.includes('小蛇默默地在膝盖上盘好') || text.includes('用自己脑袋上的角去顶邵杨的脖子'))) page.feature='simon_buds';
  if(key==='6.8' && n>=2601 && n<9600) {page.bg='memory_classroom';page.location='梦中的往事 · 江海中学';}
  if(key==='6.8' && n>=9600 && n<10488) {page.bg='hospital';page.location='梦中的往事 · 医院病房';}
  if(key==='6.9') {
    if(n===0) show('cutaway','shantakFlight');
    if(text.includes('夏塔克鸟打了个鼻息')) page.feature='shantak';
    if(text.includes('小蛇默默转头，趴下') || text.includes('小蛇似乎很讨厌被束缚') || text.includes('是小蛇！') || text.includes('它们想要抓哈克龙') || text.includes('大臂上的小蛇又动了一下')) page.feature='simon_buds';
    if(n===267) page.thought=true;
    if(text.includes('镶刻在黑檀木上的')) show('prop','inganokEmblem');
    if(n>=1201 && n<3027) {page.bg='inganok_cabin';page.location='因伽诺克商船 · 客舱';}
    if(n>=3027 && n<3354) {page.bg='inganok_wreck';page.location='奥拉索尔 · 起飞准备';}
    if(n>=3354 && n<3484) {show('cutaway','shantakFlight');page.bg='dreamlands_sky';page.location='幻梦境 · 高空云海';}
    if(n>=3484 && n<4232) {page.bg='dreamlands_sky';page.location='幻梦境 · 高空云海';}
    if(n>=4232 && n<6334) {page.bg='kadath_onyx_cliffs';page.location='卡达斯外围 · 缟玛瑙峭壁';}
    if(n>=6334 && n<7534) {page.bg='dreamlands_sky';page.location='幻梦境 · 高空云海';}
    if(n>=7534 && n<8040) {page.bg='dream_abyss_sea';page.location='西部海面 · 玄武岩柱';}
    if(text.includes('他们那儿的死灵书被盗走了')) show('prop','necronomicon');
    if(n>=8712) {page.bg='geology';page.location='现世 · 戴尔教授的办公室';}
  }
  if(key==='6.3' && text.includes('走到第三十五阶时')) {page.bg='dreamlands_moon';page.location='浅梦 · 残月石阶';}
  if(key==='6.12') {
    if(text.includes('带着邵杨走出房间')) {page.bg='wardHall';page.location='圣玛丽 · 副楼走廊';}
    if(text.includes('奥萝拉.阿斯平沃尔交还的死灵书就放在那里')) show('prop','necronomicon');
    if(page.speaker==='clerk' && n>=10960) {page.speakerLabel='律所前台';}
    if(page.speaker==='outsider' && n>=10960) {page.speakerLabel='金发男子';}
  }
  if(key==='6.11' && text.includes('打开盒子，里面是条做工精美的挂坠')) show('prop','elderSign');
  if(key==='6.13' && text.includes('一边阿斯平沃尔小姐的手里出现了死灵书')) show('prop','necronomicon');
  if(key==='6.interlude104') {
    if(n<1263) {page.bg='chicago_spanish';page.location='芝加哥 · 西班牙餐厅二楼';}
    else if(n<1621) {page.bg='chicago_washroom';page.location='西班牙餐厅 · 男洗手间';}
    else if(n<2593) {page.bg='chicago_spanish';page.location='芝加哥 · 西班牙餐厅二楼';}
    else if(n<3594) {page.bg='southAlley';page.location='芝加哥 · 夜色小巷';}
    else if(n<4403) {page.bg='car';page.location='芝加哥 · 借来的轿车';}
    else if(n<5938) {page.bg='car';page.location='律所外 · 查理的车内';}
    else if(n<7985) {page.bg='geology';page.location='密大 · 戴尔办公室';}
    else if(n<8979) {page.bg='beihuang_dorm_night';page.location='北荒市 · 宿舍楼下';}
    else {page.bg='car';page.location='北荒市 · 李华的车内';}
    const i104Sfx=[
      ['/脚步声/','steps'],['/缓慢的呼吸声/','breath'],['/水流声/','drip'],
      ['/开门声/','door'],['/咣当！/','table_slam'],['/玻璃破碎声/','porcelain_shatter'],
      ['/轻快迅捷的脚步声/','heavy_breath_run'],['/漏风的声音/','steam_hiss'],
      ['/金属突刺的声音/','wax_crack'],['/粘稠的东西滴落的声音/','drip'],
      ['/唰！/','wind'],['/隐约的笑声/','chuckle'],['/气球爆炸的声音/','burst'],
      ['/枪响/','lightning_gun'],['/吞噬血肉的声音/','monster_growl_deep'],
      ['/呕吐声/','cough'],['/打手声/','table_slam'],['/汽车启动声/','engine'],
      ['/钢琴声/','chimes'],['/均匀的呼吸声/','breath'],['/敲车窗的声音/','knock'],
      ['/喘气声/','heavy_breath_run'],
    ];
    if(!page.sfx) {
      for(const [tag,snd] of i104Sfx) {
        if(text.includes(tag)) {page.sfx=snd;break;}
      }
      if(text.includes('咦？我有电话')) page.sfx='phone_ring_vintage';
      if(text.includes('刚刚是皮克曼基金会的调查员来的电话')) page.sfx='phone_hangup';
    }
    if(text.includes('/隐约的笑声/') || text.includes('/漏风的声音/')) page.effect='omen';
    if(text.includes('/打手声/') || text.includes('/咣当！/')) page.effect='shock';
    if(text.includes('/气球爆炸的声音/') || text.includes('/玻璃破碎声/')) page.effect='flash';
    if(text.includes('/枪响/')) page.effect='shock';
    if(page.speaker==='clerk') {
      page.speakerLabel='混沌元素调查员';
      page.avatarSpeaker='outsider';
      page.avatarForm='default';
    }
    if(page.speaker==='mazurewicz') {
      page.speakerLabel='宿管大爷';
      page.avatarSpeaker='uncle';
      page.avatarForm='default';
    }
    if(page.speaker==='outsider') {
      page.speakerLabel=n<2000?'壮汉保镖':'金发路人';
    }
  }
  if(key==='6.14' && text.includes('他的余光扫到了一本厚厚的书——《怪物之锤》')) show('prop','bestiary');
  if(key==='6.16.alt' && text.includes('拿起旧印戴上')) show('prop','elderSign');
  // 6.11 / 6.13 电话通讯段标记 remote，确保走头像与远程失真混响
  if(key==='6.11' && n>=882 && n<=1741 && page.speaker==='star_seed') page.remote=true;
  if(key==='6.11' && n>=6795 && n<=8290 && page.speaker==='gu_xuanhan') page.remote=true;
  if(key==='6.13' && n<=370 && page.speaker==='charlie') page.remote=true;
  if(key==='6.10' && n===368) page.speaker='star_seed';
  if(key==='6.10' && text.includes('蓝墨水一般的液体')) show('prop','primalWater');
  // 6.9 结尾醒来的“邵杨”署名为带双引号的“邵杨”（暗示躯壳内并非真正的邵杨）
  if(key==='6.9' && page.speaker==='shao_yang' && n>=10325) {
    page.speakerLabel='“邵杨”';
  }
  // 第六卷星种邵统一署名为 西蒙·道尔（无双引号），头像使用邵杨寻常默认头像
  if(key.startsWith('6.') && page.speaker==='star_seed') {
    page.speakerLabel='西蒙·道尔';
    page.avatarSpeaker='shao_yang';
    page.avatarForm='default';
  }
};
const vol56PriorBlocking=window.expandedArtBlocking;
window.expandedArtBlocking=pages=>{
  vol56PriorBlocking?.(pages);
  for(const p of pages) {
    if(!p.chapterId.startsWith('6.')) continue;
    for(const a of p.actors) a.form=window.expandedArtForm(a.id,p.chapterId,p.offset)||a.form;
    if(p.speaker==='shao_yang') p.speakerForm=window.expandedArtForm('shao_yang',p.chapterId,p.offset)||'default';
    if(p.speaker==='ulthar_cat') p.speakerForm='default';
    if(p.speaker==='star_seed') {
      p.speakerLabel='西蒙·道尔';
      p.avatarSpeaker='shao_yang';
      p.avatarForm='default';
    }
    if(p.chapterId==='6.interlude104') {
      const n=p.offset;
      if(p.speaker==='clerk') {p.speakerLabel='混沌元素调查员';p.avatarSpeaker='outsider';p.avatarForm='default';}
      if(p.speaker==='mazurewicz') {p.speakerLabel='宿管大爷';p.avatarSpeaker='uncle';p.avatarForm='default';}
      if(p.speaker==='outsider') p.speakerLabel=n<2000?'壮汉保镖':'金发路人';
    }
    if(p.feature==='shantak' && !p.cutaway && !p.prop) {
      p.actors=[{id:'shantak',form:'default',x:0,active:true,emotion:'neutral'}];p.shot=null;
    }
    if(p.feature==='simon_small' && !p.cutaway && !p.prop) {
      p.actors=[{id:'simon_doyle',form:'small',x:0,active:true,emotion:'neutral'}];p.shot=null;
    }
    if(p.feature==='simon_buds' && !p.cutaway && !p.prop) {
      p.actors=[{id:'simon_doyle',form:'buds',x:0,active:true,emotion:'neutral'}];p.shot=null;
    }
    if(p.chapterId==='6.9' && !p.cutaway && !p.prop && !p.cinema && p.feature!=='shantak' && p.feature!=='simon_buds') {
      const n=p.offset;
      const catInPouch=(n<428) || (n>=3203 && n<8712);
      const duoCat=(n>=428 && n<914) || (n>=1342 && n<2522) || (n>=3087 && n<3203);
      if(n>=914 && n<1201) {
        // 与小哈（角芽小蛇）对话段落：稳住邵杨与小蛇双人站位，不放乌撒的猫
        p.actors=[
          {id:'shao_yang',form:'memory_shirt',x:-0.42,active:p.speaker==='shao_yang'||!p.speaker,emotion:p.speaker==='shao_yang'?p.emotion:'neutral'},
          {id:'simon_doyle',form:'buds',x:0.42,active:false,emotion:'neutral'},
        ];
        p.shot=null;
      } else if(catInPouch) {
        // 邵杨防风斗篷立绘的挎兜里已经有黑猫：不叠加猫立绘，且邵杨始终居中不乱平移
        p.actors=p.actors.filter(a=>a.id!=='ulthar_cat');
        if(p.speaker==='ulthar_cat') {
          p.actors=[{id:'shao_yang',form:'dream_flight',x:0,active:false,emotion:'neutral'}];
          p.shot=null;
        }
      } else if(duoCat) {
        // 猫离开挎兜的连续对话段：保持双人站位稳定，避免旁白插句时反复左移回中
        p.actors=[
          {id:'shao_yang',form:'simon_shoulder',x:-0.42,active:p.speaker!=='ulthar_cat',emotion:p.speaker==='shao_yang'?p.emotion:'neutral'},
          {id:'ulthar_cat',form:'default',x:0.42,active:p.speaker==='ulthar_cat',emotion:'neutral'},
        ];
        p.shot=null;
      } else if(n>=9660 && n<10678) {
        p.actors=p.actors.filter(a=>!['dyer','carter','armitage'].includes(a.id));
      }
    }
    if(p.chapterId==='6.13' && !p.cutaway && !p.prop && !p.cinema) {
      const n=p.offset;
      if(n<=370) {
        p.actors=[{id:'shao_yang',form:'default',x:0,active:p.speaker!=='charlie',emotion:p.speaker==='star_seed'?p.emotion:'neutral'}];
        p.shot=null;
      } else if(n<1927 || n>=4586) {
        p.actors=[
          {id:'shao_yang',form:'default',x:-0.45,active:p.speaker!=='aurora',emotion:p.speaker==='star_seed'?p.emotion:'neutral'},
          {id:'aurora',form:'default',x:0.45,active:p.speaker==='aurora',emotion:p.speaker==='aurora'?p.emotion:'neutral'},
        ];
        p.shot=null;
      } else {
        p.actors=[
          {id:'charlie',form:'default',x:-0.45,active:p.speaker==='charlie'||!p.speaker,emotion:p.speaker==='charlie'?p.emotion:'neutral'},
          {id:'grace',form:'default',x:0.45,active:p.speaker==='grace',emotion:p.speaker==='grace'?p.emotion:'neutral'},
        ];
        p.shot=null;
      }
    }
    if(p.chapterId==='6.interlude104' && !p.cutaway && !p.prop && !p.cinema) {
      const n=p.offset;
      if(n<1263 || (n>=1621 && n<4403)) {
        const spkAura=p.speaker==='aurora';
        const spkSeed=p.speaker==='star_seed';
        const spkOther=Boolean(p.speaker && !spkAura && !spkSeed);
        p.actors=[
          {id:'shao_yang',form:'default',x:-0.45,active:spkSeed||(!p.speaker),emotion:spkSeed?p.emotion:'neutral'},
          {id:'aurora',form:'default',x:0.45,active:spkAura,emotion:spkAura?p.emotion:'neutral'},
        ];
        if(spkOther) {p.actors[0].active=false;p.actors[1].active=false;}
        p.shot=null;
      } else if(n<1621) {
        p.actors=[{id:'shao_yang',form:'default',x:0,active:p.speaker==='star_seed',emotion:p.speaker==='star_seed'?p.emotion:'neutral'}];
        p.shot=null;
      } else if(n<5938) {
        const spkC=p.speaker==='charlie', spkG=p.speaker==='grace';
        p.actors=[
          {id:'charlie',form:'default',x:-0.45,active:spkC||(!p.speaker),emotion:spkC?p.emotion:'neutral'},
          {id:'grace',form:'default',x:0.45,active:spkG,emotion:spkG?p.emotion:'neutral'},
        ];
        p.shot=null;
      } else if(n<7985) {
        p.actors=[{id:'dyer',form:'default',x:0,active:p.speaker==='dyer',emotion:p.speaker==='dyer'?p.emotion:'neutral'}];
        p.shot=null;
      } else if(n<8178) {
        p.actors=[{id:'li_hua',form:'worn',x:0,active:p.speaker==='li_hua',emotion:p.speaker==='li_hua'?p.emotion:'neutral'}];
        p.shot=null;
      } else if(n<8815) {
        if(p.speaker==='zhong_chen') p.speakerForm='casual';
        const spkL=p.speaker==='li_hua', spkZ=p.speaker==='zhong_chen';
        p.actors=[
          {id:'li_hua',form:'worn',x:-0.45,active:spkL,emotion:spkL?p.emotion:'neutral'},
          {id:'zhong_chen',form:'casual',x:0.45,active:spkZ,emotion:spkZ?p.emotion:'neutral'},
        ];
        p.shot=null;
      } else {
        p.actors=[{id:'li_hua',form:'worn',x:0,active:p.speaker==='li_hua',emotion:p.speaker==='li_hua'?p.emotion:'neutral'}];
        p.shot=null;
      }
    }
    if(!p.cutaway && !p.prop && !p.cinema && !p.remote && p.dialogue && p.speaker==='star_seed' && p.chapterId==='6.10') {
      p.actors=[{id:'shao_yang',form:'default',x:0,active:true,emotion:'neutral'}];p.shot=null;
    }
    // 任意单人画面统一居中，避免单角色停留在左半屏或反复平移
    if(p.actors.length===1) p.actors[0].x=0;
  }
  // 第六卷通用站位稳定器：同一场景内连续对话时，若两名角色在前后页反复交替出现，保持稳定并排站位，消除立绘左右闪烁平移
  const byCh={};
  for(const p of pages) {
    if(p.chapterId?.startsWith('6.') && !['6.13','6.interlude104','6.16.alt'].includes(p.chapterId) && !(p.chapterId==='6.9' && p.offset<8712)) {
      (byCh[p.chapterId] ||= []).push(p);
    }
  }
  for(const ps of Object.values(byCh)) {
    const canKeep=p=>!p.cutaway && !p.prop && !p.cinema && !p.remote && !p.feature && !p.stageOnly;
    let runStart=0;
    while(runStart<ps.length) {
      const bg=ps[runStart].bg;
      let runEnd=runStart;
      while(runEnd<ps.length && ps[runEnd].bg===bg) runEnd++;
      // 对长度>=2的同背景连续段，计算每个角色出现窗口，让短暂退出（<=3页）的角色保持稳定留场
      const seen=new Map();
      for(let i=runStart;i<runEnd;i++) {
        if(!canKeep(ps[i])) continue;
        for(const a of ps[i].actors) {
          if(!seen.has(a.id)) seen.set(a.id,{first:i,last:i,form:a.form});
          else {seen.get(a.id).last=i;seen.get(a.id).form=a.form;}
        }
      }
      // 构建相邻对话窗（gap<=4）并仅在<=2人时稳定并排，避免三人拥挤
      for(let i=runStart;i<runEnd;i++) {
        const p=ps[i];
        if(!canKeep(p) || !p.actors.length) continue;
        const present=new Set(p.actors.map(a=>a.id));
        if(present.size>=2) {
          // 按首次出现顺序排布，避免左右互换
          const ordered=[...p.actors].sort((a,b)=>(seen.get(a.id)?.first??0)-(seen.get(b.id)?.first??0));
          const span=ordered.length===2?0.45:0.62;
          p.actors=ordered.map((a,idx)=>({...a,x:ordered.length===1?0:ordered.length===2?(idx===0?-span:span):(idx-1)*span}));
          continue;
        }
        // 单人页：若另一名角色在前后<=3页内都出场（属于对话插句或轮流发言），保持双人并排
        let companion=null;
        for(const [id] of seen) {
          if(present.has(id)) continue;
          let prev=-1,next=-1;
          for(let j=i-1;j>=Math.max(runStart,i-3);j--) if(canKeep(ps[j]) && ps[j].actors.some(a=>a.id===id)) {prev=j;break;}
          for(let j=i+1;j<=Math.min(runEnd-1,i+3);j++) if(canKeep(ps[j]) && ps[j].actors.some(a=>a.id===id)) {next=j;break;}
          if(prev>=0 && next>=0) {companion=id;break;}
        }
        if(companion) {
          const base=p.actors[0];
          const compForm=window.expandedArtForm(companion,p.chapterId,p.offset)||seen.get(companion)?.form||'default';
          const pair=[
            {...base},
            {id:companion,form:compForm,x:0,active:p.speaker===companion,emotion:'neutral'},
          ].sort((a,b)=>(seen.get(a.id)?.first??0)-(seen.get(b.id)?.first??0));
          pair[0].x=-0.45;pair[1].x=0.45;
          p.actors=pair;p.shot=null;
        } else {
          p.actors[0].x=0;
        }
      }
      runStart=runEnd;
    }
  }
  return pages;
};
const vol56PriorVolume=window.artResourceVolume;
window.artResourceVolume=(key,src,label)=>{
  if(/boardgame-shop|tabletop-kit|cangshan-uncle|kp-masked/.test(src||'')) return '第五卷';
  if(/dream-marble|memory-classroom|olathoe|inganok|moon-fruits|primal-water|shantak|tabby-mirror|temple-warmth|hospital-consultation|highway-rear-seat/.test(src||'')) return '第六卷';
  return vol56PriorVolume?.(key,src,label);
};
