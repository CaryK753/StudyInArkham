window.registerSpeakers = function registerSpeakers(chapters) {
  for (const [id, roles] of Object.entries(chapters)) {
    const table = new Map();
    for (const [role, offsets] of Object.entries(roles)) {
      for (const offset of offsets) {
        if (table.has(offset)) throw new Error(id + ' 重复对白 ' + offset);
        table.set(offset, role);
      }
    }
    window.volumeSpeakers[id] = table;
  }
}

Object.assign(window.BACKGROUNDS,{
  ancient_yan_shao:{src:'assets/bg/bg-ancient-yan-shao.webp',label:'古代炎国 · 苍州邵家',particle:'dust'},
  polyp_ruins:{src:'assets/bg/bg-polyp-ruins.webp',label:'白垩纪 · 地下玄武岩裂隙',particle:'mist'},
  elder_city:{src:'assets/bg/bg-elder-city.webp',label:'古老者 · 极地高塔',particle:'mist'},
  meadow_hill:{src:'assets/bg/bg-meadow-hill.webp',label:'草甸山 · 溪谷白石',particle:'mist'},
  exhibition_battle:{src:'assets/bg/bg-exhibition-hall.webp',label:'五朔节 · 展览馆毒尘',particle:'dust'},
  gondwana_lake:{src:'assets/bg/bg-gondwana-lake.webp',label:'白垩纪 · 冈瓦纳湖畔',particle:'mist'},
  pnakotus_citadel:{src:'assets/bg/bg-pnakotus-citadel.webp',label:'白垩纪 · 纳克特巨城',particle:'dust'},
  salem_dungeon:{src:'assets/bg/bg-salem-dungeon.webp',label:'1692 · 塞勒姆地牢',particle:'dust'},
  australia_1935:{src:'assets/bg/bg-australia-1935.webp',label:'1935 · 澳洲遗址',particle:'dust'}
});
const LATER_PORTRAITS = {
  kasha:{name:'卡莎',color:'#9b8071',src:'assets/portraits/v4-kasha.webp'},
  unassigned:     { name: '未署名',       color: '#b29468', src: 'assets/portraits/extra.svg' },
  leader_li:      { name: '李华（李组）', color: '#6e8f85', src: 'assets/sprites/li-hua-profile.webp' },
  gien_agen:      { name: '吉因阿耿',     color: '#7c5f78', src: 'assets/portraits/gien-agen.webp' },
  knyan_crowd:    { name: '昆扬人',       color: '#7ea8a4', src: 'assets/sprites/jean-profile.webp' },
  nelson_pickman: { name: '纳尔逊·皮克曼', color: '#967e62', src: 'assets/portraits/nelson-pickman.webp' },
  pickman_butler: { name: '皮克曼家管家', color: '#7c858c', src: 'assets/portraits/pickman-butler.webp' },
  benniu:         { name: '奔牛',         color: '#b07b5c', src: 'assets/portraits/benniu.webp' },
  serpent_man:    { name: '蛇人',         color: '#5f8a6e', src: 'assets/portraits/serpent-man.webp' },
  gu_xuanhan:     { name: '顾玄寒',       color: '#7b8fa8', src: 'assets/portraits/gu-xuanhan.webp' },
  system:         { name: '天选者系统',   color: '#6ee2f0', src: 'assets/portraits/system.webp' },
  // 第四卷新增人物铭牌
  taxi_driver:    { name: '小柯顿·马瑟',     color: '#8f7d63', src: 'assets/portraits/v4-taxi_driver.webp' },
  yith_1096:      { name: '伊斯1096',     color: '#b89e64', src: 'assets/sprites/yith-1096.webp',    avatar: { x: 0.69, span: 0.38 }, face: { eyes: 0.110 } },
  yith_1219:      { name: '“伊斯1219”',   color: '#d4b06a', src: 'assets/sprites/yith-1219.webp',    avatar: { x: 0.70, span: 0.38 }, face: { eyes: 0.105 } },
  yith_1925:      { name: '伊斯1925',     color: '#c49d56', src: 'assets/sprites/yith-1925.webp',    avatar: { x: 0.70, span: 0.38 }, face: { eyes: 0.115 } },
  yith_admin:     { name: '纳克特管理者', color: '#8ab4b8', src: 'assets/sprites/yith-admin.webp',   avatar: { x: 0.69, span: 0.38 }, face: { eyes: 0.115 } },
  yith_soldier:   { name: '伊斯士兵',     color: '#8d9e90', src: 'assets/sprites/yith-soldier.webp', avatar: { x: 0.67, span: 0.38 }, face: { eyes: 0.115 } },
  yith_broadcast: { name: '纳克特广播',   color: '#7da8b0', src: 'assets/portraits/v4-yith_broadcast.webp' },
  // 伪装身份加引号「“伊斯1219”」暗示存疑；自 4.19 @3602 格蕾揭穿后（@3658 起）由 correctVoice 切为「伊斯1925」（不带引号）
  yith_shao:      { name: '“伊斯1219”',   color: '#a8b8be', src: 'assets/sprites/shao-yith.webp',    avatar: { x: 0.53, span: 0.38 }, face: { eyes: 0.145 } },
  gu_daxia:       { name: '顾大侠（伊斯）', color: '#8fa698', src: 'assets/sprites/yith-1925.webp',  avatar: { x: 0.70, span: 0.38 }, face: { eyes: 0.115 } },
  tv_anchor:      { name: '新闻播报员',   color: '#7d8a96', src: 'assets/portraits/v4-tv_anchor.webp' },
  future_shao:    { name: '未来的邵杨',   color: '#e6b86a', src: 'assets/sprites/shao-academy.webp', avatar: { x: 0.51, span: 0.38 }, face: { eyes: 0.146 } },
  junior_voice:   { name: '科考后辈',     color: '#8c9aa4', src: 'assets/portraits/v4-miskatonic_boy.webp' },
  cotton_mather:  { name: '小柯顿·马瑟', color: '#7a685b', src: 'assets/portraits/v4-cotton_mather.webp' },
  salem_mather:   { name: '柯顿·马瑟（1692）', color: '#5c4648', src: 'assets/portraits/v4-salem_mather.webp' },
  salem_guard:    { name: '塞勒姆警卫',   color: '#6b6a64', src: 'assets/portraits/v4-salem_guard.webp' },
  black_man:      { name: '黑皮肤的男人', color: '#473c5c', src: 'assets/portraits/v4-black_man.webp' },
  keziah:         { name: '凯夏·梅森',    color: '#7b5468', src: 'assets/portraits/v4-keziah.webp' },
  oberon:         { name: '奥伯伦·詹金', color: '#6b4248', src: 'assets/portraits/v4-oberon.webp' },
  elder_thing:    { name: '古老者',       color: '#5a8a88', src: 'assets/portraits/v4-elder_thing.webp' },
  shoggoth:       { name: '修格斯（修叽）', color: '#4c5e63', src: 'assets/portraits/v4-shoggoth.webp' },
  flying_polyp:   { name: '飞天水螅',     color: '#5c527a', src: 'assets/portraits/v4-flying_polyp.webp' },
  jensen:         { name: '简森·德雷克', color: '#8f8468', src: 'assets/portraits/v4-jensen.webp' },
  xiaowei:        { name: '维茜娜（小维）', color: '#9a7888', src: 'assets/portraits/v4-xiaowei.webp' },
  mazurewicz:     { name: '乔·马祖尔维奇',   color: '#8f7d6e', src: 'assets/portraits/v4-mazurewicz.webp' },
  brown_jenkin:   { name: '布朗·詹金',   color: '#5c4b42', src: 'assets/portraits/v4-brown_jenkin.webp' },
  freeborn:       { name: '弗利伯恩教授', color: '#6d7c86', src: 'assets/portraits/v4-freeborn.webp' },
  ellie:          { name: '艾莉·德斯罗切斯', color: '#c4a892', src: 'assets/portraits/v4-ellie.webp' },
  wilmarth:       { name: '阿尔伯特·N·威尔玛斯', color: '#7a8a8e', src: 'assets/portraits/v4-wilmarth.webp' },
  miskatonic_boy: { name: '后桌男生',     color: '#8f999e', src: 'assets/portraits/v4-miskatonic_boy.webp' },
  dark_voice:     { name: '黑暗中的声音', color: '#584c70', src: 'assets/portraits/v2-shade.webp' },
  outsider:       { name: '神秘男子',     color: '#5e5668', src: 'assets/portraits/v4-outsider.webp' },
  ancient_girl:   { name: '苍山女孩',     color: '#c8a898', src: 'assets/portraits/v4-ancient_girl.webp' },
  simon_doyle:    { name: '西蒙·道尔',    color: '#4f7a8a', src: 'assets/portraits/v4-simon_doyle.webp' },
  star_seed:      { name: '“星之种”',     color: '#5a7a8f', src: 'assets/portraits/night-hunger.webp' },
};
for (const [id, meta] of Object.entries(LATER_PORTRAITS)) {
  window.DIALOGUE_PORTRAITS[id] = {
    name: meta.name,
    src: meta.src,
    color: meta.color,
    ...(meta.avatar ? { avatar: meta.avatar } : {}),
    ...(meta.face ? { face: meta.face } : {}),
  };
}

// 凡已拥有独立完整立绘的伊斯主要角色，统一注册进 window.CHARACTERS，确保在剧情对白中直接以舞台立绘登场。
const YITH_STAGE_ACTORS = {
  yith_1096:    { name: '伊斯1096',     title: '纳克特引路者',   color: '#b89e64', sprite: 'assets/sprites/yith-1096.webp',    face: { eyes: 0.110, mouth: 0.25 }, avatar: { x: 0.69, span: 0.38 }, tag: '第四卷 · 白垩纪伊斯人', bio: '引导邵杨适应白垩纪纳克特生活的伊斯学者与引路人。' },
  yith_1219:    { name: '“伊斯1219”',   title: '伊斯交换者',     color: '#d4b06a', sprite: 'assets/sprites/yith-1219.webp',    face: { eyes: 0.105, mouth: 0.25 }, avatar: { x: 0.70, span: 0.38 }, tag: '第四卷 · 伊斯本体',     bio: '以锥形躯体在纳克特与现代阿卡姆之间完成精神交换的神秘伊斯人。' },
  yith_1925:    { name: '伊斯1925',     title: '伊斯异端学者',   color: '#c49d56', sprite: 'assets/sprites/yith-1925.webp',    face: { eyes: 0.115, mouth: 0.25 }, avatar: { x: 0.70, span: 0.38 }, tag: '第四卷 · 伊斯罪人',     bio: '因精神交换实验违背伊斯律而被幽禁的异端天才，却始终守着一段跨越亿年的约定。' },
  yith_admin:   { name: '纳克特管理者', title: '大图书馆管理员', color: '#8ab4b8', sprite: 'assets/sprites/yith-admin.webp',   face: { eyes: 0.115, mouth: 0.25 }, avatar: { x: 0.69, span: 0.38 }, tag: '第四卷 · 纳克特中枢',   bio: '掌管纳克特大图书馆权限、维护时空交换秩序的冷峻管理者。' },
  yith_soldier: { name: '伊斯士兵',     title: '纳克特守卫',     color: '#8d9e90', sprite: 'assets/sprites/yith-soldier.webp', face: { eyes: 0.115, mouth: 0.25 }, avatar: { x: 0.67, span: 0.38 }, tag: '第四卷 · 纳克特武装',   bio: '携电击炮防备飞天水螅与廷达罗斯猎犬的纳克特守卫。' },
  gu_daxia:     { name: '顾大侠（伊斯）', title: '炎国交换者',   color: '#8fa698', sprite: 'assets/sprites/yith-1925.webp',    face: { eyes: 0.115, mouth: 0.25 }, avatar: { x: 0.70, span: 0.38 }, tag: '第四卷 · 古代炎国来客', bio: '与邵杨一同受困于白垩纪纳克特的豪爽炎国侠客（暂居伊斯躯体）。' },
};
for (const [id, spec] of Object.entries(YITH_STAGE_ACTORS)) {
  if (!window.CHARACTERS[id]) {
    window.CHARACTERS[id] = {
      id,
      ...spec,
      scale: 0.80,
      build: 1.0,
      offsetY: 0.02,
      creature: true,
      live2d: { breathSpeed: 0.85, breathAmp: 0.0012, trackStrength: 5 },
      voice: { providerVoiceId: '', hint: '冷静非人回响', webSpeechLang: 'zh-CN', webSpeechRate: 0.94, webSpeechPitch: 0.82 },
      forms: { default: { label: '白垩纪本体', creature: true, alignBaseline: true, sprite: spec.sprite, face: spec.face, avatar: spec.avatar, scale: 0.80, offsetY: 0.02 } },
    };
  }
}

