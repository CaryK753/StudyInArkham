// 第四卷《他来自白垩纪》全 31 篇多场景演出队列（bg / bgm / location / cutaway / prop / transition / sfx / effect）
// 第四卷全 31 篇已完成逐句说话人精校，并修正 4.18–4.28 场景与标题以忠于原著。
window.STORY_CHAPTERS_VOL4 = [
  {
    id: '4.1', name: '返校与交换', title: '4.1 · 返校与交换',
    stage: { bg: 'car', bgm: 'ny_transit', sfx: 'engine', location: '塞勒姆至阿卡姆 · 公路' },
    cues: [
      ['“我回来了，查理，格蕾。”', { bg: 'miskatonic_winter', bgm: 'mystery_campus', location: '密大 · 冬日校园' }],
      ['邵杨和两人分别', { bg: 'hospital', bgm: 'hospital_quiet', location: '圣玛丽医院 · 病房' }],
      ['“欢迎，邵杨先生。”', { bg: 'archive', bgm: 'dark_archive', location: '密大 · 档案馆' }],
    ],
    key: 'avenue', serial: 46,
  },
  {
    id: '4.2', name: '纳克特的邀请', title: '4.2 · 纳克特的邀请',
    stage: { bg: 'car', bgm: 'noir_investigation', location: '夜色 · 戴尔车内' },
    cues: [
      ['第二天，邵杨约了查理和格蕾', { bg: 'garden_cafe', bgm: 'cafe_autumn', location: '密大西校区 · 花园咖啡' }],
      ['从角落窜出了一个人影', { bg: 'miskatonic_winter', bgm: 'threshold', location: '密大 · 街角' }],
    ],
    key: 'gate', serial: 47,
  },
  {
    id: '4.3', name: '邵杨在纳克特', title: '4.3 · 邵杨在纳克特',
    stage: { bg: 'miskatonic_winter', bgm: 'threshold', location: '密大 · 街角拐弯处' },
    cues: [
      ['“邵杨去了纳克特”', { bg: 'library', bgm: 'dark_archive', location: '奥恩图书馆 · 资料查阅' }],
      ['邵杨此时的视角变成了类似游戏的第一视角', { bg: 'salem_1692', bgm: 'cosmic_dread', location: '幻视 · 魔女之屋', transition: true }],
      ['他不仅在艾伦.埃克利和卡特教授的帮助下', { bg: 'dorm', bgm: 'mystery_campus', location: '密大 · 男生宿舍' }],
      ['邵杨把查理和格蕾约到了自习室', { bg: 'library', bgm: 'eastern_thought', location: '奥恩图书馆 · 自习室' }],
    ],
    key: 'cretaceous', serial: 48,
  },
  {
    id: '4.4', name: '初醒白垩纪', title: '4.4 · 初醒白垩纪',
    stage: { bg: 'yith_chamber', bgm: 'echoes_of_time', sfx: 'yith_swap', location: '白垩纪 · 纳克特交换室' },
    cues: [
      ['—纳克特，白垩纪—', { bg: 'pnakotus_library', bgm: 'echoes_of_time', cutaway: 'yithConclave', location: '白垩纪 · 纳克特', transition: true }],
      ['—阿卡姆，3月10日—', { bg: 'dorm', bgm: 'mystery_campus', cutaway: null, location: '阿卡姆 · 3月10日', transition: true }],
    ],
    key: 'cretaceous', serial: 49,
  },
  {
    id: '4.5', name: '大图书馆', title: '4.5 · 大图书馆',
    stage: { bg: 'pnakotus_citadel', bgm: 'echoes_of_time', location: '白垩纪 · 纳克特巨城' },
    cues: [
      ['这座塔楼的后方', { bg: 'pnakotus_library', prop: 'pnakoticPage', location: '白垩纪 · 中央档案馆' }],
      ['—纳克特，白垩纪—', { prop: null, bg: 'pnakotus_library', bgm: 'cosmic_dread', location: '白垩纪 · 纳克特', transition: true }],
      ['—纳克特，？—', { bg: 'yith_chamber', bgm: 'threshold', prop: 'yithTablet', location: '纳克特 · 未知时段', transition: true }],
    ],
    key: 'cretaceous', serial: 50,
  },
  {
    id: '4.interlude51', name: '幕间 · 连接记录', title: '4.interlude51 · 连接记录',
    stage: { bg: 'yith_chamber', bgm: 'dark_archive', sfx: 'typing', location: '纳克特 · 跨时通讯' },
    cues: [],
    key: 'cretaceous', serial: 51,
  },
  {
    id: '4.6', name: '南极与冈瓦纳', title: '4.6 · 南极与冈瓦纳',
    stage: { bg: 'gondwana_lake', bgm: 'ishikari_lore', location: '一亿年前 · 澳洲与南极' },
    cues: [
      ['茂密的羽毛般的蕨类相互交错', { location: '白垩纪 · 冈瓦纳丛林', sfx: 'wind' }],
      ['从水波中，传来了沉闷的声音。', { sfx: 'wave', effect: 'quake' }],
      ['横卧着一只成年的异特龙——的尸体。', { bgm: 'tense_horror', sfx: 'wind' }],
      ['五个深深刻进土壤的圆形', { effect: 'omen', sfx: 'breath' }],
    ],
    key: 'cretaceous', serial: 52,
  },
  {
    id: '4.7', name: '飞天水螅', title: '4.7 · 飞天水螅',
    stage: { bg: 'gondwana_lake', bgm: 'unseen_horrors', location: '白垩纪 · 逃亡密林' },
    cues: [
      ['狂风忽然加快了速度！', { sfx: 'wind', effect: 'quake' }],
      ['犹如一道闪电从天而降', { sfx: 'lightning_gun', effect: 'flash' }],
      ['尖锐的的哨音在他们前方响起', { bg: 'polyp_ruins', sfx: 'polyp_whistle', effect: 'omen', location: '白垩纪 · 地下玄武岩裂隙' }],
      ['一发电浆从邵杨上方飞过', { sfx: 'lightning_gun', effect: 'flash' }],
    ],
    key: 'cretaceous', serial: 53,
  },
  {
    id: '4.8', name: '电击炮', title: '4.8 · 电击炮',
    stage: { bg: 'gondwana_lake', bgm: 'unseen_horrors', location: '白垩纪 · 湖畔突围' },
    cues: [
      ['这白光来自一座伊斯“炮台”', { prop: 'stunGun', sfx: 'lightning_gun', effect: 'flash' }],
      ['从炮口中再次放出了雪青色的光柱', { prop: null, sfx: 'thunder', effect: 'flash' }],
      ['风在膜翼下方流过', { prop: null, bgm: 'threshold', sfx: 'wind', location: '白垩纪 · 翼龙夜航', transition: true }],
      ['全体伊斯公民请注意，纳克特遭遇不明袭击', { bg: 'pnakotus_citadel', bgm: 'anguish', sfx: 'alarm', effect: 'omen', location: '白垩纪 · 纳克特城防' }],
    ],
    key: 'cretaceous', serial: 54,
  },
  {
    id: '4.9', name: '理性之族', title: '4.9 · 理性之族',
    stage: { bg: 'pnakotus_citadel', bgm: 'echoes_of_time', location: '白垩纪 · 纳克特城外' },
    cues: [
      ['“那么，就此分别吧，邵杨。”', { bgm: 'threshold', location: '白垩纪 · 纳克特城门' }],
      ['“根据伊斯律第58条，现因紧急情况', { sfx: 'alarm', effect: 'omen', location: '白垩纪 · 纳克特指挥链路' }],
    ],
    key: 'cretaceous', serial: 55,
  },
  {
    id: '4.10', name: '城中审讯', title: '4.10 · 城中审讯',
    stage: { bg: 'yith_chamber', bgm: 'noir_investigation', location: '白垩纪 · 纳克特医疗点' },
    cues: [
      ['医疗点内突然响起了广播——', { sfx: 'alarm', effect: 'omen' }],
      ['“所有伊斯公民请注意，这是一条紧急播报', { bgm: 'tense_horror', sfx: 'alarm' }],
    ],
    key: 'cretaceous', serial: 56,
  },
  {
    id: '4.11', name: '双线通信', title: '4.11 · 双线通信',
    stage: { bg: 'library', bgm: 'eastern_thought', location: '阿卡姆 · 3月7日' },
    cues: [
      ['—纳克特，3月7日—', { bg: 'library', bgm: 'eastern_thought', location: '阿卡姆 · 3月7日', transition: true }],
      ['—纳克特，3月20日—', { bg: 'yith_chamber', bgm: 'cosmic_dread', sfx: 'chimes', location: '跨时空通讯 · 3月20日', transition: true }],
    ],
    key: 'cretaceous', serial: 57,
  },
  {
    id: '4.interlude58', name: '幕间 · 简森档案', title: '4.interlude58 · 简森档案',
    stage: { bg: 'archive', bgm: 'noir_investigation', sfx: 'tape_click', prop:'timeRecording', location: '录音档案 · 简森·德雷克' },
    cues: [
      ['我们现在正在密大的展览馆', { prop: null, bg: 'exhibition_battle', location: '回忆 · 密大展览馆' }],
      ['“马祖尔维奇先生，你能再重复一遍祷词吗？”', { bg: 'archive', bgm: 'tense_horror', location: '录音 · 审讯马祖尔维奇' }],
      ['（录音损坏）', { sfx: 'tape_click', effect: 'shock' }],
    ],
    key: 'cretaceous', serial: 58,
  },
  {
    id: '4.12', name: '阿卡姆暗查', title: '4.12 · 阿卡姆暗查',
    stage: { bg: 'miskatonic_winter', bgm: 'noir_investigation', location: '阿卡姆 · 宿舍楼外' },
    cues: [
      ['此时两人正在自习室内', { bg: 'library', bgm: 'dark_archive', location: '奥恩图书馆 · 自习室', sfx: 'page' }],
      ['—阿卡姆，3月17日—', { bg: 'yith_chamber', bgm: 'cosmic_dread', sfx: 'chimes', location: '跨时空通讯 · 3月17日', transition: true }],
      ['—纳克特，白垩纪—', { bg: 'pnakotus_citadel', bgm: 'threshold', effect: 'omen', location: '白垩纪 · 纳克特', transition: true }],
    ],
    key: 'gate', serial: 59,
  },
  {
    id: '4.13', name: '古老者', title: '4.13 · 古老者',
    stage: { bg: 'pnakotus_citadel', bgm: 'cosmic_dread', location: '白垩纪 · 飞船航行' },
    cues: [
      ['前方出现了一堵', { bg: 'elder_city', sfx: 'wind', effect: 'omen', location: '古老者领地 · 白雾边界' }],
      ['“欢迎你，伊斯。”', { bg: 'elder_city', bgm: 'frozen_star', location: '古老者高塔' }],
      ['“塔—克—利—利—！”', { sfx: 'breath', effect: 'shock' }],
      ['动身前往交换的场所', { bg: 'yith_chamber', bgm: 'echoes_of_time', sfx: 'yith_swap', location: '纳克特 · 交换室', transition: true }],
    ],
    key: 'cretaceous', serial: 60,
  },
  {
    id: '4.14', name: '教团内应', title: '4.14 · 教团内应',
    stage: { bg: 'library', bgm: 'eastern_thought', location: '阿卡姆 · 3月7日' },
    cues: [
      ['“我打算自己加上一点。”', { bgm: 'noir_investigation', effect: 'omen' }],
    ],
    key: 'gate', serial: 61,
  },
  {
    id: '4.15', name: '三月二十日', title: '4.15 · 三月二十日',
    stage: { bg: 'yith_chamber', bgm: 'cosmic_dread', location: '跨时空通讯 · 3月20日' },
    cues: [
      ['默默地来到了楼外', { bg: 'miskatonic_winter', bgm: 'mystery_campus', location: '密大 · 宿舍楼外' }],
      ['“查理，物品鉴识课的论文', { bg: 'dorm', bgm: 'noir_investigation', location: '密大 · 男生宿舍' }],
      ['远远地就见到了一个身影站在洗漱台前', { bgm: 'tense_horror', effect: 'omen', location: '密大 · 深夜洗漱间' }],
      ['“这倒底是怎么回事？', { bg: 'miskatonic_winter', bgm: 'mystery_campus', location: '密大 · 次日清晨', transition: true }],
    ],
    key: 'cretaceous', serial: 62,
  },
  {
    id: '4.16', name: '束缚与审讯', title: '4.16 · 束缚与审讯',
    stage: { bg: 'salem_dungeon', bgm: 'rites', sfx: 'rope_bind', location: '1692 · 塞勒姆监狱' },
    cues: [
      ['“恐怖猎手？为什么会在白天！”', { bg: 'car', bgm: 'anguish', effect: 'quake', sfx: 'wind', location: '回忆 · 公路遇袭', transition: true }],
      ['“然后，来到了塞勒姆审判案的现场？”', { bg: 'salem_dungeon', bgm: 'noir_investigation', location: '1692 · 塞勒姆监狱', transition: true }],
      ['轰！！', { sfx: 'burst', effect: 'quake' }],
      ['“马瑟大人！？”', { bg: 'salem_1692', bgm: 'tense_horror', sfx: 'burst', location: '1692 · 塞勒姆林间' }],
      ['“你就是这次的祭品？”', { bg: 'salem_1692', bgm: 'ghost_processional', effect: 'omen', location: '1692 · 黑暗降临', transition: true }],
    ],
    key: 'clinic', serial: 63,
  },
  {
    id: '4.17', name: '睡眠与梦痕', title: '4.17 · 睡眠与梦痕',
    stage: { bg: 'dorm', bgm: 'prelude_in_c', location: '阿卡姆 · 3月10日' },
    cues: [
      ['“这学期因为教团的复苏', { bg: 'science_class', bgm: 'alchemy_class', location: '密大 · 物品鉴识课' }],
      ['—阿卡姆，3月11日—', { bg: 'dorm', bgm: 'threshold', sfx: 'chimes', location: '阿卡姆 · 3月11日', transition: true }],
      ['“我有话对你说，另一个我。”', { bgm: 'cosmic_dread', effect: 'shock', sfx: 'tick' }],
    ],
    key: 'gate', serial: 64,
  },
  {
    id: '4.18', name: '江海与暗流', title: '4.18 · 江海与暗流',
    stage: { bg: 'jianghai_winter', bgm: 'shanghai_afternoon', location: '3月12日 · 炎国江海' },
    cues: [
      ['—3月18日，奥恩图书馆自习室—', { bg: 'library', bgm: 'eastern_thought', location: '3月18日 · 奥恩图书馆自习室', transition: true }],
      ['—3月27日，哈尔西广场—', { bg: 'campus', bgm: 'mystery_campus', location: '3月27日 · 哈尔西广场', transition: true }],
      ['清凉的雨滴落入他的手心', { sfx: 'rain' }],
      ['—4月4日，草甸山—', { bg: 'meadow_hill', bgm: 'threshold', location: '4月4日 · 草甸山', transition: true }],
      ['—4月10日，通讯处—', { bg: 'archive', bgm: 'noir_investigation', location: '4月10日 · 通讯处', transition: true }],
      ['“别紧张，只是，我们该谈一谈了。”', { bgm: 'tense_horror', effect: 'omen', sfx: 'tick' }],
    ],
    key: 'home', serial: 65,
  },
  {
    id: '4.19', name: '对质与揭露', title: '4.19 · 对质与揭露',
    stage: { bg: 'dorm', bgm: 'alchemy_class', location: '密大 · 停滞块茶叙' },
    cues: [
      ['“你不是1219。”', { bgm: 'tense_horror', effect: 'shock', sfx: 'tick' }],
      ['“为我做担保的伊斯', { bgm: 'noir_investigation', effect: 'omen' }],
      ['“1925的时间，已经走到了尽头。”', { bgm: 'gymnopedie_no1', location: '密大 · 余烬之约' }],
    ],
    key: 'cretaceous', serial: 66,
  },
  {
    id: '4.20', name: '五朔节篝火', title: '4.20 · 五朔节篝火',
    stage: { bg: 'meadow_hill', bgm: 'danse_macabre', location: '五朔节前夜 · 草甸山' },
    cues: [
      ['“In lucem', { bgm: 'ancient_rite', sfx: 'ritual_drum', effectSpan: { id: 'may-eve-rite', effect: 'omen' }, location: '五朔节 · 白石祭坛' }],
      ['“M1911，我做了一些改装。”', { prop: 'stunGun', sfx: 'tick' }],
      ['“Nephren—Ka！”', { prop: null, bgm: 'anguish', effect: 'quake', effectSpan: null, sfx: 'burst', location: '草甸山 · 钻地魔虫' }],
    ],
    key: 'avenue', serial: 67,
  },
  {
    id: '4.21', name: '恐怖猎手', title: '4.21 · 恐怖猎手',
    stage: { bg: 'meadow_hill', bgm: 'anguish', location: '草甸山 · 撤离防线' },
    cues: [
      ['“呼！”', { sfx: 'drone_rotor', effect: 'quake' }],
      ['“特兹查波特尔之铃，”', { sfx: 'chimes', effect: 'arcane' }],
      ['“叮铃！”', { sfx: 'chimes', effect: 'flash', location: '草甸山 · 林间死斗' }],
    ],
    key: 'avenue', serial: 68,
  },
  {
    id: '4.22', name: '对峙詹金', title: '4.22 · 对峙詹金',
    stage: { bg: 'library', bgm: 'noir_investigation', location: '五朔节前一周 · 密议' },
    cues: [
      ['—五朔节，展览馆—', { bg: 'exhibition_battle', bgm: 'ancient_rite', sfx: 'toxic_hiss', location: '五朔节 · 展览馆', transition: true }],
      ['—五朔节，草甸山—', { bg: 'meadow_hill', bgm: 'anguish', location: '五朔节 · 草甸山', transition: true }],
      ['“恶物不可侵。”', { sfx: 'chimes', effect: 'flash', prop: 'elderSign' }],
      ['“有种就试试看。”', { prop: null, effect: 'omen' }],
    ],
    key: 'gate', serial: 69,
  },
  {
    id: '4.23', name: '1692 塞勒姆', title: '4.23 · 1692 塞勒姆',
    stage: { bg: 'salem_1692', bgm: 'rites', location: '1692 · 塞勒姆夜林' },
    cues: [
      ['“这里是属于马瑟家族的土地。”', { location: '1692 · 马瑟庄园外', sfx: 'wind' }],
      ['“西蒙…道…尔？”', { bg: 'salem_dungeon', bgm: 'cosmic_dread', sfx: 'page', location: '马瑟庄园 · 地下密室' }],
      ['“道格拉斯学长？”', { bg: 'exhibition_battle', bgm: 'anguish', effect: 'flash', location: '五朔节 · 展览馆', transition: true }],
    ],
    key: 'salem', serial: 70,
  },
  {
    id: '4.24', name: '展览馆与空枪', title: '4.24 · 展览馆与空枪',
    stage: { bg: 'exhibition_battle', bgm: 'unseen_horrors', sfx: 'toxic_hiss', location: '五朔节 · 展览馆' },
    cues: [
      ['“他们必死无疑。”', { effectSpan: { id: 'exhibition-toxic', effect: 'omen' }, sfx: 'cough' }],
      ['“呵，现在赤印已经全部布下', { bg: 'meadow_hill', bgm: 'tense_horror', effectSpan: null, location: '五朔节 · 草甸山', transition: true }],
      ['没有任何征兆，詹金手中的M1911爆炸开来', { sfx: 'burst', effect: 'flash' }],
    ],
    key: 'archive', serial: 71,
  },
  {
    id: '4.25', name: '1925的终局', title: '4.25 · 1925的终局',
    stage: { bg: 'exhibition_battle', bgm: 'tense_horror', location: '五朔节 · 展览馆' },
    cues: [
      ['“请不要过去，匹斯里小姐', { sfx: 'chimes', effect: 'arcane' }],
      ['“邵杨！”', { bg: 'meadow_hill', bgm: 'anguish', location: '五朔节 · 草甸山', transition: true }],
      ['“抱歉，是我食言了。”', { bgm: 'gymnopedie_no1', effect: 'omen' }],
      ['“看来这就是邵杨的结局了。”', { bg: 'meadow_hill', bgm: 'cosmic_dread', effect: 'rift', location: '草甸山 · 德克斯特降临', transition: true }],
    ],
    key: 'salem', serial: 72,
  },
  {
    id: '4.26', name: '水螅暴走', title: '4.26 · 水螅暴走',
    stage: { bg: 'yith_chamber', bgm: 'unseen_horrors', sfx: 'polyp_whistle', location: '白垩纪 · 纳克特医疗点' },
    cues: [
      ['“对不起，之后怎么惩罚我都行', { sfx: 'lightning_gun', effect: 'flash' }],
      ['“战斗结束了。”', { bg: 'polyp_ruins', bgm: 'threshold', location: '白垩纪 · 纳克特废墟', transition: true }],
      ['“邵杨与飞天水螅交换了精神。”', { bgm: 'cosmic_dread', effect: 'shock', sfx: 'alarm' }],
    ],
    key: 'cretaceous', serial: 73,
  },
  {
    id: '4.27', name: '1935 澳洲手记', title: '4.27 · 1935 澳洲手记',
    stage: { bg: 'yith_chamber', bgm: 'cosmic_dread', location: '白垩纪 · 医院' },
    cues: [
      ['—澳大利亚，1935—', { bg: 'australia_1935', bgm: 'lost_frontier', location: '澳大利亚 · 1935', transition: true }],
      ['“外来者，你现在正在阅读这段文字。”', { bgm: 'dark_archive', sfx: 'page', prop: 'yithTablet' }],
      ['—纳克特，白垩纪—', { prop: null, bg: 'yith_chamber', bgm: 'gymnopedie_no1', sfx: 'chimes', location: '白垩纪 · 新生水箱', transition: true }],
    ],
    key: 'cretaceous', serial: 74,
  },
  {
    id: '4.28', name: '约定与归来', title: '4.28 · 约定与归来',
    stage: { bg: 'yith_chamber', bgm: 'dark_archive', location: '白垩纪 · 审讯与派遣' },
    cues: [
      ['说到苍州邵家', { bg: 'ancient_yan_shao', bgm: 'shenyang', location: '古代炎国 · 苍州邵家', transition: true }],
      ['“我会回来的，这是约定。”', { bg: 'cangshan_temple', bgm: 'gymnopedie_no1', location: '古代炎国 · 苍山夜星' }],
      ['“我接受处罚，只是我有个请求', { bg: 'yith_chamber', bgm: 'echoes_of_time', sfx: 'yith_swap', location: '白垩纪 · 纳克特', transition: true }],
      ['“我回来了。”', { bg: 'campus', bgm: 'prelude_in_c', effect: 'flash', location: '阿卡姆 · 归来', transition: true }],
    ],
    key: 'avenue', serial: 75,
  },
  {
    id: '4.bonus', name: '番外 · 1925的录音', title: '4.bonus · 1925的录音',
    stage: { bg: 'yith_chamber', bgm: 'gymnopedie_no1', prop: 'timeRecording', sfx: 'tape_click', location: '跨时空录音 · 伊斯1925' },
    cues: [],
    key: 'cretaceous', serial: 76,
  },
];
