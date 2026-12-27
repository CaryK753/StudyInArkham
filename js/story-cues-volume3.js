// 第三卷《寒假生活》全 15 篇多场景精细演出队列（bg / bgm / location / cutaway / flashback / cinema）
// 第三卷已开放游玩，逐句演出队列与场景/配乐/音效/道具焦点按原文分页落点。
window.STORY_CHAPTERS_VOL3 = [
  {
    id: '3.1', name: '皮克曼的邀约', title: '3.1 · 皮克曼的邀约',
    stage: { bg: 'miskatonic_winter', bgm: 'mystery_campus', location: '冬雪密大 · 校园' },
    cues: [
      ['投入精力做事时，时间总是过得很快', { bg: 'garden_cafe', bgm: 'bossa_cafe', sfx: 'glass_clink_cafe', location: '密大西校区 · 花园咖啡' }],
      ['周末，邵杨和查理一起乘车前往皮克曼庄园', { bg: 'car', bgm: 'threshold', location: '前往皮克曼庄园' }],
      ['而在进入宅邸后', { bg: 'pickman_hall', bgm: 'moonlight_hall', location: '皮克曼庄园 · 正厅' }],
      ['很快，邵杨被管家引进会客室', { bg: 'pickman_manor', bgm: 'moonlight_hall', location: '皮克曼庄园 · 会客室' }],
      ['“欸？人呢？”', { sfx: 'gramophone_static' }],
      ['邵杨一脸凝重地从会客室里出来的时候', { bg: 'pickman_hall', bgm: 'noir_investigation', location: '皮克曼庄园 · 会客室外' }],
      ['前往皮克曼家的拜访只不过是个插曲', { bg: 'library', bgm: 'eastern_thought', location: '密大 · 奥恩图书馆' }],
      ['这天，邵杨正在寝室里收拾行李', { bg: 'dorm', bgm: 'mystery_campus', location: '密大 · 男生宿舍' }],
    ],
    key: 'winterCampus', serial: 31,
  },
  {
    id: '3.2', name: '宾格镇与土丘', title: '3.2 · 宾格镇与土丘',
    stage: { bg: 'dorm', bgm: 'threshold', location: '冬夜 · 密大男生宿舍' },
    cues: [
      ['俄克拉荷马州，宾格镇', { bg: 'binger_town', bgm: 'ishikari_lore', location: '俄克拉荷马州 · 宾格镇' }],
      ['“安慰好了吗？”', { bg: 'tunnel', bgm: 'dark_archive', location: '宾格镇西侧土丘 · 地下入口' }],
      ['天空如同极光一般曼妙飘逸', { bg: 'knyan_tsath', bgm: 'threshold', location: '深地 · 昆扬撒托城' }],
    ],
    key: 'winterDorm', serial: 32,
  },
  {
    id: '3.3', name: '黄金城撒托', title: '3.3 · 黄金城撒托',
    stage: { bg: 'knyan_tsath', bgm: 'threshold', location: '深地 · 戈扬山脉' },
    cues: [
      ['邵杨不知道该怎么形容撒托这座城市', { bgm: 'curse_scarab', location: '深地 · 黄金城撒托' }],
      ['邵杨本想惊叫出声', { cinema: { style: 'epilogue', kicker: '深地 · 撒托城' } }],
      ['高耸的塔尖放射出千万道耀眼的金光', { cinema: null }],
      ['包厢内有一扇窗户可以看到外面的景色', { bg: 'knyan_train', bgm: 'mystery_campus', sfx: 'steam_hiss', location: '昆扬 · 地下蒸汽列车包厢' }],
      ['（啧，该说一点都不意外吗？）', { bg: 'yoth_wasteland', bgm: 'ossuary_rest', location: '幽嘶红光荒原 · 坠毁列车', sfx: 'storm' }],
    ],
    key: 'tsathCity', serial: 33,
  },
  {
    id: '3.4', name: '幽嘶惊变', title: '3.4 · 幽嘶惊变',
    stage: { bg: 'train_wreck', bgm: 'ossuary_rest', location: '脱轨列车 · 昏暗车厢' },
    cues: [
      ['蛇人本是遵守自己的职责', { bg: 'yoth_wasteland', bgm: 'ossuary_rest', location: '幽嘶与恩凯交界 · 蛇人巡逻队' }],
      ['废了一些工夫，邵杨欣慰地叹了口气', { bg: 'train_wreck', bgm: 'threshold', location: '脱轨列车 · 昏暗车厢' }],
      ['“哗啦啦——”', { bg: 'train_washroom', bgm: 'dark_archive', location: '脱轨列车 · 盥洗室' }],
      ['时间倒回几分钟前', { bg: 'train_wreck', bgm: 'cosmic_dread', location: '脱轨列车 · 数分钟前', flashback: { label: '数分钟前' }, cinema: { style: 'dream', kicker: '数分钟前' } }],
      ['意识到自己语气的不友好', { cinema: null }],
    ],
    key: 'yothWasteland', serial: 34,
  },
  {
    id: '3.5', name: '五分之一', title: '3.5 · 五分之一',
    stage: { bg: 'dream', bgm: 'cosmic_dread', location: '幽嘶废墟 · 银黑意识苏醒' },
    cues: [
      ['让醒了过来', { bg: 'train_wreck', bgm: 'dark_archive', location: '脱轨列车 · 昏暗车厢' }],
      ['天空中只有极为黯淡的朦胧红光', { bg: 'yoth_wasteland', bgm: 'ossuary_rest', location: '幽嘶荒原 · 蛇人岗哨外' }],
    ],
    key: 'yothWasteland', serial: 35,
  },
  {
    id: '3.6', name: '恩凯祭坛', title: '3.6 · 恩凯祭坛',
    stage: { bg: 'nkai_temple', bgm: 'dark_archive', location: '恩凯通道 · 黑玄武岩神庙' },
    cues: [
      ['盖艾幽嘶挡到了让的身前', { bg: 'nkai_temple', bgm: 'ritual', location: '恩凯神庙 · 撒托古亚祭坛' }],
      ['让依旧想靠近邵杨', { bg: 'dream', cutaway: 'nkaiRift', bgm: 'floating_cities', sfx: 'bells', cinema: { style: 'arcane', kicker: '柱神之力 · 时空裂隙' } }],
    ],
    key: 'nkaiTemple', serial: 36,
  },
  {
    id: '3.7', name: '撒托斗兽', title: '3.7 · 撒托斗兽',
    stage: { bg: 'tsath_palace', bgm: 'threshold', location: '撒托王城 · 客房' },
    cues: [
      ['炎国，江海市。', { bg: 'jianghai_station', bgm: 'shanghai_afternoon', location: '炎国 · 冬雪江海火车站' }],
      ['撒托，一座让人欲望放大的城市。', { bg: 'knyan_tsath', bgm: 'threshold', location: '深地 · 撒托城' }],
      ['他在罗马式的圆形斗兽场里找到了吉因阿耿为他安排的观赏位置', { bg: 'tsath_arena', bgm: 'clash_defiant', location: '撒托 · 斗兽场' }],
      ['赛场十分安静，头盔落在地上', { effect: 'shock', effectSpan: { id: 'v3_7_unmask', effect: 'echo' }, sfx: 'table_slam' }],
      ['因为那个少年已经成了伊莫比合了呀', { bgm: 'anguish', effectSpan: null, effect: 'omen' }],
    ],
    key: 'tsathArena', serial: 37,
  },
  {
    id: '3.8', name: '暗誓归乡', title: '3.8 · 暗誓归乡',
    stage: { bg: 'tsath_arena', bgm: 'clash_defiant', location: '撒托 · 斗兽场' },
    cues: [
      ['“让身上带有恩凯的气息', { bg: 'tsath_council', bgm: 'moonlight_hall', location: '撒托 · 最高议会厅' }],
      ['回去的路上，两人都没有说话', { bg: 'tsath_palace', bgm: 'dreamy_flashback', location: '撒托 · 邵杨住处' }],
      ['邵杨没有在昆扬多做停留', { bg: 'surface_night', bgm: 'mystery_campus', location: '归途 · 星夜荒原' }],
      ['江海车站的盥洗室内', { bg: 'jianghai_station', bgm: 'eastern_thought', location: '炎国 · 江海火车站' }],
    ],
    key: 'tsathCity', serial: 38,
  },
  {
    id: '3.9', name: '江海暗流', title: '3.9 · 江海暗流',
    stage: { bg: 'jianghai_winter', bgm: 'eastern_thought', location: '江海冬夜 · 老街烧烤摊' },
    cues: [
      ['“我叫李华，七年前毕业于密斯卡托尼克大学', { bg: 'jianghai_winter', bgm: 'noir_investigation', location: '回忆 · 两日前的江海街头', flashback: { label: '回忆 · 两日前' } }],
      ['三人很快来到了车站附近的一家茶餐厅', { bg: 'jianghai_teahouse', location: '回忆 · 车站旁茶餐厅' }],
      ['签了一份临时工的合同后', { bg: 'home', bgm: 'enchanted_valley', location: '炎国 · 邵杨家中', flashback: null }],
      ['他迈着轻快的步伐', { bg: 'art_gallery', bgm: 'ossuary_rest', location: '江海艺术馆 · 展厅' }],
    ],
    key: 'jianghaiStreet', serial: 39,
  },
  {
    id: '3.interlude40', name: '间章 · 失踪档案', title: '3.interlude40 · 失踪档案',
    stage: { bg: 'archive', bgm: 'noir_investigation', location: '回收记录 · 闫良邮箱' },
    cues: [
      ['（回收自江海市警局记录）', { bg: 'archive', bgm: 'noir_investigation', location: '江海市警局 · 1230 失踪案卷', cinema: { style: 'dossier', kicker: '江海市警局 · 1230 失踪案卷' } }],
      ['（回收自江海艺术馆监控记录）', { bg: 'security_room', bgm: 'night_prowl', location: '江海艺术馆 · 午夜监控室', cinema: null }],
      ['（来源未知）', { bg: 'dream', bgm: 'anguish', location: '来源未知 · 天选者系统日志' }],
    ],
    key: 'jianghaiGallery', serial: 40,
  },
  {
    id: '3.10', name: '蜡像馆之夜', title: '3.10 · 蜡像馆之夜',
    stage: { bg: 'gallery_dark', bgm: 'ossuary_rest', location: '江海艺术馆 · 深夜正厅' },
    cues: [
      ['邵杨有些发愁地看着眼前被他捆起来的老闫', { bg: 'gallery_dark', bgm: 'sneaky_snitch', location: '江海艺术馆 · 断电正厅' }],
      ['“哨子，你已经发现了吧？”', { bgm: 'anguish', location: '江海艺术馆 · 正厅' }],
    ],
    key: 'jianghaiGallery', serial: 41,
  },
  {
    id: '3.11', name: '时间展厅的敲门声', title: '3.11 · 时间展厅的敲门声',
    stage: { bg: 'art_gallery', bgm: 'tense_horror', location: '江海艺术馆 · 零点正厅' },
    cues: [
      ['钟声响起之后', { sfx: 'clock_chime_midnight' }],
      ['布缓缓落下，兰.提戈斯显现出了祂的样子', { bgm: 'ritual', location: '江海艺术馆 · 零点正厅' }],
      ['邵杨果断做出决定，他带着老闫奔向了最近的一个展厅', { bg: 'gallery_clock', location: '江海艺术馆 · 时间展厅' }],
      ['“哨子，快开门！你带进去的不是我！是蜡像啊！”', { cinema: { style: 'impact', kicker: '零点的敲门声' } }],
    ],
    key: 'galleryHall', serial: 42,
  },
  {
    id: '3.12', name: '时停回环', title: '3.12 · 时停回环',
    stage: { bg: 'gallery_clock', bgm: 'ossuary_rest', location: '江海艺术馆 · 时间展厅' },
    cues: [
      ['隔着一扇门，老闫开始对邵杨讲述这几日他的经历', { bgm: 'ritual', location: '时间展厅 · 隔门自白' }],
      ['闫良露出了向往，狂热，却又悲哀的眼神', { bgm: 'anguish', location: '时间展厅 · 隔门自白' }],
    ],
    key: 'galleryHall', serial: 43,
  },
  {
    id: '3.13', name: '拨动破晓', title: '3.13 · 拨动破晓',
    stage: { bg: 'gallery_clock', bgm: 'ossuary_rest', location: '江海艺术馆 · 时间展厅' },
    cues: [
      ['（我也是大意了，哪有调查员进门后不侦查的', { bg: 'gallery_clock', bgm: 'ossuary_rest', location: '时间展厅 · 逆转座钟', sfx: 'clock' }],
      ['从玻璃门外照进的金灿灿的光芒', { bg: 'art_gallery', bgm: 'gymnopedie_no1', location: '江海艺术馆 · 破晓正厅' }],
      ['“火焰？！”', { bgm: 'anguish', location: '江海艺术馆 · 燃烧的正厅' }],
      ['从他的心脏处，有什么东西涌现', { cutaway: 'galleryAnomaly', bgm: 'anguish', location: '时间展厅 · 银黑异变' }],
      ['是犹如液态金属一般的，银黑色的物质！', { cutaway: 'galleryAnomaly', bgm: 'anguish', location: '时间展厅 · 银黑异变', sfx: 'storm' }],
    ],
    key: 'galleryHall', serial: 44,
  },
  {
    id: '3.14', name: '深夜群星', title: '3.14 · 深夜群星',
    stage: { bg: 'jianghai_ward', bgm: 'gymnopedie_no1', location: '江海医院 · 病房休养' },
    cues: [
      ['此时的病房里弥漫着莫名紧张的气氛', { bgm: 'threshold', location: '江海医院 · 精神分析' }],
      ['深夜，住院部的天台上', { bg: 'jianghai_roof', bgm: 'moonlight_hall', location: '江海医院 · 住院部天台' }],
      ['黎明，还有很远很远。', { cinema: { style: 'epilogue', kicker: '第三卷 · 终' } }],
    ],
    key: 'jianghaiHospital', serial: 45,
  },
];
