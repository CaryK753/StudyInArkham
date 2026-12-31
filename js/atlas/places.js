import { connectRooms } from './district-rooms.js?v=20270103pawn1';
/**
 * 分卷 3D 地图停靠点与档案数据注册表
 * 所有阿卡姆锚点直接引用 world-blueprint.js 中的标准地标坐标，避免硬编码漂移。
 */
import { LIGHTING_MOODS, REGIONS, ARKHAM_WORLD } from './world-blueprint.js?v=20270103vert4';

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
  checkup: { ...ark('clinic', {lighting:'indoor_warm', dist:10.8}), openRoom:true, cx:L['clinic'].x - 4.74, baseY: 2.8, fy: 3.6, pitch: 0.86 },
  ward: { ...ark('clinic', {lighting:'indoor_warm', dist:10.8}), openRoom:true, cx:L['clinic'].x + 0, baseY: 2.8, fy: 3.6, pitch: 0.86 },
  quietHall: ark('clinic', {lighting:'indoor_dim', interior:true}),
  lobby: ark('carterMansion', {lighting:'indoor_dim', interior:true}),
  rubble: ark('carterMansion', {lighting:'indoor_dim', interior:true}),
  riverNight: ark('boathouse', {lighting:'night', dist:16.5}),
  hillslope: { ...ark('carterMansion', {lighting:'dusk', dist:22.0}), floorY: 2.2, fy: 3.1, pitch: 0.54 },

  // —— 第三卷 · 昆扬四级阶梯深地（地表 y=+5.6 → 撒托 y=0 → 幽嘶 y=-5.4 → 恩凯 y=-10.4）与江海市冬日全景 ——
  depths:          { region: 'depths',   cx: -4,  cz: -4,   dist: 28.0, floorY: 0.0,   fy: 1.0,  pitch: 0.54, lighting: 'subterranean_blue', weather: 'none',   interior: false },
  knyanEntry:      { region: 'depths',   cx: -31, cz: 2.0,  dist: 24.0, floorY: 5.6,   fy: 6.6,  pitch: 0.50, lighting: 'subterranean_blue', weather: 'none',   interior: false },
  tsathCity:       { region: 'depths',   cx: -4,  cz: -5.5, dist: 27.0, floorY: 0.0,   fy: 1.0,  pitch: 0.54, lighting: 'subterranean_blue', weather: 'none',   interior: false },
  tsathArena:      { region: 'depths',   cx: -4,  cz: 16.5, dist: 23.0, floorY: 0.0,   fy: 1.0,  pitch: 0.54, lighting: 'subterranean_blue', weather: 'none',   interior: false },
  yothWasteland:   { region: 'depths',   cx: 26,  cz: 5.5,  dist: 26.0, floorY: -5.4,  fy: -4.2, pitch: 0.52, lighting: 'yoth_crimson',      weather: 'ash',    interior: false },
  nkaiTemple:      { region: 'depths',   cx: 33.5, cz: -11.0, dist: 23.0, floorY: -10.4, fy: -9.2, pitch: 0.68, lighting: 'yoth_crimson',      weather: 'ash',    interior: false },

  jianghaiStation:  { region: 'jianghai', cx: -21, cz: -13.2, dist: 26.5, lighting: 'winter_dusk',       weather: 'snow',   interior: false },
  jianghaiStreet:   { region: 'jianghai', cx: 22,  cz: -12.5, dist: 25.0, lighting: 'winter_night',      weather: 'snow',   interior: false },
  jianghaiGallery:  { region: 'jianghai', cx: 12,  cz: 20.2,  dist: 27.5, lighting: 'rainy_night',       weather: 'rain',   interior: false },
  jianghaiHospital: { region: 'jianghai', cx: -22, cz: 19.2,  dist: 26.5, lighting: 'starry_night',      weather: 'none',   interior: false },
  jianghaiRooftop:  { region: 'jianghai', cx: -22, cz: 14.5,  dist: 22.5, fy: 6.8, floorY: 6.32, pitch: 0.46, lighting: 'starry_night', weather: 'none', interior: false },
  boardGameShop:    { region: 'boardGameShop', cx: 0, cz: 0,  dist: 19.5, fy: 1.4, floorY: 0.24, pitch: 0.56, lighting: 'indoor_warm',  weather: 'none', interior: false },
  galleryHall:      { region: 'jianghai', cx: 12,  cz: 15,   dist: 13.5, lighting: 'indoor_dim',        weather: 'none',   interior: true  },

  winterCampus:     { ...ark('gate',         { lighting: 'winter_dusk',  weather: 'snow', dist: 18.5 }), yaw: 0.28, pitch: 0.72 },
  winterGarden:     ark('garden',       { lighting: 'winter_day',   weather: 'none', dist: 18.0 }),
  winterDorm:       { ...ark('dorm',         { lighting: 'winter_night', weather: 'none', dist: 13.8 }), floorY: 1.96, fy: 2.6, yaw: -0.68, pitch: 1.12 },
  pickmanManor:     { ...ark('pickmanManor', { lighting: 'winter_day',   weather: 'snow', dist: 22.5 }), floorY: 2.9,  fy: 3.6, pitch: 0.54 },
  pickmanParlor:    ark('pickmanManor', { lighting: 'indoor_warm',  interior: true }),

  // —— 第四至第六卷独立外部 3D 沙盘区域 ——
  cretaceous:     { region: 'cretaceous',    cx: 0, cz: -2.0, dist: 41.5, lighting: 'cretaceous_amber',  interior: false },
  pnakotusTower:  { region: 'cretaceous',    cx: -17.5, cz: -9.5, dist: 27.5, lighting: 'cretaceous_amber', interior: false },
  gondwana:       { region: 'cretaceous',    cx: 19.5, cz: 12.2, dist: 25.0, lighting: 'cretaceous_amber', interior: false },
  elderCity:      { region: 'elderCity',     cx: 0, cz: -2.5, dist: 42.0, floorY: 0.62, fy: 1.8, pitch: 0.56, lighting: 'misty_morning', weather: 'fog', season: 'spring', interior: false },
  australia1935:  { region: 'australia1935', cx: -3.2, cz: 0.2, dist: 38.5, floorY: 0.0, fy: 1.0, pitch: 0.56, lighting: 'outback_moon', weather: 'none', interior: false },
  ancientYan:     { region: 'ancientYan',    cx: 0.5, cz: -1.8, dist: 42.0, floorY: 0.16, fy: 1.6, pitch: 0.54, lighting: 'starry_night', weather: 'none', interior: false },
  yithChamber:    { region: 'cretaceous',    cx: 0, cz: 0.0, dist: 15.0, lighting: 'indoor_warm',       weather: 'none', interior: true },
  salemPrison:    { region: 'salem',         cx: 0, cz: 0.0, dist: 13.5, lighting: 'indoor_dim',        weather: 'none', interior: true },
  witchHouseInterior: { region: 'arkham',    cx: 0, cz: 0.0, dist: 13.5, lighting: 'indoor_dim',        weather: 'none', interior: true },
  meadowHill:     { region: 'meadowHill',  cx: 0.5, cz: 0.5,  dist: 42.0, floorY: 3.8, fy: 4.8, yaw: 0.36, pitch: 0.52, lighting: 'salem_night', weather: 'none', season: 'spring', interior: false },
  meadowBonfire:  { region: 'meadowHill',  cx: 4.0, cz: -1.5, dist: 29.0, floorY: 3.8, fy: 4.8, yaw: 0.24, pitch: 0.50, lighting: 'salem_night', weather: 'none', season: 'spring', interior: false },
  exhibitionHall: { region: 'arkham',      cx: 0, cz: 0.0, dist: 14.0, lighting: 'indoor_dim',        weather: 'none', interior: true },
  salem:          { region: 'salem',       cx: -4.0, cz: 0.5, dist: 35.0, lighting: 'salem_night',       interior: false },
  salemManor:     { region: 'salem',       cx: 16.5, cz: -2.0, dist: 25.0, lighting: 'salem_night',      interior: false },
  mountain:         { region: 'mountain',    cx: -1.0, cz: 4.0,   dist: 62.0, floorY: 3.2, fy: 4.2, pitch: 0.52, lighting: 'alpine_mist', interior: false },
  cangshanTown:     { region: 'mountain',    cx: -2.0, cz: 29.5,  dist: 34.0, floorY: 0.0, fy: 1.0, yaw: 0.42, pitch: 0.68, lighting: 'alpine_mist', interior: false },
  cangshanVillage:  { region: 'mountain',    cx: -3.5, cz: 16.5,  dist: 28.0, floorY: 1.6, fy: 2.6, pitch: 0.54, lighting: 'alpine_mist', interior: false },
  cangshanSlope:    { region: 'mountain',    cx: -2.0, cz: -1.5,  dist: 26.0, floorY: 4.6, fy: 5.6, pitch: 0.52, lighting: 'alpine_mist', interior: false },
  cangshanTomb:     { region: 'mountain',    cx: -5.5, cz: -11.5, dist: 25.0, floorY: 7.4, fy: 8.6, pitch: 0.50, lighting: 'alpine_mist', interior: false },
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
  harvardVault:     { region: 'harvard',        cx: 15,   cz: -12,  dist: 22.5, fy: -2.0, floorY: -2.96, pitch: 0.76, lighting: 'indoor_dim',   weather: 'none', interior: false },
  harvardLab:       { region: 'harvard',        cx: 15,   cz: 10,   dist: 24.5, fy: -1.4, floorY: -2.36, pitch: 0.74, lighting: 'indoor_dim',   weather: 'none', season: 'autumn', interior: false },
  aspinwallFirm:    { region: 'chicago',        cx: -14,  cz: 0,    dist: 48.0, fy: 7.0,  floorY: 0.10, pitch: 0.48, lighting: 'dusk',          weather: 'none', season: 'autumn', interior: false },
  chicagoHighway:   { region: 'chicago',        cx: -2,   cz: 14,   dist: 36.0, fy: 1.6,  floorY: 0.16, pitch: 0.52, lighting: 'dusk',          weather: 'none', season: 'autumn', interior: false },
  chicagoRestaurant:{ region: 'chicago',        cx: 11,   cz: 5,    dist: 22.0, fy: 4.8,  floorY: 3.74, pitch: 0.58, lighting: 'dusk',          weather: 'none', season: 'autumn', interior: false },
  chicagoAlley:     { region: 'chicago',        cx: 11,   cz: -5,   dist: 24.0, fy: 2.6,  floorY: 0.10, yaw: -1.48, pitch: 0.36, lighting: 'salem_night', weather: 'none', season: 'autumn', interior: false },
  altDarkRoom:      { region: 'jianghaiAlt',    cx: -24,  cz: 21,   dist: 22.5, fy: -1.6, floorY: -2.88, pitch: 0.74, lighting: 'indoor_dim',   weather: 'none', season: 'autumn', interior: false },
  altSunsetWard:    { region: 'jianghaiAlt',    cx: -22,  cz: -2,   dist: 38.0, fy: 7.4,  floorY: 5.52,  pitch: 0.44, lighting: 'dusk',         weather: 'none', season: 'summer', interior: false },
  altApartment:     { region: 'jianghaiAlt',    cx: 24,   cz: -14,  dist: 28.0, fy: 6.0,  floorY: 4.72,  pitch: 0.56, lighting: 'indoor_warm',  weather: 'none', season: 'summer', interior: false },
  altIronCorridor:  { region: 'jianghaiAlt',    cx: 30,   cz: 14,   dist: 42.0, fy: 2.4,  floorY: 0.32,  pitch: 0.46, lighting: 'yoth_crimson', weather: 'none', season: 'summer', interior: false },
  sunsetTerrace:    { region: 'kadathSunset',   cx: 0,    cz: -2,   dist: 46.0, fy: 5.5,  floorY: 3.49, yaw: 0.14, pitch: 0.42, lighting: 'dusk', weather: 'none', season: 'summer', interior: false },
  kadathCastle:     { region: 'kadathSunset',   cx: 0,    cz: -18,  dist: 52.0, fy: 11.0, floorY: 3.49, yaw: -0.18, pitch: 0.34, lighting: 'abyss_indigo', weather: 'none', season: 'winter', interior: false },
  sunsetFountain:   { region: 'kadathSunset',   cx: 0,    cz: 12.5, dist: 28.0, fy: 1.8,  floorY: 0.46, yaw: 0.08, pitch: 0.56, lighting: 'yoth_crimson', weather: 'none', season: 'summer', interior: false },
  catStardustBridge:{ region: 'kadathSunset',   cx: 15,   cz: 17,   dist: 34.0, fy: 2.5,  floorY: 0.46, yaw: -0.45, pitch: 0.42, lighting: 'starry_night', weather: 'none', season: 'winter', interior: false },
  mirrorCorridor:   { region: 'jianghaiAlt',    cx: 3,    cz: 33,   dist: 30.0, fy: -0.6, floorY: -1.96, yaw: 0.16, pitch: 0.62, lighting: 'yoth_crimson', weather: 'none', season: 'summer', interior: false },
  mirrorLibrary:    { region: 'jianghaiAlt',    cx: 22.5, cz: 32,   dist: 25.0, fy: -0.6, floorY: -1.96, yaw: -0.12, pitch: 0.62, lighting: 'dusk', weather: 'none', season: 'summer', interior: false },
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
  clinic:      { ...ark('clinic',       { lighting: 'day', dist: 20.5 }), floorY: 2.96, fy: 2.4, pitch: 0.66 },
  clinicNight: { ...ark('clinic',       { lighting: 'night', dist: 20.5 }), floorY: 2.96, fy: 2.4, pitch: 0.66 },
  archive:     ark('archive',      { lighting: 'indoor_dim', interior: true }),
  library:     ark('library',      { lighting: 'day', dist: 19.0 }),
  midnight:    ark('library',      { lighting: 'night', dist: 18.5 }),
  stacks:      ark('library',      { lighting: 'indoor_warm', interior: true }),
  avenue:      ark('avenue',       { lighting: 'day', dist: 17.0 }),
  square:      ark('square',       { lighting: 'day', dist: 18.5 }),
  dorm:        { ...ark('dorm',         { lighting: 'dusk', dist: 13.8 }), floorY: 1.96, fy: 2.6, yaw: -0.68, pitch: 1.12 },
  room:        { ...ark('dorm', {lighting:'indoor_warm', dist:10.6}), openRoom:true, cx:L['dorm'].x + 0, baseY: 1.8, fy: 2.6, yaw: -0.58, pitch: 1.06 },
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
  carterGround: { ...ark('carterMansion', { lighting: 'rainy_night', dist: 21.5 }), floorY: 2.2, fy: 3.1, pitch: 0.54 },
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
        { key: 'apartmentDoor', label: '辛普森公寓 · 门前', cast: [[scholar, -0.93, 0.11], [grace, 0.16, 0.03], [DIALOGUE_PORTRAITS.duraji.name, 1.16, -0.31]] }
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
      summary: '初雪落上密大庭院。一封来自皮克曼老宅的请柬，为这个寒假引出了一段地底之行。',
      stops: [
        { key: 'winterCampus', label: '密大校园', cast: [[scholar, 0.55, 2.95], [friend, 1.55, 2.15], [grace, 2.15, 1.45]] },
        { key: 'winterGarden', label: '花园咖啡', cast: [[scholar, -0.9, 1.6], [ann, 0.9, 2.0]] },
        { key: 'pickmanManor', label: '皮克曼老宅 · 外庭', cast: [[scholar, -1.678, 1.622, 'standing', 2.9], [friend, -1.433, 4.533, 'standing', 2.4]] },
        { key: 'pickmanParlor', label: '皮克曼老宅 · 会客室', cast: [[scholar, -0.9, 1.6], ['纳尔逊·皮克曼', 0.9, 1.5]] },
      ],
    },
    {
      id: '3.2', title: '宾格镇与土丘', date: '2025.12.23',
      summary: '推荐信的余温未散。循着俄克拉荷马州荒原上的古老传说，邵杨与安停在一座幽蓝微光的小丘前。',
      stops: [
        { key: 'winterDorm', label: '男生宿舍', cast: [[scholar, -0.778, 1.022]] },
        { key: 'knyanEntry', label: '宾格镇 · 地下入口', cast: [[scholar, -1.1, 2.2], [ann, 1.1, 1.8]] },
      ],
    },
    {
      id: '3.3', title: '黄金城撒托', date: '2025.12.24',
      summary: '极光般的地下穹顶下，一座金碧辉煌却寂静得反常的古城缓缓展开。汽笛声在黑暗隧道里渐远。',
      stops: [
        { key: 'tsathCity', label: '黄金城撒托', cast: [[scholar, -1.6, 2.2], [ann, 0.0, 2.6], ['让', 1.6, 2.1]] },
        { key: 'yothWasteland', label: '幽嘶荒原', cast: [[scholar, -0.9, 1.8], ['让', 1.1, 1.6]] },
      ],
    },
    {
      id: '3.4', title: '幽嘶惊变', date: '2025.12.24',
      summary: '赤红微光笼罩失落的荒原，熟悉的咒语忽然归于沉寂。车厢门外，有什么正在悄然逼近。',
      stops: [
        { key: 'yothWasteland', label: '幽嘶荒原', cast: [[scholar, -1.6, 2.0], ['让', -0.1, 1.8], ['蛇人', 1.7, 1.5, 'serpentMan']] },
      ],
    },
    {
      id: '3.5', title: '五分之一', date: '2025.12.25',
      summary: '幽暗的车厢里，另一个清醒的声音低低响起。两个沉默的背影走出残骸，迎向昏红的雾气。',
      stops: [
        { key: 'yothWasteland', label: '幽嘶岗哨', cast: [[scholar, -1.0, 1.9], ['让', 1.0, 2.1]] },
      ],
    },
    {
      id: '3.6', title: '恩凯祭坛', date: '2025.12.25',
      summary: '黑玄武岩神庙深处，烛火映照着古老石像。少年没有退后，而时间的裂隙已在静默中张开。',
      stops: [
        { key: 'nkaiTemple', label: '恩凯神庙', cast: [[scholar, -0.800, 2.350], ['让', 1.210, 2.608]] },
      ],
    },
    {
      id: '3.7', title: '撒托斗兽', date: '2025.12.27',
      summary: '从空白的记忆中醒来，掌声与喧嚣如潮水般涌动。铁盔滑落的一瞬，人群之中有人怔在原地。',
      stops: [
        { key: 'tsathArena', label: '撒托斗兽场', cast: [[scholar, -1.8, 1.8], ['让', -0.3, 2.2], [ann, 1.2, 1.9], ['吉因阿耿', 2.5, 1.5]] },
        { key: 'jianghaiStation', label: '江海火车站', cast: [['李华', -0.9, 2.1], ['林娴', 1.0, 1.9]] },
      ],
    },
    {
      id: '3.8', title: '暗誓归乡', date: '2025.12.28–12.30',
      summary: '有些承诺只能在离开前低声立下。风雪覆满江海站台，两位陌生的迎客者早已在出口等候。',
      stops: [
        { key: 'tsathCity', label: '撒托议会厅', cast: [[scholar, -1.8, 2.2], [ann, -0.3, 2.4], ['吉因阿耿', 1.3, 2.1], ['昆扬人', 2.7, 1.8]] },
        { key: 'jianghaiStation', label: '江海站广场', cast: [[scholar, -1.5, 2.1], ['李华', 0.2, 2.3], ['林娴', 1.8, 1.9]] },
      ],
    },
    {
      id: '3.9', title: '江海暗流', date: '2026.01.02',
      summary: '冬夜的老街飘着烟火气，旧友重逢本该寻常。只是灯影散去后，有人听见了不该存在的低语。',
      stops: [
        { key: 'jianghaiStreet', label: '江海老街', cast: [[scholar, -1.6, 2.0], ['闫良', -0.2, 2.3], ['李华', 1.0, 2.8], ['林娴', 2.2, 2.2]] },
      ],
    },
    {
      id: '3.interlude40', title: '间章 · 失踪档案', date: '2025.12.30–2026.01.07',
      summary: '四份残缺的回收记录与模糊的监控画面，悄然指向雨夜闭馆后的那座艺术馆。',
      stops: [
        { key: 'jianghaiGallery', label: '江海艺术馆', cast: [['闫良', 0.0, 2.2]] },
      ],
    },
    {
      id: '3.10', title: '蜡像馆之夜', date: '2026.01.07',
      summary: '醒来时，雨声被厚重的展厅门隔绝。一具具过于逼真的蜡像间，旧友的笑容显得略微生硬。',
      stops: [
        { key: 'jianghaiGallery', label: '艺术馆外庭', cast: [[scholar, -1.1, 2.2], ['闫良', 1.1, 2.0]] },
        { key: 'galleryHall', label: '艺术馆正厅', cast: [[scholar, -1.1, 1.9], ['闫良', 1.1, 1.8]] },
      ],
    },
    {
      id: '3.11', title: '时间展厅的敲门声', date: '2026.01.08',
      summary: '零点将近，黑暗里的脚步越来越近。贴满符箓的木门另一侧，忽然传来了熟悉的声音。',
      stops: [
        { key: 'galleryHall', label: '时间展厅', cast: [[scholar, -1.0, 1.8], ['闫良', 1.1, 2.0]] },
      ],
    },
    {
      id: '3.12', title: '时停回环', date: '2026.01.08',
      summary: '座钟的指针停在零点。隔着一扇封门，那些被时间吞没的日子缓缓浮现。',
      stops: [
        { key: 'galleryHall', label: '时间展厅', cast: [[scholar, -1.1, 1.8], ['闫良', 1.0, 1.9]] },
      ],
    },
    {
      id: '3.13', title: '拨动破晓', date: '2026.01.08',
      summary: '唯有让停滞的齿轮重新转动，天亮才会到来。只是黎明之前的阴影，从来不会轻易放手。',
      stops: [
        { key: 'galleryHall', label: '时间展厅', cast: [[scholar, -1.6, 1.8], ['闫良', 0.0, 2.1], ['李华', 2.150, 1.700]] },
        { key: 'jianghaiGallery', label: '艺术馆外庭', lighting: 'dusk', weather: 'none', cast: [[scholar, -1.0, 2.2], ['李华', 1.0, 2.0]] },
      ],
    },
    {
      id: '3.14', title: '深夜群星', date: '2026.01.22',
      summary: '病愈后的夜风清冷而宁静。天台上的那场长谈，为漫长寒假画上了未完的句点。',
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
      summary: '返校途中，车窗外掠过一抹苍白的石影。档案馆的桌面，静静放着一份来自遥远时代的邀请函。',
      stops: [
        { key: 'winterCampus', label: '密大校园', lighting: 'day', season: 'spring', weather: 'none', cast: [[scholar, -0.579, 3.216], [friend, 0.8, 2.0], [grace, 1.711, 1.411]] },
        { key: 'ward', label: '圣玛丽病房', cast: [[scholar, -0.5, 0.4], [ann, 0.9, -0.2], [dan, 1.5, 0.6]] },
        { key: 'archive', label: '档案馆', cast: [[scholar, -0.7, 0.4], [mentor, 0.6, 0.2], ['史都华', 1.4, -0.4]] },
      ],
    },
    {
      id: '4.2', title: '纳克特的邀请', date: '2026.03.01',
      summary: '街角偶遇的先知递来一幅未署名的画。纸上的城市轮廓，早在一亿年前便已矗立。',
      stops: [
        { key: 'winterCampus', label: '密大校园', lighting: 'night', season: 'spring', weather: 'none', cast: [[scholar, -0.800, 3.100], [mentor, 1.0, 1.8]] },
        { key: 'winterGarden', label: '花园咖啡', lighting: 'day', season: 'spring', weather: 'none', cast: [[scholar, -1.1, 2.1], [friend, 0.5, 1.9], [grace, 1.9, 1.8]] },
        { key: 'winterCampus', label: '密大街角', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[scholar, 0.400, 2.000], [seer, 1.450, 1.900]] },
      ],
    },
    {
      id: '4.3', title: '邵杨在纳克特', date: '2026.03.03',
      summary: '医院窗下一次短暂的对视，掀开了七年前的旧事。临行前的夜晚，记忆被谨慎地封上了锁。',
      stops: [
        { key: 'winterCampus', label: '密大街角', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[scholar, -0.800, 3.100], [seer, 0.9, 1.9]] },
        { key: 'clinic', label: '圣玛丽医院', lighting: 'day', season: 'spring', weather: 'none', cast: [[scholar, -0.9, 3.4, 'standing', 0], ['简森', 0.8, 0.2, 'standing', 2.96]] },
        { key: 'witchHouse', label: '皮克曼街东197号', lighting: 'night', season: 'spring', weather: 'none', cast: [['简森', -0.7, 2.5], ['小维', 0.9, 2.5]] },
        { key: 'winterDorm', label: '男生宿舍', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[scholar, -0.7, 1.6], [friend, 0.9, 1.6]] },
        { key: 'library', label: '图书馆自习室', cast: [[scholar, -0.9, 0.3], [friend, 1.150, 0.200], [grace, 2.150, 0.100]] },
      ],
    },
    {
      id: '4.4', title: '初醒白垩纪', date: '白垩纪 · 约一亿年前',
      summary: '砂岩穹顶与玄武岩高塔刺破苍穹。陌生的视野与触角，悄声宣告着这场漫长交换的开始。',
      stops: [
        { key: 'cretaceous', label: '纳克特城', cast: [[scholar, -0.961, 2.739, 'yith'], ['伊斯1096', 1.489, 2.089, 'yith']] },
        { key: 'yithChamber', label: '精神交换仪室', cast: [[scholar, -0.5, 1.8, 'yith'], ['伊斯1096', 1.0, 1.6, 'yith']] },
        { key: 'winterDorm', label: '男生宿舍', lighting: 'night', season: 'spring', weather: 'none', cast: [['“伊斯1219”', -0.778, 1.022]] },
      ],
    },
    {
      id: '4.5', title: '大图书馆', date: '白垩纪 · 约一亿年前',
      summary: '落日与白雾漫过巨蕨。宏阔的档案殿堂静谧如海，而在时间另一端，陌生的记录正悄然启封。',
      stops: [{ key: 'cretaceous', label: '纳克特大图书馆', cast: [[scholar, -0.490, 2.308, 'yith'], ['伊斯1096', 1.489, 1.989, 'yith']] }],
    },
    {
      id: '4.interlude51', title: '幕间 · 连接记录', date: '████.██.██',
      summary: '跨越亿万年的静默中，几段冷峻的观测日志逐行亮起。',
      stops: [{ key: 'yithChamber', label: '精神交换仪室', cast: [['“伊斯1219”', 0.0, 1.8, 'yith']] }],
    },
    {
      id: '4.6', title: '南极与冈瓦纳', date: '白垩纪 · 约一亿年前',
      summary: '南极尚与旧陆相连。在温暖的史前季风里，一位异族学者与他结伴同行。',
      stops: [{ key: 'gondwana', label: '冈瓦纳古陆', cast: [[scholar, -4.4, 0.4, 'yith'], ['伊斯1925', -2.6, 0.4, 'yith']] }],
    },
    {
      id: '4.7', title: '飞天水螅', date: '白垩纪 · 约一亿年前',
      summary: '无窗黑塔下的风声忽而变得刺耳。有些本该沉睡在历史尘埃里的东西，并未真正离去。',
      stops: [{ key: 'pnakotusTower', label: '无窗黑塔', cast: [[scholar, 0.2, 6.2, 'yith'], ['伊斯1925', 1.8, 6.2, 'yith']] }],
    },
    {
      id: '4.8', title: '电击炮', date: '白垩纪 · 约一亿年前',
      summary: '形似旧式相机的造物撕开昏暗。在理性与远古梦魇的对峙里，边界第一次变得清晰。',
      stops: [{ key: 'gondwana', label: '冈瓦纳湖畔', cast: [[scholar, -4.4, 0.4, 'yith'], ['伊斯1925', -2.6, 0.4, 'yith']] }],
    },
    {
      id: '4.9', title: '理性之族', date: '白垩纪 · 约一亿年前',
      summary: '征服了时间的种族，为何依旧对黑暗心存戒备？答案散落在高塔无尽的书页之间。',
      stops: [{ key: 'cretaceous', label: '纳克特档案塔', cast: [[scholar, -0.961, 2.739, 'yith'], ['伊斯1925', 1.389, 2.089, 'yith']] }],
    },
    {
      id: '4.10', title: '城中审讯', date: '白垩纪 · 约一亿年前',
      summary: '所有看似平和的问询，都带着精准的刻度。被锁进记忆深处的秘密，正经受不动声色的试探。',
      stops: [{ key: 'cretaceous', label: '纳克特议事塔', cast: [[scholar, -0.600, 2.350, 'yith'], ['伊斯1096', 1.489, 2.089, 'yith']] }],
    },
    {
      id: '4.11', title: '双线通信', date: '2026.03.07–03.20',
      summary: '两个时代的讯息在裂隙里短暂交汇。远处的倒计时，已不知不觉走近。',
      stops: [{ key: 'cretaceous', label: '纳克特城', cast: [[scholar, -0.600, 2.350, 'yith'], [friend, 1.389, 1.989], [grace, 2.608, 2.010]] }],
    },
    {
      id: '4.interlude58', title: '幕间 · 简森档案', date: '2026.03',
      summary: '一卷遗留的实习录音，把吉尔曼与旧日的魔女屋重新连成了一条暗线。',
      stops: [
        { key: 'archive', label: '档案馆', cast: [['简森', 0.0, 0.3]] },
        { key: 'witchHouse', label: '魔女之屋', cast: [['简森', -0.4, 2.0]] },
      ],
    },
    {
      id: '4.12', title: '阿卡姆暗查', date: '2026.03.13–03.17',
      summary: '阿卡姆的旧宅与阁楼之间，查理与格蕾循着奇异夹角，一点点逼近尘封的往事。',
      stops: [
        { key: 'winterCampus', label: '密大校园', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[friend, -0.900, 3.100], [grace, 0.9, 1.9]] },
        { key: 'witchHouse', label: '魔女之屋', lighting: 'dusk', season: 'spring', weather: 'none', cast: [[friend, -1.0, 2.6], [grace, 0.9, 2.6]] },
        { key: 'witchHouseInterior', label: '吉尔曼阁楼', cast: [[friend, -0.9, 1.2], [grace, 1.0, 1.2]] },
      ],
    },
    {
      id: '4.13', title: '古老者', date: '白垩纪 · 约一亿年前',
      summary: '穿过极地乳白色的浓雾，星形高塔静静矗立在阴翳苍穹下，风中隐约传来低沉的鸣响。',
      stops: [
        { key: 'elderCity', label: '古老者之城', cast: [['“伊斯1219”', -2.042, 6.867, 'yith'], ['古老者', 1.200, 6.700, 'elderThing']] },
        { key: 'yithChamber', label: '精神交换仪室', cast: [['伊斯1096', -0.8, 1.8, 'yith'], ['“伊斯1219”', 0.9, 1.7, 'yith']] },
      ],
    },
    {
      id: '4.14', title: '教团内应', date: '2026.03.07',
      summary: '图书馆书架之间的只言片语，将所有异常的箭头重新指向了同一座山。',
      stops: [{ key: 'library', label: '奥恩图书馆', cast: [[scholar, -0.8, 0.3], [friend, 1.050, 0.200], [grace, 1.6, 0.2]] }],
    },
    {
      id: '4.15', title: '三月二十日', date: '2026.03.20',
      summary: '散落的时间线骤然收束，数百年间的旧日回声在同一夜同时叩响。',
      stops: [{ key: 'cretaceous', label: '纳克特城', cast: [['“伊斯1219”', -0.511, 2.189, 'yith'], [friend, 1.716, 2.021], [grace, 2.408, 2.010]] }],
    },
    {
      id: '4.16', title: '束缚与审讯', date: '1692',
      summary: '火把映亮冰冷石墙。隔着幽暗栅栏，一个怯生生的声音在十七世纪的黑夜里低低响起。',
      stops: [
        { key: 'salemPrison', label: '塞勒姆石牢', cast: [[friend, -2.25, 1.5], ['马瑟大人', -1.20, 1.55], ['小柯顿·马瑟', -0.18, 1.5], ['凯夏·梅森', 2.3, 1.4]] },
        { key: 'salem', label: '塞勒姆密林', cast: [[friend, -0.6, 1.8]] },
      ],
    },
    {
      id: '4.17', title: '睡眠与梦痕', date: '2026.03.10–03.11',
      summary: '夜色笼罩寝室。在梦与清醒交界处，一位陌生的过客正静静打量着这个属于人类的世界。',
      stops: [{ key: 'winterDorm', label: '男生宿舍', lighting: 'night', season: 'spring', weather: 'none', cast: [['“伊斯1219”', -1.578, 1.022], [friend, 0.022, 1.022]] }],
    },
    {
      id: '4.18', title: '江海与暗流', date: '2026.03.12–04.10',
      summary: '隔着太平洋的两座城同时泛起涟漪。春风渐暖，一份本不该存在的记录悄悄浮出水面。',
      stops: [
        { key: 'jianghaiStreet', label: '江海街道', lighting: 'night', season: 'spring', weather: 'none', cast: [['李华', -0.9, 2.0], ['林娴', 0.611, 2.289]] },
        { key: 'meadowHill', label: '草甸山', lighting: 'dusk', season: 'spring', weather: 'none', cast: [['“伊斯1219”', -0.8, 2.0], ['艾莉', 0.8, 1.9]] },
      ],
    },
    {
      id: '4.19', title: '对质与揭露', date: '2026.04.10',
      summary: '停滞块里的午后茶叙平静如水，唯有彼此放在桌面上的底牌，带着冷冽的锋芒。',
      stops: [{ key: 'winterDorm', label: '男生宿舍', lighting: 'day', season: 'spring', weather: 'none', cast: [['“伊斯1219”', -1.578, 1.022], [grace, 0.022, 1.022]] }],
    },
    {
      id: '4.20', title: '五朔节篝火', date: '2026.04.30',
      summary: '篝火与欢笑点亮春夜山谷。当午夜的吟唱落下最后一个音节，地面传来了轻微的震颤。',
      stops: [{ key: 'meadowBonfire', label: '草甸山 · 篝火坪', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', -3.0, 4.2], ['艾莉', -1.2, 4.2]] }],
    },
    {
      id: '4.21', title: '恐怖猎手', date: '2026.04.30',
      summary: '夜色被漆黑的羽翼撕开。人群四散的谷口，一声清脆的银铃迎风响起。',
      stops: [{ key: 'meadowHill', label: '草甸山谷', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', -2.2, 5.2], ['艾莉', -0.7, 5.2], [seer, 0.9, 5.2]] }],
    },
    {
      id: '4.22', title: '对峙詹金', date: '2026.04.30',
      summary: '展馆与山谷在同一时刻亮起异样的光。所有的伏笔，都在今夜汇向同一个焦点。',
      stops: [
        { key: 'exhibitionHall', label: '密大展览馆', cast: [[grace, -0.9, 1.8], [dan, 0.9, 1.8]] },
        { key: 'meadowHill', label: '草甸山祭坛', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', -1.8, 4.6], ['奥伯伦·詹金', 1.4, 4.6]] },
      ],
    },
    {
      id: '4.23', title: '1692 塞勒姆', date: '1692',
      summary: '夜林掩藏了逃亡的足迹。地窖深处泛黄的手记，第一次写下了一个陌生的名字。',
      stops: [
        { key: 'salemManor', label: '马瑟庄园', cast: [[friend, -1.6, 4.4], ['小柯顿·马瑟', 0.4, 4.4]] },
        { key: 'salem', label: '塞勒姆密林', cast: [[friend, -10.948, 0.541]] },
      ],
    },
    {
      id: '4.24', title: '展览馆与空枪', date: '2026.05.01',
      summary: '密闭的展厅里尘埃翻涌；而远方山谷中，那把冰冷的枪正静静等待着最后一次响声。',
      stops: [
        { key: 'exhibitionHall', label: '密大展览馆', cast: [[dan, -0.4, 1.6]] },
        { key: 'meadowHill', label: '草甸山', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', 0.0, 1.8]] },
      ],
    },
    {
      id: '4.25', title: '1925的终局', date: '2026.05.01',
      summary: '漫长的一夜终究走向尽头。有人等来了黎明的微光，也有人在黑暗里停下了脚步。',
      stops: [
        { key: 'exhibitionHall', label: '密大展览馆', cast: [[dan, -0.7, 1.6], [grace, 0.7, 1.6]] },
        { key: 'meadowHill', label: '草甸山', lighting: 'salem_night', season: 'spring', weather: 'none', cast: [['伊斯1925', -1.6, 4.6], ['德克斯特', 1.4, 4.6]] },
      ],
    },
    {
      id: '4.26', title: '水螅暴走', date: '白垩纪 · 约一亿年前',
      summary: '刺耳的警报声穿透砂岩长廊。这座自诩理性的宏伟之城，迎来了它最仓皇的时刻。',
      stops: [{ key: 'yithChamber', label: '纳克特医疗点', cast: [[scholar, -1.4, 1.8, 'yith'], ['伊斯1925', 0.2, 1.8, 'yith'], ['纳克特管理者', 1.8, 1.7, 'yith']] }],
    },
    {
      id: '4.27', title: '风吹澳洲', date: '1935',
      summary: '砂砾与夜风掠过荒漠废墟。一册跨越亿年的中文手记，在异乡的星光下被轻轻翻开。',
      stops: [
        { key: 'australia1935', label: '澳洲荒漠废墟', lighting: 'outback_moon', cast: [['神秘男子', 0.8, 2.2]] },
        { key: 'yithChamber', label: '精神交换仪室', lighting: 'subterranean_blue', cast: [['伊斯1925', 0.0, 1.8, 'yith']] },
      ],
    },
    {
      id: '4.interlude74', title: '幕间 · 奥德赛变相', date: '白垩纪 — 现代',
      summary: '草甸山的火光、纳克特的电网与澳洲荒漠的一缕风。',
      stops: [
        { key: 'meadowHill', label: '草甸山', lighting: 'salem_night', cast: [] },
        { key: 'yithChamber', label: '纳克特', lighting: 'subterranean_blue', cast: [] },
        { key: 'australia1935', label: '澳洲荒漠废墟', lighting: 'outback_moon', cast: [] },
      ],
    },
    {
      id: '4.28', title: '约定与归来', date: '████–2026.06',
      summary: '“我会回来的，这是约定。”一句轻声的承诺，越过千万年尘埃，终于落回熟悉的夏夜。',
      stops: [
        { key: 'yithChamber', label: '纳克特审讯室', cast: [['伊斯1925', -0.9, 1.8, 'yith'], ['纳克特管理者', 1.0, 1.8, 'yith']] },
        { key: 'ancientYan', label: '苍山山亭', cast: [['伊斯1925', -0.479, 3.416], ['苍山女孩', 1.321, 3.416]] },
        { key: 'meadowHill', sceneState: 'aftermath', label: '草甸山', lighting: 'day', season: 'summer', weather: 'none', cast: [[scholar, -0.8, 2.0]] },
      ],
    },
    {
      id: '4.bonus', title: '番外 · 1925的录音', date: '████.██.██',
      summary: '磁带轻轻转动，一声迟到了约一亿年的问候在静谧中响起。',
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
      summary: '出院归乡的盛夏本该闲适。直到夜色里的苍山村口，堂弟拨来了一通语气发颤的电话。',
      stops: [
        { key: 'fair', label: '江海街道', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -0.4, 2.0]] },
        { key: 'home', label: '江海家中', cast: [[scholar, -0.7, 0.5], ['邵母', 0.9, 0.4]] },
        { key: 'cangshanVillage', label: '苍山农院', lighting: 'starry_night', season: 'summer', weather: 'none', cast: [[scholar, -1.6, 4.4], ['邵堂', 0.0, 4.4], ['大伯', 1.6, 4.4]] },
      ],
    },
    {
      id: '5.2', title: '苍山少年', date: '2026.07',
      summary: '十岁的少年默默记下那个古怪的夏天：方正的石块、山腹里的暗洞，以及渐渐变得陌生的熟面孔。',
      stops: [
        { key: 'cangshanVillage', label: '苍山农院', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [['邵堂', 1.2, 2.5]] },
        { key: 'cangshanTomb', label: '古墓洞口', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [['邵堂', 0.2, 2.6, 'fallen']] },
      ],
    },
    {
      id: '5.3', title: '墓穴鳞影', date: '2026.07',
      summary: '农家灯火与山腹黑暗交错。湿冷的石壁深处，某种不属于人间的轮廓悄然显现。',
      stops: [
        { key: 'cangshanVillage', label: '苍山农院', lighting: 'starry_night', season: 'summer', weather: 'none', cast: [['邵堂', -1.6, 4.4], [scholar, 0.0, 4.4], ['大伯', 1.6, 4.4]] },
        { key: 'cangshanTomb', label: '古墓洞口', lighting: 'alpine_mist', season: 'summer', weather: 'none', cast: [[scholar, -0.6, 2.8]] },
      ],
    },
    {
      id: '5.4', title: '苍山之行', date: '2026.07.04',
      summary: '清晨的山雾尚未散去。邵杨带着堂弟沿着陡径重返旧址，身后却响起了熟悉的脚步声。',
      stops: [{ key: 'cangshanSlope', label: '苍山山径', lighting: 'alpine_mist', season: 'summer', weather: 'none', cast: [[scholar, -1.4, 1.8], ['邵堂', 0.1, 1.9], ['大伯', 1.6, 1.8]] }],
    },
    {
      id: '5.5', title: '罗伊格尔', date: '2026.07.05',
      summary: '旧印在山风中微微发烫。尘封的石碑上，刻着一个早已不该再被提起的名字。',
      stops: [{ key: 'cangshanTomb', label: '古墓入口', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [[scholar, -0.2, 2.8]] }],
    },
    {
      id: '5.6', title: '祖先的陵墓', date: '2026.07.05',
      summary: '幽暗墓室里沉睡着远古的遗物与旧誓。当最后一声低语落下，山腹深处传来隆隆回响。',
      stops: [
        { key: 'ancientYan', label: '古墓内室', lighting: 'starry_night', season: 'summer', weather: 'none', cast: [[scholar, -0.6, 3.5], ['邵堂', 1.0, 3.5]] },
        { key: 'cangshanTomb', label: '古墓废墟', lighting: 'starry_night', season: 'summer', weather: 'none', cast: [[scholar, -0.6, 2.8, 'fallen'], ['邵堂', 1.0, 2.8]] },
      ],
    },
    {
      id: '5.7', title: '蒙布雕塑', date: '2026.07',
      summary: '市郊废厂的寂静里矗立着蒙布雕塑。窗边的光影中，一枚玻璃镇纸折射出异样的色泽。',
      stops: [{ key: 'jianghaiStreet', label: '雕塑工作室', lighting: 'summer_sun', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.18, anomalyRadius: 8.5, cast: [[scholar, -1.5, 0.2], ['沈山', 0.0, 0.3], ['齐颜', 1.5, 0.2]] }],
    },
    {
      id: '5.8', title: '江海暗调查', date: '2026.07',
      summary: '盛夏的校园树荫浓密，街角却浮动着若有似无的异样色彩。旧友的踪迹似乎近在咫尺。',
      stops: [{ key: 'jianghaiStreet', label: '雕塑工作室', lighting: 'summer_sun', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.34, anomalyRadius: 10.0, cast: [[scholar, -1.5, 0.2], ['沈山', 0.0, 0.3], ['齐颜', 1.5, 0.2]] }],
    },
    {
      id: '5.9', title: '齐颜的告别', date: '2026.07',
      summary: '晴空下的站台喧嚣而明亮。她把那个难以言明的梦折进记忆，转身走入人潮。',
      stops: [{ key: 'jianghaiStation', label: '江海火车站', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -1.0, 1.8], ['齐颜', 1.0, 1.8]] }],
    },
    {
      id: '5.interlude86', title: '幕间 · 泥石流报道', date: '2026.07.05–07.12',
      summary: '公开通报里写着“一切如常”，唯有凌晨的私人笔记记下了山间未曾散去的暗涌。',
      stops: [
        { key: 'cangshanTown', label: '苍山镇', lighting: 'alpine_mist', season: 'summer', weather: 'none', cast: [[scholar, 0.2, -1.2]] },
        { key: 'mountain', label: '苍山', lighting: 'alpine_mist', season: 'summer', weather: 'none', cast: [['李华', 0.0, 2.0]] },
      ],
    },
    {
      id: '5.10', title: '七十二小时', date: '2026.07',
      summary: '一条突如其来的匿名帖子，把盛夏的江海悄悄推向了漫长的倒计时。',
      stops: [
        { key: 'jianghaiHospital', label: '特别组办公室', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -0.8, 1.9], ['李华', 0.9, 1.9]] },
        { key: 'jianghaiStreet', label: '江海西区荒地', lighting: 'dusk', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.54, anomalyRadius: 11.0, cast: [[scholar, -0.8, 0.2]] },
      ],
    },
    {
      id: '5.11', title: '江海人民公园', date: '2026.07',
      summary: '蝉鸣落满林荫道，阳光下的一草一木显得过于鲜亮。喧嚣尽头，一个意想不到的背影停住了脚步。',
      stops: [
        { key: 'jianghaiUni', label: '江海大学', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -0.9, 2.0], ['闫良', 0.8, 1.9]] },
        { key: 'jianghaiStreet', label: '雕塑工作室', lighting: 'summer_sun', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.74, anomalyRadius: 11.5, cast: [[scholar, -1.5, 0.2], ['沈山', 0.0, 0.3], ['李华', 1.5, 0.2]] },
      ],
    },
    {
      id: '5.12', title: '群星之色彩', date: '2026.07',
      summary: '无法名状的光晕在荒地上空缓缓凝聚。最后的倒计时归零前，夜风里弥漫着焦灼与尘埃。',
      stops: [
        { key: 'jianghaiStreet', label: '雕塑工作室', lighting: 'yoth_crimson', season: 'summer', weather: 'colour_spores', anomaly: 'overgrowth', sporeLevel: 0.88, anomalyRadius: 11.5, cast: [[scholar, -1.2, 0.4], ['沈山', 0.5, 0.4, 'fallen']] },
        { key: 'jianghaiStreet', label: '江海西区荒地', lighting: 'colour_storm', season: 'summer', weather: 'colour_ascent', anomaly: 'withered', sporeLevel: 1.0, anomalyRadius: 12.5, cast: [[scholar, -1.5, 0.4], ['李华', 0.1, 0.4, 'fallen'], ['钟辰', 1.7, 0.4]] },
      ],
    },
    {
      id: '5.break', title: '休幕 · 第二幕前夜', date: '████.██.██',
      summary: '灯火通明的桌边笑语未散。纸页翻动一声，幕间之外，下一场序曲正悄然落子。',
      stops: [{ key: 'boardGameShop', label: '桌游店', cast: [['KP', 0.0, -3.05], [scholar, -2.1, 1.4], ['李华', 0.0, 3.0], ['林娴', 2.1, 1.4]] }],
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
      summary: '秋风卷过返校日，一纸南极邀约尚待答复。一场有猫闯入的梦境之后，镜中映出了陌生的轮廓。',
      stops: [
        { key: 'square', label: '密大校园', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[scholar, -0.8, 2.0]] },
        { key: 'office', label: '地质学系办公室', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.7, 0.4], [mentor, 0.8, 0.3]] },
        { key: 'room', label: '男生宿舍', lighting: 'indoor_dim', weather: 'none', cast: [[scholar, -0.5, 0.5, 'cat'], [friend, 1.1, 0.5]] },
      ],
    },
    {
      id: '6.2', title: '新变形记', date: '2026.09',
      summary: '四爪踏过秋日的草坪，喧闹的校园忽然显得格外高大。在恍惚的缝隙里，旧日教室悄然浮现。',
      stops: [
        { key: 'room', label: '男生宿舍', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.5, 0.5, 'cat']] },
        { key: 'square', label: '哈尔西广场', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[scholar, -1.4, 2.0, 'cat'], ['乌撒黑猫', -0.4, 2.2, 'blackCat'], [friend, 0.8, 2.0], [grace, 1.9, 1.9]] },
      ],
    },
    {
      id: '6.3', title: '心城与记忆教室', date: '████.██.██',
      summary: '虚空里逐级铺展的大理石阶梯通向寂静深处。黑猫依偎脚边，粉笔味仿佛从记忆那头飘来。',
      stops: [
        { key: 'dreamSteps', label: '虚空台阶', lighting: 'starry_night', season: 'winter', weather: 'fog', cast: [[scholar, -0.6, 1.8], ['乌撒黑猫', 0.4, 2.1, 'blackCat']] },
        { key: 'jhClassroom', label: '江海中学教室', lighting: 'indoor_dim', season: 'summer', weather: 'none', cast: [[scholar, -0.6, -2.5], ['乌撒黑猫', 0.6, -2.2, 'blackCat']] },
      ],
    },
    {
      id: '6.4', title: '十三人仪式', date: '████.██.██',
      summary: '老旧灯管在头顶轻颤，十二道静默的身影排成圆阵。空出的最后一个位置，正在等他走近。',
      stops: [{ key: 'jhClassroom', label: '江海中学教室', lighting: 'indoor_dim', season: 'summer', weather: 'spores', cast: [[scholar, -0.6, -2.5], ['乌撒黑猫', 0.6, -2.2, 'blackCat']] }],
    },
    {
      id: '6.5', title: '误入奥拉索尔', date: '████.██.██',
      summary: '幽暗洞窟的尽头吹来了凛冽风雪。那不是归途，而是一座沉默于白雪中的陌生古城。',
      stops: [
        { key: 'tunnel', label: '地下通道', lighting: 'indoor_dim', weather: 'fog', cast: [[scholar, -0.6, 0.5], ['乌撒黑猫', 0.4, 0.7, 'blackCat']] },
        { key: 'olathoeRuins', label: '奥拉索尔废墟', lighting: 'winter_day', season: 'winter', weather: 'snow_fog', cast: [[scholar, -0.8, 7.5, 'simonWrist'], ['乌撒黑猫', 0.8, 7.5, 'blackCat']] },
      ],
    },
    {
      id: '6.6', title: '避风神庙', date: '████.██.██',
      summary: '漫天风雪外，白色神庙内跃动着一簇暖橘的微光。一人一猫围火而坐，夜还很长。',
      stops: [{ key: 'olathoeTemple', label: '白色神庙', lighting: 'winter_night', season: 'winter', weather: 'snow_fog', cast: [[scholar, -1.6, 1.4, 'simonWrist'], ['乌撒黑猫', 1.4, 1.4, 'blackCat']] }],
    },
    {
      id: '6.7', title: '雪原黑帆商船', date: '████.██.██',
      summary: '静寂的雪原广场上横陈着一艘异乡商船。黑帆垂落，幽暗的船舱里藏着陌生的呼吸。',
      stops: [
        { key: 'olathoeWreck', label: '商船残骸', lighting: 'winter_dusk', season: 'winter', weather: 'snow_fog', cast: [[scholar, -1.2, 6.2, 'simonBuds'], ['乌撒黑猫', 0.6, 6.2, 'blackCat']] },
        { key: 'shipGalley', label: '商船厨房', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -1.2, 2.5, 'simonBuds'], ['乌撒黑猫', 0.3, 2.5, 'blackCat']] },
        { key: 'shipCabin', label: '商船客舱', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -1.8, 1.5, 'simonShoulder'], ['乌撒黑猫', -0.4, 1.9, 'blackCat']] },
      ],
    },
    {
      id: '6.8', title: '月亮果与往事', date: '████.██.██',
      summary: '昏暖的舱室与甘甜的陌生果实。当困意悄悄漫上眼帘，现实与旧梦的界线开始松动。',
      stops: [
        { key: 'shipGalley', label: '商船厨房', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -1.2, 2.5, 'simonBuds'], ['乌撒黑猫', 0.3, 2.5, 'blackCat']] },
        { key: 'shipCabin', label: '商船客舱', lighting: 'dusk', weather: 'none', cast: [[scholar, -1.8, 1.5, 'simonBuds'], ['乌撒黑猫', -0.4, 1.9, 'blackCat']] },
        { key: 'jhSchool', label: '江海中学', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -1.4, 1.8], ['闫良', 0.1, 1.9], ['顾玄寒', 1.6, 1.8]] },
      ],
    },
    {
      id: '6.9', title: '飞越奥拉索尔', date: '████.██.██',
      summary: '星夜高空掠过凛冽云海，追逐的暗影直抵深崖。而在现世的办公室里，一通急电骤然响起。',
      stops: [
        { key: 'dreamSky', label: '幻梦境高空', lighting: 'starry_night', season: 'winter', weather: 'snow', cast: [[scholar, -0.6, 1.8, 'simonBuds'], ['乌撒黑猫', 0.4, 2.0, 'blackCat']] },
        { key: 'basaltAbyss', label: '玄武岩海洞', lighting: 'abyss_indigo', season: 'winter', weather: 'fog', cast: [[scholar, -0.6, 1.8, 'simonBuds'], ['乌撒黑猫', 0.5, 2.0, 'blackCat']] },
        { key: 'office', label: '地质学系办公室', lighting: 'indoor_warm', weather: 'none', cast: [[mentor, -1.4, 0.4], ['阿米蒂奇', -0.2, 0.3], [friend, 0.9, 0.4], [grace, 1.9, 0.3]] },
      ],
    },
    {
      id: '6.10', title: '原初之水', date: '████.██.██',
      summary: '秋日的校园照常运转，可“他”的一举一动总透着一丝难以言说的违和。营火旁，查理终究开了口。',
      stops: [
        { key: 'practice', label: '阿卡姆郊外营地', lighting: 'night', season: 'autumn', weather: 'fog', cast: [[scholar, -1.8, 1.8], [friend, -0.6, 1.8], ['艾莉', 0.7, 1.8], ['威尔女士', 1.9, 1.7]] },
        { key: 'square', label: '密大校园', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[scholar, -1.2, 2.0], [friend, 0.2, 2.0], [grace, 1.5, 1.9]] },
      ],
    },
    {
      id: '6.11', title: '乌撒与死灵', date: '2026.09',
      summary: '细雨中的一通电话，隔开了两段错位的清醒。书页之外，失踪的禁忌典籍掀开了新的暗潮。',
      stops: [
        { key: 'winterCampus', label: '密大校园', lighting: 'dusk', season: 'autumn', weather: 'drizzle', cast: [[friend, 0.55, 2.75], [grace, 1.65, 1.85]] },
        { key: 'office', label: '地质学系办公室', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.6, 0.4], [mentor, 0.8, 0.3]] },
      ],
    },
    {
      id: '6.12', title: '心理咨询室', date: '2026.09',
      summary: '咨询室的问话、威德纳地下的书库，以及芝加哥律所门前的脚步——三条线索在秋雨里同时展开。',
      stops: [
        { key: 'ward', label: '心理咨询室', lighting: 'dusk', weather: 'none', cast: [[scholar, -0.8, 0.4], [seer, 0.3, -0.2], ['安妮', 1.1, 0.5]] },
        { key: 'harvardQuad', label: '威德纳图书馆', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[friend,-1.5,5],[grace,0,5],['朱诺',1.5,5]] },
        { key:'harvardVault',label:'哈佛地下书库',lighting:'indoor_dim',weather:'none',cast:[[friend,-2,3.4],[grace,0,3.4],['朱诺',2,3.4]] },
        { key: 'harvardLab', label: '哈佛修复室', lighting: 'indoor_dim', weather: 'none', cast: [[friend,-2.2,3.3],[grace,0,3.3],['朱诺',2.2,3.3]] },
        { key: 'aspinwallFirm', label: '阿斯平沃尔律所', lighting: 'dusk', season: 'autumn', weather: 'drizzle', cast: [['奥萝拉', 0.6, 1.8]] },
      ],
    },
    {
      id: '6.13', title: '奥萝拉与律所', date: '2026.09',
      summary: '落日洒在城际公路上。副驾上的陌生访客轻描淡写地吐出一段隐秘，并留下了一句意味深长的邀约。',
      stops: [
        { key: 'chicagoHighway', label: '芝加哥公路', lighting: 'dusk', season: 'autumn', weather: 'drizzle', cast: [[scholar, -0.7, 2.0], ['奥萝拉', 0.8, 1.9]] },
        { key: 'aspinwallFirm', label: '阿斯平沃尔律所', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [[friend, -0.6, 2.0], [grace, 0.7, 1.8]] },
      ],
    },
    {
      id: '6.interlude104', title: '幕间 · 芝加哥晚餐', date: '2026.09',
      summary: '餐厅二楼的试探、行政楼里的问询，以及北荒夜雾中一场沉默而短暂的照面。',
      stops: [
        { key: 'chicagoRestaurant', label: '芝加哥餐厅', lighting: 'dusk', season: 'autumn', weather: 'drizzle', cast: [[scholar, -1.2, 2.2], ['奥萝拉', 1.8, 2.0]] },
        { key: 'chicagoAlley', label: '餐厅后巷', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [[scholar, -0.6, 1.8]] },
        { key: 'office', label: '地质学系办公室', lighting: 'indoor_dim', weather: 'none', cast: [[mentor, -1.3, 0.4], ['混沌元素调查员', -0.1, 0.4], [friend, 1.0, 0.4], [grace, 2.0, 0.3]] },
        { key: 'jianghaiUni', label: '北荒宿舍楼下', lighting: 'night', season: 'autumn', weather: 'fog', cast: [['李华', -2.0, 4.6], ['宿管大爷', -0.6, 4.6], ['钟辰', 0.8, 4.6], ['顾玄寒', 2.2, 4.6]] },
      ],
    },
    {
      id: '6.14', title: '夕阳之城', date: '████.██.██',
      summary: '空病房里留着一枚红苹果，泛黄书页藏着未知的词条。暮色车站的尽头，橘金色的城池遥遥浮现。',
      stops: [
        { key: 'ward', label: '圣玛丽副楼病房', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.6, 0.4], [friend, 0.7, 0.4]] },
        { key: 'library', label: '奥恩图书馆古籍区', lighting: 'indoor_warm', weather: 'none', cast: [[scholar, -0.6, 0.5]] },
        { key: 'ryStation', label: '阿卡姆车站', lighting: 'dusk', season: 'autumn', weather: 'fog', floorY: 0.43, cast: [[scholar, -0.6, 1.6], ['乌撒黑猫', 0.5, 1.6, 'blackCat']] },
        { key:'sunsetTerrace',label:'夕阳之城',canonSunset:true,lighting:'dusk',weather:'none',cast:[['伦道夫·卡特',-.5,-2.8]] },
      ],
    },
    {
      id: '6.15', title: '旧夏与流淌', date: '████.██',
      summary: '蝉声喧嚣的盛夏午后，少年们走过林间巨石。俯身贴近大地时，幽暗深处似乎有什么正在缓缓流淌。',
      stops: [
        { key: 'jhClassroom', label: '江海中学教室', lighting: 'indoor_warm', season: 'summer', weather: 'none', cast: [[scholar, -1.2, -2.5], ['顾玄寒', 0.3, -2.5], ['闫良', 1.7, -2.5]] },
        { key: 'jhSchool', label: '江海中学球场', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -1.2, 1.8], ['顾玄寒', 0.3, 1.8], ['闫良', 1.7, 1.8]] },
        { key: 'jhMountain', label: '江海山林', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [[scholar, -1.3, 1.6], ['顾玄寒', 0.8, 1.6]] },
      ],
    },
    {
      id: '6.extra', title: '番外 · 失忆醒来', date: '████.██.██',
      summary: '黑暗里醒来，腕表电量微弱得近乎熄灭。门锁之外，未知正在静静等待。',
      stops: [{ key: 'altDarkRoom', label: '未知暗室', cast: [[scholar, -0.8, 0.8]] }],
    },
    {
      id: '6.ne1', title: 'NE1 · 暗室尽头', date: '████.██.██',
      summary: '没有推开那扇门后的无尽寂静。时间停在了 23:14:32。',
      stops: [{ key: 'altDarkRoom', label: '未知暗室', cast: [[scholar, -0.8, 0.8]] }],
    },
    {
      id: '6.15.alt', title: '晚霞车站', date: '████.██.██',
      summary: '晚霞把长街染成金红，久候的灯火终于亮起。只是推开门后，屋里还多了一位安静的客人。',
      stops: [
        { key: 'altSunsetWard', label: '玻璃城大道', lighting: 'dusk', season: 'summer', weather: 'none', cast: [[scholar, -0.4, 4.4], ['邵父', 2.0, 4.2], ['邵母', 3.4, 4.2]] },
        { key:'altApartment',label:'江海公寓',lighting:'indoor_warm',cast:[[scholar,2,.6],['西蒙',-1.2,.8,'bound']] },
        { key:'altApartment',label:'江海公寓',lighting:'indoor_warm',cast:[[scholar,2,.6],['西蒙',-1.2,.8,'fallen']] },
        { key:'altApartment',label:'江海公寓',meal:true,lighting:'indoor_warm',cast:[[scholar,2,.6],['西蒙',-1.2,.8]] },
      ],
    },
    {
      id: '6.16.alt', title: '逢魔时刻', date: '████.██.██',
      summary: '水渍、血日与一遍遍被改写的日记。门轴轻响时，走廊尽头传来了冷静的声音。',
      stops: [
        { key: 'altApartment', label: '江海公寓', lighting: 'indoor_warm', season: 'summer', weather: 'none', cast: [[scholar, 2.0, 0.6], ['西蒙', -1.2, 0.8]] },
        { key: 'altIronCorridor', label: '铁门长廊', lighting: 'yoth_crimson', season: 'summer', weather: 'ash', cast: [['西蒙', -8.0, 4.2]] },
      ],
    },
    {
      id: '6.17', title: '“梦寻秘境卡达斯”', date: '████.██.██', fanfic: true,
      summary: '熟悉的阿卡姆在唇齿间碎成幻影。夕阳之城的露台上，一位久远的梦行者正望向遥远的冰峰。',
      stops: [
        { key: 'sunsetTerrace', label: '夕阳之城露台', lighting: 'dusk', season: 'summer', weather: 'none', cast: [[scholar, -2.0, 3.5], ['伦道夫·卡特', 0.0, 3.4], ['乌撒黑猫', 1.8, 3.5, 'blackCat']] },
        { key: 'kadathCastle', label: '秘境卡达斯', lighting: 'abyss_indigo', season: 'winter', weather: 'snow', cast: [[scholar, 0, 3.5]] },
        { key: 'sunsetFountain', label: '中央喷泉', lighting: 'yoth_crimson', season: 'summer', weather: 'ash', cast: [[scholar, -4.6, 0.5], ['乌撒黑猫', 4.6, 0.5, 'blackCat']] },
      ],
    },
    {
      id: '6.18', title: '你好，西蒙', date: '████.██.██', fanfic: true,
      summary: '镜面夹层的长廊尽头是一间静谧的私人图书室。两个不曾真正对话的灵魂，终于坐到了同一盏灯下。',
      stops: [
        { key: 'mirrorCorridor', label: '血水走廊', lighting: 'yoth_crimson', season: 'summer', weather: 'ash', cast: [[scholar, -1.2, 0.24], ['乌撒黑猫', 1.4, 0.24, 'blackCat']] },
        { key: 'mirrorLibrary', label: '私人图书室', lighting: 'dusk', season: 'summer', weather: 'none', cast: [[scholar, -1.8, 1.65], ['西蒙', 1.8, 1.65]] },
      ],
    },
    {
      id: '6.19', title: '逃离兔子洞', date: '2026.09', fanfic: true,
      summary: '走调的口哨划破沉寂，星尘在虚空铺成窄阶。再睁眼时，窗外已是芝加哥漆黑的暴雨。',
      stops: [
        { key: 'catStardustBridge', label: '星尘阶梯', lighting: 'starry_night', season: 'winter', weather: 'spores', cast: [[scholar, -2.0, 0.5], ['乌撒黑猫', 1.2, 0.5, 'blackCat']] },
        { key: 'chicagoHighway', label: '芝加哥西郊公路', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [[scholar, 1.5, 0.16], ['奥萝拉', -1.5, 0.16]] },
      ],
    },
    {
      id: '6.20', title: '老松树旅馆', date: '2026.09', fanfic: true,
      summary: '霓虹在雨幕里摇曳。简陋的二楼客房中，隐藏在银色钥匙背后的往事渐次浮现。',
      stops: [
        { key: 'pineMotelLot', label: '老松树旅馆', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [[scholar, 2.2, 0.24], ['奥萝拉', -1.8, 0.24]] },
        { key: 'pineMotel204', label: '旅馆二楼客房', lighting: 'indoor_warm', season: 'autumn', weather: 'drizzle', cast: [[scholar, -6.0, 3.38], ['奥萝拉', -14.0, 3.38]] },
      ],
    },
    {
      id: '6.21', title: '雨夜伏击', date: '2026.09', fanfic: true,
      summary: '雨声掩盖了走廊里的动静。待烟尘散去，那枚银灰色的封缄悄然指向了更深处的谜局。',
      stops: [
        { key: 'pineMotelHall', label: '旅馆二楼走廊', lighting: 'rainy_night', season: 'autumn', weather: 'rain', cast: [['奥萝拉', -4.2, 3.38], [scholar, 0.4, 3.38], ['莫里斯', 3.6, 2.8]] },
        { key: 'pineMotelLot', label: '老松树旅馆', lighting: 'misty_morning', season: 'autumn', weather: 'fog', cast: [[scholar, 1.6, 0.24], ['奥萝拉', -2.0, 0.24]] },
      ],
    },
    {
      id: '6.22', title: '不速之客', date: '2026.09', fanfic: true,
      summary: '密大行政楼的气氛陡然紧绷。在一切尚未盖棺定论前，远游归来的门扉被缓缓推开。',
      stops: [
        { key: 'science', label: '行政楼会议室', lighting: 'indoor_warm', season: 'autumn', weather: 'drizzle', cast: [[mentor, -1.65, 0.35], [friend, -0.75, 0.35], [grace, 0.15, 0.35], ['里德', 0.95, 0.35], ['韦恩斯科特', 1.65, 0.35], ['卡特', -1.20, -0.72], ['纳尔逊·皮克曼', -0.25, -0.72]] },
      ],
    },
    {
      id: '6.23', title: '旧配方', date: '2026.09', fanfic: true,
      summary: '地底听证室灯光冷冽，三秒钟的寂静藏着无法外传的叮嘱。一枚旧蜡印悄然改变了风向。',
      stops: [
        { key: 'archive', label: '地下听证室', lighting: 'indoor_dim', season: 'autumn', weather: 'none', cast: [[scholar, -1.65, 0.55], [friend, -0.80, 0.55], [grace, 0.05, 0.55], ['奥萝拉', 0.85, 0.55], ['卡特', 1.62, 0.55], ['里德', -1.35, -0.55], ['韦恩斯科特', -0.45, -0.55], ['阿米蒂奇', 0.65, -1.20]] },
        { key: 'tunnel', label: '地下关押室', lighting: 'indoor_dim', season: 'autumn', weather: 'fog', cast: [[scholar, -1.2, 0.1], [mentor, 1.2, 0.1]] },
      ],
    },
    {
      id: '6.24', title: '空病房', date: '2026.09', fanfic: true,
      summary: '白大褂下的叮嘱温和却不容反驳。走廊尽头的空病房里，仍留着未写完的提醒。',
      stops: [
        { key: 'ward', label: '圣玛丽病房', lighting: 'indoor_warm', season: 'autumn', weather: 'none', cast: [[scholar, 0, 0, 'resting'], ['韦斯特', -0.25, -0.35], [friend, 0.55, 0.55], [grace, 1.35, 0.15]] },
        { key: 'quietHall', label: '圣玛丽特护区', lighting: 'indoor_dim', season: 'autumn', weather: 'none', cast: [[scholar, 0, 0.1]] },
        { key: 'clinic', label: '圣玛丽连廊', lighting: 'dusk', season: 'autumn', weather: 'fog', cast: [[scholar, -1.5, 0.1], [seer, 0.6, 0.1], ['安妮', 1.8, 0.1]] },
      ],
    },
    {
      id: '6.25', title: '第四十八人', date: '2026.09', fanfic: true,
      summary: '北方安全屋的茶水渐渐微凉。被遗忘在两年前那个夏天的溶洞与名字，一点点重新浮现。',
      stops: [
        { key: 'beihuangSafeHouse', label: '北荒安全屋', lighting: 'indoor_warm', season: 'autumn', weather: 'none', cast: [['李华', 2.0, 0.46], ['顾玄寒', -6.0, 0.46]] },
        { key: 'jhClassroom', label: '江海一中教室', lighting: 'summer_sun', season: 'summer', weather: 'none', cast: [[scholar, -1.2, 0.3], ['顾玄寒', 1.0, 0.3]] },
        { key: 'jhMountain', label: '白花盆地溶洞', lighting: 'alpine_mist', season: 'summer', weather: 'fog', cast: [[scholar, -1.4, 0.1], ['顾玄寒', 1.2, 0.1]] },
      ],
    },
    {
      id: '6.26', title: '南行', date: '2026.10', fanfic: true,
      summary: '机场铁丝网外一声短暂的告别，留声机在远方悄悄停转。机翼划破云层，驶向更冷的南方。',
      stops: [
        { key: 'square', label: '密大广场', lighting: 'day', season: 'autumn', weather: 'leaves', cast: [[scholar, -1.6, 1.8], [mentor, -0.3, 1.9], [friend, 1.1, 1.8], [grace, 2.3, 1.7]] },
        { key: 'arkhamAirfieldFence', label: '阿卡姆机场', lighting: 'dusk', season: 'autumn', weather: 'none', cast: [[scholar, 5.2, 0.25], [dan, 8.2, 0.25]] },
        { key: 'arkhamAirfieldPlane', label: '极地运输机', lighting: 'winter_dusk', season: 'autumn', weather: 'drizzle', cast: [[scholar, -1.2, 0.25], [friend, 1.0, 0.25], [grace, 2.8, 0.25]] },
        { key: 'flight', label: '南极航线高空', lighting: 'starry_night', season: 'winter', weather: 'none', cast: [[scholar, 0, 0.1]] },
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
