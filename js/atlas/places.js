import { connectRooms } from './district-rooms.js?v=20261227o';
/**
 * 分卷 3D 地图停靠点与档案数据注册表
 * 所有阿卡姆锚点直接引用 world-blueprint.js 中的标准地标坐标，避免硬编码漂移。
 */
import { LIGHTING_MOODS, REGIONS, ARKHAM_WORLD } from './world-blueprint.js?v=20270102cont4';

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
  newsroom: {region:'quail', cx:1.2, cz:-5.2, dist:9.2, lighting:'indoor_warm', interior:true},
  neighbor: ark('simpson', {lighting:'indoor_dim', interior:true}),
  restaurant: ark('boathouse', {lighting:'indoor_warm', interior:true}),
  testHall: ark('llAndA', {lighting:'indoor_warm', interior:true}),
  checkup: { ...ark('clinic', {lighting:'indoor_warm', dist:8.6}), openRoom:true, cx:L['clinic'].x - 4.74 },
  ward: { ...ark('clinic', {lighting:'indoor_warm', dist:8.6}), openRoom:true, cx:L['clinic'].x + 0 },
  quietHall: ark('clinic', {lighting:'indoor_dim', interior:true}),
  lobby: ark('carterMansion', {lighting:'indoor_dim', interior:true}),
  rubble: ark('carterMansion', {lighting:'indoor_dim', interior:true}),
  riverNight: ark('boathouse', {lighting:'night', dist:16.5}),
  hillslope: ark('carterMansion', {lighting:'dusk', dist:22.0}),

  // —— 第三卷 · 昆扬地下大陆（96×64 连续多区域）与江海市冬日全景（84×58） ——
  depths:          { region: 'depths',   cx: -4,  cz: -4,   dist: 28.0, lighting: 'subterranean_blue', weather: 'none',   interior: false },
  knyanEntry:      { region: 'depths',   cx: -31, cz: 2.0,  dist: 22.0, lighting: 'subterranean_blue', weather: 'none',   interior: false },
  tsathCity:       { region: 'depths',   cx: -4,  cz: -5.5, dist: 27.0, lighting: 'subterranean_blue', weather: 'none',   interior: false },
  tsathArena:      { region: 'depths',   cx: -4,  cz: 16.5, dist: 23.0, lighting: 'subterranean_blue', weather: 'none',   interior: false },
  yothWasteland:   { region: 'depths',   cx: 26,  cz: 5.5,  dist: 24.0, lighting: 'yoth_crimson',      weather: 'ash',    interior: false },
  nkaiTemple:      { region: 'depths',   cx: 33,  cz: -10,  dist: 23.0, lighting: 'yoth_crimson',      weather: 'ash',    interior: false },

  jianghaiStation:  { region: 'jianghai', cx: -21, cz: -13.2, dist: 26.5, lighting: 'winter_dusk',       weather: 'snow',   interior: false },
  jianghaiStreet:   { region: 'jianghai', cx: 22,  cz: -12.5, dist: 25.0, lighting: 'winter_night',      weather: 'snow',   interior: false },
  jianghaiGallery:  { region: 'jianghai', cx: 12,  cz: 20.2,  dist: 27.5, lighting: 'rainy_night',       weather: 'rain',   interior: false },
  jianghaiHospital: { region: 'jianghai', cx: -22, cz: 19.2,  dist: 26.5, lighting: 'starry_night',      weather: 'none',   interior: false },
  jianghaiRooftop:  { region: 'jianghai', cx: -22, cz: 14.5,  dist: 22.5, fy: 6.8, floorY: 6.32, pitch: 0.46, lighting: 'starry_night', weather: 'none', interior: false },
  boardGameShop:    { region: 'boardGameShop', cx: 0, cz: 0,  dist: 19.5, fy: 1.4, floorY: 0.24, pitch: 0.56, lighting: 'indoor_warm',  weather: 'none', interior: false },
  galleryHall:      { region: 'jianghai', cx: 12,  cz: 15,   dist: 13.5, lighting: 'indoor_dim',        weather: 'none',   interior: true  },

  winterCampus:     ark('gate',         { lighting: 'winter_dusk',  weather: 'snow', dist: 19.0 }),
  winterGarden:     ark('garden',       { lighting: 'winter_day',   weather: 'none', dist: 18.0 }),
  winterDorm:       ark('dorm',         { lighting: 'winter_night', weather: 'none', dist: 18.0 }),
  pickmanManor:     ark('pickmanManor', { lighting: 'winter_day',   weather: 'snow', dist: 21.5 }),
  pickmanParlor:    ark('pickmanManor', { lighting: 'indoor_warm',  interior: true }),

  // —— 第四至第六卷独立外部 3D 沙盘区域 ——
  cretaceous:     { region: 'cretaceous',    cx: 0, cz: -2.0, dist: 41.5, lighting: 'cretaceous_amber',  interior: false },
  pnakotusTower:  { region: 'cretaceous',    cx: -17.5, cz: -9.5, dist: 27.5, lighting: 'cretaceous_amber', interior: false },
  gondwana:       { region: 'cretaceous',    cx: 19.5, cz: 12.2, dist: 25.0, lighting: 'cretaceous_amber', interior: false },
  elderCity:      { region: 'elderCity',     cx: 0, cz: -2.5, dist: 43.0, lighting: 'misty_morning',     weather: 'fog', season: 'spring', interior: false },
  australia1935:  { region: 'australia1935', cx: -3.2, cz: 0.2, dist: 38.5, lighting: 'outback_moon',    weather: 'none', interior: false },
  ancientYan:     { region: 'ancientYan',    cx: 0.5, cz: -1.8, dist: 42.0, lighting: 'starry_night',      weather: 'none', interior: false },
  yithChamber:    { region: 'cretaceous',    cx: 0, cz: 0.0, dist: 15.0, lighting: 'indoor_warm',       weather: 'none', interior: true },
  salemPrison:    { region: 'salem',         cx: 0, cz: 0.0, dist: 13.5, lighting: 'indoor_dim',        weather: 'none', interior: true },
  witchHouseInterior: { region: 'arkham',    cx: 0, cz: 0.0, dist: 13.5, lighting: 'indoor_dim',        weather: 'none', interior: true },
  meadowHill:     { region: 'meadowHill',  cx: 1.0, cz: 3.0, dist: 43.0, lighting: 'salem_night',      weather: 'none', season: 'spring', interior: false },
  meadowBonfire:  { region: 'meadowHill',  cx: 4.0, cz: -1.5, dist: 28.0, lighting: 'salem_night',      weather: 'none', season: 'spring', interior: false },
  exhibitionHall: { region: 'arkham',      cx: 0, cz: 0.0, dist: 14.0, lighting: 'indoor_dim',        weather: 'none', interior: true },
  salem:          { region: 'salem',       cx: -4.0, cz: 0.5, dist: 35.0, lighting: 'salem_night',       interior: false },
  salemManor:     { region: 'salem',       cx: 16.5, cz: -2.0, dist: 25.0, lighting: 'salem_night',      interior: false },
  mountain:         { region: 'mountain',    cx: -1.0, cz: 4.0,   dist: 62.0, lighting: 'alpine_mist', interior: false },
  cangshanTown:     { region: 'mountain',    cx: -2.0, cz: 29.5,  dist: 34.0, lighting: 'alpine_mist', interior: false },
  cangshanVillage:  { region: 'mountain',    cx: -3.5, cz: 16.5,  dist: 28.0, lighting: 'alpine_mist', interior: false },
  cangshanSlope:    { region: 'mountain',    cx: -2.0, cz: -1.5,  dist: 26.0, lighting: 'alpine_mist', interior: false },
  cangshanTomb:     { region: 'mountain',    cx: -5.5, cz: -11.5, dist: 24.0, lighting: 'alpine_mist', interior: false },
  jianghaiUni: { region: 'jianghaiUni', cx: 0, cz: 0.5, dist: 23.5, lighting: 'summer_sun',        interior: false },
  // —— 第六卷专属：浅层梦境 / 幻梦境 / 江海中学 / 哈佛 / 芝加哥 / 特殊江海（终章三篇与番外） ——
  dreamSteps:       { region: 'shallowDream',   cx: 0,    cz: -2,   dist: 52.0, fy: 9.0,  floorY: 0.4,  pitch: 0.40, lighting: 'starry_night',  weather: 'none', season: 'winter', interior: false },
  olathoeTemple:    { region: 'dreamlands',     cx: -30,  cz: -10,  dist: 24.0, fy: 1.6,  floorY: 0.84, pitch: 0.56, lighting: 'winter_night',  weather: 'snow', season: 'winter', interior: false },
  galleyCabin:      { region: 'dreamlands',     cx: -1,   cz: 23,   dist: 28.0, fy: 2.3,  floorY: 1.08, pitch: 0.42, lighting: 'indoor_warm',   weather: 'none', season: 'winter', interior: false },
  shipGalley:       { region: 'dreamlands',     cx: -3.5, cz: 23,   dist: 19.0, fy: 2.2,  floorY: 1.08, pitch: 0.42, lighting: 'indoor_warm',   weather: 'none', season: 'winter', interior: false },
  shipCabin:        { region: 'dreamlands',     cx: 4.8,  cz: 23,   dist: 19.0, fy: 2.2,  floorY: 1.08, pitch: 0.42, lighting: 'indoor_warm',   weather: 'none', season: 'winter', interior: false },
  olathoeRuins:     { region:'dreamlands', cx:-28, cz:14, dist:31, fy:1.5, floorY:.33, pitch:.56, lighting:'winter_day', weather:'snow', season:'winter', interior:false },
  olathoeWreck:     { region: 'dreamlands',     cx: -2,   cz: 23,   dist: 42.0, fy: 2.6,  floorY: 0.10, pitch: 0.46, lighting: 'winter_day',    weather: 'snow', season: 'winter', interior: false },
  dreamSky:         { region: 'dreamlands',     cx: 4,    cz: -21,  dist: 42.0, fy: 11.5, floorY: 13.8, pitch: 0.36, lighting: 'abyss_indigo',  weather: 'none', season: 'winter', interior: false },
  basaltAbyss:      { region: 'dreamlands',     cx: 33,   cz: 5,    dist: 36.0, fy: 1.5,  floorY: 0.40, pitch: 0.56, lighting: 'abyss_indigo',  weather: 'none', season: 'winter', interior: false },
  jhClassroom:      { region: 'jianghaiSchool', cx: -22,  cz: 18,   dist: 22.0, fy: 1.8,  floorY: 0.30, pitch: 0.56, lighting: 'indoor_dim',    weather: 'none', season: 'summer', interior: false },
  jhSchool:         { region: 'jianghaiSchool', cx: -21,  cz: -7,   dist: 44.0, fy: 2.0,  floorY: 0.10, pitch: 0.58, lighting: 'summer_sun',    weather: 'none', season: 'summer', interior: false },
  jhMountain:       { region: 'jianghaiSchool', cx: 24,   cz: 1,    dist: 44.0, fy: 3.0,  floorY: 0.10, pitch: 0.58, lighting: 'summer_sun',    weather: 'none', season: 'summer', interior: false },
  harvardQuad:      { region: 'harvard',        cx: -10,  cz: -3,   dist: 46.0, fy: 3.5,  floorY: 0.10, pitch: 0.56, lighting: 'day',           weather: 'none', season: 'autumn', interior: false },
  harvardVault:     { region:'harvard',cx:15,cz:-12,dist:19,fy:1.6,floorY:.44,pitch:.56,lighting:'indoor_dim',weather:'none',interior:false },
  harvardLab:       { region: 'harvard',        cx: 15,   cz: 10,   dist: 23.0, fy: 1.8,  floorY: 0.44, pitch: 0.56, lighting: 'indoor_dim',    weather: 'none', season: 'autumn', interior: false },
  aspinwallFirm:    { region: 'chicago',        cx: -14,  cz: 0,    dist: 48.0, fy: 7.0,  floorY: 0.10, pitch: 0.48, lighting: 'dusk',          weather: 'none', season: 'autumn', interior: false },
  chicagoHighway:   { region: 'chicago',        cx: -2,   cz: 14,   dist: 36.0, fy: 1.6,  floorY: 0.16, pitch: 0.52, lighting: 'dusk',          weather: 'none', season: 'autumn', interior: false },
  chicagoRestaurant:{ region: 'chicago',        cx: 11,   cz: 5,    dist: 22.0, fy: 4.8,  floorY: 3.74, pitch: 0.58, lighting: 'dusk',          weather: 'none', season: 'autumn', interior: false },
  chicagoAlley:     { region: 'chicago',        cx: 11,   cz: -5,   dist: 24.0, fy: 2.6,  floorY: 0.10, yaw: -1.48, pitch: 0.36, lighting: 'salem_night', weather: 'none', season: 'autumn', interior: false },
  altDarkRoom:      { region: 'jianghaiAlt',    cx: -24,  cz: 21,   dist: 20.0, fy: 1.6,  floorY: 0.32, pitch: 0.56, lighting: 'indoor_dim',    weather: 'none', season: 'autumn', interior: false },
  altSunsetWard:    { region: 'jianghaiAlt',    cx: -22,  cz: -2,   dist: 38.0, fy: 4.0,  floorY: 0.32, pitch: 0.42, lighting: 'dusk',          weather: 'none', season: 'summer', interior: false },
  altApartment:     { region: 'jianghaiAlt',    cx: 24,   cz: -14,  dist: 27.0, fy: 1.6,  floorY: 0.32, pitch: 0.56, lighting: 'indoor_warm',   weather: 'none', season: 'summer', interior: false },
  altIronCorridor:  { region: 'jianghaiAlt',    cx: 30,   cz: 14,   dist: 42.0, fy: 2.4,  floorY: 0.32, pitch: 0.46, lighting: 'yoth_crimson',  weather: 'none', season: 'summer', interior: false },
  sunsetTerrace:    { region: 'kadathSunset',   cx: 0,    cz: -2,   dist: 46.0, fy: 5.5,  floorY: 3.49, yaw: 0.14, pitch: 0.42, lighting: 'dusk', weather: 'none', season: 'summer', interior: false },
  kadathCastle:     { region: 'kadathSunset',   cx: 0,    cz: -18,  dist: 52.0, fy: 11.0, floorY: 3.49, yaw: -0.18, pitch: 0.34, lighting: 'abyss_indigo', weather: 'none', season: 'winter', interior: false },
  sunsetFountain:   { region: 'kadathSunset',   cx: 0,    cz: 12.5, dist: 28.0, fy: 1.8,  floorY: 0.46, yaw: 0.08, pitch: 0.56, lighting: 'yoth_crimson', weather: 'none', season: 'summer', interior: false },
  catStardustBridge:{ region: 'kadathSunset',   cx: 15,   cz: 17,   dist: 34.0, fy: 2.5,  floorY: 0.46, yaw: -0.45, pitch: 0.42, lighting: 'starry_night', weather: 'none', season: 'winter', interior: false },
  mirrorCorridor:   { region: 'jianghaiAlt',    cx: 3,    cz: 33,   dist: 30.0, fy: 1.8,  floorY: 0.24, yaw: 0.16, pitch: 0.48, lighting: 'yoth_crimson', weather: 'none', season: 'summer', interior: false },
  mirrorLibrary:    { region: 'jianghaiAlt',    cx: 22.5, cz: 32,   dist: 25.0, fy: 1.8,  floorY: 0.24, yaw: -0.12, pitch: 0.50, lighting: 'dusk', weather: 'none', season: 'summer', interior: false },
  pineMotelLot:     { region: 'pineMotel',      cx: 0,    cz: 1,    dist: 34.0, fy: 2.2,  floorY: 0.10, yaw: 0.24, pitch: 0.46, lighting: 'salem_night', weather: 'rain', season: 'autumn', interior: false },
  pineMotel204:     { region: 'pineMotel',      cx: -6.2, cz: -7.5, dist: 20.0, fy: 4.5,  floorY: 3.38, yaw: 0.10, pitch: 0.44, lighting: 'indoor_warm', weather: 'rain', season: 'autumn', interior: false },
  pineMotelHall:    { region: 'pineMotel',      cx: 0.2,  cz: -4.2, dist: 23.0, fy: 4.3,  floorY: 3.38, yaw: -0.14, pitch: 0.42, lighting: 'salem_night', weather: 'rain', season: 'autumn', interior: false },
  beihuangSafeHouse:{ region: 'beihuangSafeHouse', cx: 0, cz: -1.0, dist: 26.0, fy: 2.0,  floorY: 0.46, yaw: 0.08, pitch: 0.48, lighting: 'indoor_warm', weather: 'none', season: 'autumn', interior: false },
  arkhamAirfieldFence:{ region: 'arkhamAirfield', cx: 6.2, cz: 10.6, dist: 26.0, fy: 2.0, floorY: 0.25, yaw: -0.10, pitch: 0.36, lighting: 'dusk', weather: 'none', season: 'autumn', interior: false },
  arkhamAirfieldPlane:{ region: 'arkhamAirfield', cx: -4.5, cz: 3.5, dist: 48.0, fy: 3.8, floorY: 0.25, yaw: 0.22, pitch: 0.42, lighting: 'dusk', weather: 'none', season: 'autumn', interior: false },
  wreck:       { region: 'wreck',       cx: 0, cz: 0.5, dist: 23.0, lighting: 'abyss_indigo',      interior: false },
  // —— 炎国 · 江海连续大地图（六月盛夏） ——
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
  room:        { ...ark('dorm', {lighting:'indoor_warm', dist:8.6}), openRoom:true, cx:L['dorm'].x + 0 },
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
  douglasHome:  { region: 'quail', cx: 13.8, cz: 5.8,  dist: 19.5, lighting: 'misty_morning', interior: false },

  // —— 章节停靠点补充锚点（河岸、暗巷、北岸车站与鹌鹑乡警局/公用电话） ——
  busArrival:   { region: 'arkham', cx: L.ryStation.x,        cz: L.ryStation.z + 2.6, dist: 18.0, lighting: 'dusk',          interior: false },
  meetingPlace: { region: 'arkham', cx: L.boathouse.x + 5.4,  cz: L.boathouse.z + 2.0, dist: 15.0, lighting: 'day',           interior: false },
  darkAlley:    { region: 'arkham', cx: L.simpson.x - 0.8,    cz: L.simpson.z + 4.0,  dist: 11.5, lighting: 'rainy_night',   interior: false, pitch: 1.02 },
  snowBank:     ark('boathouse', { lighting: 'winter_night', dist: 16.5 }),
  townPhone:    { region: 'quail',  cx: 2.6,  cz: -1.0,  dist: 11.0, lighting: 'winter_dusk',   interior: false },
  policeDesk:   { region: 'quail',  cx: 8.8,  cz: -2.75, dist: 10.5, lighting: 'misty_morning', interior: false },
};

connectRooms(STOP_ANCHORS,L);

export const firstVolume = {
  id: 'vol1',
  prefix: '1',
  title: '欢迎来到密大',
  chapters: [
    {
      id: '1.1', title: '特殊名额', date: '2025.06.27',
      summary: '“就像荧光石，只有在夜晚的黑暗中，才会露出真正属于它自己的光辉。祝你十八岁生日快乐。”',
      stops: [
        { key: 'fair', label: '高中实验楼 · 报考咨询处', cast: [[scholar, -0.3, 2.2], ['德克斯特', -2.3, 1.5], ['家长', 2.4, 2.3]] },
        { key: 'home', label: '家中', cast: [[scholar, -1.3, 0.24], ['邵父', 0.08, 0.58], ['邵母', 1.17, 0.1]] },
      ],
    },
    {
      id: '1.2', title: '越过太平洋', date: '2025.08.24–08.25',
      summary: '万米高空的雷云深处，有什么睁开了眼。信封里的墨迹尚未苏醒，班车已沿着密斯卡托尼克河驶入秋雾。',
      stops: [
        { key: 'flight', label: '太平洋 · 机舱', cast: [[scholar, 0.35, 0.23], ['空乘', -0.67, 0.18]] },
        { key: 'newYork', label: '纽约 · 机场', cast: [[scholar, 0.04, 2.2]] },
        { key: 'providence', label: '普罗维登斯 · 车站', cast: [[scholar, -0.7, 0.3]] },
        { key: 'busArrival', label: '阿卡姆 · 巴士站', cast: [[scholar, -1.34, 0.4], ['白发男生', 0.21, -0.19], ['金发女生', 1.14, 0.18]] },
      ],
    },
    {
      id: '1.3', title: '旧印', date: '2025.08.25',
      summary: '“恶物不可侵。”推荐信上的字母像活物般游动重组——他终于读清了那位引荐人真正的署名。',
      stops: [{ key: 'meetingPlace', label: '密斯卡托尼克河畔', cast: [[scholar, -0.85, 0.3], [mentor, 0.77, 0.15]] }],
    },
    {
      id: '1.4', title: '入学测试', date: '2025.08.26',
      summary: '礼貌周全的教务管理员在档案馆内融化为漆黑的潮水。唯有胸口发烫的青铜星纹，替他守住了最后一道门。',
      stops: [{ key: 'archive', label: '档案馆', cast: [[scholar, -0.66, 0.47], ['史都华', 0.89, -1.18], [mentor, 1.2, 0.26]] }],
    },
    {
      id: '1.5', title: '调查员之路', date: '2025.08.26',
      summary: '一瓶原初之水，一次圣玛丽医院的问诊，还有奥恩图书馆深处沉甸甸的禁书目录。真正的课程尚未开讲。',
      stops: [
        { key: 'checkup', label: '圣玛丽医院 · 顶层诊室', cast: [[scholar, -1.23, 0.57], [mentor, -0.46, -0.07], ['卡特', 0.9, -0.14]] },
        { key: 'library', label: '奥恩图书馆', cast: [[scholar, -1.19, 0.28], [mentor, 1.17, 0.13], ['阿米蒂奇', 0.23, -0.76]] },
      ],
    },
    {
      id: '1.6', title: '我的室友', date: '2025.08.27',
      summary: '吉他、淡淡香气，与皮肤光洁得过分的新室友。当夜深人静，书桌上那本《怪物之锤》自己翻开了书页。',
      stops: [
        { key: 'room', label: '密大 · 男生寝室', cast: [[scholar, -0.34, 0.14], [friend, 1.35, 0.24]] },
        { key: 'room', label: '密大 · 男生寝室', cast: [[scholar, -0.27, 0.09], [friend, 1.58, -0.06, 'slumped']] },
        { key: 'room', label: '密大 · 男生寝室', cast: [[scholar, -0.4, 0.85, 'fallen'], [friend, 0, 0, 'resting']] }
      ],
    },
    {
      id: '1.7', title: '夜行', date: '2025.08.28',
      summary: '阳光下的哈尔西广场笑语晏晏；可午夜钟声敲响后，无法抑制的饥饿驱使着某个影子走向无人的图书馆。',
      stops: [
        { key: 'square', label: '哈尔西广场', cast: [[scholar, -0.8, 2.4], [friend, -2.5, 1.8], ['艾伦', 2.0, 1.9]] },
        { key: 'librarySteps', label: '奥恩图书馆门前', cast: [[scholar, -1.2, 0], ['巡逻犬', 0.34, 0.06, 'downDog'], ['人影', 1.63, -0.1]] },
      ],
    },
    {
      id: '1.8', title: '神力测试', date: '2025.09.01',
      summary: '穿过形而上学院楼幽暗的地下隧道，手掌按上冰冷石板——不属于此世的回响，在签文上落下了墨痕。',
      stops: [{ key: 'tunnel', label: '地下教室', cast: [[scholar, -1.26, 0.12], [friend, -0.42, 0.12], [grace, 0.47, 0.12], ['皮洛森教授', -0.41, -0.7]] }],
    },
    {
      id: '1.9', title: '室友的秘密', date: '2025.09.01–09.02',
      summary: '有些坦白发生在熄灯后的寝室，有些真相藏在皮克曼泛黄的画册背面——人类与非人的界线，原比想象更近。',
      stops: [
        { key: 'tunnel', label: '形而上学院楼 · 地下教室', cast: [[scholar, -1.26, 0.12], [friend, -0.42, 0.12], [grace, 0.47, 0.12], ['皮洛森教授', -0.41, -0.7]] },
        { key: 'room', label: '密大 · 男生寝室', cast: [[scholar, -0.6, 1.7], [friend, 1.4, 1.5]] },
        { key: 'stacks', label: '阅览室', cast: [[scholar, -0.52, -0.65], [grace, 1.14, 0.19]] },
      ],
    },
    {
      id: '1.10', title: '借来的时间', date: '2025.09.03',
      summary: '林荫道上落叶轻响，冷静的短发少女平静道出跨越千万年的借宿——而远方，熟悉的嘲弄笑声再度响起。',
      stops: [
        { key: 'librarySteps', label: '奥恩图书馆 · 阅览室外', cast: [[scholar, -0.68, 0.17], [grace, 0.63, 0.03]] },
        { key: 'librarySteps', label: '奥恩图书馆 · 草坪旁', cast: [[scholar, -0.76, 1.37, 'fallen']] },
      ],
    },
    {
      id: '1.11', title: '魔力考核', date: '2025.09.12',
      summary: '天文楼顶层的落地窗俯瞰着整座密大。水晶、萤石、辰砂与玉排成一列，威尔女士的目光从未松懈。',
      stops: [{ key: 'observatory', label: '天文楼 · 圆形教室', cast: [[scholar, -0.35, 0.71], [friend, -1.45, 0.71], ['威尔女士', -0.4, -0.79]] }],
    },
    {
      id: '1.12', title: '寻龙法', date: '2025.09.13',
      summary: '理学楼黑板上的超维几何尚未消化，手里的物神之笔便已在秋林边缘微微发烫，指向地脉深处。',
      stops: [
        { key: 'science', label: '理学楼教室', cast: [[scholar, -0.9, 0.09], [grace, -1.83, 0.08], ['吉尔曼', 1.58, -0.65]] },
        { key: 'practice', label: '林间空地', cast: [[scholar, -1.54, 0.12], [friend, -0.48, 0.21], ['威尔女士', 1.16, 0.03], [seer, 2.24, 0.15], ['爱丽丝', -2.58, 0.15]] },
      ],
    },
    {
      id: '1.13', title: '林中警告', date: '2025.10.28',
      summary: '“你身上有奈亚留下的力量……最好不要离开密大的校区。”十月末的寒风里，中期考核的简讯悄然抵达。',
      stops: [
        { key: 'forest', label: '密林深处', cast: [[scholar, -0.81, 0.06], [seer, 0.61, 0.14]] },
        { key: 'practice', label: '密大 · 林缘空地', cast: [[scholar, -1.02, 0.1], ['威尔女士', -0.06, 0.81], [seer, 1.24, 0.07], ['安妮', 2.04, 0.36]] },
        { key: 'tunnel', label: '形而上学院楼 · 地下教室', cast: [[scholar, -0.53, 0.39]] },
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
        { key: 'faculty', label: '地质学系办公室', cast: [[scholar, -0.4, 0.26], [mentor, 0.97, -1.21], [CHARACTERS.armitage.name.split(/[.·]/)[0], 1.48, 0.26]] },
        { key: 'testHall', label: '中期考核礼堂', cast: [[scholar, -1.32, 0.22], [friend, -0.39, 0.24], [grace, 0.56, 0.19], [CHARACTERS.walters.name.split(/[.·]/)[0], -0.52, -0.65]] }
      ],
    },
    {
      id: '2.2', title: '辛普森公寓', date: '2025.10.30',
      summary: '三人在图书馆分工，邵杨和格蕾同行。',
      stops: [
        { key: 'readingDesk', label: '图书馆自习室', cast: [[scholar, -1.09, 0.12], [grace, 1.12, 0.1], [friend, 0.1, 0.94]] },
        { key: 'apartmentDoor', label: '辛普森公寓 · 门前', cast: [[scholar, -0.93, 0.11], [grace, 0.16, 0.03], [DIALOGUE_PORTRAITS.duraji.name, 1.16, -0.31]] },
        { key: 'simpson', label: '辛普森公寓 · 出租屋', cast: [[scholar, -0.62, 0.39], [grace, 0.4, -0.54]] }
      ],
    },
    {
      id: '2.3', title: '隔壁房客', date: '2025.10.30',
      summary: '挨家敲门，走访隔壁的母女和一楼的房东。',
      stops: [
        { key: 'neighbor', label: '邻居家', cast: [[scholar, -1.53, 0.6], [grace, -0.39, 0.94], [DIALOGUE_PORTRAITS.mona.name, 0.58, 0.14], [DIALOGUE_PORTRAITS.lucia.name, 1.52, 0.62]] },
        { key: 'apartmentDoor', label: '辛普森公寓 · 门前', cast: [[scholar, -0.78, 0.09], [grace, 0.37, 0.11]] }
      ],
    },
    {
      id: '2.4', title: '暗巷追踪', date: '2025.10.30–10.31',
      summary: '跟踪者绕进巷子，调查在此中断。',
      stops: [
        { key: 'darkAlley', label: '南区暗巷', cast: [[scholar, -1.72, 0.23], [grace, -0.57, 0.14], [DIALOGUE_PORTRAITS.stalker.name, 0.59, 0.07, 'fallen']] },
        { key: 'ward', label: '圣玛丽医院 · 病房', cast: [[scholar, 0, 0, 'resting'], [friend, -0.29, 0.21]] }
      ],
    },
    {
      id: '2.5', title: '北区地下酒吧', date: '2025.11.01',
      summary: '查理与邵杨循着制服的线索去了北区。',
      stops: [
        { key: 'ward', label: '圣玛丽医院 · 病房', cast: [[scholar, 0, 0, 'resting'], [grace, -0.28, -0.35], [friend, 0.54, 0.73]] },
        { key: 'cityCorner', label: '阿卡姆北区 · 街角', cast: [[scholar, -0.76, 0.04], [friend, 0.54, 0.11]] },
        { key: 'speakeasy', label: '地下酒吧', cast: [[scholar, -0.81, 0.59], [friend, 0.66, 0.62], [CHARACTERS.hills.name.split(/[.·]/)[0], 0.16, -1.05]] }
      ],
    },
    {
      id: '2.6', title: '无声的支配', date: '2025.11.02',
      summary: '同伴在病房交谈，邵杨随后独自向委托负责人汇报。',
      stops: [
        { key: 'ward', label: '圣玛丽医院 · 病房', cast: [[scholar, 0, 0], [grace, 0, 0, 'resting']] },
        { key: 'office', label: '地质学系 · 办公室', cast: [[scholar, -0.42, 0.28], [CHARACTERS.walters.name.split(/[.·]/)[0], 0.82, -1.21]] }
      ],
    },
    {
      id: '2.interlude', title: '幕间 · 往来邮件', date: '2025.10.12–10.14',
      summary: '安提供材料，邵杨整理日志。丹对调查的记录由此展开。',
      stops: [
        { key: 'archive', label: '档案馆', cast: [[scholar, -0.08, 0.12]] },
        { key: 'simpson', label: '辛普森公寓 · 出租屋', cast: [[dan, -0.71, 0.19]] }
      ],
    },
    {
      id: '2.7', title: '鹌鹑乡之雾', date: '2025.11.04–11.05',
      summary: '从报社到警局，查阅道格拉斯家旧案。',
      stops: [
        { key: 'newsroom', label: '小报编辑部', cast: [[scholar, -0.67, 0.24], [DIALOGUE_PORTRAITS.editor.name, 0.9, -1.21]] },
        { key: 'policeDesk', label: '阿卡姆警局', cast: [[scholar, -0.27, 0.24]] },
        { key: 'office', label: '地质学系 · 办公室', cast: [[scholar, -0.65, 0.32], [CHARACTERS.walters.name.split(/[.·]/)[0], 0.98, -1.28]] },
        { key: 'ward', label: '圣玛丽医院 · 病房', cast: [[scholar, -0.29, -0.19], [friend, 0.91, 0.32], [grace, 0, 0, 'resting']] },
        { key: 'quailTown', label: '鹌鹑乡 · 镇街', lighting: 'misty_morning', weather: 'snow_fog', season: 'winter', cast: [[scholar, 0.00, 1.61]] }
      ],
    },
    {
      id: '2.8', title: '猎犬的阴影', date: '2025.11.05',
      summary: '邵杨拜访探长。与此同时，查理接到一通电话。',
      stops: [
        { key: 'douglasHome', label: '鹌鹑乡 · 探长宅', lighting: 'winter_day', weather: 'snow', cast: [[scholar, -0.83, 0.21], [CHARACTERS.douglas.name.split(/[.·]/)[0], 0.31, 0.44]] },
        { key: 'hospitalSteps', label: '圣玛丽医院 · 门前', cast: [[friend, 0.32, 0.11]] },
        { key: 'streetDoor', label: '酒吧门外', cast: [[friend, -0.51, 1.61], [CHARACTERS.hills.name.split(/[.·]/)[0], 1.06, 2.13]] },
        { key: 'lobby', label: '旧卡特公馆 · 门厅', lighting: 'rainy_night', weather: 'rain', cast: [[friend, -0.23, -0.11], [dan, 0.61, 0.05]] },
        { key: 'ryStation', label: '阿卡姆 · 火车站', lighting: 'winter_dusk', weather: 'snow', cast: [[scholar, 0.28, 1.42]] }
      ],
    },
    {
      id: '2.9', title: '公馆重逢', date: '2025.11.05',
      summary: '公用电话、返程与门侧的讯息。两组人分别追向公馆。',
      stops: [
        { key: 'townPhone', label: '阿卡姆 · 公用电话亭', lighting: 'winter_dusk', weather: 'snow', cast: [[scholar, 0.24, 0.14]] },
        { key: 'lane', label: '旧卡特公馆 · 侧门', lighting: 'rainy_night', weather: 'rain', cast: [[scholar, -1.34, 0.18]] },
        { key: 'hospitalSteps', label: '圣玛丽医院 · 门外', cast: [[grace, 0.58, 0.12, 'crutch']] },
        { key: 'lobby', label: '旧卡特公馆 · 门厅', cast: [[scholar, -1.74, -0.3, 'bound'], [friend, 1.69, -0.27, 'bound'], [dan, 0.15, 1]] }
      ],
    },
    {
      id: '2.10', title: '破门而入', date: '2025.11.05',
      summary: '门厅与侧廊之间，四个人在寻找破局的机会。',
      stops: [
        { key: 'lobby', label: '旧卡特公馆 · 门厅', cast: [[scholar, -1.74, -0.3, 'bound'], [friend, 1.69, -0.27, 'bound'], [dan, 0.74, 0.64], [grace, -0.68, 1.18]] },
        { key: 'rubble', label: '旧卡特公馆 · 大厅', cast: [[scholar, -1.36, 0.41], [friend, 0.49, -0.69], [grace, -0.47, -0.61], [dan, 0.82, 0.99, 'fallen']] }
      ],
    },
    {
      id: '2.11', title: '折角倒数', date: '2025.11.05',
      summary: '白雾从墙角涌出。邵杨在追逐中默数间隔。',
      stops: [
        { key: 'rubble', label: '旧卡特公馆 · 大厅', cast: [[scholar, -1.89, 0.16], [friend, -1.48, 1.02, 'fallen'], [grace, 0.82, 1.07, 'fallen'], ['猎犬', -0.03, -0.57, 'hound']] },
        { key: 'sidePassage', label: '旧卡特公馆 · 侧廊', cast: [[scholar, -1.85, 0.32, 'fallen']] }
      ],
    },
    {
      id: '2.12', title: '天圣几何', date: '2025.11.05',
      summary: '手机照亮了被石膏封住转角的密室。那里留下了一道未完成的难题。',
      stops: [
        { key: 'sidePassage', label: '旧卡特公馆 · 侧廊', cast: [[scholar, -1.32, 0.32], ['猎犬', 0.76, -0.17, 'hound']] },
        { key: 'carter', label: '旧卡特公馆 · 储藏间', cast: [[scholar, 0.07, 0.06]] }
      ],
    },
    {
      id: '2.13', title: '守秘人', date: '2025.11.06',
      summary: '病房门外响起了敲门声，两位学姐带来了考核的另一面。',
      stops: [
        { key: 'ward', label: '圣玛丽医院 · 病房', cast: [[scholar, 0, 0, 'resting'], [friend, -0.37, -0.34], [grace, 0.49, 0.78]] },
        { key: 'ward', label: '圣玛丽医院 · 病房', cast: [[scholar, 0, 0, 'resting'], [friend, -0.4, -0.72], [grace, -0.28, 0.6], [ann, 0.69, -0.29], [CHARACTERS.joe.name.split(/[.·]/)[0], 1.38, 0.83]] }
      ],
    },
    {
      id: '2.14', title: '空无残留', date: '2025.11.06–11.12',
      summary: '复查结束，邵杨和约书亚在回病房的路上迷了路。',
      stops: [
        { key: 'ward', label: '圣玛丽医院 · 病房', cast: [[scholar, -0.31, -0.23], [friend, 0.36, 0.83], [grace, 1.17, 0.1, 'crutch']] },
        { key: 'checkup', label: '圣玛丽医院 · 顶层诊室', cast: [[scholar, -1.19, 0.52], [mentor, -0.32, 0.15], [CHARACTERS.carter.name.split(/[.·]/)[0], 0.66, 0.75], [seer, 1.6, 0.02]] },
        { key: 'quietHall', label: '圣玛丽医院 · 特护区', cast: [[scholar, -0.78, 0.69, 'fallen'], [seer, -0.8, -0.4], ['简森', 0.41, 0.7], ['护士', 1.42, 0.19]] }
      ],
    },
    {
      id: '2.15', title: '赛船之夜', date: '2025.11.19',
      summary: '三人先在图书阅览室碰头。到了晚上，他们按约来到河畔。',
      stops: [
        { key: 'stacks', label: '图书阅览室', cast: [[scholar, -1.23, 0.14], [friend, 0.01, 0.87], [grace, 1.2, 0.14]] },
        { key: 'restaurant', label: '赛船餐厅', cast: [[scholar, -0.91, 0.89], [friend, 0.99, 0.96], [grace, -0.89, -0.75], [dan, 0.86, -0.76]] },
        { key: 'snowBank', label: '赛船餐厅外 · 河岸', lighting: 'winter_night', weather: 'snow', cast: [[scholar, -1.06, 1.80], [dan, 0.51, 2.32]] }
      ],
    },
    {
      id: '2.16', title: '棋局未终', date: '2025.11.19',
      summary: '河边的对谈、走访记录，以及等在不远处的伙伴。',
      stops: [
        { key: 'snowBank', label: '赛船餐厅外 · 河岸', lighting: 'winter_night', weather: 'snow', cast: [[scholar, -0.79, 1.61], [dan, 0.79, 2.13]] },
        { key: 'douglasHome', label: '鹌鹑乡 · 探长宅', lighting: 'winter_day', weather: 'snow', cast: [[scholar, -0.83, 0.21], [CHARACTERS.douglas.name.split(/[.·]/)[0], 0.31, 0.44]] },
        { key: 'snowBank', label: '赛船餐厅外 · 河岸', lighting: 'winter_night', weather: 'snow', cast: [[scholar, -1.57, 1.42], [friend, 0.00, 1.94], [grace, 1.57, 1.42]] }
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
        { key: 'winterCampus', label: '密斯卡托尼克大学 · 校园', cast: [[scholar, -1.789, 2.189], [friend, 0.750, 2.200], [grace, 1.292, 1.490]] },
        { key: 'winterGarden', label: '密大西校区 · 花园咖啡', cast: [[scholar, -0.9, 1.6], [ann, 0.9, 2.0]] },
        { key: 'pickmanManor', label: '阿卡姆 · 老宅外庭', cast: [[scholar, -1.678, 1.622], [friend, -1.433, 4.533]] },
        { key: 'pickmanParlor', label: '阿卡姆 · 老宅会客室', cast: [[scholar, -0.4, 1.6]] },
      ],
    },
    {
      id: '3.2', title: '宾格镇与土丘', date: '2025.12.23',
      summary: '奈亚拉托提普的推荐信化作奇异折刀；安·雅布引着邵杨穿过俄克拉荷马州西侧土丘，踏入蓝光充盈的昆扬入口。',
      stops: [
        { key: 'winterDorm', label: '密大 · 男生宿舍', cast: [[scholar, -0.778, 1.022]] },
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
        { key: 'nkaiTemple', label: '恩凯玄武岩神庙', cast: [[scholar, -0.800, 2.350], ['让', 1.210, 2.608]] },
      ],
    },
    {
      id: '3.7', title: '撒托斗兽', date: '2025.12.27',
      summary: '邵杨失忆苏醒回到撒托最高议会，却在斗兽场铁盔掀落一瞬，认出了被降为伊莫比合的让·雅布。',
      stops: [
        { key: 'tsathArena', label: '撒托斗兽场', cast: [[scholar, -1.5, 1.8], ['让', 0.1, 2.2], [ann, 1.7, 1.7]] },
        { key: 'jianghaiStation', label: '江海 · 火车站', cast: [['李华', -0.9, 2.1], ['林娴', 1.0, 1.9]] },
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
        { key: 'jianghaiStreet', label: '江海 · 老街', cast: [[scholar, -1.4, 2.0], ['闫良', 0.2, 2.3], ['李华', 0.633, 3.067]] },
      ],
    },
    {
      id: '3.interlude40', title: '间章 · 失踪档案', date: '2025.12.30–2026.01.07',
      summary: '四份残缺的回收记录与雨夜艺术馆午夜监控，拼凑出闫良坠入兰·提戈斯深渊的完整经过。',
      stops: [
        { key: 'jianghaiGallery', label: '江海 · 艺术馆', cast: [['闫良', 0.0, 2.2]] },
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
        { key: 'galleryHall', label: '江海艺术馆 · 时间展厅', cast: [[scholar, -1.0, 1.8], ['闫良', 1.1, 2.0]] },
      ],
    },
    {
      id: '3.12', title: '时停回环', date: '2026.01.08',
      summary: '座钟指针凝滞于零点，邵杨隔着符箓封门倾听挚友自 1 月 3 日起反复循环、献祭过去自我的骇人真相。',
      stops: [
        { key: 'galleryHall', label: '江海艺术馆 · 时间展厅', cast: [[scholar, -1.1, 1.8], ['闫良', 1.0, 1.9]] },
      ],
    },
    {
      id: '3.13', title: '拨动破晓', date: '2026.01.08',
      summary: '逆时针拧动座钟发条推动时间流逝；破晓钟声敲响之际，神秘银黑液态金属突袭掳走挚友，李华破门驰援。',
      stops: [
        { key: 'galleryHall', label: '江海艺术馆 · 时间展厅', cast: [[scholar, -1.6, 1.8], ['闫良', 0.0, 2.1], ['李华', 2.150, 1.700]] },
        { key: 'jianghaiGallery', label: '江海 · 艺术馆外', lighting: 'dusk', weather: 'none', cast: [[scholar, -1.0, 2.2], ['李华', 1.0, 2.0]] },
      ],
    },
    {
      id: '3.14', title: '深夜群星', date: '2026.01.22',
      summary: '住院两周后的江海医院晴夜天台，李华的复盘与精神分析让邵杨在深夜群星下重拾调查员前行的决意。',
      stops: [
        { key: 'jianghaiHospital', label: '江海医院 · 病房', lighting: 'winter_day', weather: 'snow', cast: [[scholar, -0.9, 2.0], ['李华', 1.0, 2.2]] },
        { key: 'jianghaiRooftop', label: '江海医院 · 天台', lighting: 'starry_night', weather: 'none', cast: [[scholar, -0.8, 0.8], ['李华', 1.1, 0.8]] },
      ],
    },
  ],
};

export const fourthVolume = {
  id: 'vol4',
  prefix: '4',
  title: '他来自白垩纪',
  chapters: [
    {
      id: '4.1', title: '返校与交换', date: '2026.02.28',
      summary: '经塞勒姆返校的出租车窗外掠过白色石块。档案馆里，史都华抛出一纸令人难以置信的交换生邀请——目的地是一亿年前的白垩纪。',
      stops: [
        { key: 'winterCampus', label: '密斯卡托尼克大学 · 校园', lighting: 'day', season: 'spring', weather: 'none', cast: [[scholar, -0.579, 3.216], [friend, 0.8, 2.0], [grace, 1.711, 1.411]] },
        { key: 'ward', label: '圣玛丽医院 · 病房', cast: [[scholar, -0.5, 0.4], [ann, 0.9, -0.2], [dan, 1.5, 0.6]] },
        { key: 'archive', label: '密大 · 档案馆', cast: [[scholar, -0.7, 0.4], [mentor, 0.6, 0.2], ['史都华', 1.4, -0.4]] },
      ],
    },
    {
      id: '4.2', title: '纳克特的邀请', date: '2026.03.01',
      summary: '戴尔在夜色车中吐露担忧，花园咖啡里的讨论却难以打消疑虑；直到街角撞见约书亚，一幅名为《邵杨在纳克特》的预言画悄然展开。',
      stops: [
        { key: 'winterCampus', label: '密斯卡托尼克大学 · 校园', lighting: 'night', season: 'spring', weather: 'none', cast: [[scholar, -0.800, 3.100], [mentor, 1.0, 1.8]] },
        { key: 'winterGarden', label: '密大西校区 · 花园咖啡', lighting: 'day', season: 'spring', weather: 'none', cast: [[scholar, -1.1, 2.1], [friend, 0.5, 1.9], [grace, 1.9, 1.8]] },
        { key: 'winterCampus', label: '密大 · 街角', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[scholar, 0.400, 2.000], [seer, 1.450, 1.900]] },
      ],
    },
    {
      id: '4.3', title: '邵杨在纳克特', date: '2026.03.03',
      summary: '约书亚的启示将白垩纪与五朔节强行系于一线；邵杨赶赴圣玛丽医院窗下与简森对视传心，窥见七年前皮克曼街的教团秘辛。随后加密记忆，在自习室郑重托付两位同伴。',
      stops: [
        { key: 'winterCampus', label: '密大 · 街角', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[scholar, -0.800, 3.100], [seer, 0.9, 1.9]] },
        { key: 'clinic', label: '圣玛丽医院 · 病房窗下', lighting: 'day', season: 'spring', weather: 'none', cast: [[scholar, -0.9, 3.4], ['简森', 0.8, 0.2]] },
        { key: 'witchHouse', label: '皮克曼街东197号', lighting: 'night', season: 'spring', weather: 'none', cast: [['简森', -0.7, 2.5], ['小维', 0.9, 2.5]] },
        { key: 'winterDorm', label: '密大 · 男生宿舍', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[scholar, -0.7, 1.6], [friend, 0.9, 1.6]] },
        { key: 'library', label: '奥恩图书馆 · 自习室', cast: [[scholar, -0.9, 0.3], [friend, 1.150, 0.200], [grace, 2.150, 0.100]] },
      ],
    },
    {
      id: '4.4', title: '初醒白垩纪', date: '白垩纪 · 约一亿年前',
      summary: '意识坠入亿万年前的宏伟巨城。砂岩穹顶与黑色玄武岩高塔刺破苍穹，宽广的视野提醒着邵杨：此刻的他已身处伊斯之躯。',
      stops: [
        { key: 'cretaceous', label: '白垩纪 · 纳克特城', cast: [[scholar, -0.961, 2.739, 'yith'], ['伊斯1096', 1.489, 2.089, 'yith']] },
        { key: 'yithChamber', label: '纳克特 · 精神交换仪室', cast: [[scholar, -0.5, 1.8, 'yith'], ['伊斯1096', 1.0, 1.6, 'yith']] },
        { key: 'winterDorm', label: '密大 · 男生宿舍', lighting: 'night', season: 'spring', weather: 'none', cast: [['“伊斯1219”', -0.778, 1.022]] },
      ],
    },
    {
      id: '4.5', title: '大图书馆', date: '白垩纪 · 约一亿年前',
      summary: '落日与白雾漫过苏铁与巨蕨，圆锥体的学者们穿梭于宏阔的档案殿堂；而在时间的另一端，某种陌生的记录正在悄然启封。',
      stops: [{ key: 'cretaceous', label: '纳克特大图书馆', cast: [[scholar, -0.490, 2.308, 'yith'], ['伊斯1096', 1.489, 1.989, 'yith']] }],
    },
    {
      id: '4.interlude51', title: '幕间 · 连接记录', date: '████.██.██',
      summary: '“已与伊斯 1219 成功建立连接。”数据在跨越亿万年的静默中流转，留下数段冷峻而诡谲的观测日志。',
      stops: [{ key: 'yithChamber', label: '纳克特 · 精神交换仪室', cast: [['“伊斯1219”', 0.0, 1.8, 'yith']] }],
    },
    {
      id: '4.6', title: '南极与冈瓦纳', date: '白垩纪 · 约一亿年前',
      summary: '一亿年前的澳洲尚与南极相连。在古老的季风与史前丛林之间，邵杨与编号 1925 的伊斯学者展开了跨物种的日常同行。',
      stops: [{ key: 'gondwana', label: '冈瓦纳古陆 · 科考湖畔', cast: [[scholar, -4.4, 0.4, 'yith'], ['伊斯1925', -2.6, 0.4, 'yith']] }],
    },
    {
      id: '4.7', title: '飞天水螅', date: '白垩纪 · 约一亿年前',
      summary: '理应早已覆灭的宿敌骤然破土而出——无形的风啸与半隐的肉质触肢封锁了地底回廊。',
      stops: [{ key: 'pnakotusTower', label: '黑色无窗塔 · 地下裂隙', cast: [[scholar, 0.2, 6.2, 'yith'], ['伊斯1925', 1.8, 6.2, 'yith']] }],
    },
    {
      id: '4.8', title: '电击炮', date: '白垩纪 · 约一亿年前',
      summary: '形如老式相机的电击炮撕裂昏暗。在理性文明与远古梦魇的碰撞中，邵杨第一次真正触摸到了伊斯武器的边界。',
      stops: [{ key: 'gondwana', label: '冈瓦纳古陆 · 湖畔', cast: [[scholar, -4.4, 0.4, 'yith'], ['伊斯1925', -2.6, 0.4, 'yith']] }],
    },
    {
      id: '4.9', title: '理性之族', date: '白垩纪 · 约一亿年前',
      summary: '征服了时间、摒弃了匮乏的种族，为何仍在黑暗中保持戒备？关于知识、记忆与文明命运的答案藏在高塔档案之间。',
      stops: [{ key: 'cretaceous', label: '纳克特城 · 档案塔', cast: [[scholar, -0.961, 2.739, 'yith'], ['伊斯1925', 1.389, 2.089, 'yith']] }],
    },
    {
      id: '4.10', title: '城中审讯', date: '白垩纪 · 约一亿年前',
      summary: '卫兵的目光汇向这位与众不同的交换者。每一次看似平静的问询，都在试探着记忆加密背后的隐秘。',
      stops: [{ key: 'cretaceous', label: '纳克特 · 议事高塔', cast: [[scholar, -0.600, 2.350, 'yith'], ['伊斯1096', 1.489, 2.089, 'yith']] }],
    },
    {
      id: '4.11', title: '双线通信', date: '2026.03.07–03.20',
      summary: '白垩纪与二十一世纪的消息在时间缝隙中交错，内应的阴影与五朔节的倒计时同时逼近。',
      stops: [{ key: 'cretaceous', label: '纳克特城', cast: [[scholar, -0.600, 2.350, 'yith'], [friend, 1.389, 1.989], [grace, 2.608, 2.010]] }],
    },
    {
      id: '4.interlude58', title: '幕间 · 简森档案', date: '2026.03',
      summary: '来自简森·德雷克的实习录音档案，意外披露了吉尔曼、古老者与凯夏·梅森之间错综的旧痕。',
      stops: [
        { key: 'archive', label: '密大 · 档案馆', cast: [['简森', 0.0, 0.3]] },
        { key: 'witchHouse', label: '阿卡姆市区 · 魔女之屋旧址', cast: [['简森', -0.4, 2.0]] },
      ],
    },
    {
      id: '4.12', title: '阿卡姆暗查', date: '2026.03.13–03.17',
      summary: '宝石红光芒散去后，查理与格蕾在阿卡姆循着超维几何与魔女旧案的线索，一步步逼近潜伏的真相。',
      stops: [
        { key: 'winterCampus', label: '密斯卡托尼克大学 · 校园', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[friend, -0.900, 3.100], [grace, 0.9, 1.9]] },
        { key: 'witchHouse', label: '市区 · 魔女之屋', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[friend, -1.0, 2.6], [grace, 0.9, 2.6]] },
        { key: 'witchHouseInterior', label: '吉尔曼阁楼 · 非欧夹角', cast: [[friend, -0.9, 1.2], [grace, 1.0, 1.2]] },
      ],
    },
    {
      id: '4.13', title: '古老者', date: '白垩纪 · 约一亿年前',
      summary: '穿越乳白色浓雾边界，古老者星形高塔与修格斯低吟矗立在南极极地的阴翳苍穹下。',
      stops: [
        { key: 'elderCity', label: '南极 · 古老者之城', cast: [['“伊斯1219”', -2.042, 6.867, 'yith'], ['古老者', 1.200, 6.700]] },
        { key: 'yithChamber', label: '纳克特 · 精神交换室', cast: [['伊斯1096', -0.8, 1.8, 'yith'], ['“伊斯1219”', 0.9, 1.7, 'yith']] },
      ],
    },
    {
      id: '4.14', title: '教团内应', date: '2026.03.07',
      summary: '密大内部的暗流终于浮出水面——草甸山的名字再次成为所有异常交汇的原点。',
      stops: [{ key: 'library', label: '奥恩图书馆', cast: [[scholar, -0.8, 0.3], [friend, 1.050, 0.200], [grace, 1.6, 0.2]] }],
    },
    {
      id: '4.15', title: '三月二十日', date: '2026.03.20',
      summary: '时间线在此刻再次收束，凯夏与塞勒姆的旧日回声跨越数百年，将众人推向失控的漩涡。',
      stops: [{ key: 'cretaceous', label: '纳克特城', cast: [['“伊斯1219”', -0.511, 2.189, 'yith'], [friend, 1.716, 2.021], [grace, 2.408, 2.010]] }],
    },
    {
      id: '4.16', title: '束缚与审讯', date: '1692',
      summary: '清醒时麻绳反缚，昏黄的火光映照出十七世纪塞勒姆石牢，隔墙传来怯生生的少女低语。',
      stops: [
        { key: 'salemPrison', label: '塞勒姆 · 石牢', cast: [[friend, -1.2, 1.6], ['小柯顿·马瑟', 0.350, 1.600], ['凯夏·梅森', 2.4, 1.4]] },
        { key: 'salem', label: '塞勒姆 · 密林', cast: [[friend, -0.6, 1.8]] },
      ],
    },
    {
      id: '4.17', title: '睡眠与梦痕', date: '2026.03.10–03.11',
      summary: '人类的躯体终究需要沉眠。而在梦与清醒的缝隙间，另一个时代的意识正小心翼翼地观察着这个世界。',
      stops: [{ key: 'winterDorm', label: '密大 · 男生宿舍', lighting: 'night', season: 'spring', weather: 'none', cast: [['“伊斯1219”', -1.178, 1.022]] }],
    },
    {
      id: '4.18', title: '江海与暗流', date: '2026.03.12–04.10',
      summary: '江海办公桌上的档案越堆越高，草甸山的异常也在春意渐浓时逼近临界点；通讯室里，格蕾发现了一个不该存在的记录。',
      stops: [
        { key: 'jianghaiStreet', label: '炎国 · 江海街道', lighting: 'night', season: 'spring', weather: 'none', cast: [['李华', -0.9, 2.0], ['林娴', 0.611, 2.289]] },
        { key: 'meadowHill', label: '草甸山', lighting: 'dusk', season: 'spring', weather: 'none', cast: [['“伊斯1219”', -0.8, 2.0], ['艾莉', 0.8, 1.9]] },
      ],
    },
    {
      id: '4.19', title: '对质与揭露', date: '2026.04.10',
      summary: '“把电击炮卸了吧。”停滞块之内的茶叙表面平静，两位来自不同时间的观测者正将彼此的秘密逐一掀开。',
      stops: [{ key: 'winterDorm', label: '密大 · 男生宿舍', lighting: 'day', season: 'spring', weather: 'none', cast: [['“伊斯1219”', -1.578, 1.022], [grace, 0.022, 1.022]] }],
    },
    {
      id: '4.20', title: '五朔节篝火', date: '2026.04.30',
      summary: '荧光手环与篝火照亮草甸山谷。午夜的吟唱落幕时，真正的异变自白石地层之下骤然破土而出。',
      stops: [{ key: 'meadowBonfire', label: '草甸山 · 篝火坪', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', -3.0, 4.2], ['艾莉', -1.2, 4.2]] }],
    },
    {
      id: '4.21', title: '恐怖猎手', date: '2026.04.30',
      summary: '恐怖猎手撕裂光罩上方的夜空。在人群慌乱撤离之际，一枚银铃与改装无人机挡在了黑影与林地之间。',
      stops: [{ key: 'meadowHill', label: '草甸山 · 山谷防线', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', -2.0, 5.2], [seer, 0.2, 5.2]] }],
    },
    {
      id: '4.22', title: '对峙詹金', date: '2026.04.30',
      summary: '展览馆与草甸山同时亮起不祥的讯号——所有的伏笔、预言与潜伏的旧敌，都将在五朔节迎来决算。',
      stops: [
        { key: 'exhibitionHall', label: '密大 · 展览馆', cast: [[grace, -0.9, 1.8], [dan, 0.9, 1.8]] },
        { key: 'meadowHill', label: '草甸山 · 赤印白石祭坛', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', -1.5, 2.2]] },
      ],
    },
    {
      id: '4.23', title: '1692 塞勒姆', date: '1692',
      summary: '夜幕下的森林庇护着逃亡者，马瑟庄园地窖中的残破笔记第一次揭开了“西蒙·道尔”与十三人仪式的真相。',
      stops: [
        { key: 'salemManor', label: '塞勒姆 · 马瑟庄园与地窖', cast: [[friend, -1.6, 4.4]] },
        { key: 'salem', label: '塞勒姆 · 密林', cast: [[friend, -10.948, 0.541]] },
      ],
    },
    {
      id: '4.24', title: '展览馆与空枪', date: '2026.05.01',
      summary: '毒尘在密闭展馆中疯狂吸附侵蚀，而草甸山谷的赤印之内，一把看似空膛的 M1911 正在等待扣响扳机的瞬间。',
      stops: [
        { key: 'exhibitionHall', label: '密大 · 展览馆', cast: [[dan, -0.4, 1.6]] },
        { key: 'meadowHill', label: '草甸山', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', 0.0, 1.8]] },
      ],
    },
    {
      id: '4.25', title: '1925的终局', date: '2026.05.01',
      summary: '展览馆的救援及时抵达，草甸山的血战却迎来最后的告别。黑暗之中，微笑的化身向银黑蛇龙伸出了手。',
      stops: [
        { key: 'exhibitionHall', label: '密大 · 展览馆', cast: [[dan, -0.7, 1.6], [grace, 0.7, 1.6]] },
        { key: 'meadowHill', label: '草甸山', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', 0.0, 1.8]] },
      ],
    },
    {
      id: '4.26', title: '水螅暴走', date: '白垩纪 · 约一亿年前',
      summary: '深绿色的血液在医疗点飞溅，失控的警报与电浆嘶鸣中，纳克特迎来了最残酷的时刻。',
      stops: [{ key: 'yithChamber', label: '纳克特 · 医疗点', cast: [[scholar, -0.6, 1.8, 'yith'], ['伊斯1925', 1.0, 1.7, 'yith']] }],
    },
    {
      id: '4.27', title: '风吹澳洲', date: '1935',
      summary: '1935 年的澳洲废墟中，神秘男子翻开了跨越亿年的中文手记，读到了来自伊斯管理者的致信与警告。',
      stops: [
        { key: 'australia1935', label: '澳大利亚 · 荒漠营地与废墟', lighting: 'outback_moon', cast: [['神秘男子', 0.8, 2.2]] },
        { key: 'yithChamber', label: '纳克特 · 精神交换仪室', lighting: 'subterranean_blue', cast: [['伊斯1925', 0.0, 1.8, 'yith']] },
      ],
    },
    {
      id: '4.28', title: '约定与归来', date: '████–2026.06',
      summary: '从苍州邵家到苍山夜星，那句“我会回来的，这是约定”跨越千年与亿年，最终化作一声久违的问候。',
      stops: [
        { key: 'yithChamber', label: '纳克特 · 审讯室', cast: [['伊斯1925', 0.0, 1.8, 'yith']] },
        { key: 'ancientYan', label: '苍州邵家 · 苍山山亭', cast: [['伊斯1925', -0.479, 3.416], ['苍山女孩', 1.321, 3.416]] },
        { key: 'meadowHill', sceneState: 'aftermath', label: '草甸山', lighting: 'day', season: 'summer', weather: 'none', cast: [[scholar, -0.8, 2.0]] },
      ],
    },
    {
      id: '4.bonus', title: '番外 · 1925的录音', date: '████.██.██',
      summary: '“喂，听得见吗？你好，邵杨，这里是伊斯 1925……”一段迟到了约一亿年的轻松问候。',
      stops: [{ key: 'cretaceous', label: '纳克特城', cast: [['伊斯1925', -0.508, 2.010, 'yith']] }],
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

const fifthVolume = {
  id: 'vol5',
  title: '清凉一夏',
  prefix: '5',
  chapters: [
    {
      id: '5.1', title: '归乡与求救', date: '2026.06–07',
      summary: '出院归乡的盛夏本该轻松惬意，直到苍山河畔夜色里，堂弟颤抖着哭诉——“大家……都变成了怪物！”',
      stops: [
        { key: 'fair', label: '江海 · 街道', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -0.4, 2.0]] },
        { key: 'home', label: '江海 · 家中', cast: [[scholar, 0.2, 0.6]] },
        { key: 'cangshanVillage', label: '苍山村 · 农院', lighting: 'starry_night', season: 'summer', weather: 'none', cast: [[scholar, -0.9, 4.4], ['邵堂', 0.9, 4.4]] },
      ],
    },
    {
      id: '5.2', title: '苍山少年', date: '2026.07',
      summary: '十岁的邵堂独自记下那个夏天的异变：方正石块、幽暗山洞，以及逐渐变得陌生的全村人。',
      stops: [
        { key: 'cangshanVillage', label: '苍山村 · 农院', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [['邵堂', 1.2, 2.5]] },
        { key: 'cangshanTomb', label: '苍山 · 古墓洞口', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [['邵堂', 0.2, 2.6, 'fallen']] },
      ],
    },
    {
      id: '5.3', title: '墓穴鳞影', date: '2026.07',
      summary: '农家灯火与山腹黑暗交错，冰冷鳞甲与利爪在墓穴深处猛然显形。',
      stops: [
        { key: 'cangshanVillage', label: '苍山 · 河边农院', lighting: 'starry_night', season: 'summer', weather: 'none', cast: [['邵堂', -0.9, 4.4], [scholar, 0.9, 4.4]] },
        { key: 'cangshanTomb', label: '苍山 · 古墓洞口', lighting: 'alpine_mist', season: 'summer', weather: 'none', cast: [[scholar, -0.6, 2.8]] },
      ],
    },
    {
      id: '5.4', title: '苍山之行', date: '2026.07.04',
      summary: '安抚受惊的邵堂后，邵杨沿着陡峭山径重返祖先遗迹，身后却伸来大伯僵硬的双臂。',
      stops: [{ key: 'cangshanSlope', label: '苍山 · 陡坡山径', lighting: 'alpine_mist', season: 'summer', weather: 'none', cast: [[scholar, -0.8, 1.8], ['邵堂', 0.9, 1.9]] }],
    },
    {
      id: '5.5', title: '罗伊格尔', date: '2026.07.05',
      summary: '旧印逼退失控的大伯，尘封古碑终于揭示苍山异变背后的名字——罗伊格尔。',
      stops: [{ key: 'cangshanTomb', label: '苍山 · 悬崖与古墓入口', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [[scholar, -0.2, 2.8]] }],
    },
    {
      id: '5.6', title: '祖先的陵墓', date: '2026.07.05',
      summary: '大夏龙印、停滞块棺椁与相机式电击炮尘封于此；一声“抱歉，祖先”，山腹轰然塌落。',
      stops: [
        { key: 'ancientYan', label: '苍山 · 古墓内室', lighting: 'starry_night', season: 'summer', weather: 'none', cast: [[scholar, -0.6, 2.1], ['邵堂', 1.0, 2.0]] },
        { key: 'cangshanTomb', label: '苍山 · 古墓废墟', lighting: 'starry_night', season: 'summer', weather: 'none', cast: [[scholar, -0.6, 2.8, 'fallen'], ['邵堂', 1.0, 2.8]] },
      ],
    },
    {
      id: '5.7', title: '蒙布雕塑', date: '2026.07',
      summary: '江海市郊废厂内白布覆盖的雕塑之间，沈山取出了玻璃镇纸中的蝴蝶与塞埃格袖珍蜡像。',
      stops: [{ key: 'jianghaiStreet', label: '江海郊外 · 雕塑工作室', lighting: 'summer_sun', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.18, anomalyRadius: 8.5, cast: [[scholar, -0.8, 0.2], ['沈山', 0.8, 0.3]] }],
    },
    {
      id: '5.8', title: '江海暗调查', date: '2026.07',
      summary: '重返江海大学林荫道与市井街角，沈山的过去与失踪的闫良逐渐交织出新的阴影。',
      stops: [{ key: 'jianghaiStreet', label: '江海郊外 · 雕塑工作室', lighting: 'summer_sun', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.34, anomalyRadius: 10.0, cast: [[scholar, -0.8, 0.2], ['沈山', 0.8, 0.3]] }],
    },
    {
      id: '5.9', title: '齐颜的告别', date: '2026.07',
      summary: '车窗掠过盛夏晴空，她将那个难以言明的梦境折进记忆，拖着行李箱走入熙攘站台。',
      stops: [{ key: 'jianghaiStation', label: '江海 · 火车站', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -1.0, 1.8], ['齐颜', 1.0, 1.8]] }],
    },
    {
      id: '5.interlude86', title: '幕间 · 泥石流报道', date: '2026.07.05–07.12',
      summary: '新闻通报写着“无人伤亡”，唯有内部卷宗与李华凌晨两点半的日记记下山中暗涌。',
      stops: [
        { key: 'cangshanTown', label: '苍山镇 · 汽车站与村道', lighting: 'alpine_mist', season: 'summer', weather: 'none', cast: [[scholar, 0.2, -1.2]] },
        { key: 'mountain', label: '苍山 · 山域', lighting: 'alpine_mist', season: 'summer', weather: 'none', cast: [['李华', 0.0, 2.0]] },
      ],
    },
    {
      id: '5.10', title: '七十二小时', date: '2026.07',
      summary: '“否则，光彩将顺流而下。”匿名帖将整个江海市拖入七十二小时的倒计时。',
      stops: [
        { key: 'jianghaiHospital', label: '江海 · 特别组办公室', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -0.8, 1.9], ['李华', 0.9, 1.9]] },
        { key: 'jianghaiStreet', label: '江海西区 · 荒地', lighting: 'dusk', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.54, anomalyRadius: 11.0, cast: [[scholar, -0.8, 0.2]] },
      ],
    },
    {
      id: '5.11', title: '江海人民公园', date: '2026.07',
      summary: '蝉鸣与阳光下的江大草坪，异变虎尾草与桌球馆的重逢，直到那个熟悉却意外的背影转身。',
      stops: [
        { key: 'jianghaiUni', label: '江海大学 · 校园', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -0.9, 2.0], ['闫良', 0.8, 1.9]] },
        { key: 'jianghaiStreet', label: '江海郊外 · 雕塑工作室', lighting: 'summer_sun', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.74, anomalyRadius: 11.5, cast: [[scholar, -0.9, 0.2], ['沈山', 0.8, 0.3]] },
      ],
    },
    {
      id: '5.12', title: '群星之色彩', date: '2026.07',
      summary: '倒计时六小时。火场中的背负、星之彩逆流升空、废墟沉入漆黑——以及李组腹部渗出的鲜血。',
      stops: [
        { key: 'jianghaiStreet', label: '江海郊外 · 雕塑工作室', lighting: 'yoth_crimson', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.88, anomalyRadius: 11.5, cast: [[scholar, -1.2, 0.4], ['沈山', 0.5, 0.4, 'fallen']] },
        { key: 'jianghaiStreet', label: '江海西区 · 荒地', lighting: 'colour_storm', season: 'summer', weather: 'colour_ascent', anomaly: 'withered', sporeLevel: 1.0, anomalyRadius: 12.5, cast: [[scholar, -0.8, 0.4], ['李华', 0.9, 0.4, 'fallen']] },
      ],
    },
    {
      id: '5.break', title: '休幕 · 第二幕前夜', date: '████.██.██',
      summary: '嬉笑与复盘声里，KP 轻咳一声：“各位都到齐了，战役《我在阿卡姆读大学》的第二幕，即将拉开……”',
      stops: [{ key: 'boardGameShop', label: '未知', cast: [[scholar, -2.1, 1.4], ['李华', 0.0, 3.0], ['林娴', 2.1, 1.4]] }],
    },
  ],
};

export const sixthVolume = {
  id: 'vol6',
  title: '第六卷 · 猫与死灵之书',
  subtitle: '新学期 · 幻梦境与夕阳之城（本地开发）',
  region: 'arkham',
  chapters: [
    {
      id: '6.1', title: '猫与南极', date: '2026.09',
      summary: '返校日的流浪猫、南极科考的邀约、闯入梦境的乌撒黑猫——醒来时镜子里竟是一只灰毛黑纹的狸花猫。',
      stops: [
        { key: 'square', label: '密斯卡托尼克大学 · 校园', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[scholar, -0.8, 2.0]] },
        { key: 'office', label: '地质学系 · 办公室', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.7, 0.4], [mentor, 0.8, 0.3]] },
        { key: 'room', label: '密大 · 男生宿舍', lighting: 'indoor_dim', weather: 'none', cast: [[scholar, -0.5, 0.5, 'cat'], [friend, 1.1, 0.5]] },
      ],
    },
    {
      id: '6.2', title: '新变形记', date: '2026.09',
      summary: '顶开盥洗室门、在哈尔西广场狂奔，却在记忆的裂隙里跌回江海中学的高二教室。',
      stops: [
        { key: 'room', label: '密大 · 男生宿舍', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.5, 0.5, 'cat']] },
        { key: 'square', label: '哈尔西广场 · 草坪', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[scholar, -0.8, 2.0, 'cat'], [friend, 0.7, 2.0], [grace, 1.8, 1.9]] },
      ],
    },
    {
      id: '6.3', title: '心城与记忆教室', date: '████.██.██',
      summary: '虚空中逐阶浮现的大理石石板，乌撒小黑猫依偎脚边，记忆中的粉笔黑板悄然重现。',
      stops: [
        { key: 'dreamSteps', label: '浅梦 · 虚空台阶', lighting: 'starry_night', season: 'winter', weather: 'fog', cast: [[scholar, -0.6, 1.8], ['乌撒黑猫', 0.4, 2.1, 'blackCat']] },
        { key: 'jhClassroom', label: '江海中学 · 记忆教室', lighting: 'indoor_dim', season: 'summer', weather: 'none', cast: [[scholar, -0.6, -2.5], ['乌撒黑猫', 0.6, -2.2, 'blackCat']] },
      ],
    },
    {
      id: '6.4', title: '十三人仪式', date: '████.██.██',
      summary: '闪烁灯管下的旧教室与十二名黑袍人，邵杨踏入队列，迎接未知的十三人仪式。',
      stops: [{ key: 'jhClassroom', label: '江海中学 · 记忆教室', lighting: 'indoor_dim', season: 'summer', weather: 'spores', cast: [[scholar, -0.6, -2.5], ['乌撒黑猫', 0.6, -2.2, 'blackCat']] }],
    },
    {
      id: '6.5', title: '误入奥拉索尔', date: '████.██.██',
      summary: '幽暗湿热的洞穴尽头并非火焰洞穴，而是风雪覆盖的洛玛人之城——奥拉索尔。',
      stops: [
        { key: 'tunnel', label: '幻梦境 · 通道尽头', lighting: 'indoor_dim', weather: 'fog', cast: [[scholar, -0.6, 0.5], ['乌撒黑猫', 0.4, 0.7, 'blackCat']] },
        { key: 'olathoeRuins', label: '奥拉索尔 · 白色废墟', lighting: 'winter_day', season: 'winter', weather: 'snow_fog', cast: [[scholar, -0.8, 7.5, 'simonWrist'], ['乌撒黑猫', 0.8, 7.5, 'blackCat']] },
      ],
    },
    {
      id: '6.6', title: '避风神庙', date: '████.██.██',
      summary: '指尖第一次燃起的橘色火焰，避风白色神庙中的活火焰，以及与乌撒黑猫的拌嘴取暖。',
      stops: [{ key: 'olathoeTemple', label: '奥拉索尔 · 白色神庙', lighting: 'winter_night', season: 'winter', weather: 'snow_fog', cast: [[scholar, -1.6, 1.4, 'simonWrist'], ['乌撒黑猫', 1.4, 1.4, 'blackCat']] }],
    },
    {
      id: '6.7', title: '雪原黑帆商船', date: '████.██.██',
      summary: '白色废墟广场上坠落着因伽诺克的黑帆桨帆船，阴影中隐藏着沉眠的夏塔克鸟与巨蛋。',
      stops: [
        { key: 'olathoeWreck', label: '奥拉索尔 · 商船残骸', lighting: 'winter_dusk', season: 'winter', weather: 'snow_fog', cast: [[scholar, -1.2, 6.2, 'simonBuds'], ['乌撒黑猫', 0.6, 6.2, 'blackCat']] },
        { key: 'shipGalley', label: '因伽诺克商船 · 厨房', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -1.2, 2.5, 'simonBuds'], ['乌撒黑猫', 0.3, 2.5, 'blackCat']] },
        { key: 'shipCabin', label: '因伽诺克商船 · 客舱', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -1.8, 1.5, 'simonShoulder'], ['乌撒黑猫', -0.4, 1.9, 'blackCat']] },
      ],
    },
    {
      id: '6.8', title: '月亮果与往事', date: '████.██.██',
      summary: '商船厨房里的月亮果与黄金螺旋床柱的客舱，梦境与往事的边界逐渐松动。',
      stops: [
        { key: 'shipGalley', label: '因伽诺克商船 · 厨房', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -1.2, 2.5, 'simonBuds'], ['乌撒黑猫', 0.3, 2.5, 'blackCat']] },
        { key: 'shipCabin', label: '因伽诺克商船 · 客舱', lighting: 'dusk', weather: 'none', cast: [[scholar, -1.8, 1.5, 'simonBuds'], ['乌撒黑猫', -0.4, 1.9, 'blackCat']] },
        { key: 'jhSchool', label: '江海中学 · 校园', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -0.6, 1.8]] },
      ],
    },
    {
      id: '6.9', title: '飞越奥拉索尔', date: '████.██.██',
      summary: '装上鞍具的幼年夏塔克鸟夜航遭夜魇追逐，冲入玄武岩海洞后切回现世——阿米蒂奇闯入戴尔办公室，哈佛死灵书失窃。',
      stops: [
        { key: 'dreamSky', label: '幻梦境 · 高空', lighting: 'starry_night', season: 'winter', weather: 'snow', cast: [[scholar, -0.6, 1.8, 'simonBuds'], ['乌撒黑猫', 0.4, 2.0, 'blackCat']] },
        { key: 'basaltAbyss', label: '西部海面 · 玄武岩海洞', lighting: 'abyss_indigo', season: 'winter', weather: 'fog', cast: [[scholar, -0.6, 1.8, 'simonBuds'], ['乌撒黑猫', 0.5, 2.0, 'blackCat']] },
        { key: 'office', label: '地质学系 · 办公室', lighting: 'indoor_warm', weather: 'none', cast: [[mentor, -0.7, 0.4], [friend, 0.6, 0.3], [grace, 1.4, 0.3]] },
      ],
    },
    {
      id: '6.10', title: '原初之水', date: '████.██.██',
      summary: '滞留现世的西蒙·道尔借邵杨之身在食堂暴食、课堂狂言与野外夜谈，面对查理追问后将其击晕独自离开。',
      stops: [
        { key: 'practice', label: '阿卡姆郊外 · 野外营地', lighting: 'night', season: 'autumn', weather: 'fog', cast: [[scholar, -0.6, 1.8], [friend, 0.7, 1.8]] },
        { key: 'square', label: '密大 · 食堂与课堂', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[scholar, -0.7, 2.0], [friend, 0.6, 2.0]] },
      ],
    },
    {
      id: '6.11', title: '乌撒与死灵', date: '2026.09',
      summary: '查理与格蕾拨通正在练车的西蒙·道尔电话；另一线邵杨醒来致电顾玄寒核对高中人数，复盘情况 A 与 B。',
      stops: [
        { key: 'winterCampus', label: '密斯卡托尼克大学 · 校园', lighting: 'dusk', season: 'autumn', weather: 'drizzle', cast: [[friend, -0.7, 2.0], [grace, 0.7, 1.8]] },
        { key: 'office', label: '地质学系 · 办公室', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.6, 0.4], [mentor, 0.8, 0.3]] },
      ],
    },
    {
      id: '6.12', title: '心理咨询室', date: '2026.09',
      summary: '圣玛丽心理咨询室里值班的约书亚给出两条建议；查理与格蕾赴哈佛大学调查威德纳图书馆地下的死灵书修复室；绿眸袭击者踏入芝加哥律所。',
      stops: [
        { key: 'ward', label: '圣玛丽 · 心理咨询室', lighting: 'dusk', weather: 'none', cast: [[scholar, -0.7, 0.4], [seer, 0.8, 0.3]] },
        { key: 'harvardQuad', label: '哈佛大学 · 威德纳图书馆', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[friend,-1.5,5],[grace,0,5],['朱诺',1.5,5]] },
        { key:'harvardVault',label:'哈佛 · 地下书库',lighting:'indoor_dim',weather:'none',cast:[[friend,-2,3.4],[grace,0,3.4],['朱诺',2,3.4]] },
        { key: 'harvardLab', label: '哈佛 · 死灵书修复室', lighting: 'indoor_dim', weather: 'none', cast: [[friend,-2.2,3.3],[grace,0,3.3],['朱诺',2.2,3.3]] },
        { key: 'aspinwallFirm', label: '芝加哥 · 阿斯平沃尔律所', lighting: 'dusk', season: 'autumn', weather: 'drizzle', cast: [['奥萝拉', 0.6, 1.8]] },
      ],
    },
    {
      id: '6.13', title: '奥萝拉与律所', date: '2026.09',
      summary: '阿斯平沃尔律所遇袭后，西蒙·道尔载着奥萝拉驶向夕阳城区，拆解死灵书调包诡计并向她发出“诱饵”邀约。',
      stops: [
        { key: 'chicagoHighway', label: '芝加哥 · 城际公路', lighting: 'dusk', season: 'autumn', weather: 'drizzle', cast: [[scholar, -0.7, 2.0], ['奥萝拉', 0.8, 1.9]] },
        { key: 'aspinwallFirm', label: '芝加哥 · 律所外', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [[friend, -0.6, 2.0], [grace, 0.7, 1.8]] },
      ],
    },
    {
      id: '6.interlude104', title: '幕间 · 芝加哥晚餐', date: '2026.09',
      summary: '芝加哥西班牙餐厅的试探与暗巷突围、混沌元素质询戴尔教授，以及北荒市宿舍楼下李华与钟辰的正面交锋。',
      stops: [
        { key: 'chicagoRestaurant', label: '芝加哥 · 西班牙餐厅二楼', lighting: 'dusk', season: 'autumn', weather: 'drizzle', cast: [[scholar, -1.2, 2.2], ['奥萝拉', 1.8, 2.0]] },
        { key: 'chicagoAlley', label: '芝加哥 · 餐厅后巷', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [[scholar, -0.6, 1.8]] },
        { key: 'office', label: '地质学系 · 办公室', lighting: 'indoor_dim', weather: 'none', cast: [[mentor, -0.6, 0.4], ['混沌元素调查员', 0.8, 0.4]] },
        { key: 'jianghaiUni', label: '北荒市 · 宿舍楼下', lighting: 'night', season: 'autumn', weather: 'fog', cast: [['李华', -0.6, 1.8], ['宿管大爷', 0.8, 1.8]] },
      ],
    },
    {
      id: '6.14', title: '夕阳之城', date: '████.██.██',
      summary: '副楼空病房的苹果、奥恩图书馆《怪物之锤》中的“星之种”，以及阿卡姆车站夕阳下咬醒邵杨的乌撒黑猫。',
      stops: [
        { key: 'ward', label: '圣玛丽 · 副楼空病房', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.6, 0.4]] },
        { key: 'library', label: '奥恩图书馆 · 古籍区', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.6, 0.5]] },
        { key: 'ryStation', label: '阿卡姆 · 汽车站与旧站幻视', lighting: 'dusk', season: 'autumn', weather: 'fog', floorY: 0.43, cast: [[scholar, -0.6, 1.6], ['乌撒黑猫', 0.5, 1.6, 'blackCat']] },
        { key:'sunsetTerrace',label:'幻梦境 · 夕阳之城',canonSunset:true,lighting:'dusk',weather:'none',cast:[['伦道夫·卡特',-.5,-2.8]] },
      ],
    },
    {
      id: '6.15', title: '旧夏与流淌', date: '████.██',
      summary: '顾玄寒回忆盛夏与邵杨的初遇，三人结伴翻越江海山间巨石，少年俯身倾听地下正悄然流淌的未知。',
      stops: [
        { key: 'jhClassroom', label: '江海中学 · 记忆教室', lighting: 'indoor_warm', season: 'summer', weather: 'none', cast: [[scholar, -0.6, -2.5]] },
        { key: 'jhSchool', label: '江海中学 · 校园球场', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -0.6, 1.8]] },
        { key: 'jhMountain', label: '江海郊外 · 山林巨石', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [[scholar, -0.7, 1.6]] },
      ],
    },
    {
      id: '6.extra', title: '番外 · 失忆醒来', date: '████.██.██',
      summary: '未知暗室中沉重苏醒，手表电量仅剩百分之三，门后等待着什么？',
      stops: [{ key: 'altDarkRoom', label: '未知暗室', cast: [[scholar, -0.8, 0.8]] }],
    },
    {
      id: '6.ne1', title: 'NE1 · 暗室尽头', date: '████.██.██',
      summary: '选择暂不开门后的无尽漆黑——时间定格于 23:14:32。',
      stops: [{ key: 'altDarkRoom', label: '未知暗室', cast: [[scholar, -0.8, 0.8]] }],
    },
    {
      id: '6.15.alt', title: '晚霞车站', date: '████.██.██',
      summary: '夕阳金红的晚霞归途，邵杨回到江海家中，向久候的父母微笑道“我回来了”。',
      stops: [
        { key: 'altSunsetWard', label: '江海 · 玻璃城大道与医院', lighting: 'dusk', season: 'summer', weather: 'none', cast: [[scholar, -0.4, 4.4], ['邵父', 2.0, 4.2], ['邵母', 3.4, 4.2]] },
        { key:'altApartment',label:'江海公寓 · 人形少年受缚',lighting:'indoor_warm',cast:[[scholar,2,.6],['西蒙',-1.2,.8,'bound']] },
        { key:'altApartment',label:'江海公寓 · 连人带椅倒下',lighting:'indoor_warm',cast:[[scholar,2,.6],['西蒙',-1.2,.8,'fallen']] },
        { key:'altApartment',label:'江海公寓 · 解绳后的长寿面',meal:true,lighting:'indoor_warm',cast:[[scholar,2,.6],['西蒙',-1.2,.8]] },
      ],
    },
    {
      id: '6.16.alt', title: '哨子与火球', date: '████.██.██',
      summary: '水龙头流出粘稠血色、黑暗中的血红圆日、反复重写的日记与 SPECIES 病历——门口传来邵杨冷声：“看够了吗？”',
      stops: [
        { key: 'altApartment', label: '江海 · 公寓', lighting: 'indoor_warm', season: 'summer', weather: 'none', cast: [[scholar, 2.0, 0.6], ['西蒙', -1.2, 0.8]] },
        { key: 'altIronCorridor', label: '江海 · 铁门长廊', lighting: 'yoth_crimson', season: 'summer', weather: 'ash', cast: [['西蒙', -8.0, 4.2]] },
      ],
    },
    {
      id: '6.17', title: '“梦寻秘境卡达斯”', date: '████.██.██', fanfic: true,
      summary: '乌撒黑猫咬破假阿卡姆迷梦，邵杨跌入夕阳之城露台，遇见伦道夫·卡特的一缕回响，惊悉双锁死局与银之匙共鸣。',
      stops: [
        { key: 'sunsetTerrace', label: '夕阳之城 · 露台与卡特', lighting: 'dusk', season: 'summer', weather: 'none', cast: [[scholar, -1.6, 3.5], ['乌撒黑猫', 1.4, 3.5, 'blackCat']] },
        { key: 'kadathCastle', label: '远眺 · 秘境卡达斯', lighting: 'abyss_indigo', season: 'winter', weather: 'snow', cast: [[scholar, 0, 3.5]] },
        { key: 'sunsetFountain', label: '中央喷泉 · 血色镜面', lighting: 'yoth_crimson', season: 'summer', weather: 'ash', cast: [[scholar, -4.6, 0.5], ['乌撒黑猫', 4.6, 0.5, 'blackCat']] },
      ],
    },
    {
      id: '6.18', title: '你好，西蒙', date: '████.██.██', fanfic: true,
      summary: '坠入血水走廊与平行私人图书室，直面腹中负伤的星之种少年西蒙·道尔；拒绝驱逐咒，与其达成合流。',
      stops: [
        { key: 'mirrorCorridor', label: '镜面夹层 · 血水走廊', lighting: 'yoth_crimson', season: 'summer', weather: 'ash', cast: [[scholar, -1.2, 0.24], ['乌撒黑猫', 1.4, 0.24, 'blackCat']] },
        { key: 'mirrorLibrary', label: '平行夹层 · 私人图书室', lighting: 'dusk', season: 'summer', weather: 'none', cast: [[scholar, -1.8, 0.24], ['西蒙', 1.8, 0.24]] },
      ],
    },
    {
      id: '6.19', title: '逃离兔子洞', date: '2026.09', fanfic: true,
      summary: '走调口哨唤来夏塔克鸟破围，乌撒猫解除诅咒架起星尘阶梯；邵杨于芝加哥暴雨夜越野车中重伤惊醒，与奥萝拉驶向老松树汽车旅馆。',
      stops: [
        { key: 'catStardustBridge', label: '虚空 · 猫的星尘阶梯', lighting: 'starry_night', season: 'winter', weather: 'spores', cast: [[scholar, -2.0, 0.5], ['乌撒黑猫', 1.2, 0.5, 'blackCat']] },
        { key: 'chicagoHighway', label: '芝加哥西郊 · 暴雨公路', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [[scholar, 1.5, 0.16], ['奥萝拉', -1.5, 0.16]] },
      ],
    },
    {
      id: '6.20', title: '老松树旅馆', date: '2026.09', fanfic: true,
      summary: '204 室盘点家当、拆穿阿斯平沃尔家族内鬼与银之匙半钥阴谋；察觉超维折光追踪术逼近，邵杨与西蒙布下暴雨伏击。',
      stops: [
        { key: 'pineMotelLot', label: '老松树汽车旅馆 · 暴雨夜', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [[scholar, 2.2, 0.24], ['奥萝拉', -1.8, 0.24]] },
        { key: 'pineMotel204', label: '旅馆二楼 · 204/205 室', lighting: 'indoor_warm', season: 'autumn', weather: 'drizzle', cast: [[scholar, -6.0, 3.38], ['奥萝拉', -14.0, 3.38]] },
      ],
    },
    {
      id: '6.21', title: '雨夜伏击', date: '2026.09', fanfic: true,
      summary: '诱饵伏击高压套餐重创傀儡，高维感知切频配合极乐术生擒莫里斯；缴获带银灰几何封缄的契约残片，连夜联络皮克曼零号专线。',
      stops: [
        { key: 'pineMotelHall', label: '二楼走廊 · 暴雨反杀', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [[scholar, 1.4, 3.38], ['奥萝拉', -13.8, 3.38]] },
        { key: 'pineMotelLot', label: '旅馆外 · 破晓前联络专线', lighting: 'misty_morning', season: 'autumn', weather: 'fog', cast: [[scholar, 1.6, 0.24], ['奥萝拉', -2.0, 0.24]] },
      ],
    },
    {
      id: '6.22', title: '不速之客', date: '2026.09', fanfic: true,
      summary: '混沌元素里德借蛇人证词与瑟蕾娜之言施压密大；年轻校长韦恩斯科特携史都华强硬归来，零号专线传来专机返航捷报。',
      stops: [
        { key: 'science', label: '密大行政楼 · 秘密会议室', lighting: 'indoor_warm', season: 'autumn', weather: 'drizzle', cast: [[mentor, -1.6, 0.1], [friend, 0.4, 0.1], [grace, 1.8, 0.1]] },
      ],
    },
    {
      id: '6.23', title: '旧配方', date: '2026.09', fanfic: true,
      summary: '地下听证室当堂打脸里德，蛇人维茜娜却被旧配方秘封蜡印悄然放走；阿米蒂奇施展三秒隔音术，瑟蕾娜趁评估暗中套取银行编号。',
      stops: [
        { key: 'archive', label: '行政楼地下 · 秘密听证室', lighting: 'indoor_dim', season: 'autumn', weather: 'none', cast: [[scholar, -1.4, 0.1], [friend, 0.2, 0.1], [grace, 1.6, 0.1]] },
        { key: 'tunnel', label: '地下关押室 · 空锁链', lighting: 'indoor_dim', season: 'autumn', weather: 'fog', cast: [[scholar, -1.2, 0.1], [mentor, 1.2, 0.1]] },
      ],
    },
    {
      id: '6.24', title: '空病房', date: '2026.09', fanfic: true,
      summary: '病床上与查理、格蕾复盘三十天黑历史并坦白合流；独探简森空病房发现圣诞苹果与“小心万圣节”刻痕，暮光连廊重逢约书亚与安妮。',
      stops: [
        { key: 'ward', label: '圣玛丽医院 · 特护病房', lighting: 'indoor_warm', season: 'autumn', weather: 'none', cast: [[scholar, -1.0, 0.1], [friend, 0.8, 0.1], [grace, 2.0, 0.1]] },
        { key: 'quietHall', label: '圣玛丽 · 简森空病房', lighting: 'indoor_dim', season: 'autumn', weather: 'none', cast: [[scholar, 0, 0.1]] },
        { key: 'clinic', label: '圣玛丽 · 暮光连廊', lighting: 'dusk', season: 'autumn', weather: 'fog', cast: [[scholar, -1.5, 0.1], [seer, 0.6, 0.1], ['安妮', 1.8, 0.1]] },
      ],
    },
    {
      id: '6.25', title: '第四十八人', date: '2026.09', fanfic: true,
      summary: '北荒安全屋里，顾玄寒恢复两年前江海盛夏记忆——被抹去的第四十八号同学、白花盆地发光溶洞与跨国绝密封存戳。',
      stops: [
        { key: 'beihuangSafeHouse', label: '北荒市 · 异常局安全屋', lighting: 'indoor_warm', season: 'autumn', weather: 'none', cast: [['李华', 2.0, 0.46], ['顾玄寒', -6.0, 0.46]] },
        { key: 'jhClassroom', label: '回忆 · 江海一中高二教室', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -1.2, 0.3], ['顾玄寒', 1.0, 0.3]] },
        { key: 'jhMountain', label: '回忆 · 白花盆地溶洞', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [[scholar, -1.4, 0.1], ['顾玄寒', 1.2, 0.1]] },
      ],
    },
    {
      id: '6.26', title: '南行', date: '2026.10', fanfic: true,
      summary: '阿米蒂奇暗赠备用护符，丹在阿卡姆机场铁丝网前击拳道别；皮克曼留声机悄然停转，邵杨、查理与格蕾飞向南极疯狂山脉。',
      stops: [
        { key: 'square', label: '密大 · 地质系广场', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[scholar, -1.6, 0.1], [mentor, 0.2, 0.1], [friend, 1.5, 0.1], [grace, 2.5, 0.1]] },
        { key: 'arkhamAirfieldFence', label: '阿卡姆机场 · 铁丝网告别', lighting: 'dusk', season: 'autumn', weather: 'none', cast: [[scholar, 5.2, 0.25], [dan, 8.2, 0.25]] },
        { key: 'arkhamAirfieldPlane', label: '极地运输机 · 启程南极', lighting: 'winter_dusk', season: 'autumn', weather: 'drizzle', cast: [[scholar, -1.2, 0.25], [friend, 1.0, 0.25], [grace, 2.8, 0.25]] },
        { key: 'flight', label: '万米高空 · 飞往南极', lighting: 'starry_night', season: 'winter', weather: 'none', cast: [[scholar, 0, 0.1]] },
      ],
    },
  ],
};

export const VOLUMES_ATLAS = {
  ...Object.fromEntries(
    window.NOVEL_VOLUMES.slice(2)
      .filter((v) => v.status === 'playable' && typeof v.chaptersSource === 'function')
      .map((v) => [v.id, v.id === 'vol3' ? thirdVolume : v.id === 'vol4' ? fourthVolume : v.id === 'vol5' ? fifthVolume : v.id === 'vol6' ? sixthVolume : route(v)])
  ),
  vol1: firstVolume,
  vol2: secondVolume,
};
