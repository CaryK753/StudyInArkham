/**
 * Arkham & Miskatonic University 共享世界蓝图（扩大至 124×92，清晰隔离校园与外部阿卡姆市区）
 */

export const LIGHTING_MOODS = {
  day: {
    bg: 0x6f8b96, fog: 0x76919a,
    hemiSky: 0xf4f0e4, hemiGround: 0x5c5342, hemiInt: 1.05,
    keyColor: 0xfff0d4, keyInt: 2.35, keyPos: [42, 56, 32],
    rimColor: 0x9ac0ce, rimInt: 0.65,
  },
  dusk: {
    bg: 0x2c3640, fog: 0x333c44,
    hemiSky: 0xd9a77e, hemiGround: 0x2f2928, hemiInt: 0.85,
    keyColor: 0xffb878, keyInt: 2.1, keyPos: [-42, 26, 28],
    rimColor: 0x668ca4, rimInt: 0.72,
  },
  night: {
    bg: 0x0d1722, fog: 0x111d2a,
    hemiSky: 0x5c7c9e, hemiGround: 0x14181e, hemiInt: 0.66,
    keyColor: 0xb6d2f0, keyInt: 1.52, keyPos: [-28, 44, -26],
    rimColor: 0x456e80, rimInt: 0.78,
  },
  winter_day: {
    bg: 0x8ea0ab, fog: 0x9aaab3,
    hemiSky: 0xeef4f8, hemiGround: 0x686e74, hemiInt: 1.12,
    keyColor: 0xfff7e8, keyInt: 2.05, keyPos: [36, 44, 28],
    rimColor: 0x9db8cc, rimInt: 0.72,
  },
  misty_morning: {
    bg: 0xaab9c0, fog: 0xbac7cc,
    hemiSky: 0xf4f7f8, hemiGround: 0x626b5c, hemiInt: 1.15,
    keyColor: 0xfff3de, keyInt: 1.75, keyPos: [-26, 26, 18],
    rimColor: 0xb5cdd6, rimInt: 0.82,
  },
  indoor_warm: {
    bg: 0x241d17, fog: 0x241d17,
    hemiSky: 0xffe4be, hemiGround: 0x3e2d20, hemiInt: 0.95,
    keyColor: 0xffd599, keyInt: 2.15, keyPos: [8, 15, 10],
    rimColor: 0x8ea6a8, rimInt: 0.55,
  },
  indoor_dim: {
    bg: 0x121b1e, fog: 0x121b1e,
    hemiSky: 0x8aa8ad, hemiGround: 0x1e201f, hemiInt: 0.72,
    keyColor: 0xf2cf96, keyInt: 1.75, keyPos: [6, 14, 9],
    rimColor: 0x4b7f80, rimInt: 0.8,
  },
};

export const REGIONS = {
  shanghai:  { id: 'shanghai',  label: '上海',           size: [34, 18], bounds: { minX: -14, maxX: 14, minZ: -7, maxZ: 7 } },
  pacific:   { id: 'pacific',   label: '太平洋上空',     size: [24, 16], bounds: { minX: -9,  maxX: 9,  minZ: -6, maxZ: 6 } },
  eastcoast: { id: 'eastcoast', label: '纽约 · 普罗维登斯', size: [36, 18], bounds: { minX: -15, maxX: 15, minZ: -7, maxZ: 7 } },
  arkham:    { id: 'arkham',    label: '阿卡姆 · 密斯卡托尼克大学', size: [124, 92], bounds: { minX: -56, maxX: 56, minZ: -41, maxZ: 41 } },
  depths: {id:'depths', label:'地下世界', size:[32,24], bounds:{minX:-14,maxX:14,minZ:-10,maxZ:10}},
  cretaceous: {id:'cretaceous', label:'白垩纪 · 纳克特', size:[32,24], bounds:{minX:-14,maxX:14,minZ:-10,maxZ:10}},
  mountain: {id:'mountain', label:'苍山', size:[32,24], bounds:{minX:-14,maxX:14,minZ:-10,maxZ:10}},
  wreck: {id:'wreck', label:'沉船', size:[32,24], bounds:{minX:-14,maxX:14,minZ:-10,maxZ:10}},
  quail:     { id: 'quail',     label: '鹌鹑乡',         size: [42, 30], bounds: { minX: -19, maxX: 19, minZ: -13, maxZ: 13 } },
};

export const ARKHAM_WORLD = {
  size: { w: 124, d: 92 },
  // 密大主校区围墙范围（清晰独立于阿卡姆市区）
  campusWall: { minX: -30.5, maxX: 5.5, minZ: -10.5, maxZ: 12.5 },
  river: {
    centerZ: -33.5,
    width: 7.2,
    island: { x: -12.0, z: -33.6, w: 10.2, d: 3.1 },
    bridges: [
      { name: 'Aylesbury Bridge', x: -46.0, w: 3.2 },
      { name: 'West Street Bridge', x: -29.0, w: 3.4 },
      { name: 'Main / Garrison Bridge', x: 10.5, w: 3.6 },
      { name: 'Peabody Bridge', x: 35.0, w: 3.2 },
    ],
  },
  roads: {
    eastWest: [
      { name: 'Water St.',       z: -39.2, x1: -58, x2: 58, w: 1.7 },
      { name: 'River St.',       z: -28.0, x1: -52, x2: 52, w: 1.9 },
      { name: 'Main St.',        z: -22.5, x1: -48, x2: 50, w: 2.1 },
      { name: 'Church St.',      z: -16.8, x1: -46, x2: 50, w: 2.2 },
      { name: 'Crane St.',       z: -7.2,  x1: -40, x2: -30.5, w: 1.55 },
      { name: 'Campus Axis',     z: -2.0,  x1: -30.5, x2: 5.5, w: 1.75 },
      { name: 'College St.',     z: 2.0,   x1: 5.5, x2: 46, w: 1.8 },
      { name: 'Pickman St.',     z: 10.8,  x1: -46, x2: 46, w: 1.85 },
      { name: 'High St.',        z: 16.8,  x1: -48, x2: 46, w: 1.75 },
      { name: 'Miskatonic Ave.', z: 22.8,  x1: -48, x2: 42, w: 1.95 },
    ],
    northSouth: [
      { name: 'Boundary St.',  x: -41.5, z1: -28.5, z2: 24, w: 1.7 },
      { name: 'West St.',      x: -29.0, z1: -39.5, z2: 23, w: 2.0 },
      { name: 'Garrison St.',  x: 10.5,  z1: -39.5, z2: 23, w: 2.1 },
      { name: 'Parsonage St.', x: 23.0,  z1: -28.5, z2: 23, w: 1.85 },
      { name: 'Peabody Ave.',  x: 35.0,  z1: -39.5, z2: 24, w: 1.95 },
      { name: 'French Hill Rd.', x: 47.0, z1: -26, z2: 14, w: 1.6 },
    ],
  },
  landmarks: {
    // 北岸车站与河畔
    ryStation:    { x: 10.5,  z: -41.0, label: '阿卡姆火车站' },
    boathouse:    { x: -12.0, z: -28.6, label: '赛船餐厅' },
    // 围墙之内的密斯卡托尼克大学主校区 (-30.5..5.5, -10.5..12.5)
    gate:         { x: -29.0, z: 3.4,   label: '密大校门' },
    llAndA:       { x: -21.5, z: -6.8,  label: 'LL&A 大楼' },
    square:       { x: -19.5, z: -0.8,  label: '哈尔西广场' },
    avenue:       { x: -24.0, z: 2.2,   label: '林荫道' },
    library:      { x: -12.5, z: -2.0,  label: '奥恩图书馆' },
    science:      { x: -4.2,  z: -7.0,  label: '理学楼' },
    dorm:         { x: 1.8,   z: -6.6,  label: '东宿舍楼' },
    tunnel:       { x: -3.8,  z: 2.8,   label: '形而上学院楼' },
    museum:       { x: 1.8,   z: 3.2,   label: '密大展览馆' },
    observatory:  { x: 1.6,   z: -1.6,  label: '天文楼' },
    archive:      { x: -17.5, z: 8.6,   label: '档案馆' },
    garden:       { x: -25.2, z: 8.8,   label: '花园咖啡' },
    // 围墙之外 —— 圣玛丽医院 (SW) 与阿卡姆市区 (Downtown / French Hill / Southside)
    clinic:       { x: -35.8, z: -6.8,  label: '圣玛丽医院' },
    speakeasy:    { x: 10.5,  z: -21.0, label: '北区地下酒吧' },
    christChurch: { x: 23.0,  z: -19.5, label: '基督教堂' },
    buryingGround:{ x: 29.5,  z: -12.5, label: '古墓地' },
    witchHouse:   { x: 23.0,  z: -2.0,  label: '魔女之屋' },
    frenchHill:   { x: 43.0,  z: -12.5, label: '法兰西山' },
    simpson:      { x: 29.0,  z: 18.8,  label: '辛普森公寓 (低地南区)' },
    carterMansion:{ x: -45.5, z: 16.5,  label: '旧卡特公馆' },
    // 校园东南大尺度法术实践森林
    practice:     { x: 34.0,  z: 32.5,  label: '林间空地' },
    forest:       { x: 12.0,  z: 34.2,  label: '密林深处' },
  },
  forestZones: [
    { id: 'spell_forest_south', minX: -22, maxX: 55, minZ: 25.5, maxZ: 43.5, count: 128, fallRatio: 0.42 },
    { id: 'spell_forest_east',  minX: 40.0, maxX: 58.0, minZ: 6.0, maxZ: 28.0, count: 52, fallRatio: 0.48 },
    { id: 'hangmans_woods',     minX: -58.0, maxX: -44.5, minZ: -25.0, maxZ: 10.0, count: 54, fallRatio: 0.35 },
    { id: 'french_hill_woods',  minX: 49.0, maxX: 58.5, minZ: -24.0, maxZ: 4.0, count: 32, fallRatio: 0.5 },
    { id: 'river_island_woods', minX: -16.5, maxX: -7.5, minZ: -34.6, maxZ: -32.6, count: 10, fallRatio: 0.35 },
  ],
};
