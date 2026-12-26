/**
 * 分卷 3D 地图停靠点与档案数据注册表
 * 所有阿卡姆锚点直接引用 world-blueprint.js 中的标准地标坐标，避免硬编码漂移。
 */
import { LIGHTING_MOODS, REGIONS, ARKHAM_WORLD } from './world-blueprint.js?v=20261226g';

export { LIGHTING_MOODS, REGIONS };

const L = ARKHAM_WORLD.landmarks;
const scholar = '邵杨';
const friend = '查理';
const mentor = '戴尔';
const seer = '约书亚';
const grace = '格蕾';
const dan = '丹';
const ann = '安';

function ark(lmKey, overrides = {}) {
  const lm = L[lmKey];
  return {
    region: 'arkham',
    cx: lm.x,
    cz: lm.z,
    dist: overrides.interior ? 13.5 : (overrides.dist || 18.5),
    lighting: overrides.lighting || 'day',
    interior: Boolean(overrides.interior),
  };
}

export const STOP_ANCHORS = {
  faculty: ark('science', {lighting:'indoor_warm', interior:true}),
  readingDesk: ark('library', {lighting:'indoor_warm', interior:true}),
  newsroom: {region:'quail', cx:5.5, cz:-1.8, dist:13.5, lighting:'indoor_warm', interior:true},
  neighbor: ark('simpson', {lighting:'indoor_dim', interior:true}),
  restaurant: ark('boathouse', {lighting:'indoor_warm', interior:true}),
  testHall: ark('llAndA', {lighting:'indoor_warm', interior:true}),
  checkup: ark('clinic', {lighting:'indoor_warm', interior:true}),
  ward: ark('clinic', {lighting:'indoor_warm', interior:true}),
  quietHall: ark('clinic', {lighting:'indoor_dim', interior:true}),
  lobby: ark('carterMansion', {lighting:'indoor_dim', interior:true}),
  rubble: ark('carterMansion', {lighting:'indoor_dim', interior:true}),
  riverNight: ark('boathouse', {lighting:'night', dist:16.5}),
  hillslope: ark('carterMansion', {lighting:'dusk', dist:22.0}),

  // —— 第三卷 · 昆扬地下大陆（96×64 连续多区域）与江海市冬日全景（84×58） ——
  depths:          { region: 'depths',   cx: -4,  cz: -4,   dist: 28.0, lighting: 'subterranean_blue', weather: 'spores', interior: false },
  knyanEntry:      { region: 'depths',   cx: -31, cz: 2.0,  dist: 22.0, lighting: 'subterranean_blue', weather: 'spores', interior: false },
  tsathCity:       { region: 'depths',   cx: -4,  cz: -5.5, dist: 27.0, lighting: 'subterranean_blue', weather: 'spores', interior: false },
  tsathArena:      { region: 'depths',   cx: -4,  cz: 16.5, dist: 23.0, lighting: 'subterranean_blue', weather: 'spores', interior: false },
  yothWasteland:   { region: 'depths',   cx: 26,  cz: 5.5,  dist: 24.0, lighting: 'yoth_crimson',      weather: 'ash',    interior: false },
  nkaiTemple:      { region: 'depths',   cx: 33,  cz: -10,  dist: 23.0, lighting: 'yoth_crimson',      weather: 'ash',    interior: false },

  jianghaiStation:  { region: 'jianghai', cx: -21, cz: -13.2, dist: 26.5, lighting: 'winter_dusk',       weather: 'snow',   interior: false },
  jianghaiStreet:   { region: 'jianghai', cx: 22,  cz: -12.5, dist: 25.0, lighting: 'winter_night',      weather: 'snow',   interior: false },
  jianghaiGallery:  { region: 'jianghai', cx: 12,  cz: 20.2,  dist: 27.5, lighting: 'rainy_night',       weather: 'rain',   interior: false },
  jianghaiHospital: { region: 'jianghai', cx: -22, cz: 19.2,  dist: 26.5, lighting: 'starry_night',      weather: 'none',   interior: false },
  galleryHall:      { region: 'jianghai', cx: 12,  cz: 15,   dist: 13.5, lighting: 'indoor_dim',        weather: 'none',   interior: true  },

  winterCampus:     ark('gate',         { lighting: 'winter_dusk',  weather: 'snow', dist: 19.0 }),
  winterGarden:     ark('garden',       { lighting: 'winter_day',   weather: 'none', dist: 18.0 }),
  winterDorm:       ark('dorm',         { lighting: 'winter_night', weather: 'none', dist: 18.0 }),
  pickmanManor:     ark('pickmanManor', { lighting: 'winter_day',   weather: 'snow', dist: 21.5 }),
  pickmanParlor:    ark('pickmanManor', { lighting: 'indoor_warm',  interior: true }),

  // —— 第四至第六卷独立外部 3D 沙盘区域 ——
  cretaceous:  { region: 'cretaceous',  cx: 0, cz: 0.5, dist: 26.0, lighting: 'cretaceous_amber',  interior: false },
  salem:       { region: 'salem',       cx: 0, cz: 0.5, dist: 22.0, lighting: 'salem_night',       interior: false },
  mountain:    { region: 'mountain',    cx: 0, cz: 0.5, dist: 24.0, lighting: 'alpine_mist',       interior: false },
  jianghaiUni: { region: 'jianghaiUni', cx: 0, cz: 0.5, dist: 23.5, lighting: 'summer_sun',        interior: false },
  wreck:       { region: 'wreck',       cx: 0, cz: 0.5, dist: 23.0, lighting: 'abyss_indigo',      interior: false },
  // —— 上海连续大地图（六月盛夏） ——
  fair: { region: 'shanghai', cx: -7.8, cz: 0.5, dist: 16.5, lighting: 'day', season: 'summer', weather: 'none', interior: false },
  home: { region: 'shanghai', cx:  8.2, cz: 0.4, dist: 13.5, lighting: 'indoor_warm', interior: true },

  // —— 太平洋夜间高空 ——
  flight: { region: 'pacific', cx: 0, cz: 0, dist: 16.2, lighting: 'night', weather: 'none', interior: false },

  // —— 美国东海岸连续大地图 ——
  newYork:    { region: 'eastcoast', cx: -8.2, cz: 0.3, dist: 17.5, lighting: 'day',  interior: false },
  providence: { region: 'eastcoast', cx:  8.5, cz: 0.4, dist: 16.5, lighting: 'dusk', interior: false },

  // —— 阿卡姆 · 密大 共享沙盘锚点（参照 Lovecraft 1934 原图） ——
  gate:        ark('gate',         { lighting: 'dusk', dist: 17.5 }),
  clinic:      ark('clinic',       { lighting: 'day', dist: 18.0 }),
  clinicNight: ark('clinic',       { lighting: 'night', dist: 18.0 }),
  archive:     ark('archive',      { lighting: 'indoor_dim', interior: true }),
  library:     ark('library',      { lighting: 'day', dist: 19.0 }),
  midnight:    ark('library',      { lighting: 'night', dist: 18.5 }),
  stacks:      ark('library',      { lighting: 'indoor_warm', interior: true }),
  avenue:      ark('avenue',       { lighting: 'day', dist: 17.0 }),
  square:      ark('square',       { lighting: 'day', dist: 18.5 }),
  dorm:        ark('dorm',         { lighting: 'dusk', dist: 18.0 }),
  room:        ark('dorm',         { lighting: 'indoor_warm', interior: true }),
  tunnel:      ark('tunnel',       { lighting: 'indoor_dim', interior: true }),
  observatory: ark('observatory',  { lighting: 'day', dist: 18.5 }),
  science:     ark('science',      { lighting: 'indoor_warm', interior: true }),
  practice:    ark('practice',     { lighting: 'day', dist: 21.5 }),
  forest:      ark('forest',       { lighting: 'dusk', dist: 22.0 }),
  garden:      ark('garden',       { lighting: 'day', dist: 17.5 }),

  // —— 第二卷新增共享地标与独立室内剖面 ——
  office:       ark('llAndA',        { lighting: 'indoor_warm', interior: true }),
  llAndA:       ark('llAndA',        { lighting: 'night', dist: 18.5 }),
  simpson:      ark('simpson',       { lighting: 'indoor_dim', interior: true }),
  southside:    ark('simpson',       { lighting: 'rainy_night', dist: 21.5 }),
  speakeasy:    ark('speakeasy',     { lighting: 'indoor_dim', interior: true }),
  downtown:     ark('christChurch',  { lighting: 'night', dist: 23.5 }),
  witchHouse:   ark('witchHouse',    { lighting: 'dusk', dist: 20.0 }),
  carter:       ark('carterMansion', { lighting: 'indoor_dim', interior: true }),
  carterGround: ark('carterMansion', { lighting: 'rainy_night', dist: 21.5 }),
  boathouse:    ark('boathouse',     { lighting: 'winter_dusk', dist: 19.5 }),
  ryStation:    ark('ryStation',     { lighting: 'winter_day', dist: 20.0 }),

  // —— 鹌鹑乡独立外部 3D 区域（焦点略偏右，确保地标落在右侧抽屉左侧的开阔视野中） ——
  quailTown:    { region: 'quail', cx: 5.5,  cz: -1.8, dist: 21.5, lighting: 'misty_morning', interior: false },
  douglasHome:  { region: 'quail', cx: 16.8, cz: 6.2,  dist: 19.5, lighting: 'misty_morning', interior: false },
};

export const firstVolume = {
  id: 'vol1',
  prefix: '1',
  title: '欢迎来到密大',
  chapters: [
    {
      id: '1.1', title: '特殊名额', date: '2025.06.27',
      summary: '“就像荧光石，只有在夜晚的黑暗中，才会露出真正属于它自己的光辉。祝你十八岁生日快乐。”',
      stops: [
        { key: 'fair', label: '报考咨询会', cast: [[scholar, -0.3, 2.2], ['德克斯特', -2.3, 1.5], ['家长', 2.4, 2.3]] },
        { key: 'home', label: '家中', cast: [[scholar, -0.6, 1.4], ['邵父', 1.4, 0.7], ['邵母', 2.3, 1.6]] },
      ],
    },
    {
      id: '1.2', title: '越过太平洋', date: '2025.08.24–08.25',
      summary: '万米高空的雷云深处，有什么睁开了眼。信封里的墨迹尚未苏醒，班车已沿着密斯卡托尼克河驶入秋雾。',
      stops: [
        { key: 'flight', label: '跨洋航班', cast: [[scholar, 0.9, 3.0], ['空乘', -3.4, 2.9]] },
        { key: 'newYork', label: '纽约机场', cast: [[scholar, -1.2, 2.2], ['空乘', 0.8, 1.9]] },
        { key: 'providence', label: '普罗维登斯', cast: [[scholar, -1.7, 2.1], [seer, 1.5, 2.2]] },
      ],
    },
    {
      id: '1.3', title: '旧印', date: '2025.08.25',
      summary: '“恶物不可侵。”推荐信上的字母像活物般游动重组——他终于读清了那位引荐人真正的署名。',
      stops: [{ key: 'gate', label: '密大校门', cast: [[scholar, -1.2, 2.3], [mentor, 1.2, 2.0]] }],
    },
    {
      id: '1.4', title: '入学测试', date: '2025.08.26',
      summary: '礼貌周全的教务管理员在档案馆内融化为漆黑的潮水。唯有胸口发烫的青铜星纹，替他守住了最后一道门。',
      stops: [{ key: 'archive', label: '档案馆', cast: [[scholar, 0.0, 1.9], ['史都华', -1.8, 0.6], [mentor, 1.9, 0.9]] }],
    },
    {
      id: '1.5', title: '调查员之路', date: '2025.08.26',
      summary: '一瓶原初之水，一次圣玛丽医院的问诊，还有奥恩图书馆深处沉甸甸的禁书目录。真正的课程尚未开讲。',
      stops: [
        { key: 'clinic', label: '圣玛丽医院', cast: [[scholar, -1.5, 2.2], [mentor, 0.3, 2.4], ['卡特', 1.9, 1.9]] },
        { key: 'library', label: '奥恩图书馆', cast: [[scholar, 0.4, 2.6], [mentor, 2.1, 2.4], ['阿米蒂奇', -1.6, 2.1]] },
      ],
    },
    {
      id: '1.6', title: '我的室友', date: '2025.08.27',
      summary: '吉他、淡淡香气，与皮肤光洁得过分的新室友。当夜深人静，书桌上那本《怪物之锤》自己翻开了书页。',
      stops: [{ key: 'dorm', label: '东宿舍楼', cast: [[scholar, -1.4, 2.3], [friend, 1.3, 2.4]] }],
    },
    {
      id: '1.7', title: '夜行', date: '2025.08.28',
      summary: '阳光下的哈尔西广场笑语晏晏；可午夜钟声敲响后，无法抑制的饥饿驱使着某个影子走向无人的图书馆。',
      stops: [
        { key: 'square', label: '哈尔西广场', cast: [[scholar, -0.8, 2.4], [friend, -2.5, 1.8], ['艾伦', 2.0, 1.9]] },
        { key: 'midnight', label: '深夜图书馆', cast: [['夜行者', -1.4, 2.6]] },
      ],
    },
    {
      id: '1.8', title: '神力测试', date: '2025.09.01',
      summary: '穿过形而上学院楼幽暗的地下隧道，手掌按上冰冷石板——不属于此世的回响，在签文上落下了墨痕。',
      stops: [{ key: 'tunnel', label: '地下教室', cast: [[scholar, 1.2, 1.6], [friend, -0.4, 1.8], [grace, -1.9, 0.8]] }],
    },
    {
      id: '1.9', title: '室友的秘密', date: '2025.09.01–09.02',
      summary: '有些坦白发生在熄灯后的寝室，有些真相藏在皮克曼泛黄的画册背面——人类与非人的界线，原比想象更近。',
      stops: [
        { key: 'room', label: '寝室夜谈', cast: [[scholar, -0.6, 1.7], [friend, 1.4, 1.5]] },
        { key: 'stacks', label: '阅览室', cast: [[scholar, -1.4, 1.8], [grace, 1.5, 1.5]] },
      ],
    },
    {
      id: '1.10', title: '借来的时间', date: '2025.09.03',
      summary: '林荫道上落叶轻响，冷静的短发少女平静道出跨越千万年的借宿——而远方，熟悉的嘲弄笑声再度响起。',
      stops: [{ key: 'avenue', label: '林荫道', cast: [[scholar, -0.7, 1.6], [grace, 1.4, 1.2]] }],
    },
    {
      id: '1.11', title: '魔力考核', date: '2025.09.12',
      summary: '天文楼顶层的落地窗俯瞰着整座密大。水晶、萤石、辰砂与玉排成一列，威尔女士的目光从未松懈。',
      stops: [{ key: 'observatory', label: '天文楼', cast: [[scholar, -1.6, 2.3], [friend, -0.1, 2.6], ['威尔女士', 1.9, 2.1]] }],
    },
    {
      id: '1.12', title: '寻龙法', date: '2025.09.13',
      summary: '理学楼黑板上的超维几何尚未消化，手里的物神之笔便已在秋林边缘微微发烫，指向地脉深处。',
      stops: [
        { key: 'science', label: '理学楼教室', cast: [[scholar, -0.8, 1.6], [grace, -2.1, 1.0], ['吉尔曼', 1.5, 0.9]] },
        { key: 'practice', label: '林间空地', cast: [[scholar, -1.4, 2.1], [friend, 0.4, 2.4], ['威尔女士', 2.0, 1.6]] },
      ],
    },
    {
      id: '1.13', title: '林中警告', date: '2025.10.28',
      summary: '“你身上有奈亚留下的力量……最好不要离开密大的校区。”十月末的寒风里，中期考核的简讯悄然抵达。',
      stops: [
        { key: 'forest', label: '密林深处', cast: [[scholar, -1.5, 1.8], [seer, 1.5, 2.0]] },
        { key: 'garden', label: '花园咖啡', cast: [[scholar, 0.5, 1.9]] },
      ],
    },
  ],
};

export const secondVolume = {
  id: 'vol2',
  prefix: '2',
  title: '调查员初体验',
  chapters: [
    {
      id: '2.1', title: '调查员初体验', date: '2025.10.29',
      summary: '教授看过旧印后，邵杨赶去礼堂听取考核说明。',
      stops: [
        { key: 'faculty', label: '地质学系办公室', cast: [[scholar, -1.85, 1.42], [mentor, -0.28, 1.94], [CHARACTERS.armitage.name.split(/[.·]/)[0], 1.29, 1.42]] },
        { key: 'testHall', label: '中期考核礼堂', cast: [[scholar, -2.63, 1.61], [friend, -1.06, 2.13], [grace, 0.51, 1.61], [CHARACTERS.walters.name.split(/[.·]/)[0], 2.08, 2.13]] }
      ],
    },
    {
      id: '2.2', title: '辛普森公寓', date: '2025.10.30',
      summary: '三人在图书馆分工，邵杨和格蕾同行。',
      stops: [
        { key: 'readingDesk', label: '图书馆自习室', cast: [[scholar, -1.57, 1.61], [grace, 0.00, 2.13], [friend, 1.57, 1.61]] },
        { key: 'southside', label: '核桃街', cast: [[scholar, -0.79, 1.80], [grace, 0.79, 2.32]] },
        { key: 'simpson', label: '丹的出租屋', cast: [[scholar, -1.57, 1.42], [grace, 0.00, 1.94], [DIALOGUE_PORTRAITS.duraji.name, 1.57, 1.42]] }
      ],
    },
    {
      id: '2.3', title: '隔壁房客', date: '2025.10.30',
      summary: '挨家敲门，走访隔壁的母女和一楼的房东。',
      stops: [
        { key: 'neighbor', label: '邻居家', cast: [[scholar, -2.08, 1.80], [grace, -0.51, 2.32], [DIALOGUE_PORTRAITS.mona.name, 1.06, 1.80], [DIALOGUE_PORTRAITS.lucia.name, 2.63, 2.32]] },
        { key: 'southside', label: '离开公寓', cast: [[scholar, -0.51, 1.42], [grace, 1.06, 1.94]] }
      ],
    },
    {
      id: '2.4', title: '暗巷追踪', date: '2025.10.30–10.31',
      summary: '跟踪者绕进巷子，调查在此中断。',
      stops: [
        { key: 'southside', label: '南区暗巷', cast: [[scholar, -1.85, 1.42], [grace, -0.28, 1.94], [DIALOGUE_PORTRAITS.stalker.name, 1.29, 1.42]] },
        { key: 'ward', label: '病房', cast: [[scholar, -1.85, 1.61], [friend, -0.28, 2.13], [grace, 1.29, 1.61]] }
      ],
    },
    {
      id: '2.5', title: '北区地下酒吧', date: '2025.11.01',
      summary: '查理与邵杨循着制服的线索去了北区。',
      stops: [
        { key: 'ward', label: '医院', cast: [[scholar, -1.57, 1.61], [grace, 0.00, 2.13], [friend, 1.57, 1.61]] },
        { key: 'downtown', label: '北区街口', cast: [[scholar, -0.79, 1.80], [friend, 0.79, 2.32]] },
        { key: 'speakeasy', label: '地下酒吧', cast: [[scholar, -1.57, 1.42], [friend, 0.00, 1.94], [CHARACTERS.hills.name.split(/[.·]/)[0], 1.57, 1.42]] }
      ],
    },
    {
      id: '2.6', title: '无声的支配', date: '2025.11.02',
      summary: '同伴在病房交谈，邵杨随后独自向委托负责人汇报。',
      stops: [
        { key: 'ward', label: '病房', cast: [[scholar, -1.29, 1.80], [friend, 0.28, 2.32], [grace, 1.85, 1.80]] },
        { key: 'office', label: '考核汇报', cast: [[scholar, -0.51, 1.42], [CHARACTERS.walters.name.split(/[.·]/)[0], 1.06, 1.94]] }
      ],
    },
    {
      id: '2.interlude', title: '幕间 · 往来邮件', date: '2025.10.12–10.14',
      summary: '安提供材料，邵杨整理日志。丹对调查的记录由此展开。',
      stops: [
        { key: 'archive', label: '邮件归档', cast: [[scholar, -1.06, 1.42], [ann, 0.51, 1.94]] },
        { key: 'southside', label: '丹的笔记', cast: [[dan, -0.28, 1.61]] }
      ],
    },
    {
      id: '2.7', title: '鹌鹑乡之雾', date: '2025.11.04–11.05',
      summary: '从报社到警局，查阅道格拉斯家旧案。',
      stops: [
        { key: 'newsroom', label: '小报编辑部', cast: [[scholar, -0.79, 1.61], [DIALOGUE_PORTRAITS.editor.name, 0.79, 2.13]] },
        { key: 'office', label: '回忆 · 提交报告', cast: [[scholar, -0.79, 1.80], [CHARACTERS.walters.name.split(/[.·]/)[0], 0.79, 2.32]] },
        { key: 'ward', label: '回忆 · 病房商议', cast: [[scholar, -1.57, 1.42], [friend, 0.00, 1.94], [grace, 1.57, 1.42]] },
        { key: 'quailTown', label: '次日 · 雾雪走访', lighting: 'misty_morning', weather: 'snow_fog', season: 'winter', cast: [[scholar, 0.00, 1.61]] }
      ],
    },
    {
      id: '2.8', title: '猎犬的阴影', date: '2025.11.05',
      summary: '邵杨拜访探长。与此同时，查理接到一通电话。',
      stops: [
        { key: 'douglasHome', label: '探长家 · 细雪', lighting: 'winter_day', weather: 'snow', cast: [[scholar, -0.51, 1.80], [CHARACTERS.douglas.name.split(/[.·]/)[0], 1.06, 2.32]] },
        { key: 'clinic', label: '查理离院', cast: [[friend, 0.28, 1.42]] },
        { key: 'speakeasy', label: '酒吧门外', cast: [[friend, -0.51, 1.61], [CHARACTERS.hills.name.split(/[.·]/)[0], 1.06, 2.13]] },
        { key: 'hillslope', label: '山坡上的公馆', lighting: 'rainy_night', weather: 'rain', cast: [[friend, -0.51, 1.80], [dan, 1.06, 2.32]] },
        { key: 'ryStation', label: '车站候车 · 飘雪', lighting: 'winter_dusk', weather: 'snow', cast: [[scholar, 0.28, 1.42]] }
      ],
    },
    {
      id: '2.9', title: '公馆重逢', date: '2025.11.05',
      summary: '公用电话、返程与门侧的讯息。两组人分别追向公馆。',
      stops: [
        { key: 'quailTown', label: '公用电话 · 飞雪', lighting: 'winter_dusk', weather: 'snow', cast: [[scholar, -0.28, 1.42]] },
        { key: 'hillslope', label: '绕往公馆侧面', lighting: 'rainy_night', weather: 'rain', cast: [[scholar, -0.28, 1.61]] },
        { key: 'library', label: '图书馆 · 格蕾 · 紧急通讯', cast: [[grace, -0.28, 1.80]] },
        { key: 'lobby', label: '公馆门厅', cast: [[scholar, -1.85, 1.42], [friend, -0.28, 1.94], [dan, 1.29, 1.42]] }
      ],
    },
    {
      id: '2.10', title: '破门而入', date: '2025.11.05',
      summary: '门厅与侧廊之间，四个人在寻找破局的机会。',
      stops: [
        { key: 'lobby', label: '公馆门厅', cast: [[scholar, -2.35, 1.61], [grace, -0.79, 2.13], [dan, 0.79, 1.61], [friend, 2.35, 2.13]] },
        { key: 'rubble', label: '吊灯坠落后', cast: [[scholar, -1.57, 1.80], [friend, 0.00, 2.32], [dan, 1.57, 1.80]] }
      ],
    },
    {
      id: '2.11', title: '折角倒数', date: '2025.11.05',
      summary: '白雾从墙角涌出。邵杨在追逐中默数间隔。',
      stops: [
        { key: 'rubble', label: '旧公馆 · 大厅', cast: [[scholar, -2.08, 1.80], [friend, -0.51, 2.32], [grace, 1.06, 1.80], [dan, 2.63, 2.32]] },
        { key: 'lobby', label: '折角走廊', cast: [[scholar, -0.51, 1.42], ['猎犬', 1.06, 1.94]] }
      ],
    },
    {
      id: '2.12', title: '天圣几何', date: '2025.11.05',
      summary: '手机照亮了被石膏封住转角的密室。那里留下了一道未完成的难题。',
      stops: [
        { key: 'lobby', label: '公馆侧廊', cast: [[scholar, -1.06, 1.42], ['猎犬', 0.51, 1.94]] },
        { key: 'carter', label: '储藏室 · 几何阵', cast: [[scholar, -0.28, 1.61]] }
      ],
    },
    {
      id: '2.13', title: '守秘人', date: '2025.11.06',
      summary: '病房门外响起了敲门声，两位学姐带来了考核的另一面。',
      stops: [
        { key: 'ward', label: '苏醒', cast: [[scholar, -1.57, 1.61], [friend, 0.00, 2.13], [grace, 1.57, 1.61]] },
        { key: 'ward', label: '病房会谈', cast: [[scholar, -1.57, 1.80], [ann, 0.00, 2.32], [CHARACTERS.joe.name.split(/[.·]/)[0], 1.57, 1.80]] }
      ],
    },
    {
      id: '2.14', title: '空无残留', date: '2025.11.06–11.12',
      summary: '复查结束，邵杨和约书亚在回病房的路上迷了路。',
      stops: [
        { key: 'ward', label: '病房', cast: [[scholar, -1.29, 1.80], [friend, 0.28, 2.32], [grace, 1.85, 1.80]] },
        { key: 'checkup', label: '心理复查', cast: [[scholar, -2.08, 1.42], [mentor, -0.51, 1.94], [CHARACTERS.carter.name.split(/[.·]/)[0], 1.06, 1.42], [seer, 2.63, 1.94]] },
        { key: 'quietHall', label: '特护区拐角', cast: [[scholar, -1.29, 1.61], [seer, 0.28, 2.13], ['简森', 1.85, 1.61]] }
      ],
    },
    {
      id: '2.15', title: '赛船之夜', date: '2025.11.19',
      summary: '三人先在图书阅览室碰头。到了晚上，他们按约来到河畔。',
      stops: [
        { key: 'stacks', label: '图书阅览室', cast: [[scholar, -1.85, 1.42], [friend, -0.28, 1.94], [grace, 1.29, 1.42]] },
        { key: 'restaurant', label: '赛船餐厅', cast: [[scholar, -2.63, 1.61], [friend, -1.06, 2.13], [grace, 0.51, 1.61], [dan, 2.08, 2.13]] },
        { key: 'riverNight', label: '餐厅外的河岸 · 细雪', lighting: 'winter_night', weather: 'snow', cast: [[scholar, -1.06, 1.80], [dan, 0.51, 2.32]] }
      ],
    },
    {
      id: '2.16', title: '棋局未终', date: '2025.11.19',
      summary: '河边的对谈、走访记录，以及等在不远处的伙伴。',
      stops: [
        { key: 'riverNight', label: '岸边对谈 · 细雪', lighting: 'winter_night', weather: 'snow', cast: [[scholar, -0.79, 1.61], [dan, 0.79, 2.13]] },
        { key: 'douglasHome', label: '回忆 · 探长家', lighting: 'winter_day', weather: 'snow', cast: [[scholar, -0.79, 1.80], [CHARACTERS.douglas.name.split(/[.·]/)[0], 0.79, 2.32]] },
        { key: 'riverNight', label: '灯下告别 · 细雪', lighting: 'winter_night', weather: 'snow', cast: [[scholar, -1.57, 1.42], [friend, 0.00, 1.94], [grace, 1.57, 1.42]] }
      ],
    },
  ],
};

export const thirdVolume = {
  id: 'vol3',
  prefix: '3',
  title: '寒假生活',
  chapters: [
    {
      id: '3.1', title: '皮克曼的邀约', date: '2025.12.20',
      summary: '期末落幕，冬雪初降密大校园；造访皮克曼老宅会客室后，邵杨为解开眼神交流之谜决意借道地下昆扬回国。',
      stops: [
        { key: 'winterCampus', label: '冬雪密大校园', cast: [[scholar, -1.4, 1.8], [friend, 0.2, 2.2], [grace, 1.8, 1.7]] },
        { key: 'winterGarden', label: '雪日花园咖啡', cast: [[scholar, -0.9, 1.6], [ann, 0.9, 2.0]] },
        { key: 'pickmanManor', label: '皮克曼老宅外庭', cast: [[scholar, -0.9, 2.4], [friend, 0.9, 2.2]] },
        { key: 'pickmanParlor', label: '老宅会客室 · 留声机', cast: [[scholar, -0.4, 1.6]] },
      ],
    },
    {
      id: '3.2', title: '宾格镇与土丘', date: '2025.12.23',
      summary: '奈亚拉托提普的推荐信化作奇异折刀；安·雅布引着邵杨穿过俄克拉荷马州西侧土丘，踏入蓝光充盈的昆扬入口。',
      stops: [
        { key: 'winterDorm', label: '雪夜密大宿舍', cast: [[scholar, 0.0, 1.8]] },
        { key: 'knyanEntry', label: '昆扬地下入口', cast: [[scholar, -1.1, 2.2], [ann, 1.1, 1.8]] },
      ],
    },
    {
      id: '3.3', title: '黄金城撒托', date: '2025.12.24',
      summary: '辉煌而糜烂的黄金城撒托浮现眼前，开往炎国的地下蒸汽列车却在幽嘶红光荒原骤然坠落，门外赫然站着古袍蛇人。',
      stops: [
        { key: 'tsathCity', label: '黄金城撒托', cast: [[scholar, -1.6, 2.2], [ann, 0.0, 2.6], ['让', 1.6, 2.1]] },
        { key: 'yothWasteland', label: '幽嘶红光列车', cast: [[scholar, -0.9, 1.8], ['让', 1.1, 1.6]] },
      ],
    },
    {
      id: '3.4', title: '幽嘶惊变', date: '2025.12.24',
      summary: '列车坠入魔力尽失的灵感现象，奈亚折刀汲取魔力斩杀蛇怪；冲动拉开的铁门外，无形之子吞没了一切。',
      stops: [
        { key: 'yothWasteland', label: '幽嘶红光荒原', cast: [[scholar, -0.9, 2.0], ['让', 1.1, 1.6]] },
      ],
    },
    {
      id: '3.5', title: '五分之一', date: '2025.12.25',
      summary: '胸膛深处的银黑意识苏醒并接管躯壳，带着自卑的混血少年踏出脱轨车厢，循着血迹逼近幽嘶蛇人岗哨。',
      stops: [
        { key: 'yothWasteland', label: '幽嘶蛇人岗哨', cast: [[scholar, -1.0, 1.9], ['让', 1.0, 2.1]] },
      ],
    },
    {
      id: '3.6', title: '恩凯祭坛', date: '2025.12.25',
      summary: '黑玄武岩神庙内，让甘愿充当祭品护住母亲；银黑意识动用残存的犹格·索托斯之力撕裂时空，带二人脱困。',
      stops: [
        { key: 'nkaiTemple', label: '恩凯玄武岩神庙', cast: [[scholar, -0.8, 1.8], ['让', 1.0, 2.1]] },
      ],
    },
    {
      id: '3.7', title: '撒托斗兽', date: '2025.12.27',
      summary: '邵杨失忆苏醒回到撒托最高议会，却在斗兽场铁盔掀落一瞬，认出了被降为伊莫比合的让·雅布。',
      stops: [
        { key: 'tsathArena', label: '撒托斗兽场', cast: [[scholar, -1.5, 1.8], ['让', 0.1, 2.2], [ann, 1.7, 1.7]] },
        { key: 'jianghaiStation', label: '冬雪江海火车站', cast: [['李华', -0.9, 2.1], ['林娴', 1.0, 1.9]] },
      ],
    },
    {
      id: '3.8', title: '暗誓归乡', date: '2025.12.28–12.30',
      summary: '邵杨闯入斗兽场救下让并托付安带往密大，重返地面后立誓终将归来，并在飘雪的江海火车站初遇李华与林娴。',
      stops: [
        { key: 'tsathCity', label: '撒托最高议会', cast: [[scholar, -1.2, 2.2], [ann, 0.8, 2.4]] },
        { key: 'jianghaiStation', label: '江海火车站广场', cast: [[scholar, -1.5, 2.1], ['李华', 0.2, 2.3], ['林娴', 1.8, 1.9]] },
      ],
    },
    {
      id: '3.9', title: '江海暗流', date: '2026.01.02',
      summary: '冬夜飘雪的江海老街，与高中死党闫良撸串叙旧；话别之际，闫良脑中却悄然响起了神秘「系统」的新手任务。',
      stops: [
        { key: 'jianghaiStreet', label: '江海冬夜老街', cast: [[scholar, -1.4, 2.0], ['闫良', 0.2, 2.3], ['李华', 1.8, 1.9]] },
      ],
    },
    {
      id: '3.interlude40', title: '间章 · 失踪档案', date: '2025.12.30–2026.01.07',
      summary: '四份残缺的回收记录与雨夜艺术馆午夜监控，拼凑出闫良坠入兰·提戈斯深渊的完整经过。',
      stops: [
        { key: 'jianghaiGallery', label: '雨夜江海艺术馆', cast: [['闫良', 0.0, 2.2]] },
      ],
    },
    {
      id: '3.10', title: '蜡像馆之夜', date: '2026.01.07',
      summary: '雨夜意识中断后醒来已身陷封闭的艺术馆正厅，邵杨从挚友破绽百出的谎言中识破其早已沦为信徒。',
      stops: [
        { key: 'jianghaiGallery', label: '江海艺术馆外庭', cast: [[scholar, -1.1, 2.2], ['闫良', 1.1, 2.0]] },
        { key: 'galleryHall', label: '艺术馆正厅内景', cast: [[scholar, -1.1, 1.9], ['闫良', 1.1, 1.8]] },
      ],
    },
    {
      id: '3.11', title: '时间展厅的敲门声', date: '2026.01.08',
      summary: '零点钟声敲响，空鬼蜡像步步紧逼；贴满符箓的「时间」展厅门外，骤然响起另一个老闫焦急的呼救。',
      stops: [
        { key: 'galleryHall', label: '时间展厅 · 符箓封门', cast: [[scholar, -1.0, 1.8], ['闫良', 1.1, 2.0]] },
      ],
    },
    {
      id: '3.12', title: '时停回环', date: '2026.01.08',
      summary: '座钟指针凝滞于零点，邵杨隔着符箓封门倾听挚友自 1 月 3 日起反复循环、献祭过去自我的骇人真相。',
      stops: [
        { key: 'galleryHall', label: '时间展厅 · 零点时停', cast: [[scholar, -1.1, 1.8], ['闫良', 1.0, 1.9]] },
      ],
    },
    {
      id: '3.13', title: '拨动破晓', date: '2026.01.08',
      summary: '逆时针拧动座钟发条推动时间流逝；破晓钟声敲响之际，神秘银黑液态金属突袭掳走挚友，李华破门驰援。',
      stops: [
        { key: 'galleryHall', label: '时间展厅 · 破晓前夜', cast: [[scholar, -1.6, 1.8], ['闫良', 0.0, 2.1], ['李华', 1.6, 1.7]] },
        { key: 'jianghaiGallery', label: '破晓雨霁 · 艺术馆外', lighting: 'dusk', weather: 'none', cast: [[scholar, -1.0, 2.2], ['李华', 1.0, 2.0]] },
      ],
    },
    {
      id: '3.14', title: '深夜群星', date: '2026.01.22',
      summary: '住院两周后的江海医院晴夜天台，李华的复盘与精神分析让邵杨在深夜群星下重拾调查员前行的决意。',
      stops: [
        { key: 'jianghaiHospital', label: '冬日江海医院病房', lighting: 'winter_day', weather: 'snow', cast: [[scholar, -0.9, 2.0], ['李华', 1.0, 2.2]] },
        { key: 'jianghaiHospital', label: '深夜天台 · 晴空群星', lighting: 'starry_night', weather: 'none', cast: [[scholar, -0.9, 2.0], ['李华', 1.0, 2.2]] },
      ],
    },
  ],
};

function route(volume) {
  const chapters = volume.chaptersSource().map(({id, name, key, serial, stage}) => {
    const x = ((serial % 5) - 2) * 0.6;
    const cast = [[scholar, x, 1.8 + (serial % 3) * 0.4]];
    if (serial >= 33 && serial <= 38) cast.push([dan, x + 1.9, 1.3]);
    if (serial === 78 || serial === 79) cast.push(['邵堂', x - 1.8, 1.4]);
    return {id, title:name, date:volume.roman + ' · ' + serial,
      summary:volume.title + '　' + id, stops:[{key, label:stage.location, cast}]};
  });
  return {id:volume.id, title:volume.title, prefix:volume.prefix, chapters};
}

export const VOLUMES_ATLAS = {
  ...Object.fromEntries(
    window.NOVEL_VOLUMES.slice(2)
      .filter((v) => v.status === 'playable' && typeof v.chaptersSource === 'function')
      .map((v) => [v.id, v.id === 'vol3' ? thirdVolume : route(v)])
  ),
  vol1: firstVolume,
  vol2: secondVolume,
};
