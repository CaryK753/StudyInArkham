import { buildDistrictRooms, buildLocalRoom } from './district-rooms.js?v=20261227o';
import { buildCampusRooms } from './open-rooms.js?v=20261227o';
/**
 * 扩大版连续 3D 区域地图 + 独立 3D 室内剖面场景构建器
 *
 * 阿卡姆 · 密斯卡托尼克大学沙盘 (96×72) 严格参照本地存档的
 * H. P. Lovecraft 1934 手绘阿卡姆原图与原著 main 分支 04-地点/ 考据构建，
 * 供第一卷、第二卷及后续各卷共同复用。
 */
import * as T from '../../assets/vendor/three/three.module.min.js';
import {
  block, cluster, drum, orb, house, colonialHouse, townStorefront, tenementBlock, gothicChurch,
  pineLine, tower, lectern, bookshelf, tree,
  brass, jade, chalk, slate, ink, beam, oxblood,
} from './models.js?v=20261231v5q';
import { ARKHAM_WORLD } from './world-blueprint.js?v=20261228i';

const sea = 0x2a6872, road = 0xd0af79, grass = 0x717948, forestFloor = 0x485836, stone = 0x9b8c72;

// 确定性伪随机数，保证每次重建沙盘植被与城镇肌理完全一致
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function slab(g, w, d, surface = grass) {
  block(g, 0, -0.85, 0, w, 1.45, d, 0x1a2627);
  block(g, 0, -0.48, 0, w + 0.24, 0.1, d + 0.24, 0xc3924a);
  block(g, 0, -0.15, 0, w + 0.34, 0.24, d + 0.34, 0x563928);
  block(g, 0, -0.01, 0, w, 0.08, d, surface);
}

function roadStrip(g, x1, z1, x2, z2, width = 1.9, color = road) {
  const dx = x2 - x1, dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const bar = block(g, (x1 + x2) / 2, 0.06, (z1 + z2) / 2, len, 0.09, width, color);
  bar.rotation.y = -Math.atan2(dz, dx);
}

function hillMound(g, x, z, rx, h, rz, color = 0x5e693f) {
  const m = orb(g, x, -h * 0.28, z, 1, color);
  m.scale.set(rx, h, rz);
  return m;
}

// ==================== 一、炎国 · 江海 / 太平洋 / 东海岸连续区域 ====================

function buildShanghai() {
  const g = new T.Group();
  slab(g, 34, 18, grass);
  roadStrip(g, -15.8, 2.2, 15.8, 2.2, 2.1);
  roadStrip(g, -7.8, 7.8, -7.8, -4.5, 1.8);
  roadStrip(g,  8.2, 7.8,  8.2, -4.5, 1.8);

  const fair = cluster(g, -7.8, 0.5);
  house(fair, -2.4, -4.0, 6.2, 3.0, 3.8, 0xb8724a, 0x5f3838);
  house(fair,  3.2, -4.0, 4.4, 2.8, 2.7, 0xd99e63, 0x415664);
  tower(fair,  0.6, -3.5, 5.2, false);
  for (const bx of [-3.4, -1.0, 1.4, 3.6]) {
    const booth = cluster(fair, bx, -0.6);
    const tint = bx < 0 ? 0x9b3e30 : jade;
    block(booth, 0, 0.48, 0, 1.8, 0.88, 1.0, tint);
    block(booth, 0, 0.96, 0, 1.94, 0.1, 1.1, chalk);
    block(booth, 0, 1.85, -0.42, 1.9, 0.42, 0.12, tint);
    block(booth, 0, 1.85, -0.34, 0.78, 0.12, 0.06, brass);
  }

  house(g, 0.2, -5.2, 4.2, 2.6, 3.2, 0x9e8c76, slate);
  house(g, -14.0, -5.5, 3.6, 2.8, 4.2, 0x7e8788, slate);
  house(g,  14.2, -5.2, 3.4, 2.6, 4.0, 0x8d7b6b, slate);

  buildLocalRoom(g,'home',8.2,.4);
  pineLine(g, [
    [-14.2, 0.2, 1.45, true], [-13.6, 5.8, 1.2], [-2.5, -1.5, 1.35, true], [2.4, -1.8, 1.25],
    [0.0, 5.6, 1.15, true], [4.2, 5.8, 1.1], [14.5, 0.5, 1.4], [14.0, 5.5, 1.2, true],
  ]);
  return g;
}

function buildPacific() {
  const g = new T.Group();
  slab(g, 24, 16, sea);
  for (let i = 0; i < 64; i++) {
    const x = ((i * 4.3) % 21.6) - 10.8;
    const z = ((i * 3.1) % 14.0) - 7.0;
    block(g, x, 0.06, z, 0.45 + (i % 5) * 0.2, 0.03, 0.07, 0x5c96a4);
  }
  for (const [x, z, r] of [[-7.2, -3.6, 1.6], [6.8, 3.2, 1.35], [5.5, -4.6, 1.25], [-8.0, 3.6, 1.3], [0.4, -5.4, 1.2]]) {
    for (let i = -1; i <= 1; i++) orb(g, x + i * r, 0.72 + 0.52 * (i === 0 ? 1 : 0), z, r, 0x8fa7b8).scale.y *= 0.52;
  }
  const jet = cluster(g, 0.4, 0.1, -0.55, 1.28);
  drum(jet, 0, 1.84, 0.06, 0.48, 0.48, 6.8, chalk, 16).rotation.x = Math.PI / 2;
  drum(jet, 0, 1.84, 3.82, 0.48, 0.09, 0.85, chalk, 16).rotation.x = Math.PI / 2;
  drum(jet, 0, 1.84, -4.05, 0.16, 0.48, 1.45, chalk, 16).rotation.x = Math.PI / 2;
  block(jet, 0, 1.98, 3.45, 0.84, 0.2, 0.56, 0x1a3e48);
  block(jet, 0, 1.86, -3.96, 0.15, 1.95, 1.12, oxblood).rotation.x = -0.48;
  for (const side of [-1, 1]) {
    block(jet, side * 2.1, 1.8, -0.25, 4.1, 0.15, 1.4, chalk).rotation.y = side * 0.37;
    block(jet, side * 1.05, 1.76, -3.72, 2.0, 0.11, 0.75, 0xc84f34).rotation.y = side * 0.31;
    drum(jet, side * 2.45, 1.44, 0.05, 0.28, 0.33, 1.42, ink).rotation.x = Math.PI / 2;
    drum(jet, side * 2.45, 1.44, 0.8, 0.34, 0.33, 0.15, brass).rotation.x = Math.PI / 2;
    for (let k = -13; k < 14; k++) block(jet, side * 0.47, 1.91, k * 0.195, 0.04, 0.14, 0.1, 0xffe49c);
    block(jet, side * 0.47, 1.73, 0, 0.03, 0.08, 6.5, oxblood);
  }
  return g;
}

function buildEastCoast() {
  const g = new T.Group();
  slab(g, 36, 18, sea);
  block(g, 0, 0.02, -1.6, 35.4, 0.16, 13.8, stone);
  block(g, 0, 0.14, 5.2, 35.4, 0.24, 0.28, chalk);
  roadStrip(g, -16.5, 2.2, 16.5, 2.2, 2.2);

  const ny = cluster(g, -8.2, 0.3);
  const heights = [3.4, 4.8, 6.6, 4.2, 5.8, 3.6, 4.4, 3.2];
  heights.forEach((h, i) => {
    const x = -5.6 + i * 1.55;
    block(ny, x, h / 2, -4.4, 1.32, h, 1.48, [0x6e6256, 0x4b6068, 0x997957][i % 3]);
    for (let f = 0.75; f < h - 0.3; f += 0.56) {
      for (const dx of [-0.36, 0, 0.36]) block(ny, x + dx, f, -3.64, 0.18, 0.26, 0.06, brass);
    }
    if (i === 2 || i === 4) drum(ny, x, h + 0.9, -4.4, 0.32, 0, 1.85, 0x739c90, 6);
  });
  block(ny, 0.9, 0.78, -1.4, 7.6, 1.25, 1.85, 0xd0c2a9);
  for (let x = -2.4; x <= 4.2; x += 0.68) block(ny, x, 0.82, -0.45, 0.44, 0.82, 0.06, 0x2f5360);
  drum(ny, -4.2, 1.65, -1.2, 0.38, 0.62, 3.3, 0xc4ba9d);
  drum(ny, -4.2, 3.6, -1.2, 0.86, 0.86, 0.78, 0x2e5862, 8);

  pineLine(g, [
    [-0.4, -2.6, 1.5], [0.6, -4.5, 1.75, true], [1.6, -2.0, 1.35], [-1.0, 4.0, 1.25, true],
    [15.6, -2.4, 1.55], [16.0, 3.8, 1.25, true], [-16.2, 3.5, 1.3],
  ]);

  const pv = cluster(g, 8.5, 0.4);
  house(pv, -1.8, -3.4, 5.6, 2.7, 3.0, 0xb57a49, 0x993e2b);
  const b = cluster(pv, 2.6, -0.2, 0.12, 1.15);
  block(b, 0, 0.82, 0, 3.8, 1.26, 1.48, 0xe09a3a);
  block(b, 0, 1.46, 0, 3.94, 0.14, 1.54, chalk);
  block(b, 0, 0.5, 0, 3.85, 0.14, 1.5, 0x823826);
  for (let i = 0; i < 6; i++) block(b, i * 0.54 - 1.35, 1.06, 0.76, 0.42, 0.52, 0.05, 0x244550);
  for (const wx of [-1.2, 1.2]) drum(b, wx, 0.38, 0.76, 0.36, 0.36, 0.18, ink).rotation.x = Math.PI / 2;
  return g;
}

// ==================== 二、按 1934 Lovecraft 原图重筑的 96×72 阿卡姆与密大沙盘 ====================

function buildArkham() {
  const g = new T.Group();
  const { size, campusWall: cw, river, roads, landmarks: L, forestZones } = ARKHAM_WORLD;
  const rand = mulberry32(19341028);

  // 1) 124×92 大尺度基座与分区地面肌理（让整座阿卡姆城市清晰环抱密大绿茵方院）
  slab(g, size.w, size.d, grass);
  // 密大主校区外围的阿卡姆城市整体铺装底色（北岸、市区、西区、南区四面合围）
  block(g, -2.0, 0.02, -3.5, 92.0, 0.03, 52.0, 0x5d574f);
  block(g, -2.0, 0.02, -41.0, 108.0, 0.03, 8.2, 0x59534c);
  // 密大主校区整洁绿茵方院（被石墙与阿卡姆市区明确隔开，形成城中校园视觉核心）
  block(g, (cw.minX + cw.maxX) / 2, 0.04, (cw.minZ + cw.maxZ) / 2, cw.maxX - cw.minX, 0.06, cw.maxZ - cw.minZ, 0x678146);
  // Downtown 商业区石板铺装（北侧与东侧，完全位于校外）
  block(g, 19.0, 0.035, -20.0, 56.0, 0.05, 13.5, 0x54504a);
  block(g, -2.0, 0.035, -20.5, 48.0, 0.05, 10.5, 0x59544d);
  // 低地南区污暗石砖街区
  block(g, 29.0, 0.035, 18.8, 22.0, 0.05, 13.0, 0x524c44);
  // 东南法术实践森林腐殖苔原底色
  block(g, 18.0, 0.025, 34.5, 80.0, 0.04, 19.0, forestFloor);
  block(g, 49.0, 0.025, 16.5, 22.0, 0.04, 24.0, forestFloor);

  // 2) 北部密斯卡托尼克河、河心林岛、4 座桥梁与北岸铁路
  block(g, 0, 0.04, river.centerZ, size.w - 0.6, 0.08, river.width, sea);
  block(g, 0, 0.14, river.centerZ + river.width / 2 + 0.14, size.w - 0.6, 0.24, 0.34, 0x867d6a);
  block(g, 0, 0.14, river.centerZ - river.width / 2 - 0.14, size.w - 0.6, 0.24, 0.34, 0x867d6a);
  for (let i = 0; i < 52; i++) {
    block(g, -56 + i * 2.2, 0.095, river.centerZ + Math.sin(i * 1.4) * 1.9, 0.95, 0.02, 0.09, 0x85c0b6);
  }
  const isl = orb(g, river.island.x, 0.12, river.island.z, 1, 0x5f6e44);
  isl.scale.set(river.island.w * 0.56, 0.32, river.island.d * 0.62);
  for (const br of river.bridges) {
    block(g, br.x, 0.22, river.centerZ, br.w, 0.28, river.width + 1.8, chalk);
    for (const side of [-1, 1]) {
      block(g, br.x + side * (br.w / 2 - 0.14), 0.48, river.centerZ, 0.22, 0.36, river.width + 1.8, 0x9b8e78);
    }
  }
  block(g, 0, 0.1, -42.8, size.w - 2, 0.05, 1.35, 0x4f473f);
  block(g, 0, 0.15, -42.45, size.w - 2, 0.05, 0.09, ink);
  block(g, 0, 0.15, -43.15, size.w - 2, 0.05, 0.09, ink);

  // 3) 绞架山、法兰西山与低矮丘陵
  hillMound(g, -51.5, -16.0, 7.6, 2.5, 10.5, 0x555e3c);
  hillMound(g, -50.5, -2.0,  6.8, 2.0, 8.8, 0x555e3c);
  hillMound(g, -49.4, 21.7, 3.2, .75, 2.4, 0x5c6442);
  hillMound(g, 48.0, -13.0,  7.8, 2.6, 11.5, 0x5d574a);
  hillMound(g, 16.0, 14.5,   5.8, 0.95, 3.6, 0x626a43);
  hillMound(g, 6.0, 38.0,   12.0, 1.6, 6.0, 0x495938);
  hillMound(g, 28.0, 39.2,  12.5, 1.9, 5.8, 0x465636);
  hillMound(g, 48.5, 35.5,   9.5, 2.0, 8.2, 0x435434);

  // 4) 正交阿卡姆街道网（Main / Church / Garrison / Peabody / Pickman / High）
  for (const r of roads.eastWest) roadStrip(g, r.x1, r.z, r.x2, r.z, r.w);
  for (const r of roads.northSouth) roadStrip(g, r.x, r.z1, r.x, r.z2, r.w);
  roadStrip(g, 12.0, 22.8, 12.0, 34.2, 1.2, 0x8f7a58);
  roadStrip(g, 12.0, 34.2, 34.0, 32.5, 1.2, 0x8f7a58);
  roadStrip(g, 35.0, 22.8, 34.0, 32.5, 1.2, 0x8f7a58);

  // 5) 密斯卡托尼克大学石砌围墙与四角石柱（清晰勾勒“城中校园”边界）
  const wallH = 0.88, wallCol = 0x706c64, capCol = 0xb8ad98;
  block(g, (cw.minX + cw.maxX) / 2, wallH / 2, cw.minZ, cw.maxX - cw.minX, wallH, 0.42, wallCol);
  block(g, (cw.minX + cw.maxX) / 2, wallH + 0.06, cw.minZ, cw.maxX - cw.minX, 0.12, 0.52, capCol);
  block(g, (cw.minX + cw.maxX) / 2, wallH / 2, cw.maxZ, cw.maxX - cw.minX, wallH, 0.42, wallCol);
  block(g, (cw.minX + cw.maxX) / 2, wallH + 0.06, cw.maxZ, cw.maxX - cw.minX, 0.12, 0.52, capCol);
  block(g, cw.maxX, wallH / 2, (cw.minZ + cw.maxZ) / 2, 0.42, wallH, cw.maxZ - cw.minZ, wallCol);
  block(g, cw.maxX, wallH + 0.06, (cw.minZ + cw.maxZ) / 2, 0.52, 0.12, cw.maxZ - cw.minZ, capCol);
  block(g, cw.minX, wallH / 2, -4.5, 0.42, wallH, 12.0, wallCol);
  block(g, cw.minX, wallH / 2, 9.6, 0.42, wallH, 5.8, wallCol);
  for (const [px, pz] of [
    [cw.minX, cw.minZ], [cw.maxX, cw.minZ], [cw.minX, cw.maxZ], [cw.maxX, cw.maxZ],
    [-12.5, cw.minZ], [-12.5, cw.maxZ], [cw.maxX, 1.0],
  ]) {
    block(g, px, 0.72, pz, 0.82, 1.44, 0.82, capCol);
  }

  // 6) 北岸火车站 (Ry. Sta.) 与密斯卡托尼克河北岸城区（商栈、码头、北岸街区）
  const ry = cluster(g, L.ryStation.x, L.ryStation.z, 0, 1.25);
  townStorefront(ry, 0, -1.0, 8.2, 2.4, 2.6, 0x8c6244, slate);
  block(ry, 0, 0.2, 1.2, 12.0, 0.28, 1.4, chalk);
  for (const [nx, nz, nw, nh, col, awn] of [
    [-42.0, -40.5, 5.2, 2.6, 0x624b40, 0x364952],
    [-35.0, -40.5, 4.8, 2.8, 0x58483e, 0x7c392d],
    [-21.5, -40.5, 5.4, 2.7, 0x6c4c3f, 0x2e584e],
    [-14.5, -40.5, 4.8, 2.5, 0x5c5047, 0x3b4d56],
    [ -6.5, -40.5, 5.2, 2.9, 0x68483d, 0x7c392d],
    [  0.8, -40.5, 4.6, 2.6, 0x5a4c42, 0x2e584e],
    [ 22.5, -40.5, 5.4, 2.8, 0x6e4f42, 0x364952],
    [ 29.0, -40.5, 4.8, 2.5, 0x5d4b41, 0x7c392d],
    [ 42.0, -40.5, 5.2, 2.7, 0x644a3f, 0x2e584e],
  ]) {
    townStorefront(g, nx, nz, nw, 2.5, nh, col, awn);
  }
  for (const dx of [-36.0, -18.0, 18.0, 29.0]) {
    block(g, dx, 0.14, -36.8, 2.4, 0.18, 2.2, 0x6d4b31);
  }

  // 7) 围墙之内：密大主校区核心建筑群（传统常春藤红砖/砂岩学院风）
  const gate = cluster(g, L.gate.x, L.gate.z, Math.PI / 2, 1.22);
  tower(gate, -1.8, -0.5, 3.6);
  tower(gate,  1.8, -0.5, 3.6);
  block(gate, 0, 2.6, -0.5, 3.4, 0.6, 0.68, 0xc39864);
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI;
    block(gate, Math.cos(a) * 1.0, 1.7 + Math.sin(a) * 0.9, -0.2, 0.34, 0.34, 0.44, chalk).rotation.z = a;
  }
  const sq = cluster(g, L.square.x, L.square.z, 0, 1.18);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    block(sq, Math.cos(a) * 1.55, 0.12, Math.sin(a) * 1.55, 0.78, 0.03, 0.14, brass).rotation.y = -a;
  }
  drum(sq, 0, 0.14, 0, 1.32, 1.32, 0.12, brass, 24);
  drum(sq, 0, 0.2, 0, 1.18, 1.18, 0.11, slate, 24);
  drum(sq, 0, 1.04, 0, 0.52, 0.4, 1.65, chalk);
  orb(sq, 0, 2.28, 0, 0.44, 0xd8e0ca);
  const ave = cluster(g, L.avenue.x, L.avenue.z);
  for (const bx of [-1.6, 1.6]) {
    block(ave, bx, 0.36, -0.6, 1.45, 0.12, 0.52, beam);
    block(ave, bx, 0.22, -0.6, 1.25, 0.4, 0.26, 0x4d3227);
  }
  buildDistrictRooms(g,L);
  buildCampusRooms(g, L);
  const mus = cluster(g, L.museum.x, L.museum.z, 0, 1.14);
  house(mus, 0, -0.8, 4.4, 2.4, 2.8, 0xcab998, 0x405359);
  for (let x = -1.6; x <= 1.6; x += 0.8) drum(mus, x, 1.15, 0.48, 0.13, 0.11, 2.3, chalk, 8);
  // 8) 围墙之外 —— 圣玛丽医院 (SW)
  // 9) 围墙之外 —— 真正的阿卡姆 Downtown 商业市区（平顶街铺、遮篷橱窗、基督教堂尖塔、路灯）
  gothicChurch(g, L.christChurch.x, L.christChurch.z, 1.15);
  townStorefront(g, -2.5,  -20.2, 5.0, 2.6, 3.4, 0x6f4338, 0x2e5e54);
  townStorefront(g,  3.6,  -20.2, 4.6, 2.6, 2.9, 0x5c4c40, 0x8f3a2e);
  townStorefront(g, 17.0,  -20.2, 4.8, 2.6, 3.6, 0x764c3e, 0x294854);
  townStorefront(g, 29.5,  -20.2, 5.2, 2.6, 3.1, 0x62463d, 0x8f3a2e);
  townStorefront(g, 16.5,  -14.6, 4.8, 2.5, 3.0, 0x5a4e46, 0x2e5e54);
  townStorefront(g, -2.0,  -14.6, 4.6, 2.5, 2.8, 0x6d4a3f, 0x3b525c);
  townStorefront(g, -21.5, -20.2, 5.2, 2.6, 3.0, 0x64493e, 0x2e5e54);
  townStorefront(g, -35.0, -20.2, 4.8, 2.6, 2.9, 0x584c45, 0x8f3a2e);
  for (const wx of [-36.0, -24.0, 18.0, 28.0]) {
    townStorefront(g, wx, -25.6, 5.4, 2.6, 2.7, 0x4f3e38, 0x363a3d);
  }
  for (const lx of [-20, -6, 6, 15, 27, 36]) {
    drum(g, lx, 1.1, -17.8, 0.07, 0.05, 2.2, ink, 6);
    orb(g, lx, 2.3, -17.8, 0.14, 0xffd27a);
  }

  // 10) 围墙之外 —— 殖民地老住宅区、魔女之屋、古墓地、法兰西山与皮克曼老宅
  const pm = cluster(g, L.pickmanManor.x, L.pickmanManor.z, -0.06, 1.05);
  block(pm, 0, 0.25, 0, 11.2, 0.5, 8.6, 0x7b756b);
  block(pm, 0, 1.9, -0.8, 7.8, 3.3, 4.8, 0x5c554c);
  block(pm, 0, 3.85, -0.8, 8.4, 0.72, 5.4, 0x2a2d30);
  block(pm, -4.6, 1.35, -0.2, 2.6, 2.2, 3.6, 0x655e54);
  block(pm,  4.6, 1.35, -0.2, 2.6, 2.2, 3.6, 0x655e54);
  for (const wx of [-2.4, 0, 2.4]) block(pm, wx, 2.1, 1.66, 0.72, 1.2, 0.08, 0xf2c578);
  for (const gx of [-1.8, 1.8]) block(pm, gx, 1.1, 4.1, 0.42, 2.2, 0.42, 0x45423e);
  block(pm, 0, 1.4, 4.1, 3.2, 1.6, 0.1, 0x202426);
  block(g, L.buryingGround.x, 0.28, L.buryingGround.z - 2.4, 7.6, 0.56, 0.26, 0x5c5b55);
  for (let i = 0; i < 16; i++) {
    const gx = L.buryingGround.x - 3.0 + (i % 6) * 1.15 + (rand() - 0.5) * 0.28;
    const gz = L.buryingGround.z - 1.5 + Math.floor(i / 6) * 1.3;
    const st = block(g, gx, 0.42, gz, 0.34, 0.8 + rand() * 0.35, 0.14, 0x9aa09a);
    st.rotation.z = (rand() - 0.5) * 0.24;
  }
  // 魔女之屋（市郊著名 17 世纪凶宅：非欧倾斜尖顶双阁楼、高耸歪斜砖烟囱、铁艺栅栏与枯黑老橡树）
  const wh = cluster(g, L.witchHouse.x, L.witchHouse.z, 0.08, 1.15);
  block(wh, 0, 0.10, 0, 6.2, 0.20, 5.4, 0x3b3835); // 苔藓石基与院坪
  block(wh, 0, 1.45, -0.2, 4.4, 2.5, 3.6, 0x463e38);
  block(wh, 0, 3.2, -0.2, 4.9, 1.1, 4.1, 0x1e1b1d); // 陡峭暗屋顶
  const gable = block(wh, -0.9, 3.9, 0.3, 2.0, 1.4, 2.4, 0x3c3530); // 不对称倾斜阁楼（吉尔曼房间）
  gable.rotation.z = 0.09;
  block(wh, -0.9, 4.65, 0.3, 2.3, 0.38, 2.7, 0x191618).rotation.z = 0.09;
  block(wh, 1.45, 3.55, -0.8, 0.72, 2.3, 0.72, 0x5c3e32).rotation.z = -0.05; // 歪斜砖砌烟囱
  // 幽暗微光阁楼窗与门口阶梯
  block(wh, -0.9, 3.85, 1.52, 0.58, 0.72, 0.08, 0xffb866);
  block(wh, 0.9, 1.45, 1.62, 0.68, 0.9, 0.08, 0xd8964e);
  block(wh, 0, 0.25, 2.0, 1.4, 0.35, 0.9, 0x585450);
  // 铸铁围栏与庭院枯黑老橡树
  for (let fx = -2.8; fx <= 2.8; fx += 1.1) {
    if (Math.abs(fx) < 0.7) continue;
    block(wh, fx, 0.45, 2.55, 0.08, 0.72, 0.08, 0x1e2022);
  }
  block(wh, -2.5, 1.1, 1.3, 0.24, 2.0, 0.24, 0x2a2320).rotation.z = 0.12;
  orb(wh, -2.7, 2.2, 1.3, 0.72, 0x2c302b).scale.set(1.2, 0.75, 0.9);
  colonialHouse(g, 16.5, -6.2, 3.6, 2.5, 2.5, 0x627377, 0x2a2f32);
  colonialHouse(g, 29.5, -6.2, 3.8, 2.5, 2.6, 0x777368, 0x2d2926);
  colonialHouse(g, 29.5,  3.5, 4.0, 2.6, 2.7, 0x5d6c64, 0x282d2f);
  colonialHouse(g, 16.5,  5.5, 3.8, 2.5, 2.5, 0x6e6a64, 0x2f2d2a);
  colonialHouse(g, 39.5, -14.0, 4.2, 2.7, 2.8, 0x5a6368, 0x24282b);
  colonialHouse(g, 41.5,  -7.5, 3.8, 2.5, 2.6, 0x6c655c, 0x292623);
  colonialHouse(g, 40.0,  -1.0, 4.0, 2.6, 2.7, 0x56625e, 0x252a28);
  colonialHouse(g, -36.5,  2.5, 3.8, 2.5, 2.6, 0x687274, 0x2c2f32);
  colonialHouse(g, -36.0, 10.5, 3.8, 2.5, 2.5, 0x726960, 0x2f2926);

  // 10b) 围绕密大西侧、东侧与南侧（Pickman St. / High St. / Miskatonic Ave.）的阿卡姆民居与街区，强化“密大位于阿卡姆城中”
  for (const [cx, cz, cw0, ch0, body, roof] of [
    // 西侧城郊与圣玛丽医院周边街区
    [-36.5, -14.2, 4.0, 2.7, 0x6a635b, 0x2b2928],
    [-44.5,  -6.5, 3.8, 2.5, 0x5d6869, 0x252a2d],
    [-44.5,   2.0, 4.0, 2.6, 0x72695f, 0x2c2725],
    [-43.5,   9.8, 3.8, 2.5, 0x636c64, 0x282d2b],
    [-36.5,  17.2, 4.0, 2.6, 0x6b645c, 0x2c2927],
    [-35.0,  22.8, 3.8, 2.5, 0x5f686c, 0x262b2e],
    // 紧贴密大南墙外的 Pickman St. / High St. / Miskatonic Ave. 完整南城住宅带
    [-25.5,  15.6, 4.0, 2.6, 0x6f675d, 0x2d2926],
    [-19.5,  15.6, 4.2, 2.8, 0x616d6e, 0x272d30],
    [-13.0,  15.6, 3.8, 2.5, 0x756c62, 0x2f2a27],
    [ -6.8,  15.6, 4.2, 2.7, 0x5c6760, 0x252b28],
    [ -0.5,  15.6, 4.0, 2.6, 0x6c655c, 0x2c2825],
    [  5.8,  15.6, 4.0, 2.7, 0x646c70, 0x282d30],
    [-25.0,  21.4, 4.0, 2.5, 0x666e68, 0x292e2b],
    [-18.0,  21.4, 3.8, 2.6, 0x70675e, 0x2e2926],
    [-11.0,  21.4, 4.2, 2.7, 0x5e696d, 0x262b2e],
    [ -4.0,  21.4, 3.8, 2.5, 0x6e665c, 0x2c2825],
    [  3.0,  21.4, 4.0, 2.6, 0x636c66, 0x282d2a],
    // 紧贴密大东墙外的 College St. / Garrison St. 街区
    [ 10.5,  -7.5, 4.2, 2.8, 0x685d54, 0x2c2826],
    [ 10.5,   4.8, 4.0, 2.6, 0x5f6b6d, 0x272c2f],
    [ 10.5,  12.6, 4.2, 2.7, 0x70665c, 0x2e2926],
  ]) {
    colonialHouse(g, cx, cz, cw0, 2.5, ch0, body, roof);
  }
  // 紧贴密大北墙外 Church St. 商业街铺，形成南北合围
  for (const [sx, sw, sh, col, awn] of [
    [-26.5, 4.8, 2.9, 0x66483e, 0x2e584e],
    [-19.0, 5.0, 3.1, 0x5c4c43, 0x7c392d],
    [-11.5, 5.2, 3.2, 0x6d4a3f, 0x364952],
    [  4.5, 4.8, 2.9, 0x62493f, 0x2e584e],
  ]) {
    townStorefront(g, sx, -14.4, sw, 2.5, sh, col, awn);
  }

  // 11) 围墙之外 —— 低地南区贫民公寓（锈铁火梯、屋顶水箱、巷灯）
  tenementBlock(g, 18.6, 18.2, 4.4, 2.7, 3.4, 0x5c5750);
  tenementBlock(g, 35.8, 18.6, 4.6, 2.7, 3.6, 0x625a54);
  tenementBlock(g, 32.0, 26.5, 4.8, 2.5, 3.0, 0x58524c);
  drum(g, 32.8, 1.2, 20.6, 0.07, 0.05, 2.4, ink, 6);
  orb(g, 32.8, 2.45, 20.6, 0.16, 0xffd27a);

  // 12) 密斯卡托尼克河畔 “赛船” 餐厅（开阔北河岸，无遮挡视廊）
  const bh = cluster(g, L.boathouse.x, L.boathouse.z, 0, 1.22);
  block(bh, 0, 0.15, -2.0, 2.4, 0.18, 3.0, 0x6b472d);
  for (const px of [-0.95, 0.95]) block(bh, px, 0.35, -3.3, 0.14, 0.65, 0.14, beam);
  // 13) 西南山坡：旧卡特公馆庄园（围墙铁栅、歪斜烟囱、枯树）
  // 屋前铁门留出中间的入口，避免与两侧的棋子重合。
  const cm = cluster(g,L.carterMansion.x,L.carterMansion.z);
  for (const x of [-2.32,2.32]) {
    block(cm,x,.55,2.02,.22,1.1,.22,ink);
    orb(cm,x,1.16,2.02,.14,brass);
  }

  // 14) 大尺度多层森林系统（270+ 株松杉与秋枫）
  const placed = [];
  for (const zone of forestZones) {
    let added = 0, tries = 0;
    while (added < zone.count && tries < zone.count * 4) {
      tries++;
      const x = zone.minX + rand() * (zone.maxX - zone.minX);
      const z = zone.minZ + rand() * (zone.maxZ - zone.minZ);
      if (Math.hypot(x - L.practice.x, z - L.practice.z) < 4.8) continue;
      if (Math.hypot(x - L.forest.x, z - L.forest.z) < 6.6) continue;
      if (Math.abs(z - 33.4) < 1.5 && x > 11 && x < 35) continue;
      if (x>L.carterMansion.x-3.6 && x<L.carterMansion.x+8.5 && Math.abs(z-L.carterMansion.z)<6) continue;
      if (placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 1.7)) continue;
      placed.push([x, z]);
      const height = 1.0 + rand() * .95;
      const autumn = rand() < zone.fallRatio;
      // 保留随机数序列，给开放房间正前方留出俯视通道。
      if (Math.abs(x-L.dorm.x)<3.6 && z>L.dorm.z-2 && z<L.dorm.z+5) continue;
      if (x>L.clinic.x-8 && x<L.clinic.x+3 && z>L.clinic.z-2 && z<L.clinic.z+5) continue;
      tree(g, x, z, height, autumn);
      added++;
    }
  }
  pineLine(g, [
    [-26.5, -1.0, 1.35, true], [-16.0, -5.2, 1.25], [-8.6, -9.96, .67, true], [-21.5, 4.5, 1.3],
    [-11.5, 4.8, 1.25, true], [-6.5, 8.2, 1.3], [3.5, 9.2, 1.25, true], [-33.5, 6.0, 1.35],
    [13.5, -4.0, 1.3, true], [13.5, 10.0, 1.25], [35.0, -14.5, 1.3, true], [32.0, 10.0, 1.35],
  ]);
  for (let i = 0; i < 20; i++) {
    const rx = -14 + rand() * 62, rz = 27 + rand() * 15;
    if (Math.hypot(rx - L.practice.x, rz - L.practice.z) < 3.6) continue;
    orb(g, rx, 0.24, rz, 0.36 + rand() * 0.38, 0x626b67).scale.y *= 0.65;
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    block(g, L.practice.x + Math.cos(a) * 3.2, 0.16, L.practice.z + Math.sin(a) * 3.0, 0.66, 0.16, 0.16, brass).rotation.y = -a - Math.PI / 2;
  }
  drum(g, L.forest.x, 1.48, L.forest.z, 0.56, 0, 2.35, 0x89dec6, 6);
  for (let i = 0; i < 6; i++) orb(g, L.forest.x - 1.4 + i * 0.56, 0.26, L.forest.z + Math.sin(i * 1.4) * 0.65, 0.42, 0x677474);

  return g;
}

// ==================== 三、第二卷外部区域：鹌鹑乡（雾中报社、警局、中央广场与老宅） ====================

function buildQuailRidge() {
  const g = new T.Group();
  const rand = mulberry32(19780412);
  slab(g, 42, 30, 0x6f7a56);

  // 乡间溪流与拱形木桥
  block(g, -4.8, 0.03, 0, 3.8, 0.08, 29.2, 0x457982);
  block(g, -4.8, 0.24, 1.8, 5.2, 0.26, 2.8, beam);
  for (const side of [-1, 1]) {
    block(g, -4.8, 0.56, 1.8 + side * 1.32, 5.2, 0.34, 0.16, 0x7a5136);
  }

  // 主碎石镇道与广场
  roadStrip(g, -19.5, 1.8, 19.5, 1.8, 2.0, 0xcab087);
  roadStrip(g, 4.2, -10.5, 4.2, 10.5, 1.75, 0xcab087);
  drum(g, 4.2, 0.08, 1.8, 4.6, 4.6, 0.12, 0xb8a586, 24);
  // 中央广场纪念石碑
  drum(g, 4.2, 0.26, 1.8, 1.1, 0.9, 0.32, chalk, 8);
  drum(g, 4.2, 1.4, 1.8, 0.32, 0.12, 2.1, 0x9aa29e, 4);

  // 西端：乡间铁路与小站台
  block(g, -17.5, 0.08, 0, 1.3, 0.05, 29.2, 0x4d4640);
  block(g, -17.15, 0.13, 0, 0.09, 0.05, 29.2, ink);
  block(g, -17.85, 0.13, 0, 0.09, 0.05, 29.2, ink);
  const st = cluster(g, -13.6, -2.4, Math.PI / 2, 1.15);
  house(st, 0, 0, 5.2, 2.2, 2.5, 0xa8825d, slate);
  block(st, 0, 0.18, 1.5, 6.2, 0.22, 1.1, chalk);

  // 《鹌鹑乡小报》报社（木构斜顶报馆 + 招牌）
  buildLocalRoom(g,'newsroom',1.2,-5.2);

  // 鹌鹑乡警局（红砖警署 + 门前暖灯）
  const pd = cluster(g, 8.8, -5.0, 0, 1.2);
  house(pd, 0, 0, 4.8, 2.6, 2.9, 0x8f4b3e, slate);
  for (const lx of [-1.2, 1.2]) {
    orb(pd, lx, 1.5, 1.38, 0.12, 0xffd27a);
  }

  // 道格拉斯探长老宅（石烟囱农舍、白木栅栏与菜园）
  buildLocalRoom(g,'douglasHome',13.8,5.8);

  // 四周起伏山丘与雾中松枫林带
  hillMound(g, -11.5, -10.5, 7.2, 1.9, 4.2, 0x5d684a);
  hillMound(g, 12.0, -11.2, 8.5, 2.1, 4.4, 0x5c6848);
  hillMound(g, -10.0, 10.6, 6.8, 1.6, 4.0, 0x586446);
  hillMound(g, 6.5, 11.4, 7.8, 1.7, 3.8, 0x5a6547);

  let placed = 0;
  for (let i = 0; i < 140 && placed < 68; i++) {
    const x = -19.5 + rand() * 39;
    const z = -13.5 + rand() * 27;
    if (Math.abs(z - 1.8) < 2.2) continue;
    if (Math.abs(x - (-4.8)) < 2.8) continue;
    if (Math.abs(x - (-17.5)) < 1.8) continue;
    if (Math.hypot(x - 4.2, z - 1.8) < 5.6) continue;
    if (Math.hypot(x - 1.2, z + 5.2) < 4.5) continue;
    if (Math.hypot(x - 8.8, z + 5.0) < 4.4) continue;
    if (Math.hypot(x - 13.8, z - 5.8) < 4.8) continue;
    if (Math.hypot(x + 13.6, z + 2.4) < 4.4) continue;
    tree(g, x, z, 0.9 + rand() * 0.8, rand() < 0.38);
    placed++;
  }
  return g;
}

// ==================== 四、独立 3D 室内剖面房间（含第二卷 4 个新室内场景） ====================

function roomShell(g, w, d, h, floorColor = 0x855a3c, wallColor = 0xc9b898, wainscot = 0x5c3c2a) {
  slab(g, w, d, floorColor);
  for (let x = -w / 2 + 1; x < w / 2; x += 1.2) {
    block(g, x, 0.04, 0, 0.03, 0.02, d - 0.1, 0x4b2f21);
  }
  // 背墙（-z）与左右满高侧墙（仅挖空天花板与朝向读者的 +z 正面墙）
  block(g, 0, h / 2, -d / 2 + 0.14, w, h, 0.28, wallColor);
  block(g, 0, 0.85, -d / 2 + 0.3, w - 0.1, 1.7, 0.08, wainscot);
  for (const side of [-1, 1]) {
    block(g, side * (w / 2 - 0.14), h / 2, 0, 0.28, h, d, wallColor);
    block(g, side * (w / 2 - 0.3), 0.85, 0.08, 0.08, 1.7, d - 0.24, wainscot);
  }
  for (const wx of [-w * 0.24, w * 0.24]) {
    block(g, wx, h * 0.62, -d / 2 + 0.3, 1.5, 1.85, 0.09, ink);
    block(g, wx, h * 0.62, -d / 2 + 0.34, 1.26, 1.6, 0.04, 0x527585);
  }
}

export function buildInteriorMap(stopKey) {
  const g = new T.Group();
  if (stopKey === 'testHall') {
    roomShell(g, 14, 9.6, 5.3, 0x785337, 0xc6ab79, 0x533428);
    block(g, 0,.19,-2.8,11,.38,3,beam);
    block(g, 0,2.4,-4.55,7,3.8,.14,0x203c39);
    block(g, 0,.99,-2.7,1.34,1.2,.72,beam);
    for (const x of [-4.6,4.6]) {
      block(g,x,2.6,-4.41,1.8,4.8,.2,0x722f29);
      block(g,x,4.5,-4.2,1.9,.12,.17,brass);
    }
    for (const z of [-.3,.49,3.2,4.03]) for (const x of [-4.1,4.1]) {
      block(g,x,.39,z,4.4,.15,.57,beam);
      block(g,x,.73,z+.23,4.4,.64,.12,beam);
    }
  } else if (['consult','ward','wardHall','checkup','quietHall'].includes(stopKey)) {
    const hall = stopKey === 'quietHall';
    roomShell(g,12,8.4,4.4,0x8e998a,hall?0x53646d:0xc2cec2,0x435648);
    for(const x of [-4,0,4]) {
      block(g,x,1.48,-4,1.73,2.95,.16,0x496b66);
      block(g,x,2,-3.9,.95,.8,.05,0xb7d2c8);
      block(g,x+.5,1.16,-3.86,.13,.14,.08,brass);
    }
    if (stopKey === 'ward') {
      for (const x of [-3.6,3.6]) {
        block(g,x,.51,-1,2.4,.78,4.5,0xe0e0cb);
        block(g,x,.97,-2.6,1.9,.24,.8,0xf2eee3);
        block(g,x,.92,-.4,2.38,.15,3.3,0x79a397);
      }
    } else if (hall) {
      for(const x of [-4.7,4.7]) {
        block(g,x,.58,.4,1.1,.2,3.2,0x435e6c);
        block(g,x,1.1,.4,.18,1.2,3.2,0x3c4653);
      }
    } else {
      block(g,-.7,.62,-.9,5,1.23,1.65,beam);
      block(g,-.5,1.26,-.95,1.6,.09,.91,0xf5ebca);
      bookshelf(g,4,-3.42,2.8);
    }
  } else if (stopKey === 'lobby' || stopKey === 'rubble') {
    roomShell(g,13.4,9.3,4.8,0x5c5148,0x5c5246,0x2a2119);
    for (const side of [-1,1]) {
      for (let i=0;i<8;i++) block(g,side*(4.9-.38*i),i*.19,-i*.38,2.35,.27,.54,beam);
      block(g,side*5,2,-3.5,.4,4,.4,brass);
    }
    if (stopKey === 'lobby') {
      block(g,0,3.86,0,.1,1.6,.1,brass);
      for(let i=0;i<10;i++) orb(g,1.05*Math.cos(i*.628),3.12,1.05*Math.sin(i*.628),.18,0xffd995);
    } else {
      for(let i=0;i<22;i++) {
        const a=i*2.4;
        block(g,Math.cos(a)*(i%5)*.8,.17,-1+Math.sin(a),.58,.33,.31,0x756963).rotation.y=a;
      }
    }
  } else if (stopKey === 'newsroom' || stopKey === 'readingDesk' || stopKey === 'faculty') {
    roomShell(g,12,8.4,4.4,0x896541,0xdbc597,beam);
    for (let x of [-4,-1,2,4]) bookshelf(g,x,-3.5,2.1);
    for (const x of [-3,2.5]) {
      block(g,x,.41,-.5,2.7,.82,1.5,beam);
      for (let j=0;j<4;j++) block(g,x+.54,.89+j*.095,-.3,1,.075,.83,0xddd0ac);
      if (stopKey === 'newsroom') block(g,x-.6,1.1,-.8,1,.58,.82,ink);
      if (stopKey === 'faculty') orb(g,x-.5,1.17,-.35,.4,0x97a4ad);
    }
  } else if (stopKey === 'neighbor') {
    roomShell(g,10.6,7.8,4.1,0x554e43,0x837c6a,beam);
    for (const x of [-4.1,4.1]) {
      block(g,x,.4,-1,1.8,.7,4,beam);
      block(g,x,.82,-1,1.7,.15,3.8,0x9d8a79);
      block(g,x,1,-2.4,1.48,.2,.81,0xdbceb6);
    }
  } else if (stopKey === 'restaurant') {
    roomShell(g,13.8,9.2,4.5,0x815b39,0x784932,beam);
    block(g,0,2.4,-4.3,11.8,3.4,.17,0x173446);
    for (let x=-5;x<=5;x+=2) block(g,x,2.35,-4.1,.11,3.5,.14,brass);
    for (const x of [-4.8,0,4.8]) {
      drum(g,x,.44,-.7,.16,.18,.89,brass,12);
      drum(g,x,.89,-.7,1.37,1.37,.13,0xeee0ca,18);
      orb(g,x,1.22,-.7,.19,0xe4b365);
    }
  } else if (stopKey === 'home') {
    roomShell(g, 11.6, 8.2, 4.4, 0x9b6e4a, 0xded2b8, 0x7a5438);
    block(g, 0.4, 0.78, -0.2, 3.2, 0.14, 1.8, beam);
    for (const dx of [-1.3, 1.3]) for (const dz of [-0.7, 0.7]) block(g, 0.4 + dx, 0.39, -0.2 + dz, 0.14, 0.78, 0.14, beam);
    block(g, 0.3, 0.89, -0.1, 0.78, 0.06, 0.98, ink);
    block(g, 0.3, 0.93, -0.1, 0.42, 0.02, 0.56, brass);
    bookshelf(g, -3.6, -3.5, 3.2);
    block(g, 3.8, 0.45, -2.5, 2.6, 0.9, 1.2, 0x4b6a64);
  } else if (stopKey === 'archive') {
    roomShell(g, 12.6, 8.8, 4.8, 0x2f3b3e, 0x7b6a58, 0x3b2d24);
    bookshelf(g, -3.5, -3.8, 4.4);
    bookshelf(g,  3.5, -3.8, 4.4);
    block(g, 0, 0.88, -1.0, 3.4, 0.16, 1.5, 0x452c20);
    block(g, -1.2, 0.44, -1.0, 0.8, 0.88, 1.3, 0x3a241a);
    block(g,  1.2, 0.44, -1.0, 0.8, 0.88, 1.3, 0x3a241a);
    drum(g, 1.15, 1.22, -1.1, 0.14, 0.08, 0.52, brass, 12);
    drum(g, 1.15, 1.54, -1.1, 0.36, 0.18, 0.24, jade, 12);
  } else if (stopKey === 'tunnel') {
    slab(g, 12.2, 8.6, 0x424a4c);
    for (const z of [-3.4, -1.8, -0.2]) {
      for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI;
        block(g, Math.cos(a) * 3.8, 0.55 + Math.sin(a) * 3.6, z, 0.78, 0.9, 0.55, 0x8e8370).rotation.z = a;
      }
    }
    drum(g, 0, 0.08, 0.6, 2.2, 2.2, 0.16, brass, 24);
    drum(g, 0, 0.18, 0.6, 1.95, 1.95, 0.1, jade, 6);
    lectern(g, 0, -1.6);
  } else if (stopKey === 'room') {
    roomShell(g, 11.4, 8.4, 4.4, 0x82573b, 0xd4c3a3, 0x573827);
    for (const bx of [-3.9, 3.9]) {
      block(g, bx, 0.4, -0.2, 2.2, 0.8, 4.5, beam);
      block(g, bx, 0.88, -0.2, 2.1, 0.26, 4.4, chalk);
      block(g, bx, 1.05, -1.2, 2.12, 0.22, 2.2, bx < 0 ? jade : oxblood);
      block(g, bx, 1.12, -1.9, 1.45, 0.28, 0.72, 0xf2dfc0);
    }
    block(g, 0, 0.76, -3.1, 3.0, 0.14, 1.3, beam);
    drum(g, -0.9, 1.1, -3.2, 0.12, 0.08, 0.48, brass, 12);
    drum(g, -0.9, 1.4, -3.2, 0.34, 0.16, 0.22, jade, 12);
  } else if (stopKey === 'stacks') {
    roomShell(g, 12.6, 8.6, 4.6, 0x7c5338, 0xcab998, 0x563928);
    bookshelf(g, -3.4, -3.6, 4.6);
    bookshelf(g,  3.4, -3.6, 4.6);
    block(g, 0, 0.8, -0.4, 6.8, 0.16, 1.8, 0x623b27);
    for (const lx of [-2.8, 0, 2.8]) block(g, lx, 0.4, -0.4, 0.22, 0.8, 1.4, 0x4d2e1e);
    block(g, -0.4, 0.92, -0.3, 0.9, 0.08, 1.1, chalk);
  } else if (stopKey === 'office') {
    // 戴尔地质学系主任办公室：机床工作台、金属矿石与绿植
    roomShell(g, 12.0, 8.4, 4.6, 0x865d41, 0xd8c9af, 0x593d2b);
    bookshelf(g, -3.8, -3.5, 3.8);
    block(g, 0.2, 0.86, -0.6, 3.4, 0.18, 1.6, 0x4e5558);
    block(g, -1.2, 0.42, -0.6, 0.5, 0.84, 1.2, 0x3b4042);
    block(g,  1.6, 0.42, -0.6, 0.5, 0.84, 1.2, 0x3b4042);
    drum(g, -0.4, 1.06, -0.6, 0.24, 0.18, 0.22, brass, 6);
    orb(g, 0.8, 1.08, -0.5, 0.22, 0xc2ccd0);
    drum(g, 4.2, 0.45, -2.8, 0.34, 0.4, 0.9, 0x7c4a33, 10);
    orb(g, 4.2, 1.25, -2.8, 0.55, 0x356b56);
  } else if (stopKey === 'simpson') {
    // 辛普森公寓：剥落墙皮、化学器皿桌与墙内保险箱
    roomShell(g, 11.4, 8.2, 4.3, 0x524b42, 0x8b8274, 0x453b32);
    block(g, -3.2, 0.45, -2.6, 2.8, 0.9, 1.6, 0x4c4238); // 床铺
    block(g, -3.2, 0.95, -2.6, 2.7, 0.18, 1.5, 0x998e7c);
    block(g, 1.4, 0.78, -2.2, 2.8, 0.14, 1.3, beam);
    for (const dx of [0.8, 1.3, 1.8]) drum(g, dx, 1.08, -2.2, 0.12, 0.08, 0.44, 0x79b8a8, 10);
    block(g, 3.8, 1.85, -3.85, 1.2, 1.1, 0.24, 0x2d3236); // 墙内保险箱
  } else if (stopKey === 'speakeasy') {
    // 北区地下酒吧：爵士吧台、整墙酒瓶与暗灯圆桌
    roomShell(g, 12.6, 8.6, 4.5, 0x2a1f1b, 0x4a352c, 0x241713);
    block(g, 0, 0.62, -2.2, 7.6, 1.24, 1.1, 0x542e22);
    block(g, 0, 1.26, -2.2, 7.9, 0.12, 1.3, brass);
    for (let x = -3.4; x <= 3.4; x += 0.56) {
      drum(g, x, 2.2, -3.7, 0.1, 0.08, 0.52, [0x9b3e30, 0x3f7b68, 0xd8aa5c][Math.round(x + 4) % 3], 8);
    }
    for (const tx of [-3.6, 3.6]) {
      drum(g, tx, 0.58, 1.35, 0.72, 0.72, 0.1, beam, 16);
      drum(g, tx, 0.3, 1.35, 0.14, 0.1, 0.56, ink, 10);
    }
  } else if (stopKey === 'carter') {
    // 旧卡特公馆地下避难所：厚石膏倒角消除锐角 + 发光天圣几何粉笔多环阵 + 应急物资架
    roomShell(g, 11.8, 8.4, 4.5, 0x3b3733, 0x6d675f, 0x524b43);
    // 墙角厚石膏圆弧柱（物理消除 <120° 锐角以阻挡廷达罗斯之猎犬）
    for (const cx of [-5.55, 5.55]) {
      drum(g, cx, 2.25, -3.85, 0.55, 0.55, 4.5, 0xd8d0c0, 10);
    }
    // 发光天圣几何粉笔阵
    for (let i = 0; i < 4; i++) {
      const ring = new T.Mesh(
        new T.TorusGeometry(2.0 - i * 0.44, 0.038, 6, 40),
        new T.MeshBasicMaterial({ color: i % 2 === 0 ? 0xf5dfa4 : 0x7fd8c8 }),
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 0.08, 0.5);
      g.add(ring);
    }
    const pillar = new T.Mesh(
      new T.CylinderGeometry(0.18, 0.36, 3.4, 8),
      new T.MeshBasicMaterial({ color: 0xf4dca0, transparent: true, opacity: 0.22 }),
    );
    pillar.position.set(0, 1.75, 0.5);
    g.add(pillar);
    block(g, -3.8, 0.58, -2.8, 1.5, 1.16, 1.2, 0x626864); // 桶装水与物资箱
    block(g,  3.8, 0.42, -2.4, 1.6, 0.84, 1.2, 0x7c6852);
  } else if (stopKey === 'galleryHall') {
    // 第三/四卷 · 1920s 典雅艺术馆展厅室内剖面（大理石棋盘地、镀金画框、丝绒围栏雕像台与诡谲微光油画）
    roomShell(g, 13.6, 9.2, 4.8, 0x3b332d, 0x5c4f44, 0x26211e);
    // 地面红毯展道
    block(g, 0, 0.04, 0.4, 3.6, 0.06, 7.2, 0x6b2824);
    // 后墙居中巨幅镀金异光画作 + 左右侧墙各挂一幅镀金油画（避开 roomShell 后墙双窗）
    block(g, 0, 2.35, -4.38, 2.85, 2.25, 0.14, brass);
    block(g, 0, 2.35, -4.29, 2.45, 1.85, 0.08, 0x1b3a40);
    block(g, 0, 2.35, -4.24, 1.25, 1.15, 0.05, 0x58e2d4);
    for (const [sx, col] of [[-6.58, 0x2e3c46], [6.58, 0x45342b]]) {
      block(g, sx, 2.35, -0.6, 0.14, 2.1, 3.0, brass);
      block(g, sx + (sx < 0 ? 0.08 : -0.08), 2.35, -0.6, 0.08, 1.72, 2.6, col);
    }
    // 展厅中央雕像/蜡像展台与暗黄铜围栏柱
    block(g, 0, 0.48, 0.2, 2.1, 0.96, 2.1, 0xd4cab8);
    drum(g, 0, 1.55, 0.2, 0.36, 0.44, 1.25, 0x4c4844, 10);
    orb(g, 0, 2.35, 0.2, 0.28, 0x56524e);
    for (const [px, pz] of [[-1.6, -1.3], [1.6, -1.3], [-1.6, 1.7], [1.6, 1.7]]) {
      drum(g, px, 0.48, pz, 0.06, 0.08, 0.96, brass, 8);
      orb(g, px, 0.98, pz, 0.09, brass);
    }
    // 「时间」展厅标志性胡桃木立式座钟 + 贴满金色符箓的封闭双开门 + 两侧玻璃蜡像展柜
    block(g, -4.6, 1.55, -3.6, 1.05, 3.1, 0.72, 0x452a1e);
    orb(g, -4.6, 2.48, -3.22, 0.34, 0xf2e6c8); // 座钟表盘
    block(g, 4.4, 1.65, -4.25, 2.2, 3.3, 0.16, 0x3b2318); // 封闭双开门
    for (const [tx, ty] of [[3.8, 1.8], [4.4, 2.2], [5.0, 1.6], [4.2, 1.2], [4.8, 2.4]]) {
      block(g, tx, ty, -4.15, 0.26, 0.56, 0.04, 0xf4cf6a); // 护身金符箓
    }
    for (const gx of [-4.8, 4.8]) {
      block(g, gx, 0.38, 1.8, 1.25, 0.76, 2.6, 0x543426);
      block(g, gx, 1.45, 1.8, 1.08, 1.4, 2.2, 0x32464e); // 玻璃蜡像展柜
    }
  } else if (stopKey === 'yithChamber') {
    // 第四卷 · 纳克特 · 伊斯精神交换仪室（玄武岩三面墙剖面 + 八角石砖 + 黄金时间交换环座 + 档案柱 + 新生浅底水箱）
    roomShell(g, 14.4, 9.8, 5.2, 0x524634, 0xa88f62, 0x3b3224);
    // 八角形分割石砖地台
    for (let ox = -4; ox <= 4; ox += 2) {
      for (let oz = -2; oz <= 2; oz += 2) {
        drum(g, ox, 0.04, oz, 0.92, 0.92, 0.06, (ox + oz) % 4 === 0 ? 0x6b5c42 : 0x5c4e38, 8);
      }
    }
    // 中央八角时间交换石台与黄金时间环
    drum(g, 0, 0.24, -0.6, 2.8, 3.2, 0.48, 0x7c6540, 8);
    drum(g, 0, 0.50, -0.6, 2.35, 2.35, 0.08, brass, 24);
    for (let i = 0; i < 3; i++) {
      const ring = new T.Mesh(
        new T.TorusGeometry(1.5 - i * 0.28, 0.058, 6, 32),
        new T.MeshStandardMaterial({ color: i === 1 ? 0x72f0dc : brass, emissive: i === 1 ? 0x1a5a52 : 0x3b2a10, roughness: 0.28, metalness: 0.74 }),
      );
      ring.position.set(0, 2.05, -0.6);
      ring.rotation.set(i * 0.62, i * 0.85, i * 0.35);
      g.add(ring);
    }
    orb(g, 0, 2.05, -0.6, 0.42, 0xffe494);
    // 顶部星环照明吊环
    const halo = new T.Mesh(
      new T.TorusGeometry(3.1, 0.07, 6, 32),
      new T.MeshStandardMaterial({ color: brass, emissive: 0x2c1e0c, roughness: 0.35, metalness: 0.78 }),
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.set(0, 4.4, -0.6);
    g.add(halo);
    // 左右两侧伊斯金属时间刻板档案柱与发光数据导槽
    for (const sx of [-5.2, 5.2]) {
      block(g, sx, 1.8, -2.9, 1.8, 3.6, 0.9, 0x42382b);
      for (let ry = 0.75; ry <= 2.9; ry += 0.58) {
        block(g, sx, ry, -2.42, 1.32, 0.30, 0.09, brass);
      }
      drum(g, sx, 0.55, 0.1, 0.58, 0.74, 1.1, 0x7e6844, 8);
      block(g, sx * 0.55, 0.08, -1.6, Math.abs(sx) * 0.65, 0.06, 0.24, 0x56d8cb);
    }
    // 右前方浅底新生水箱（4.27 尾声：新生的伊斯1925）
    drum(g, 3.8, 0.34, 2.6, 1.45, 1.55, 0.68, 0x6b6a58, 12);
    drum(g, 3.8, 0.64, 2.6, 1.28, 1.28, 0.14, 0x49b8c2, 12);
    // 左前方金属档案盒与晶石
    block(g, -4.6, 0.32, 2.3, 1.1, 0.64, 0.85, 0x5a6066);
    block(g, -4.6, 0.72, 2.3, 0.42, 0.24, 0.42, 0x7cf0e0);
  } else if (stopKey === 'exhibitionHall') {
    // 第四卷 4.22/4.24 · 五朔节展览馆（三面满高墙剖面 + 碎裂展柜 + 廷达罗斯蓝绿毒尘微光）
    roomShell(g, 13.4, 9.2, 4.8, 0x2f353b, 0x495058, 0x252a30);
    block(g, 0, 0.05, 0.4, 5.2, 0.06, 7.2, 0x3a2a2e);
    for (const [px, pz] of [[-3.8, -1.8], [0, -2.4], [3.8, -1.8], [-3.6, 1.4], [3.6, 1.4]]) {
      block(g, px, 0.55, pz, 1.3, 1.1, 1.3, 0x5c5850);
      block(g, px, 1.55, pz, 1.0, 0.9, 1.0, 0x3e6268);
    }
    // 毒尘与碎裂的蓝绿非欧几何晶簇
    for (const [dx, dy, dz, r] of [[-1.6, 0.75, 0.2, 0.24], [1.4, 0.9, -0.4, 0.28], [0.2, 1.1, 0.9, 0.2], [-2.5, 1.3, 0.8, 0.18], [2.4, 1.2, 0.6, 0.22]]) {
      const crystal = drum(g, dx, dy, dz, 0.04, r, r * 2.8, 0x62f2df, 4);
      crystal.rotation.set(dx * 0.4, dz * 0.6, dy * 0.5);
    }
  } else if (stopKey === 'salemPrison') {
    // 第四卷 4.16 · 1692 塞勒姆石牢（三面花岗岩墙剖面 + 隔墙粉笔法阵 + 木栅栏）
    roomShell(g, 12.6, 8.8, 4.6, 0x34322e, 0x4c4a44, 0x262421);
    block(g, 1.4, 1.75, -0.4, 0.42, 3.2, 7.6, 0x54514b);
    orb(g, 1.7, 1.65, -0.8, 0.28, 0xb88cd8);
    for (let x = -4.8; x <= 0.6; x += 0.9) {
      drum(g, x, 1.65, 3.4, 0.08, 0.08, 3.2, 0x262626, 6);
    }
    block(g, -3.4, 0.24, -2.5, 2.6, 0.24, 1.4, 0x8b7444);
    block(g,  3.8, 0.24, -2.5, 2.2, 0.24, 1.4, 0x8b7444);
    orb(g, -5.2, 2.6, -1.8, 0.24, 0xffa652);
    orb(g,  5.2, 2.6, -1.8, 0.24, 0xffa652);
  } else if (stopKey === 'witchHouseInterior') {
    // 第四卷 4.interlude58 / 4.12 / 4.15 · 魔女之屋 · 吉尔曼非欧斜墙阁楼（三面墙剖面 + 倾斜夹角 + 粉笔超维几何阵 + 老旧书桌床铺）
    roomShell(g, 12.8, 9.2, 4.8, 0x2c2420, 0x463a32, 0x1e1815);
    // 标志性倾斜非欧几何墙角（吉尔曼阁楼奇异夹角）
    const slantWall = block(g, 2.9, 2.2, -2.2, 3.8, 4.4, 0.45, 0x3b312a);
    slantWall.rotation.set(0.22, -0.35, -0.26);
    // 墙面发微光的超维几何粉笔弧线与锐角
    for (let i = 0; i < 3; i++) {
      const arc = new T.Mesh(
        new T.TorusGeometry(0.9 + i * 0.28, 0.032, 5, 24),
        new T.MeshStandardMaterial({ color: 0xb48cf0, emissive: 0x3a205c, roughness: 0.4 }),
      );
      arc.position.set(2.4, 2.0, -1.85);
      arc.rotation.set(0.25 + i * 0.45, -0.3, i * 0.6);
      g.add(arc);
    }
    // 破旧木床、堆积书桌与煤油提灯
    block(g, -3.5, 0.36, -1.8, 2.4, 0.52, 3.6, 0x523728);
    block(g, -3.5, 0.68, -2.1, 2.2, 0.22, 2.8, 0x7c7064);
    block(g, -0.2, 0.48, -2.6, 2.6, 0.92, 1.3, 0x4b3222);
    block(g, -0.5, 1.0, -2.6, 0.72, 0.14, 0.52, 0xe6d8ba); // 手稿与调查笔记
    orb(g, 0.55, 1.18, -2.5, 0.18, 0xffbe64);
    // 鼠洞暗槽（布朗·詹金出入之处）
    block(g, 4.4, 0.36, 1.8, 0.45, 0.72, 0.65, 0x100d0b);
  } else if (stopKey === 'pickmanParlor') {
    // 第三卷 3.1 · 皮克曼老宅会客室（胡桃木护墙板、壁炉、皮沙发与纳尔逊·皮克曼传声的黄铜大喇叭留声机）
    roomShell(g, 12.2, 8.6, 4.6, 0x3d2a20, 0x685040, 0x2b1d16);
    block(g, 0, 0.04, 0.4, 6.2, 0.06, 4.4, 0x6e2c26);
    block(g, 0, 1.35, -3.95, 3.2, 2.7, 0.65, 0x4a4540);
    block(g, 0, 0.68, -3.62, 1.5, 1.15, 0.14, 0x1a1412);
    orb(g, 0, 0.58, -3.52, 0.36, 0xff8a3c);
    block(g, 0, 0.46, -0.4, 1.6, 0.92, 1.2, 0x4b2a1c);
    block(g, 0, 1.12, -0.4, 0.78, 0.4, 0.78, 0x633622);
    const horn = drum(g, 0.15, 1.72, -0.35, 0.12, 0.55, 0.92, brass, 10);
    horn.rotation.z = -0.52;
    for (const sx of [-3.4, 3.4]) {
      block(g, sx, 0.45, 0.6, 1.5, 0.9, 1.5, 0x4f3224);
      block(g, sx, 0.95, 0.0, 1.5, 0.9, 0.35, 0x4f3224);
    }
  } else {
    roomShell(g, 12.4, 8.6, 4.6, 0x8a6142, 0xd8cbb2, 0x5c4230);
    block(g, 0, 2.2, -3.9, 7.6, 2.9, 0.18, beam);
    block(g, 0, 2.2, -3.76, 7.2, 2.55, 0.1, 0x16443d);
    for (let i = 0; i < 4; i++) {
      const ring = new T.Mesh(new T.TorusGeometry(0.95, 0.025, 4, 24), new T.MeshBasicMaterial({ color: chalk }));
      ring.position.set(-0.6, 2.25, -3.62);
      ring.rotation.z = i * 0.78;
      ring.scale.y = 0.42;
      g.add(ring);
    }
    lectern(g, 1.8, -1.6);
    for (const dx of [-3.4, -1.4, 1.4, 3.4]) lectern(g, dx, 2.4);
  }
  return g;
}

// ==================== 三、后续卷（3–6卷）专属大型 3D 沙盘区域 ====================

function buildDepths() {
  // 第三卷 / 第六卷：完整昆扬地下大陆（96×64）
  // 西侧：宾格镇西侧土丘地下入口与戈扬山脉 | 中央：黄金城撒托王城、最高议会、斗兽场与地下列车站 | 东侧：幽嘶红光荒原与恩凯撒托古亚神庙
  const g = new T.Group();
  const rand = mulberry32(3030605);
  slab(g, 96, 64, 0x18212a);

  // 东侧幽嘶红光荒原地表铺层（区分蓝光昆扬与红光幽嘶）
  block(g, 31, 0.03, 0, 32, 0.07, 60, 0x2a181c);

  // 地下荧光冥河（纵贯昆扬西中交界）
  block(g, -18.5, 0.05, 0, 6.4, 0.08, 60, 0x176272);
  for (let i = 0; i < 28; i++) {
    block(g, -18.5 + Math.sin(i * 0.9) * 1.6, 0.11, -26 + i * 1.9, 0.16, 0.03, 1.1, 0x62efe4);
  }

  // 主干引道与跨河石桥
  roadStrip(g, -40, 2.0, 12, 2.0, 3.0, 0x3b4754);
  roadStrip(g, -4, -20, -4, 22, 2.8, 0x3b4754);
  block(g, -18.5, 0.34, 2.0, 8.2, 0.36, 3.6, 0x546270);
  for (const sz of [0.4, 3.6]) {
    for (const sx of [-21.5, -18.5, -15.5]) {
      drum(g, sx, 0.95, sz, 0.22, 0.18, 1.2, 0x6e7d8a, 8);
      orb(g, sx, 1.65, sz, 0.18, 0x6cf5e8);
    }
  }

  // —— 1. 西侧：宾格镇西侧土丘地下入口 & 戈扬山脉 (-32, 2) ——
  hillMound(g, -37, -14, 10.5, 5.2, 9.0, 0x222c36);
  hillMound(g, -36,  15, 11.0, 4.8, 8.5, 0x202a34);
  const entry = cluster(g, -33, 2.0, 0, 1.1);
  block(entry, -1.8, 2.4, -2.6, 1.6, 4.8, 1.6, 0x2d3a46);
  block(entry, -1.8, 2.4,  2.6, 1.6, 4.8, 1.6, 0x2d3a46);
  block(entry, -1.8, 4.9,  0.0, 2.0, 1.2, 7.2, 0x384756);
  block(entry, -1.5, 2.2,  0.0, 0.3, 3.8, 3.6, 0x4ae0d4); // 蓝光洞口通道

  // —— 2. 中央偏北：黄金城撒托 · 最高议会黑玄武岩金顶神殿 (-4, -10) ——
  const council = cluster(g, -4.0, -10.5, 0, 1.2);
  block(council, 0, 0.6, 0, 15.6, 1.2, 10.4, 0x2a333e);
  block(council, 0, 1.65, -0.4, 12.0, 1.1, 7.8, 0x333f4c);
  block(council, 0, 2.75, -0.7, 8.2, 1.2, 5.4, 0x3d4b5a);
  // 黄金饰带与青铜章鱼拱门
  block(council, 0, 1.22, 0, 15.8, 0.14, 10.6, brass);
  block(council, 0, 2.22, -0.4, 12.2, 0.14, 8.0, brass);
  block(council, 0, 3.4, -0.7, 8.4, 0.16, 5.6, brass);
  block(council, 0, 2.2, 2.1, 3.0, 2.8, 0.5, 0x141b22);
  block(council, 0, 2.1, 2.25, 1.7, 2.2, 0.18, 0x52eee2);
  for (const ox of [-6.4, 6.4]) {
    drum(council, ox, 2.5, 3.0, 0.65, 0.32, 5.0, 0x485666, 4);
    orb(council, ox, 5.25, 3.0, 0.32, 0x76f6ea);
  }

  // —— 3. 撒托王城 · 黄金阶梯宫殿群与地下街区（环绕中央大道） ——
  const tsathBlocks = [
    [-12.5, -4.5, 4.4, 3.2, 3.6], [-12.5, 8.0, 4.2, 2.6, 3.4],
    [4.5, -4.2, 4.6, 3.6, 3.8],   [4.5, 8.2, 4.4, 2.8, 3.4],
    [10.2, -11.5, 4.0, 4.2, 3.6], [-13.0, -14.5, 4.2, 3.8, 3.8],
    [9.8, -4.0, 3.8, 2.9, 3.2],   [-11.8, 14.2, 3.8, 2.4, 3.0],
    [4.8, 15.2, 4.0, 2.6, 3.2],   [10.6, 13.8, 3.6, 3.0, 3.0],
  ];
  for (const [bx, bz, w, h, d] of tsathBlocks) {
    block(g, bx, h / 2, bz, w, h, d, 0x2c3642);
    block(g, bx, h + 0.12, bz, w + 0.2, 0.16, d + 0.2, brass); // 黄金城饰顶
    block(g, bx, h * 0.55, bz + d / 2 + 0.05, w * 0.45, h * 0.35, 0.08, 0x4ae0d4); // 蓝光窗扉
  }

  // —— 4. 中央偏南：撒托斗兽场 (-4, 17.5) ——
  const arena = cluster(g, -4.0, 17.5, 0, 1.05);
  drum(arena, 0, 0.18, 0, 6.8, 6.8, 0.36, 0x8f7c5c, 20); // 斗兽场沙地
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const ax = Math.cos(a) * 6.8, az = Math.sin(a) * 6.8;
    const wall = block(arena, ax, 1.25, az, 2.4, 2.5, 1.1, 0x34404d);
    wall.rotation.y = -a + Math.PI / 2;
    if (i % 4 === 0) orb(arena, ax, 2.85, az, 0.24, 0x6cf5e8);
  }

  // —— 5. 撒托地下蒸汽列车站与铁轨（向东延伸至幽嘶） ——
  roadStrip(g, 11, 2.0, 38, 2.0, 1.2, 0x484240); // 地下铁轨路基
  const station = cluster(g, 12.5, 2.0, 0, 1.0);
  block(station, 0, 0.4, -2.2, 7.6, 0.8, 2.2, 0x4a5562); // 站台
  block(station, 0, 2.4, -2.2, 7.8, 0.24, 2.4, brass);   // 铜顶棚
  for (const sx of [-3.2, 0, 3.2]) drum(station, sx, 1.4, -2.2, 0.12, 0.12, 2.0, 0x627080, 6);
  // 停靠的青铜蒸汽列车
  block(station, -1.6, 1.05, 0.2, 3.2, 1.2, 1.35, 0x3b4856);
  block(station,  2.2, 1.05, 0.2, 3.2, 1.2, 1.35, 0x3b4856);
  drum(station, -2.8, 1.9, 0.2, 0.22, 0.28, 0.8, brass, 8);

  // —— 6. 东侧：幽嘶红光荒原（脱轨车厢 + 蛇人岗哨）与恩凯玄武岩神庙 ——
  // 脱轨倾斜的地下列车车厢 (26, 3.5)
  const wreckCar = cluster(g, 26.5, 3.5, 0.35, 1.0);
  wreckCar.rotation.z = 0.22;
  block(wreckCar, 0, 0.85, 0, 4.2, 1.3, 1.5, 0x483236);
  block(wreckCar, 0, 0.9, 0.78, 3.0, 0.45, 0.08, 0xe86448);

  // 蛇人岗哨废墟 (28, 13)
  const outpost = cluster(g, 28.0, 13.0, -0.2, 1.0);
  block(outpost, 0, 1.1, 0, 4.8, 2.2, 4.2, 0x3d2a2d);
  for (const [px, pz] of [[-2.0, 2.4], [2.0, 2.4]]) {
    drum(outpost, px, 1.6, pz, 0.32, 0.24, 3.2, 0x4c3438, 6);
    orb(outpost, px, 3.35, pz, 0.22, 0xff6b4a);
  }

  // 东北深处：恩凯玄武岩撒托古亚神庙与祭坛 (34, -12)
  const nkai = cluster(g, 34.0, -12.0, -0.15, 1.1);
  block(nkai, 0, 0.6, 0, 10.5, 1.2, 8.2, 0x22161a);
  block(nkai, 0, 1.7, -0.5, 7.2, 1.4, 5.4, 0x2d1b20);
  block(nkai, 0, 2.6, -0.8, 4.2, 1.8, 3.2, 0x1a1014);
  orb(nkai, 0, 3.9, -0.8, 0.65, 0xff5a3c); // 幽嘶红光祭坛核心
  for (const ox of [-4.2, 4.2]) {
    drum(nkai, ox, 2.0, 2.4, 0.48, 0.26, 4.0, 0x382026, 6);
    orb(nkai, ox, 4.2, 2.4, 0.25, 0xff6e4a);
  }

  // 四周洞窟岩壁石笋 & 蓝/红荧光晶簇
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const x = Math.cos(a) * (41 + (rand() - 0.5) * 5.5);
    const z = Math.sin(a) * (27 + (rand() - 0.5) * 4.5);
    const h = 3.0 + rand() * 6.0;
    const isEast = x > 16;
    drum(g, x, h / 2, z, 1.5 + rand() * 1.1, 0.45 + rand() * 0.5, h, isEast ? 0x2d1a1e : 0x1e2833, 6);
  }
  for (const [cx, cz, col] of [
    [-27, -10, 0x4de2d4], [-26, 12, 0x4de2d4], [-10, -21, 0x4de2d4],
    [16, -18, 0x4de2d4],  [22, -6, 0xff6b4a],  [36, 8, 0xff6b4a], [20, 18, 0xff6b4a],
  ]) {
    for (let j = 0; j < 4; j++) {
      const c = drum(g, cx + (j - 1.5) * 0.5, 0.8 + (j % 2) * 0.45, cz + (j % 2 - 0.5) * 0.45, 0.3, 0.08, 1.6 + (j % 2) * 0.9, col, 5);
      c.rotation.z = (j - 1.5) * 0.22;
    }
  }
  return g;
}

function buildJianghai() {
  // 第三卷后半段 / 第五卷：炎国 · 江海市冬日全景沙盘（84×58）
  // 西北：江海火车站与铁道 | 东北：冬日老街（烧烤摊与茶餐厅）| 中南：江海艺术馆园区 | 西南：江海医院与天台
  const g = new T.Group();
  const rand = mulberry32(3092026);
  slab(g, 84, 58, 0x5c666a); // 冬日微雪青灰地面

  // 穿城江海河道与两座石桥
  block(g, 0, 0.05, -1.5, 82, 0.08, 5.4, 0x254856);
  roadStrip(g, -20, -24, -20, 24, 3.0, 0x868c90);
  roadStrip(g,  12, -24,  12, 24, 3.0, 0x868c90);
  roadStrip(g, -36, -12,  36, -12, 2.6, 0x868c90);
  roadStrip(g, -36,  11,  36,  11, 2.8, 0x868c90);
  for (const bx of [-20, 12]) {
    block(g, bx, 0.32, -1.5, 4.2, 0.34, 6.8, 0x9aa0a4);
  }

  // —— 1. 西北：江海火车站、多股铁道与冬日客运列车 (-22, -17) ——
  roadStrip(g, -38, -23.5, 6, -23.5, 1.4, 0x45494d);
  roadStrip(g, -38, -21.2, 6, -21.2, 1.4, 0x45494d);
  const st = cluster(g, -22, -16.2, 0, 1.08);
  block(st, 0, 2.1, 0, 14.8, 4.2, 5.2, 0x7c868e);
  block(st, 0, 4.45, 0, 15.4, 0.55, 5.8, 0x3b4852);
  // 居中拱形站房钟楼与暖光候车厅窗
  block(st, 0, 5.2, 0.4, 4.2, 2.2, 3.8, 0x8a949c);
  orb(st, 0, 5.3, 2.35, 0.65, 0xfff0c8);
  for (let wx = -5.4; wx <= 5.4; wx += 1.8) {
    block(st, wx, 1.8, 2.66, 1.0, 1.8, 0.08, 0xf2c97d);
  }
  // 站台雨棚与停靠列车
  block(st, 0, 2.3, -4.6, 16.5, 0.22, 2.6, 0x4b5862);
  for (const cx of [-6.0, -1.5, 3.0, 7.5]) {
    block(st, cx, 1.05, -6.5, 3.9, 1.3, 1.4, 0x2e4a5e);
    block(st, cx, 1.15, -5.78, 3.2, 0.45, 0.06, 0xffe4a8);
  }

  // —— 2. 东北：江海冬日老街（烧烤摊、茶餐厅与暖灯民居） (20, -14) ——
  const streetHouses = [
    [16, -18.5, 5.4, 3.4, 4.2, 0x7c6e62], [24, -18.5, 5.8, 4.0, 4.4, 0x6e6258],
    [31, -18.0, 5.2, 3.2, 4.0, 0x75685e], [16.4, -8.0, 5.2, 2.8, 3.8, 0x826c58],
    [27.8, -8.2, 6.2, 3.6, 4.2, 0x6a5e56],  [34.2, -8.0, 4.8, 3.0, 3.8, 0x7a6c60],
  ];
  for (const [hx, hz, w, h, d, col] of streetHouses) {
    block(g, hx, h / 2, hz, w, h, d, col);
    block(g, hx, h + 0.16, hz, w + 0.3, 0.32, d + 0.3, 0xd8e2e8); // 屋顶积雪
    for (const wx of [-w * 0.28, w * 0.28]) {
      block(g, hx + wx, h * 0.5, hz + d / 2 + 0.05, 0.85, 0.9, 0.08, 0xffc66e);
    }
  }
  // 烧烤摊红灯笼与暖光篷布
  for (const [sx, sz] of [[16.5, -13.6], [21.0, -13.6], [25.5, -13.6]]) {
    block(g, sx, 1.35, sz, 2.2, 0.16, 1.6, 0x9e3428);
    orb(g, sx, 1.05, sz + 0.75, 0.22, 0xff9248);
  }

  // —— 3. 中南：江海艺术馆宏伟园区 (12, 14) ——
  const gal = cluster(g, 12.0, 14.5, 0, 1.12);
  block(gal, 0, 0.35, 0, 17.5, 0.7, 13.5, 0x9a948a); // 艺术馆大理石台基与广场
  block(gal, 0, 2.4, -0.8, 14.4, 3.8, 8.8, 0xc8bfb0); // 主展馆新古典石砌主体
  block(gal, 0, 4.45, -0.8, 15.0, 0.38, 9.4, 0x3b444c);
  // 玻璃采光穹顶
  orb(gal, 0, 4.75, -0.8, 3.2, 0x7eb2c2).scale.y = 0.55;
  // 门廊六根罗马柱与主阶梯
  for (let i = 0; i < 6; i++) {
    drum(gal, -5.0 + i * 2.0, 2.35, 3.8, 0.22, 0.2, 3.6, 0xe4dccb, 8);
  }
  block(gal, 0, 4.25, 3.8, 11.4, 0.45, 1.4, 0xd8d0c0);
  block(gal, 0, 0.55, 5.2, 7.6, 0.55, 2.0, 0xbab2a4);
  // 展馆前庭雕塑基座
  for (const sx of [-5.2, 5.2]) {
    block(gal, sx, 0.85, 5.4, 1.2, 1.0, 1.2, 0xd8d0c2);
    orb(gal, sx, 1.65, 5.4, 0.42, 0x5c5852);
  }

  // —— 4. 西南：江海医院园区与住院部天台 (-22, 14) ——
  const hosp = cluster(g, -22.0, 14.5, 0, 1.08);
  block(hosp, 0, 2.8, 0, 12.8, 5.6, 6.2, 0xd4d0c8); // 主住院楼
  block(hosp, 0, 5.72, 0, 13.2, 0.24, 6.6, 0x9aa4ac); // 可登临天台平面
  // 天台护栏与楼梯间出口（3.14 深夜群星场景）
  block(hosp, -4.4, 6.45, -1.6, 2.4, 1.3, 2.2, 0xbec4c8);
  block(hosp, 0, 6.08, 3.15, 12.8, 0.42, 0.14, 0x7e8890);
  // 东侧门诊副楼
  block(hosp, 8.2, 1.8, 1.0, 4.8, 3.6, 5.2, 0xcac6be);
  for (let wx = -4.5; wx <= 4.5; wx += 1.8) {
    block(hosp, wx, 2.2, 3.16, 0.9, 1.0, 0.08, 0xffe4a6);
    block(hosp, wx, 4.0, 3.16, 0.9, 1.0, 0.08, 0xf4d28c);
  }

  // 冬日行道树与暖黄路灯
  for (let i = 0; i < 42; i++) {
    const x = (rand() - 0.5) * 76;
    const z = (rand() - 0.5) * 50;
    if (Math.abs(z + 1.5) < 4.2) continue;
    if (Math.hypot(x + 22, z + 16.2) < 11.5) continue;
    if (Math.hypot(x - 12, z - 14.5) < 12.0) continue;
    if (Math.hypot(x + 22, z - 14.5) < 11.0) continue;
    if (x > 12 && z < -4) continue;
    tree(g, x, z, 0.85 + rand() * 0.65, false);
  }
  return g;
}

function hoverShip(parent, x, y, z, angle = 0, s = 1) {
  const ship = cluster(parent, x, z, angle, s);
  ship.position.y = y;
  // 船形原子能悬浮载具（参照 4.5 / 4.6 / 4.13 原文描写）
  block(ship, 0, 0.36, 0, 3.2, 0.42, 1.15, 0x8e8674);
  drum(ship, 1.65, 0.36, 0, 0.14, 0.58, 0.9, 0x9b927c, 8).rotation.z = -Math.PI / 2;
  drum(ship, -1.65, 0.36, 0, 0.14, 0.58, 0.9, 0x6f6858, 8).rotation.z = Math.PI / 2;
  orb(ship, 0.2, 0.72, 0, 0.58, 0x9ee0de).scale.set(1.5, 0.65, 0.95);
  drum(ship, -0.7, 0.10, 0, 0.52, 0.52, 0.12, brass, 12);
  drum(ship, 0.7, 0.10, 0, 0.52, 0.52, 0.12, brass, 12);
  orb(ship, -0.7, 0.04, 0, 0.22, 0x72f8e4);
  orb(ship, 0.7, 0.04, 0, 0.22, 0x72f8e4);
  return ship;
}

function cycadFern(parent, x, z, h, rand) {
  drum(parent, x, h / 2, z, 0.26, 0.16, h, 0x563d28, 6);
  for (let f = 0; f < 5; f++) {
    const a = (f / 5) * Math.PI * 2 + rand() * 0.4;
    const frond = block(parent, x + Math.cos(a) * 0.92, h + 0.12, z + Math.sin(a) * 0.92, 1.85, 0.12, 0.54, f % 2 ? 0x386634 : 0x4c7a40);
    frond.rotation.y = -a;
    frond.rotation.z = -0.22;
  }
}

function pterosaur(parent, x, y, z, angle, s = 1) {
  const g = cluster(parent, x, z, angle, s);
  g.position.y = y;
  block(g, 0, 0, 0, 0.3, 0.2, 1.1, 0x6e5440);
  block(g, -1.25, 0.06, 0.05, 2.3, 0.06, 0.52, 0x8a6d54).rotation.z = 0.14;
  block(g, 1.25, 0.06, 0.05, 2.3, 0.06, 0.52, 0x8a6d54).rotation.z = -0.14;
  drum(g, 0, 0.04, 0.75, 0.14, 0.04, 0.65, 0x9b7a56, 5).rotation.x = Math.PI / 2;
  return g;
}

function buildCretaceous() {
  // 第四卷：白垩纪 · 纳克特城与冈瓦纳古陆（72×54，完整还原 4.4–4.10 原文地貌）
  const g = new T.Group();
  const rand = mulberry32(4041926);
  slab(g, 72, 54, 0x6e6945);

  // 远古火山岩脊与海岸沼泽丘陵
  hillMound(g, -28, -20, 12.0, 5.2, 9.2, 0x564833);
  hillMound(g, -4,  -22, 14.5, 5.8, 8.8, 0x524531);
  hillMound(g,  26, -19, 13.0, 5.4, 9.6, 0x544733);
  hillMound(g, -30,  16, 10.5, 3.6, 8.2, 0x4b5736);

  // 西北内海与湿地（4.5：从海面氤氲而起的白雾）+ 城西蜿蜒长河
  block(g, -26.5, 0.05, -2.0, 14.0, 0.08, 30.0, 0x265f67);
  block(g, -11.5, 0.06,  2.0, 4.6, 0.09, 49.0, 0x2d6970);
  // 东南冈瓦纳科考湖泊（4.6：湖岸半岛扎营，恐龙在东岸草地饮水）
  drum(g, 22.8, 0.05, 13.8, 6.2, 6.6, 0.1, 0x2d767c, 18);
  drum(g, 22.8, 0.07, 13.8, 4.6, 5.1, 0.08, 0x3b8c8e, 14);
  // 湖西干爽沙土科考台地（供棋子、营地信标与飞船稳稳落地）
  drum(g, 16.2, 0.06, 12.6, 3.4, 3.8, 0.12, 0x8f7d52, 10);

  // 城市主轴大道、城门扇形女墙与跨河石桥
  roadStrip(g, 0, -14, 0, 17, 3.6, 0xbfa370);
  roadStrip(g, -20, 4.5, 18, 4.5, 2.8, 0xbfa370);
  roadStrip(g, 0, 11.5, 14, 11.5, 2.4, 0xbfa370);
  // 跨河拱桥（两座）
  for (const bz of [-4.5, 4.5]) {
    block(g, -11.5, 0.34, bz, 6.4, 0.38, 2.8, 0xcab07c);
    block(g, -11.5, 0.65, bz - 1.25, 6.2, 0.32, 0.24, 0x8a7248);
    block(g, -11.5, 0.65, bz + 1.25, 6.2, 0.32, 0.24, 0x8a7248);
  }
  // 城墙扇形女墙与正南城门
  block(g, 0, 1.35, 12.6, 22.0, 2.7, 1.1, 0x9c8256);
  block(g, 0, 1.85, 12.6, 4.6, 3.7, 1.5, 0x1e2220); // 门洞
  for (let wx = -10.5; wx <= 10.5; wx += 2.6) {
    if (Math.abs(wx) < 3.0) continue;
    drum(g, wx, 2.95, 12.6, 0.85, 0.65, 0.65, 0xb89c68, 8);
  }
  // 八角形石砖广场 + 双喷泉
  drum(g, 0, 0.08, 4.6, 7.6, 8.0, 0.14, 0xaa9062, 8);
  drum(g, 0, 0.16, 4.6, 6.2, 6.6, 0.06, 0xc4aa78, 8);
  for (const fx of [-4.2, 4.2]) {
    drum(g, fx, 0.36, 4.6, 1.35, 1.45, 0.45, 0xb89d6b, 12);
    drum(g, fx, 0.56, 4.6, 1.12, 1.12, 0.14, 0x56c2c6, 12);
    drum(g, fx, 0.88, 4.6, 0.32, 0.22, 0.72, brass, 8);
    orb(g, fx, 1.32, 4.6, 0.24, 0xa8f2f0);
  }

  // 宏伟的纳克特大图书馆（三层阶梯玄武岩/砂岩巨构 + 罗马式穹顶与拱窗 + 屋顶花园 + 黄金时间环尖塔）
  const lib = cluster(g, 0.5, -7.2, 0, 1.25);
  block(lib, 0, 0.8, 0, 18.0, 1.6, 11.4, 0x9c8256);
  block(lib, 0, 2.25, -0.5, 13.4, 1.6, 8.2, 0xb49662);
  block(lib, 0, 3.7, -0.8, 8.6, 1.7, 5.4, 0xc9aa72);
  // 拱窗列柱
  for (let cx = -7.2; cx <= 7.2; cx += 2.4) {
    block(lib, cx, 0.8, 5.75, 0.9, 1.15, 0.22, 0x3b3222);
  }
  // 阶梯屋顶花园绿带
  for (const gx of [-5.2, 5.2]) {
    block(lib, gx, 1.66, 3.6, 3.2, 0.16, 1.6, 0x3f6e38);
    cycadFern(lib, gx, 3.6, 0.9, rand);
  }
  // 伊斯黄金时间环尖塔
  drum(lib, 0, 6.2, -0.8, 1.75, 1.15, 4.2, 0x7e6640, 8);
  drum(lib, 0, 5.7, -0.8, 2.55, 2.55, 0.18, brass, 24);
  drum(lib, 0, 6.9, -0.8, 1.98, 1.98, 0.15, brass, 24);
  orb(lib, 0, 8.7, -0.8, 0.56, 0xffe28f);
  // 侧翼穹顶高塔
  for (const sx of [-8.2, 8.2]) {
    drum(lib, sx, 2.8, 0.2, 1.7, 1.35, 5.6, 0xaa8d5a, 8);
    orb(lib, sx, 5.85, 0.2, 1.25, jade).scale.y = 0.48;
  }

  // 城市两侧阶梯玄武岩附楼群与屋顶花园（4.5：规模恢宏的城市群）
  for (const [bx, bz, w, h, d] of [
    [-7.0, 0.8, 3.4, 2.2, 4.2],
    [ 7.2, 0.8, 3.6, 2.6, 4.2],
    [-6.8, 8.8, 3.2, 1.9, 3.6],
    [ 7.2, 8.8, 3.4, 2.1, 3.6],
    [13.8, -4.5, 4.6, 2.8, 5.8],
    [14.2,  3.2, 4.2, 2.2, 4.8],
  ]) {
    block(g, bx, h / 2, bz, w, h, d, 0x8f774e);
    block(g, bx, h + 0.12, bz, w * 0.82, 0.22, d * 0.82, 0x45703a); // 屋顶花园
    cycadFern(g, bx, bz, 0.85 + rand() * 0.4, rand);
    orb(g, bx, h + 0.18, bz + d * 0.36, 0.32, 0xd4b276).scale.y = 0.5;
  }

  // 更古老的黑色无窗玄武岩高塔（4.4 / 4.7：封印飞天水螅的诡谲孤塔）
  const towerZone = cluster(g, -18.5, -8.5, 0, 1.0);
  for (const [tx, tz, th, tr] of [[0, 0, 12.2, 1.5], [-4.2, -3.2, 9.6, 1.25], [3.6, -4.0, 8.8, 1.15], [-3.0, 4.0, 7.6, 1.1]]) {
    drum(towerZone, tx, th / 2, tz, tr, tr * 0.72, th, 0x1d2024, 6);
    drum(towerZone, tx, th + 0.45, tz, tr * 0.72, tr * 0.28, 1.0, 0x2c3036, 6);
  }
  // 封印地下裂隙与警戒黄铜桩（4.7/4.8/4.26 飞天水螅暴走点）
  drum(towerZone, -0.4, 0.08, 3.4, 2.3, 2.1, 0.16, 0x0b0e10, 10);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    drum(towerZone, -0.4 + Math.cos(a) * 2.55, 0.55, 3.4 + Math.sin(a) * 2.55, 0.12, 0.1, 1.1, brass, 6);
    orb(towerZone, -0.4 + Math.cos(a) * 2.55, 1.15, 3.4 + Math.sin(a) * 2.55, 0.14, 0xff8052);
  }

  // 原子能悬浮飞船（4.5 停靠主拱门前 / 巡航内海 / 4.6 降落冈瓦纳湖畔）
  hoverShip(g, 0.5, 1.05, 1.8, Math.PI * 0.5, 0.92);
  hoverShip(g, -22.5, 4.8, -11.0, 0.45, 0.78);
  hoverShip(g, 15.8, 0.95, 9.2, -0.45, 0.85);

  // 冈瓦纳科考营地信标 + 低精度恐龙群（4.6：东岸草地上的木他龙与利艾林龙）
  block(g, 14.2, 0.35, 13.4, 1.2, 0.7, 0.9, 0x7c7258);
  orb(g, 14.2, 0.95, 13.4, 0.22, 0x72f8e4);
  for (const [dx, dz, ang, ds] of [[28.6, 10.6, -2.0, 1.1], [30.2, 14.8, -2.6, 0.82], [27.2, 19.2, -1.6, 0.92]]) {
    const dino = cluster(g, dx, dz, ang, ds);
    orb(dino, 0, 0.9, 0, 0.58, 0x5c6e4a).scale.set(0.75, 0.85, 1.5);
    drum(dino, 0, 1.85, 1.1, 0.24, 0.14, 1.8, 0x62754e, 6).rotation.x = 0.5;
    orb(dino, 0, 2.55, 1.65, 0.22, 0x6b7f55);
    drum(dino, 0, 0.7, -1.15, 0.22, 0.08, 1.6, 0x526442, 6).rotation.x = -1.25;
  }

  // 高空翱翔的翼龙群（4.5 / 4.6）
  pterosaur(g, -18, 8.8, -14, 0.5, 0.9);
  pterosaur(g, -12, 9.5, -16, 0.4, 0.72);
  pterosaur(g,  21, 7.6,   9, -0.6, 0.85);
  pterosaur(g,  16, 8.4,  15, -0.45, 0.7);

  // 白垩纪巨型桫椤与苏铁森林
  for (let i = 0; i < 64; i++) {
    const x = (rand() - 0.5) * 64;
    const z = (rand() - 0.5) * 46;
    if (Math.abs(x - 0.5) < 12.5 && z > -14 && z < 14) continue;
    if (Math.abs(x + 11.5) < 3.6) continue;
    if (x < -19.5 && Math.abs(z + 2) < 16) continue;
    if (Math.hypot(x + 18.5, z + 8.5) < 7.8) continue;
    if (Math.hypot(x - 19.5, z - 13.0) < 9.2) continue;
    if (x > 10 && x < 18 && z > -9 && z < 7) continue;
    cycadFern(g, x, z, 2.0 + rand() * 2.4, rand);
  }
  return g;
}

function buildMountain() {
  // 第四/五卷复用：炎国 · 苍山镇村与群峰全景（108×84）
  // 北：巍峨主峰群（围脖状山雾）、飞瀑幽潭、泥石流陡坡与悬崖古墓洞口 | 东崖：古观与夜星亭
  // 中南：苍山河、石桥、大伯家河边农院、大片田地与苍山村 | 南：苍山镇（汽车站、小镇主街、镇小学、卫生院）
  const g = new T.Group();
  const rand = mulberry32(5051926);
  slab(g, 108, 84, 0x4b6442);

  // —— 1. 北部巍峨苍山主峰群与山腰薄雾 ——
  hillMound(g, -38, -28, 22.0, 13.8, 16.5, 0x2f4630);
  hillMound(g, -14, -31, 25.0, 16.8, 18.0, 0x293f2a); // 苍山主峰
  hillMound(g,  12, -30, 24.0, 15.2, 17.0, 0x2d432e);
  hillMound(g,  37, -27, 21.0, 12.6, 15.5, 0x334b33);
  // 东西翼群峰合抱成天然屏障
  hillMound(g, -43,  -4, 15.5, 8.8, 16.0, 0x395238);
  hillMound(g,  43,  -2, 16.0, 9.2, 16.5, 0x385037);
  hillMound(g, -42,  16, 13.0, 5.2, 12.0, 0x415c3d);
  hillMound(g,  42,  18, 13.5, 5.6, 12.5, 0x3f593b);
  // 山峰高处淡色岩脊与柔和半透明“围脖”状薄雾带
  hillMound(g, -12, -23, 14.5, 8.6, 10.5, 0x495348);
  hillMound(g,  24, -18, 12.5, 6.2,  9.5, 0x3b5338);
  const mistMat = new T.MeshBasicMaterial({
    color: 0xd8e5e8, transparent: true, opacity: 0.32, depthWrite: false,
  });
  for (const [cx, cy, cz, sx, sz] of [
    [-26, 9.6, -23, 4.4, 1.5],
    [ -8, 11.2, -24, 5.2, 1.6],
    [ 16, 10.0, -22, 4.8, 1.5],
    [ 34, 8.4, -20, 3.6, 1.3],
  ]) {
    const mist = new T.Mesh(new T.SphereGeometry(2.5, 14, 10), mistMat);
    mist.position.set(cx, cy, cz);
    mist.scale.set(sx, 0.28, sz);
    g.add(mist);
  }

  // —— 2. 高崖飞瀑、幽潭与平滑连续的苍山河 ——
  block(g, -22.5, 5.6, -21.5, 3.2, 10.2, 1.0, 0x9cdce8);
  drum(g, -22.5, 0.12, -16.2, 5.2, 5.6, 0.18, 0x266f7a, 16); // 深潭
  // 连续弯曲河道（每段端点无缝连接，不再有断裂台阶）
  const riverPts = [
    [-22.5, -16.2], [-22.5, -3.5], [-19.5, 6.5], [-15.2, 15.0],
    [-12.2, 23.0], [-10.4, 31.0], [-9.2, 41.0],
  ];
  const riverMat = new T.MeshStandardMaterial({ color: 0x2b7986, roughness: 0.38, metalness: 0.08 });
  for (let i = 0; i < riverPts.length - 1; i++) {
    const [x1, z1] = riverPts[i];
    const [x2, z2] = riverPts[i + 1];
    const mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
    const len = Math.hypot(x2 - x1, z2 - z1) + 0.4;
    const ang = Math.atan2(x2 - x1, z2 - z1);
    const rw = 4.6 + i * 0.22;
    const seg = new T.Mesh(new T.BoxGeometry(rw, 0.12, len), riverMat);
    seg.position.set(mx, 0.08, mz);
    seg.rotation.y = ang;
    seg.receiveShadow = true;
    g.add(seg);
    const joint = new T.Mesh(new T.CylinderGeometry(rw * 0.5, rw * 0.5, 0.12, 16), riverMat);
    joint.position.set(x2, 0.08, z2);
    g.add(joint);
  }

  // —— 3. 悬崖古墓洞口、保护线、残碑与泥石流痕迹 ——
  const tomb = cluster(g, -5.5, -13.5, 0, 1.15);
  hillMound(tomb, 0, -2.5, 7.2, 5.6, 5.2, 0x4b514a); // 冲塌封土后的陡峭山壁
  // 黑黝黝的孤立洞口
  block(tomb, 0, 1.45, 0.55, 2.8, 2.7, 2.2, 0x101416);
  block(tomb, 0, 2.95, 0.72, 3.6, 0.48, 2.5, 0x616760);
  // 古墓残碑（褪色红字感）与倒下的伊斯石像
  block(tomb, -2.2, 0.95, 2.2, 0.78, 1.85, 0.30, 0x82847e);
  block(tomb, -2.2, 1.05, 2.38, 0.46, 0.95, 0.05, 0x8f4c42);
  const fallenStatue = block(tomb, 2.6, 0.42, 2.4, 1.9, 0.68, 0.78, 0x6e756d);
  fallenStatue.rotation.set(0.12, 0.38, 0.25);
  // 黄色保护线立桩与横线
  for (const [px, pz] of [[-3.4, 3.6], [0.0, 4.0], [3.5, 3.5]]) {
    drum(tomb, px, 0.55, pz, 0.06, 0.06, 1.1, 0xd8a832, 6);
  }
  block(tomb, -1.7, 0.88, 3.8, 3.4, 0.06, 0.06, 0xe8c448);
  block(tomb,  1.75, 0.88, 3.75, 3.5, 0.06, 0.06, 0xe8c448);

  // 泥石流冲沟（长长泥条 + 散落巨石 + 压折树干）
  const mudTrace = [
    [-4.8, -8.5, 5.2, 8.2, 0.22],
    [-3.0, -2.0, 4.6, 8.4, 0.32],
    [-0.4,  4.0, 3.8, 7.6, 0.28],
  ];
  for (const [mx, mz, mw, ml, rotY] of mudTrace) {
    const strip = block(g, mx, 0.11, mz, mw, 0.10, ml, 0x6c5a44);
    strip.rotation.y = rotY;
  }
  const boulders = [
    [-8.6, -7.2, 1.4], [-2.8, -5.8, 1.8], [-5.2, -2.4, 1.2],
    [-1.2, -1.2, 2.0], [ 0.6,  1.8, 1.6], [-2.6,  3.4, 1.2],
    [ 1.4,  5.0, 1.4], [-9.2, -9.8, 1.1],
  ];
  for (const [bx, bz, br] of boulders) {
    const rock = orb(g, bx, br * 0.42, bz, br, 0x6f726c);
    rock.scale.set(1.15, 0.72, 0.96);
  }
  // 被巨石压折的横倒树干
  for (const [lx, lz, ry] of [[-1.6, -4.2, 0.65], [-3.6, 1.6, -0.52], [0.8, 3.4, 0.88]]) {
    const log = drum(g, lx, 0.32, lz, 0.20, 0.14, 3.8, beam, 6);
    log.rotation.set(0, ry, Math.PI / 2 - 0.14);
  }

  // —— 4. 东崖苍山古观与八角夜星亭 ——
  const hall = cluster(g, 24.0, -13.0, 0, 1.15);
  block(hall, 0, 0.35, 0, 10.6, 0.7, 7.2, 0x8a8275);
  block(hall, 0, 1.75, -0.6, 7.6, 2.1, 4.6, 0xd8cbb2);
  for (const px of [-3.2, -1.0, 1.0, 3.2]) drum(hall, px, 1.7, 1.8, 0.15, 0.14, 2.1, 0x9e3428, 8);
  block(hall, 0, 3.05, -0.4, 9.2, 0.44, 5.8, 0x2a3338);
  block(hall, 0, 3.62, -0.4, 6.4, 0.54, 3.8, 0x242c30);
  drum(hall, 0, 0.92, 2.6, 0.4, 0.52, 0.62, brass, 8);
  const pav = cluster(g, 35.5, -5.0, 0, 1.05);
  drum(pav, 0, 0.24, 0, 2.4, 2.1, 0.48, 0x8a8275, 8);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    drum(pav, Math.cos(a) * 1.5, 1.25, Math.sin(a) * 1.5, 0.11, 0.10, 1.85, 0x9e3428, 6);
  }
  drum(pav, 0, 2.55, 0, 2.6, 0.24, 1.15, 0x2a3338, 8);
  orb(pav, 0, 1.85, 0, 0.20, 0xdcf0ff);

  // —— 5. 山路、村道、镇道与三座过河桥 ——
  // 镇道南北主干（苍山镇 → 苍山村 → 村口牌坊 → 山脚古道）
  roadStrip(g, -2.0, 37.5, -2.0, 24.0, 3.0, 0x767b7c); // 镇上水泥路
  roadStrip(g, -2.0, 24.0,  2.5, 11.0, 2.2, 0x9e9584); // 进村土石路
  roadStrip(g, -28.0, 14.5, 30.0, 14.5, 1.9, 0x9a9080); // 苍山村东西村道
  roadStrip(g, -30.0, 30.0, 32.0, 30.0, 2.8, 0x767b7c); // 苍山镇主街
  roadStrip(g,  2.5, 11.0,  2.5,  1.0, 1.6, 0x8f826b); // 上山泥路
  roadStrip(g,  2.5,  1.0, -4.5, -9.0, 1.4, 0x867860); // 陡坡小径通向古墓
  roadStrip(g,  2.5,  1.0, 21.0, -8.5, 1.5, 0x948b7c); // 东崖石阶通往古观
  // 两座正对道路的过河桥（村西木桥、镇西公路桥，精准压在河道与道路交点）
  for (const [bx, bz, bw, bd, col] of [
    [-15.4, 14.5, 7.6, 2.7, 0x8c5636],
    [-10.6, 30.0, 8.2, 3.2, 0x8a9094],
  ]) {
    block(g, bx, 0.34, bz, bw, 0.30, bd, col);
  }

  // —— 6. 苍山村：大伯家河边农院、大片田地与粉墙黛瓦民居 ——
  const uncleHome = cluster(g, -5.2, 16.5, 0, 1.0);
  block(uncleHome, 0, 0.08, 0, 9.6, 0.14, 7.2, 0x9b9282); // 水泥院坪
  block(uncleHome, 0, 1.6, -1.6, 6.4, 3.0, 4.0, 0xe2dcd0); // 主屋粉墙
  block(uncleHome, 0, 3.25, -1.6, 7.0, 0.42, 4.6, 0x353e44); // 黛瓦屋顶
  block(uncleHome, -3.5, 1.15, 0.6, 2.2, 2.1, 2.8, 0xd8d0c2); // 灶房厢屋
  block(uncleHome, -3.5, 2.35, 0.6, 2.5, 0.30, 3.1, 0x3c454a);
  for (const wx of [-1.6, 1.6]) block(uncleHome, wx, 1.5, 0.44, 0.95, 0.95, 0.08, 0xffcc78); // 暖灯窗
  // 院墙与木门
  block(uncleHome, -4.6, 0.55, 0.8, 0.24, 1.1, 5.8, 0xcac2b4);
  block(uncleHome,  4.6, 0.55, 0.8, 0.24, 1.1, 5.8, 0xcac2b4);
  block(uncleHome, -2.6, 0.55, 3.5, 3.8, 1.1, 0.24, 0xcac2b4);
  block(uncleHome,  2.6, 0.55, 3.5, 3.8, 1.1, 0.24, 0xcac2b4);

  // 大伯家承包的成片麦苗/韭菜田地（紧挨河边与农院）
  const fieldColors = [0x4c7c3e, 0x5c8c44, 0x3f6f36, 0x628f4a];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const fx = 5.0 + col * 3.8;
      const fz = 11.2 + row * 2.9;
      block(g, fx, 0.09, fz, 3.3, 0.14, 2.3, fieldColors[(row + col) % fieldColors.length]);
    }
  }
  // 村中另外成片菜地与水田
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      block(g, -30.5 + col * 3.9, 0.09, 17.5 + row * 2.8, 3.4, 0.14, 2.3, fieldColors[(row * 2 + col) % fieldColors.length]);
    }
  }

  // 苍山村口牌坊（衔接山脚与村庄）
  const arch = cluster(g, 2.2, 8.8, 0, 1.05);
  for (const px of [-1.8, 1.8]) drum(arch, px, 1.4, 0, 0.16, 0.14, 2.8, 0x9e3428, 8);
  block(arch, 0, 2.7, 0, 4.4, 0.36, 0.55, 0x9e3428);
  block(arch, 0, 3.08, 0, 5.2, 0.28, 1.1, 0x2b3438);
  orb(arch, -1.5, 2.08, 0.38, 0.16, 0xffbe6b);
  orb(arch,  1.5, 2.08, 0.38, 0.16, 0xffbe6b);

  // 苍山村成排民居（白墙灰瓦，暖黄灯火）
  const villageHouses = [
    [-25.5, 11.5, 4.8, 2.6, 3.6], [-19.8, 10.6, 4.4, 2.4, 3.4], [-25.0, 21.5, 5.0, 2.5, 3.5],
    [ -5.8,  9.8, 4.6, 2.6, 3.4], [ 11.5, 18.8, 4.8, 2.6, 3.6], [ 21.5, 12.0, 5.2, 2.7, 3.8],
    [ 27.6, 12.2, 4.6, 2.5, 3.5], [ 22.8, 19.2, 5.0, 2.6, 3.6], [ 29.2, 19.0, 4.4, 2.4, 3.4],
    [ 15.8, 10.2, 4.2, 2.4, 3.2],
  ];
  for (const [hx, hz, hw, hh, hd] of villageHouses) {
    block(g, hx, hh / 2, hz, hw, hh, hd, 0xddd6c9);
    block(g, hx, hh + 0.18, hz, hw + 0.45, 0.34, hd + 0.45, 0x3b444a);
    block(g, hx, hh * 0.52, hz + hd / 2 + 0.05, 0.85, 0.85, 0.08, 0xf2c672);
  }

  // —— 7. 南部苍山镇：汽车站、小镇主街、镇卫生院与镇中心小学 ——
  // 汽车站与停靠班车
  const bus = cluster(g, -22.5, 29.8, 0, 1.0);
  block(bus, 0, 0.1, 0, 11.8, 0.16, 7.6, 0x8f9290); // 站前水泥坪
  block(bus, 0, 1.75, -1.8, 9.2, 3.2, 3.6, 0xc8ccd0);
  block(bus, 0, 3.55, -1.8, 9.8, 0.42, 4.2, 0x3a5264);
  block(bus, 0, 2.1, 0.75, 8.2, 0.22, 1.9, 0x4b6376); // 候车雨棚
  for (const bx of [-2.4, 1.8]) {
    block(bus, bx, 0.9, 2.4, 3.0, 1.35, 1.35, bx < 0 ? 0xd9a846 : 0x4d7e8a); // 苍山班车
  }

  // 苍山镇主街商铺（低矮青灰/米白镇楼）
  const townBlocks = [
    [-2.0, 26.2, 5.2, 3.4, 3.6, 0xcbc6bc], [ 4.2, 26.2, 4.8, 3.8, 3.6, 0xc2b8a8],
    [10.2, 26.2, 5.0, 3.2, 3.6, 0xd0c9bc], [-3.2, 34.4, 5.4, 3.6, 3.8, 0xbec2c4],
    [ 3.6, 34.4, 4.6, 3.2, 3.6, 0xc8c0b4], [10.0, 34.4, 5.2, 4.0, 3.8, 0xd2cbc0],
    [-19.5, 36.2, 6.2, 3.6, 3.6, 0xd0d4d6], // 镇卫生院（邵杨/邵堂住院处）
    [-28.5, 34.5, 5.0, 3.0, 3.6, 0xc8c2b8],
  ];
  for (const [tx, tz, tw, th, td, tcol] of townBlocks) {
    block(g, tx, th / 2, tz, tw, th, td, tcol);
    block(g, tx, th + 0.18, tz, tw + 0.35, 0.36, td + 0.35, 0x3b444c);
    for (const wx of [-tw * 0.28, tw * 0.28]) {
      block(g, tx + wx, th * 0.56, tz + td / 2 + 0.05, 0.85, 0.9, 0.08, 0xffd284);
    }
  }
  // 卫生院屋顶红十字微标
  block(g, -19.5, 3.9, 36.2, 1.3, 0.2, 0.36, 0xb83c32);
  block(g, -19.5, 3.9, 36.2, 0.36, 0.2, 1.3, 0xb83c32);

  // 镇中心小学（邵堂寄宿就读处，带操场与旗杆）
  const school = cluster(g, 24.0, 31.0, 0, 1.0);
  block(school, 0, 0.08, 2.0, 13.5, 0.12, 8.2, 0xb6a484); // 沙土操场
  block(school, 0, 2.1, -2.2, 11.4, 3.8, 3.4, 0xdbd3c2); // 教学楼
  block(school, 0, 4.18, -2.2, 12.0, 0.38, 3.9, 0x4b5c68);
  block(school, -5.0, 1.5, 1.4, 2.8, 2.8, 4.8, 0xd4ccbc); // 宿舍侧楼
  drum(school, 0, 2.4, 0.6, 0.05, 0.05, 4.6, 0xdce0e4, 6); // 旗杆
  block(school, 0.55, 4.2, 0.6, 1.05, 0.65, 0.05, 0xc23832);

  // —— 8. 西麓翠竹林与全山苍松/樟树 ——
  for (let i = 0; i < 16; i++) {
    const bx = -36 + rand() * 11;
    const bz = -4 + rand() * 14;
    drum(g, bx, 1.8, bz, 0.11, 0.08, 3.6, 0x4b7840, 6);
  }
  block(g, -30.0, 0.9, 7.6, 0.72, 1.8, 0.28, 0x7c8280); // 西坡古碑

  for (let i = 0; i < 145; i++) {
    const x = (rand() - 0.5) * 98;
    const z = (rand() - 0.5) * 76;
    if (z > 23) continue; // 避开苍山镇区
    if (z > 8.5 && z < 23 && x > -34 && x < 34) continue; // 避开村庄与农田
    if (Math.hypot(x + 5.5, z + 13.5) < 7.5) continue; // 避开古墓洞口
    if (Math.hypot(x - 24.0, z + 13.0) < 9.0) continue; // 避开古观
    if (Math.hypot(x + 22.5, z + 16.2) < 6.5) continue; // 避开深潭
    if (Math.abs(x + 20) < 4.5 && z > -16 && z < 10) continue; // 避开溪流
    if (Math.abs(x + 2.5) < 3.6 && z > -10 && z < 10) continue; // 避开泥石流冲沟
    tree(g, x, z, 0.92 + rand() * 1.05, rand() < 0.16);
  }
  return g;
}

function buildWreck() {
  // 第六卷：深海 · 幽蓝海床与倾斜沉船残骸（48×36）
  const g = new T.Group();
  const rand = mulberry32(6071926);
  slab(g, 48, 36, 0x163240);

  // 海底沙丘与暗礁
  hillMound(g, -15, -9, 9.0, 2.6, 7.0, 0x1e3f4e);
  hillMound(g,  16, -8, 8.5, 2.4, 6.5, 0x1a3948);
  hillMound(g,  12, 10, 7.5, 1.8, 5.5, 0x1f4352);

  // 倾斜的古老木质帆船残骸
  const ship = cluster(g, 0, -1.2, -0.18, 1.25);
  ship.rotation.z = 0.14;
  for (let i = -7; i <= 7; i++) {
    const width = Math.max(1.4, 5.8 - Math.abs(i) * 0.52);
    block(ship, i * 1.05, 0.55, 0, 1.08, 0.95, width, 0x4b3526);
    for (const side of [-1, 1]) {
      block(ship, i * 1.05, 1.22, side * (width / 2 - 0.1), 1.08, 0.52, 0.18, 0x624632);
    }
  }
  // 船尾船长室与幽紫死灵书裂隙辉光
  block(ship, -5.2, 1.85, 0, 4.2, 1.45, 3.6, 0x3b291e);
  for (const wz of [-0.9, 0, 0.9]) {
    block(ship, -7.35, 1.9, wz, 0.1, 0.52, 0.42, 0xc884f5);
  }
  orb(ship, -5.2, 2.9, 0, 0.42, 0xd89ef8);
  // 断裂主桅、前桅与残破帆布
  const mast1 = drum(ship, 0.2, 3.8, 0, 0.16, 0.22, 6.2, 0x563d2b, 8);
  mast1.rotation.z = -0.08;
  block(ship, 0.2, 5.2, 0, 0.16, 0.18, 4.8, 0x563d2b);
  block(ship, 0.35, 4.2, 0, 0.08, 2.2, 4.2, 0xb8c5c8);
  const mast2 = drum(ship, 4.4, 2.6, 0, 0.13, 0.18, 3.4, 0x563d2b, 8);
  mast2.rotation.z = 0.32;
  // 船首斜桅
  const bow = drum(ship, 8.6, 1.8, 0, 0.1, 0.14, 3.4, 0x563d2b, 6);
  bow.rotation.z = -1.15;

  // 海床珊瑚、断柱与散落木箱
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const x = Math.cos(a) * (13 + rand() * 7);
    const z = Math.sin(a) * (10 + rand() * 4.5);
    const h = 0.8 + rand() * 2.2;
    drum(g, x, h / 2, z, 0.22, 0.55, h, i % 3 === 0 ? 0x2b6e78 : 0x234c5c, 6);
  }
  for (const [bx, bz] of [[-8, 6.5], [-6.2, 7.2], [7.5, 5.8], [9.2, 4.6]]) {
    block(g, bx, 0.35, bz, 0.9, 0.7, 0.9, 0x5a402c).rotation.y = rand();
  }
  return g;
}

function buildSalem() {
  // 第四卷：1692 · 塞勒姆古镇、西林石牢外墙破洞与东坡马瑟庄园（64×48，覆盖 4.16 / 4.23）
  const g = new T.Group();
  const rand = mulberry32(16920922);
  slab(g, 64, 48, 0x252b25);

  // 湿润石板主街与东西支道（连接广场、石牢与马瑟庄园）
  roadStrip(g, -24, 0.5, 24, 0.5, 3.0, 0x3b3e42);
  roadStrip(g, 0, -16, 0, 18, 2.8, 0x3b3e42);
  block(g, 0, 0.04, 0.5, 9.6, 0.06, 8.2, 0x45494e);

  // 中央石砌广场火盆与木制审巫公告柱
  drum(g, 0, 0.34, 0.5, 1.08, 0.86, 0.68, 0x4b4640, 8);
  orb(g, 0, 1.0, 0.5, 0.54, 0xff8a3d);
  orb(g, 0, 1.42, 0.5, 0.28, 0xffd27a);
  drum(g, -3.2, 1.1, 2.4, 0.14, 0.12, 2.2, 0x4f3b2a, 6);
  block(g, -3.2, 1.8, 2.4, 1.4, 0.72, 0.18, 0x624a34);

  // 北侧：1692 清教尖顶木石教堂 + 旁侧古墓地
  const church = cluster(g, 0, -10.5, 0, 1.18);
  block(church, 0, 1.6, 0, 7.8, 3.2, 5.4, 0x6c655c);
  block(church, 0, 3.6, 0, 8.4, 0.9, 6.0, 0x2e2a28);
  block(church, 0, 3.8, 2.2, 2.2, 3.9, 2.2, 0x7a7368);
  drum(church, 0, 6.75, 2.2, 1.35, 0.12, 2.4, 0x252220, 4).rotation.y = Math.PI / 4;
  for (const wx of [-2.2, 0, 2.2]) block(church, wx, 1.7, 2.75, 0.65, 1.25, 0.08, 0xf2b866);
  for (let i = 0; i < 8; i++) {
    const gx = 6.2 + (i % 4) * 1.15;
    const gz = -11.8 + Math.floor(i / 4) * 1.4;
    block(g, gx, 0.42, gz, 0.34, 0.78, 0.14, 0x8e928c).rotation.z = (rand() - 0.5) * 0.22;
  }

  // 西侧：1692 塞勒姆花岗岩石牢与查理破墙逃亡处（4.16）
  const jail = cluster(g, -17.5, -2.5, 0.04, 1.08);
  block(jail, 0, 1.6, 0, 8.2, 3.2, 6.2, 0x45433e);
  block(jail, 0, 3.4, 0, 8.6, 0.55, 6.6, 0x282724);
  block(jail, -4.12, 1.15, 0.4, 0.4, 1.9, 1.8, 0x100f0e); // 查理砸开的逃亡破洞
  for (const bx of [-2.6, -0.8, 1.0, 2.8]) block(jail, bx, 1.8, 3.14, 0.65, 0.78, 0.08, 0x22201e);
  orb(jail, -1.8, 2.2, 3.4, 0.22, 0xffaa56);
  orb(jail,  1.8, 2.2, 3.4, 0.22, 0xffaa56);

  // 东坡：马瑟庄园与秘密地窖入口（4.23）
  const manor = cluster(g, 18.2, -3.2, -0.05, 1.1);
  block(manor, 0, 0.16, 0, 11.4, 0.32, 9.4, 0x4b4740);
  block(manor, 0, 1.85, -1.0, 8.0, 3.1, 4.8, 0x5c5044);
  block(manor, 0, 3.7, -1.0, 8.6, 0.85, 5.4, 0x24201f);
  block(manor, 1.8, 4.2, -1.6, 0.75, 1.8, 0.75, 0x62463a);
  for (const wx of [-2.4, 0, 2.4]) block(manor, wx, 1.95, 1.44, 0.68, 1.12, 0.08, 0xffbe66);
  // 院侧倾斜地窖木门与庭院石井
  block(manor, -3.6, 0.48, 2.4, 1.9, 0.34, 1.5, 0x2b211a).rotation.x = 0.28;
  drum(manor, 3.2, 0.48, 2.6, 0.72, 0.68, 0.78, 0x626058, 10);

  // 街道两侧 17 世纪殖民地暗木尖顶民居
  const houses = [
    [-9.5, -6.5, 0.04], [-9.8, 7.6, -0.05], [-5.2, 9.2, 0.02],
    [ 9.2,  7.6, 0.06], [ 5.4, 9.0, -0.03], [-14.2, 8.8, 0.08],
    [14.2,  8.6, -0.06],
  ];
  for (const [hx, hz, rot] of houses) {
    const h = cluster(g, hx, hz, rot, 1.0);
    block(h, 0, 1.2, 0, 4.4, 2.4, 3.6, 0x4f4439);
    block(h, 0, 2.75, 0, 4.8, 0.85, 4.0, 0x262321);
    block(h, 1.3, 3.4, -0.8, 0.65, 1.4, 0.65, 0x5c4b42);
    block(h, -0.9, 1.25, 1.84, 0.65, 0.78, 0.08, 0xe8a856);
    block(h,  0.9, 1.25, 1.84, 0.65, 0.78, 0.08, 0xd99242);
  }

  // 外围阴森枯黑橡树林（紧接石牢西侧逃亡森林）
  hillMound(g, -25, -15, 10.5, 4.2, 8.0, 0x1e221d);
  hillMound(g,  25, -15, 10.0, 3.8, 7.8, 0x20241f);
  for (let i = 0; i < 64; i++) {
    const x = (rand() - 0.5) * 58;
    const z = (rand() - 0.5) * 42;
    if (Math.abs(x) < 12.5 && Math.abs(z) < 11.5) continue;
    if (Math.hypot(x + 17.5, z + 2.5) < 6.4) continue;
    if (Math.hypot(x - 18.2, z + 3.2) < 7.6) continue;
    tree(g, x, z, 0.88 + rand() * 0.8, false);
  }
  return g;
}

function buildJianghaiUni() {
  // 第五卷：炎国 · 江海大学夏日校区（48×36，红砖民国/现代教学主楼、生物实验楼、梧桐大道与钟楼广场）
  const g = new T.Group();
  const rand = mulberry32(5082026);
  slab(g, 48, 36, 0x5d7a52);

  // 校园中轴梧桐大道与横向支路
  roadStrip(g, 0, -14, 0, 16, 3.4, 0xb8b2a6);
  roadStrip(g, -20, 3.2, 20, 3.2, 2.4, 0xb8b2a6);
  block(g, 0, 0.05, 3.2, 9.6, 0.08, 7.4, 0xc9c2b4); // 中心圆形/方形广场

  // 中央夏日喷泉水池
  drum(g, 0, 0.22, 3.2, 2.2, 2.35, 0.44, 0x9c988e, 16);
  drum(g, 0, 0.34, 3.2, 1.9, 1.9, 0.24, 0x4ba0b0, 16);
  drum(g, 0, 0.95, 3.2, 0.28, 0.42, 1.1, 0xb5afa2, 10);

  // 北侧主教学楼（红砖立面 + 拱廊 + 居中钟塔）
  const mainHall = cluster(g, 0, -7.8, 0, 1.15);
  block(mainHall, 0, 1.9, 0, 15.6, 3.8, 5.2, 0x9b4f3d);
  block(mainHall, 0, 3.95, 0, 16.2, 0.42, 5.6, 0x35434c);
  block(mainHall, 0, 4.8, 0, 3.2, 3.4, 3.2, 0xa65845); // 钟塔
  const cap = drum(mainHall, 0, 7.1, 0, 2.1, 0.15, 1.4, 0x2c3942, 4);
  cap.rotation.y = Math.PI / 4;
  orb(mainHall, 0, 5.0, 1.66, 0.58, 0xf2ebd8);
  for (let wx = -6.0; wx <= 6.0; wx += 1.5) {
    if (Math.abs(wx) < 1.2) continue;
    block(mainHall, wx, 2.2, 2.66, 0.72, 1.35, 0.08, 0xd8eef5);
  }

  // 东侧：生物学系实验楼（灰白石材 + 玻璃采光顶）
  const bioLab = cluster(g, 13.8, -1.8, -0.04, 1.05);
  block(bioLab, 0, 1.65, 0, 8.2, 3.3, 6.2, 0xd6d0c4);
  block(bioLab, 0, 3.45, 0, 8.6, 0.32, 6.6, 0x4a5b64);
  block(bioLab, 0, 3.78, 0, 5.2, 0.42, 3.2, 0x7bc2cf); // 温室采光玻璃顶
  for (const wx of [-2.4, 0, 2.4]) {
    block(bioLab, wx, 1.7, 3.16, 1.4, 1.2, 0.08, 0x8cc2ce);
  }

  // 西侧：江海大学图书馆与学生台球活动楼
  const uniLib = cluster(g, -13.6, -2.0, 0.04, 1.05);
  block(uniLib, 0, 1.8, 0, 8.6, 3.6, 6.0, 0xb8a892);
  block(uniLib, 0, 3.75, 0, 9.0, 0.36, 6.4, 0x3b484e);
  for (const px of [-2.8, -1.0, 1.0, 2.8]) {
    drum(uniLib, px, 1.75, 3.1, 0.18, 0.2, 3.3, 0xe2d8c5, 8);
  }

  // 梧桐行道树与夏日浓荫草坪
  for (const tz of [-1.2, 7.6, 11.2]) {
    for (const tx of [-2.8, 2.8]) {
      tree(g, tx, tz, 1.15, false);
    }
  }
  for (let i = 0; i < 40; i++) {
    const x = (rand() - 0.5) * 44;
    const z = (rand() - 0.5) * 32;
    if (Math.abs(x) < 10.5 && z < 7 && z > -12) continue;
    if (Math.hypot(x - 13.8, z + 1.8) < 6.5) continue;
    if (Math.hypot(x + 13.6, z + 2.0) < 6.5) continue;
    if (Math.abs(z - 3.2) < 2.2) continue;
    tree(g, x, z, 0.95 + rand() * 0.7, false);
  }
  return g;
}

function buildMeadowHill() {
  // 第四卷重头戏：阿卡姆北郊 · 草甸山（白石溪谷，68×52，完整还原 4.14/4.18/4.20/4.21/4.22/4.24/4.25）
  const g = new T.Group();
  const rand = mulberry32(4042026);
  slab(g, 68, 52, 0x2e3b31);

  // 合围谷地的黑色山峦（4.20 原文：如同沉默的围墙，将阿卡姆与外界隔绝）
  hillMound(g, -25, -18, 14.0, 7.2, 10.5, 0x1e2220);
  hillMound(g,   0, -21, 16.5, 6.8, 9.2, 0x212624);
  hillMound(g,  24, -17, 14.5, 7.6, 10.8, 0x1c201e);
  hillMound(g, -28,   8, 11.5, 4.4, 9.0, 0x242c26);
  hillMound(g,  28,   8, 11.2, 4.2, 8.8, 0x242c26);

  // 蜿蜒溪谷与白石带（4.1 车窗外掠过的白色石块）
  block(g, 0, 0.05, 8.2, 60, 0.08, 3.8, 0x2a5a66);
  for (let i = 0; i < 20; i++) {
    const sx = -24 + i * 2.5 + (rand() - 0.5) * 0.6;
    const sz = 8.2 + (rand() - 0.5) * 2.6;
    const w = 0.65 + rand() * 0.7;
    const h = 0.45 + rand() * 1.1;
    block(g, sx, h / 2, sz, w, h, w * 0.85, 0xd8dfd8).rotation.y = rand() * Math.PI;
  }

  // 上山土径、溪谷石桥与谷外临时停车场（4.20 艾莉的轿车与 4.21 撤离防线）
  roadStrip(g, 0, 22, 0, -4, 2.8, 0x625a48);
  block(g, 0, 0.25, 8.2, 3.8, 0.34, 4.8, 0x706c64); // 溪谷石桥
  block(g, -11.5, 0.06, 16.5, 13.0, 0.08, 7.6, 0x45433b); // 临时停车坪
  for (const [cx, cz, col, ang] of [[-14.2, 15.8, 0x4a6268, 0.15], [-9.8, 15.4, 0x6e443b, -0.08], [-12.0, 18.6, 0x5c5b52, 0.05]]) {
    const car = cluster(g, cx, cz, ang, 1.0);
    block(car, 0, 0.52, 0, 1.7, 0.62, 3.2, col);
    block(car, 0, 1.02, -0.1, 1.5, 0.56, 1.8, 0x35383c);
  }
  // 撤离木质护栏与约书亚改装无人机（4.21）
  for (const fx of [-6.0, -3.5, 3.5, 6.0]) block(g, fx, 0.55, 12.2, 1.8, 0.18, 0.18, 0x8a7048);
  const drone = cluster(g, -5.8, 10.6, 0.4, 1.0);
  drone.position.y = 4.6;
  block(drone, 0, 0, 0, 0.72, 0.18, 0.72, 0x3b4448);
  orb(drone, 0, -0.18, 0, 0.16, 0xd8ecff); // 悬吊的银铃

  // 白石核心区与临时五朔节广场木地板 + 炽光灯铁架圆环（4.20 原文）
  drum(g, 0, 0.14, -3.5, 8.6, 8.2, 0.28, 0x5c4f3a, 16); // 覆盖湿土的临时木地板
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const lx = Math.cos(a) * 8.2;
    const lz = -3.5 + Math.sin(a) * 8.2;
    drum(g, lx, 1.8, lz, 0.08, 0.07, 3.6, 0x363b3e, 6); // 炽光灯铁架
    orb(g, lx, 3.65, lz, 0.22, 0xfff0c8);
    // 八块白石环形石阵
    const px = Math.cos(a) * 5.6;
    const pz = -3.5 + Math.sin(a) * 5.6;
    block(g, px, 1.35, pz, 0.92, 2.7, 0.72, 0xd4dcd4).rotation.y = -a;
  }
  // 居中巨大白石祭坛与赤印环（4.22 / 4.24 / 4.25）
  block(g, 0, 0.65, -3.5, 2.6, 0.95, 1.8, 0xd4dad2);
  const redSign = new T.Mesh(
    new T.TorusGeometry(3.6, 0.065, 6, 32),
    new T.MeshStandardMaterial({ color: 0xe05872, emissive: 0x5c1828, roughness: 0.35 }),
  );
  redSign.rotation.x = Math.PI / 2;
  redSign.position.set(0, 0.32, -3.5);
  g.add(redSign);
  orb(g, 0, 1.55, -3.5, 0.44, 0xc880f0);

  // 巨型五朔节杉木篝火（4.20 原文：7–8 米高赤色火舌！）
  const fire = cluster(g, 11.8, 0.4, 0, 1.1);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const log = drum(fire, Math.cos(a) * 0.95, 1.35, Math.sin(a) * 0.95, 0.16, 0.11, 3.0, 0x4e3522, 6);
    log.rotation.z = Math.cos(a) * 0.42;
    log.rotation.x = -Math.sin(a) * 0.42;
  }
  drum(fire, 0, 1.9, 0, 1.15, 0.22, 3.2, 0xff6b2e, 10);
  drum(fire, 0, 2.8, 0, 0.65, 0.10, 2.4, 0xffd270, 8);

  // 笼罩山谷的古老封锁光罩轮廓（4.21 淡淡的透明防护环）
  const domeRing = new T.Mesh(
    new T.TorusGeometry(18.5, 0.12, 6, 48),
    new T.MeshStandardMaterial({ color: 0x72e0d4, emissive: 0x1c5c58, transparent: true, opacity: 0.55 }),
  );
  domeRing.rotation.x = Math.PI / 2;
  domeRing.position.set(0, 0.45, -1.5);
  g.add(domeRing);

  // 山坡密林
  for (let i = 0; i < 68; i++) {
    const x = (rand() - 0.5) * 60;
    const z = (rand() - 0.5) * 44;
    if (Math.hypot(x, z + 3.5) < 10.6) continue;
    if (Math.hypot(x - 11.8, z - 0.4) < 4.5) continue;
    if (Math.hypot(x + 11.5, z - 16.5) < 8.5) continue;
    if (Math.abs(z - 8.2) < 3.0) continue;
    if (Math.abs(x) < 2.8 && z > -2) continue;
    tree(g, x, z, 0.85 + rand() * 0.78, false);
  }
  return g;
}

function buildAncientYan() {
  // 第四卷 4.28：古代炎国 · 苍州邵府大宅、山脚村落与苍山夜星亭（64×48）
  const g = new T.Group();
  const rand = mulberry32(4281925);
  slab(g, 64, 48, 0x3b443e);

  // 山脚玉带小溪与石拱桥（苍山人家临水而居）
  block(g, -18.5, 0.05, 4.0, 4.2, 0.08, 44.0, 0x2a5f6c);
  block(g, -18.5, 0.34, 8.5, 5.8, 0.28, 2.4, 0x7b7e78);

  // 青石板双进庭院与粉墙黛瓦围墙（苍州邵府）
  block(g, 2.0, 0.08, 3.8, 22, 0.16, 17, 0x626664);
  block(g, 2.0, 1.1, 12.2, 22, 2.0, 0.55, 0xc8c2b4);
  block(g, -8.8, 1.1, 3.8, 0.55, 2.0, 17.0, 0xc8c2b4);
  block(g, 12.8, 1.1, 3.8, 0.55, 2.0, 17.0, 0xc8c2b4);
  block(g, 2.0, 2.18, 12.2, 22.6, 0.24, 0.9, 0x2c3438);
  block(g, -8.8, 2.18, 3.8, 0.9, 0.24, 17.6, 0x2c3438);
  block(g, 12.8, 2.18, 3.8, 0.9, 0.24, 17.6, 0x2c3438);
  // 院门牌楼
  block(g, 2.0, 1.6, 12.2, 4.4, 3.0, 0.85, 0x5c2e28);
  block(g, 2.0, 3.3, 12.2, 5.6, 0.4, 1.6, 0x262f34);
  orb(g, 0.3, 2.4, 12.8, 0.22, 0xffb86a);
  orb(g, 3.7, 2.4, 12.8, 0.22, 0xffb86a);

  // 东西厢房
  for (const sx of [-5.8, 9.8]) {
    block(g, sx, 1.6, 5.4, 3.2, 2.8, 7.6, 0xbab09e);
    block(g, sx, 3.18, 5.4, 3.8, 0.42, 8.2, 0x293238);
    orb(g, sx + (sx < 0 ? 1.8 : -1.8), 2.1, 5.4, 0.18, 0xffc676);
  }

  // 邵府正堂（朱漆柱、黛瓦重檐与暖灯）
  block(g, 2.0, 0.3, -1.6, 14.2, 0.6, 6.4, 0x585c5a);
  block(g, 2.0, 2.3, -1.6, 12.2, 3.4, 5.2, 0xbfb4a0);
  for (const px of [-3.4, -0.2, 4.2, 7.4]) {
    drum(g, px, 2.3, 1.1, 0.24, 0.22, 3.4, 0x7c342b, 8);
  }
  block(g, 2.0, 4.25, -1.6, 14.8, 0.5, 7.0, 0x263036);
  block(g, 2.0, 4.95, -1.6, 11.2, 0.9, 4.8, 0x2c3840);
  block(g, 2.0, 5.55, -1.6, 11.8, 0.25, 1.1, 0x3b484e);
  orb(g, 0.0, 3.1, 1.4, 0.26, 0xffc676);
  orb(g, 4.0, 3.1, 1.4, 0.26, 0xffc676);
  // 庭院石井、荷池与石径
  roadStrip(g, 2.0, 12.0, 2.0, 1.4, 2.2, 0x868a84);
  drum(g, -2.6, 0.45, 6.2, 1.05, 1.0, 0.85, 0x6f7370, 10);
  block(g, -2.6, 0.9, 6.2, 1.1, 0.14, 1.1, 0x243844);
  drum(g, 6.4, 0.12, 6.4, 2.0, 2.1, 0.18, 0x285a64, 12);

  // 山脚苍山村舍（4.28：苍山的人们轮流照顾重伤的伊斯1925）
  for (const [vx, vz, rot] of [[-24.5, 8.8, 0.1], [-24.0, 14.5, -0.06], [19.8, 9.6, -0.14], [21.0, 3.2, 0.12]]) {
    const h = cluster(g, vx, vz, rot, 1.0);
    block(h, 0, 1.0, 0, 3.8, 2.0, 3.0, 0xbab09e);
    block(h, 0, 2.25, 0, 4.4, 0.55, 3.6, 0x2c3438);
    orb(h, 0, 1.25, 1.56, 0.18, 0xffc070);
  }

  // 北侧苍山山坡与夜星亭（1925 与女孩立约处，修正亭顶方向！）
  hillMound(g, -13.5, -14.5, 14.5, 6.8, 9.2, 0x26312a);
  hillMound(g,  14.5, -14.0, 14.0, 6.2, 8.8, 0x232d28);
  hillMound(g,   2.0, -15.6, 15.5, 5.4, 7.6, 0x2b362f);
  roadStrip(g, 2.0, -4.8, 2.0, -13.8, 1.8, 0x7c807a);
  drum(g, 2.0, 5.4, -14.4, 2.9, 2.6, 0.45, 0x646864, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    drum(g, 2.0 + Math.cos(a) * 2.0, 6.7, -14.4 + Math.sin(a) * 2.0, 0.15, 0.14, 2.3, 0x7c342b, 6);
  }
  drum(g, 2.0, 8.1, -14.4, 3.1, 0.18, 1.25, 0x263036, 6); // 修正为下宽上尖飞檐顶！
  orb(g, 2.0, 7.1, -14.4, 0.30, 0xd8ecff);

  // 苍山古松与翠竹
  for (let i = 0; i < 54; i++) {
    const x = (rand() - 0.5) * 56;
    const z = (rand() - 0.5) * 40;
    if (x > -10 && x < 14 && z > -6 && z < 13.5) continue;
    if (Math.hypot(x - 2.0, z + 14.4) < 5.0) continue;
    if (Math.abs(x + 18.5) < 3.0) continue;
    if (x < -21 && z > 6) continue;
    if (x > 16 && z > 1) continue;
    tree(g, x, z, 0.9 + rand() * 0.72, false);
  }
  return g;
}

function buildAustralia1935() {
  // 第四卷 4.27：1935 澳大利亚大沙沙漠 · 半埋的纳克特玄武岩残垣、活板门地窟与西南方风吹帐篷营地
  const g = new T.Group();
  const rand = mulberry32(19350427);
  slab(g, 68, 50, 0x9b6d46);

  // 赤红新月形风蚀沙丘与荒漠岩脊
  hillMound(g, -22, -16, 13.0, 5.2, 9.8, 0x8a5b37);
  hillMound(g,   0, -19, 15.0, 5.8, 8.6, 0x825433);
  hillMound(g,  24, -15, 13.8, 5.6, 9.8, 0x865735);
  hillMound(g,  26,  12, 10.5, 3.8, 8.4, 0x91603a);
  hillMound(g, -28,   3,  9.2, 3.4, 7.6, 0x8d5d38);

  // 半掩在黄沙下的多边形玄武岩铺装砖石（独特数学规律）
  for (let px = -6; px <= 14; px += 2.6) {
    for (let pz = -10; pz <= 4; pz += 2.6) {
      if (rand() < 0.36) continue;
      drum(g, px + (rand() - 0.5) * 0.4, 0.05, pz + (rand() - 0.5) * 0.4, 1.05, 1.08, 0.10, 0x56544e, 6);
    }
  }

  // 倒坍的中央档案室废墟（最坚固的残存拱门、扇形女墙残块、断裂高柱与黑色无窗塔基）
  const ruinColor = 0x3b3d3e;
  const sandstone = 0x8e7652;
  block(g, -3.2, 2.8, -5.2, 2.4, 6.0, 2.4, ruinColor).rotation.z = 0.14;
  block(g,  2.2, 2.1, -6.8, 2.5, 4.4, 2.2, ruinColor).rotation.z = -0.18;
  block(g,  9.6, 3.2, -5.0, 2.8, 6.6, 2.6, ruinColor).rotation.z = 0.08;
  block(g, 14.5, 1.5, -1.8, 3.8, 2.6, 2.0, ruinColor).rotation.y = 0.42;
  block(g, -0.6, 4.9, -6.0, 7.2, 0.9, 1.8, sandstone).rotation.z = -0.10;
  // 倾倒的八角形石柱鼓与碎裂拱门
  drum(g,  6.2, 0.65, -0.8, 0.85, 0.85, 3.4, sandstone, 8).rotation.z = Math.PI / 2 - 0.12;
  drum(g, 11.4, 0.52,  2.4, 0.72, 0.72, 2.2, ruinColor, 8).rotation.x = Math.PI / 2;
  // 露出黄沙、刻着花纹的大石头（4.27：人类最初发现废墟处）
  for (const [rx, rz, a] of [[11.0, 7.6, 0.3], [14.2, 5.4, -0.5], [7.8, 8.8, 0.8]]) {
    const slabStone = block(g, rx, 0.65, rz, 2.4, 1.4, 0.6, 0x766246);
    slabStone.rotation.set(0.22, a, -0.16);
    block(g, rx, 0.7, rz + 0.25, 1.6, 0.6, 0.08, brass).rotation.set(0.22, a, -0.16);
  }
  // 幽暗地下通道入口与碎裂活板门（4.27：苍青色光芒从缝隙透出）
  block(g, 3.6, 1.7, -8.2, 6.4, 3.6, 2.8, 0x262829);
  block(g, 3.6, 1.15, -6.7, 3.8, 2.5, 0.5, 0x0b0e12);
  orb(g, 3.6, 0.65, -6.3, 0.75, 0x62d8e4).scale.y = 0.5;
  block(g, 2.0, 0.18, -4.6, 2.2, 0.28, 1.6, 0x454749).rotation.set(0.1, 0.4, 0.2);
  block(g, 5.4, 0.22, -4.2, 1.9, 0.26, 1.5, 0x454749).rotation.set(-0.1, -0.35, -0.18);

  // 叙事核心道具：金属盒子、邵杨手记与发光水晶立方体
  block(g, 0.4, 0.46, 2.4, 1.6, 0.92, 1.2, 0x5c646a);
  block(g, 0.4, 0.96, 2.4, 0.82, 0.14, 0.60, 0xe8dec2); // 摊开的炎国文字手记
  block(g, 1.9, 0.40, 2.6, 0.92, 0.68, 0.72, 0x5e442c);
  block(g, 1.9, 0.92, 2.6, 0.42, 0.42, 0.42, 0x74f5f0); // 被带走的水晶立方体
  orb(g, 1.2, 1.15, 2.1, 0.26, 0xffd07a);
  // 束缚飞天水螅的魔力金环剪影（4.27 月夜对峙）
  for (let i = 0; i < 2; i++) {
    const chain = new T.Mesh(
      new T.TorusGeometry(1.15 + i * 0.32, 0.045, 6, 24),
      new T.MeshStandardMaterial({ color: 0xffe09c, emissive: 0x5a4218, roughness: 0.3, metalness: 0.7 }),
    );
    chain.position.set(3.6, 2.0 + i * 0.45, -3.5);
    chain.rotation.set(0.8 + i * 0.5, i * 0.9, 0.3);
    g.add(chain);
  }

  // 西南方人类科考营地（4.27：恶作剧吹翻的三顶帐篷 + 货箱 + 提灯 + 科考卡车，收入主镜）
  const camp = cluster(g, -11.8, 6.2, 0.24, 1.0);
  // 三顶被狂风掀斜的帆布帐篷
  for (const [tx, tz, tiltZ, yaw] of [[-4.2, -1.8, 0.28, 0.2], [0.2, -2.6, -0.34, -0.4], [-2.0, 2.4, 0.24, 0.65]]) {
    const tent = cluster(camp, tx, tz, yaw, 1.0);
    const body = drum(tent, 0, 0.95, 0, 1.85, 0.14, 1.9, 0xd8cdb4, 4);
    body.rotation.y = Math.PI / 4;
    tent.rotation.z = tiltZ;
  }
  // 1930s 荒漠科考卡车
  const truck = cluster(camp, 4.8, 2.0, -0.65, 1.0);
  block(truck, 0, 0.68, 0, 1.8, 0.75, 3.8, 0x4b5848);
  block(truck, 0, 1.32, 0.9, 1.72, 0.85, 1.45, 0x3b4639);
  block(truck, 0, 1.34, -0.8, 1.75, 0.9, 2.1, 0xcabfa6); // 帆布车篷
  for (const wx of [-0.95, 0.95]) {
    for (const wz of [-1.2, 1.2]) {
      drum(truck, wx, 0.36, wz, 0.36, 0.36, 0.22, ink, 12).rotation.z = Math.PI / 2;
    }
  }
  // 营地木箱、折叠地图桌与暖黄提灯
  block(camp, 2.4, 0.38, -0.8, 1.4, 0.76, 1.0, 0x6b4e34);
  block(camp, 2.4, 0.80, -0.8, 0.9, 0.06, 0.65, 0xe8ddc2);
  drum(camp, -5.8, 1.1, 1.4, 0.05, 0.06, 2.2, ink, 6);
  orb(camp, -5.8, 2.25, 1.4, 0.20, 0xffc668);
  drum(camp, 4.0, 1.1, -1.6, 0.05, 0.06, 2.2, ink, 6);
  orb(camp, 4.0, 2.25, -1.6, 0.20, 0xffc668);
  // 营地通向废墟的沙地车辙与足迹
  for (let t = 0; t < 5; t++) {
    block(g, -6.5 + t * 1.65, 0.04, 4.8 - t * 0.62, 0.85, 0.03, 0.3, 0x6e4a2e).rotation.y = 0.36;
  }

  // 澳洲荒漠矮灌木与风蚀砾石
  for (let i = 0; i < 36; i++) {
    const sx = (rand() - 0.5) * 58;
    const sz = (rand() - 0.5) * 42;
    if (Math.hypot(sx - 2, sz + 2) < 9.5) continue;
    if (Math.hypot(sx + 11.8, sz - 6.2) < 8.5) continue;
    const s = 0.4 + rand() * 0.9;
    if (i % 4 === 0) {
      orb(g, sx, s * 0.26, sz, s * 0.55, 0x6b6f42).scale.y = 0.55;
    } else {
      block(g, sx, s * 0.34, sz, s * 1.35, s * 0.68, s, i % 3 === 0 ? 0x424445 : 0x7c4e2e).rotation.y = rand() * Math.PI;
    }
  }
  return g;
}

function buildElderCity() {
  // 第四卷 4.13：白垩纪 · 南极古老者极地巨城（疯狂山脉、深渊、大瀑布、岩洞神殿、修格斯与乳白雾墙）
  const g = new T.Group();
  const rand = mulberry32(4130000);
  slab(g, 68, 52, 0x3a4a52);

  // 横贯世界北缘的极高黑石山脉（疯狂山脉：远高于所有城塔，如直顶天空的墓碑）
  for (const [mx, mz, mw, mh, md] of [
    [-26, -20, 12.5, 16.5, 10.0],
    [-14, -22, 13.5, 20.5, 10.5],
    [ -2, -23, 14.0, 22.0, 11.0],
    [ 11, -22, 13.8, 19.5, 10.5],
    [ 25, -20, 13.2, 16.0, 10.0],
    [-31, -10,  9.5, 13.0, 11.0],
    [ 31, -10,  9.5, 13.5, 11.0],
  ]) {
    const peak = drum(g, mx, mh / 2, mz, mw * 0.55, 1.4, mh, 0x262e34, 6);
    peak.rotation.y = rand() * 0.6;
    drum(g, mx, mh * 0.78, mz, mw * 0.24, 0.8, mh * 0.42, 0x3c4a52, 5);
  }

  // 深不见底的黑色深渊（劈开极地与城市）+ 地下海洋微光
  block(g, 0, 0.04, 3.8, 66.0, 0.08, 6.8, 0x090f14);
  block(g, 0, 0.07, 3.8, 16.0, 0.05, 5.2, 0x163846);

  // 贯穿群山直坠深渊的白色大河与大瀑布（4.13 原文）
  block(g, 0, 0.14, -7.2, 6.4, 0.14, 17.5, 0xcbe4ea);
  // 垂直跌入深渊的瀑布白练
  block(g, 0, -0.5, 1.3, 6.2, 1.8, 0.7, 0xdff2f6);
  orb(g, -1.6, 0.35, 2.2, 1.1, 0xdff2f6).scale.y = 0.32;
  orb(g,  1.6, 0.35, 2.2, 1.2, 0xdff2f6).scale.y = 0.32;
  // 瀑布两侧岬角上的壮观入口高塔
  for (const hx of [-6.8, 6.8]) {
    drum(g, hx, 4.6, 1.0, 2.1, 1.4, 9.2, 0x4b5c66, 5);
    drum(g, hx, 9.6, 1.0, 1.3, 0.55, 1.4, 0x7c929c, 5);
    drum(g, hx, 10.6, 1.0, 0.16, 0.12, 2.2, 0xb8ccd4, 6);
    orb(g, hx, 11.7, 1.0, 0.32, 0xa2eef2);
  }
  // 跨越深渊中央的外交观景石桥与平台（供 4.13 棋子立足俯瞰瀑布与深渊）
  block(g, 0, 0.38, 6.6, 7.6, 0.46, 3.8, 0x566872);
  block(g, 0, 0.68, 4.78, 7.4, 0.24, 0.22, 0x3a4850);
  // 跨越深渊的架空石桥（两座）
  for (const bx of [-13.5, 13.5]) {
    block(g, bx, 0.42, 3.8, 3.4, 0.42, 8.6, 0x566872);
    block(g, bx - 1.5, 0.72, 3.8, 0.28, 0.36, 8.4, 0x3a4850);
    block(g, bx + 1.5, 0.72, 3.8, 0.28, 0.36, 8.4, 0x3a4850);
  }

  // 岩洞神殿（两侧山体开凿）
  for (const sx of [-11.5, 11.5]) {
    block(g, sx, 2.1, -13.5, 6.4, 4.2, 3.6, 0x46565e);
    block(g, sx, 1.5, -11.6, 3.2, 2.8, 0.5, 0x10181d);
    drum(g, sx - 2.2, 1.8, -11.5, 0.32, 0.36, 3.4, 0x7e949c, 5);
    drum(g, sx + 2.2, 1.8, -11.5, 0.32, 0.36, 3.4, 0x7e949c, 5);
  }

  // 精密五角 / 四方 / 圆柱混合城塔群 + 天线与叠盘饰物（4.13 原文）
  const towers = [
    [-12.0, -4.0, 9.8, 2.6, 5, true],  // 外交主塔（停靠伊斯飞船）
    [-19.5, -7.0, 7.6, 2.2, 4, true],
    [-22.5, -1.5, 5.8, 1.9, 8, false],
    [-16.5, -10.5, 6.6, 2.0, 5, true],
    [ 12.2, -4.2, 10.4, 2.5, 5, true],
    [ 19.6, -6.8, 7.8, 2.2, 4, true],
    [ 22.8, -1.2, 6.0, 2.0, 8, false],
    [ 16.8, -10.6, 7.0, 2.1, 5, true],
    [-15.5,  9.8, 5.4, 1.9, 5, false],
    [ 15.8,  9.8, 5.8, 2.0, 5, true],
  ];
  for (const [tx, tz, h, r, sides, antenna] of towers) {
    drum(g, tx, h / 2, tz, r, r * 0.72, h, sides === 4 ? 0x43545c : 0x4d6068, sides);
    drum(g, tx, h + 0.5, tz, r * 0.72, r * 0.36, 1.1, 0x748892, sides);
    if (antenna) {
      drum(g, tx, h + 2.1, tz, 0.12, 0.08, 2.4, 0xb6cad2, 6);
      for (const dy of [1.45, 2.0, 2.55]) {
        drum(g, tx, h + dy, tz, 0.68 - (dy - 1.45) * 0.3, 0.68 - (dy - 1.45) * 0.3, 0.12, 0x9ab0b8, 12);
      }
    }
    orb(g, tx, h + (antenna ? 3.35 : 1.3), tz, 0.28, 0x9ee6ec);
  }

  // 主外交高塔顶停靠的伊斯飞船（4.13 原文）
  hoverShip(g, -12.0, 10.7, -1.0, 0.3, 0.72);

  // 黑曜石水池与搬运黑石的修格斯奴隶群（4.13：塔—克—利—利—）
  drum(g, 11.2, 0.14, 10.6, 3.6, 3.8, 0.24, 0x111a20, 12);
  for (const [sx, sz, carry] of [[11.0, 10.6, false], [13.5, 4.0, true], [-13.5, 5.2, true], [8.8, 12.2, true]]) {
    orb(g, sx, 0.42, sz, 0.52, 0x1a262c).scale.set(1.25, 0.72, 1.0);
    if (carry) block(g, sx, 0.92, sz, 0.55, 0.45, 0.55, 0x3b444a);
  }

  // 南缘及外围 towering 乳白色浓雾高墙（4.13：飞船穿透的乳白雾墙）
  for (let i = 0; i < 24; i++) {
    const a = Math.PI * 0.08 + (i / 23) * Math.PI * 0.84;
    const x = Math.cos(a) * 30.0;
    const z = Math.sin(a) * 20.5 + 1.5;
    hillMound(g, x, z, 5.4 + rand() * 1.8, 3.8 + rand() * 2.4, 4.2, 0xd4dfe4);
  }
  return g;
}

export function buildRegionMap(regionId) {
  if (regionId === 'depths') return buildDepths();
  if (regionId === 'jianghai') return buildJianghai();
  if (regionId === 'cretaceous') return buildCretaceous();
  if (regionId === 'elderCity') return buildElderCity();
  if (regionId === 'australia1935') return buildAustralia1935();
  if (regionId === 'ancientYan') return buildAncientYan();
  if (regionId === 'meadowHill') return buildMeadowHill();
  if (regionId === 'salem') return buildSalem();
  if (regionId === 'mountain') return buildMountain();
  if (regionId === 'jianghaiUni') return buildJianghaiUni();
  if (regionId === 'wreck') return buildWreck();
  if (regionId === 'shanghai') return buildShanghai();
  if (regionId === 'pacific') return buildPacific();
  if (regionId === 'eastcoast') return buildEastCoast();
  if (regionId === 'quail') return buildQuailRidge();
  return buildArkham();
}
