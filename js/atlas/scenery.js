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
} from './models.js';
import { ARKHAM_WORLD } from './world-blueprint.js';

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

// ==================== 一、上海 / 太平洋 / 东海岸连续区域 ====================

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

  const home = cluster(g, 8.2, 0.4);
  house(home, -0.8, -3.2, 5.8, 3.2, 4.0, 0xd8a876, 0x763a38);
  house(home,  3.6, -3.3, 3.2, 2.7, 2.9, chalk, jade);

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
  hillMound(g, -46.5, 16.5,  7.4, 1.5, 6.2, 0x5c6442);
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
  const lla = cluster(g, L.llAndA.x, L.llAndA.z, 0, 1.18);
  house(lla, 0, -1.0, 5.8, 2.4, 3.0, 0xa87654, slate);
  tower(lla, 0, 0.1, 4.1, false);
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
  const lib = cluster(g, L.library.x, L.library.z, 0, 1.25);
  house(lib, 0, -1.2, 5.8, 2.8, 3.5, 0xcfa972, 0x3b4e54);
  house(lib, -2.9, -1.0, 2.1, 2.0, 2.6, 0xc19863, slate);
  house(lib,  2.9, -1.0, 2.1, 2.0, 2.6, 0xc19863, slate);
  tower(lib, 0, -0.4, 5.0);
  const sci = cluster(g, L.science.x, L.science.z, 0, 1.18);
  house(sci, 0, -0.9, 4.2, 2.2, 2.9, 0x899ca1, slate);
  drum(sci, 0, 3.35, -0.9, 1.05, 1.05, 0.5, jade, 12);
  const dorm = cluster(g, L.dorm.x, L.dorm.z, 0, 1.15);
  house(dorm, -0.6, -0.9, 4.2, 2.3, 3.2, 0xd4a472, 0x763737);
  const tun = cluster(g, L.tunnel.x, L.tunnel.z, 0, 1.18);
  block(tun, 0, 1.38, -0.8, 3.8, 2.75, 2.0, 0x445963);
  drum(tun, 0, 0.08, 0.65, 1.45, 1.45, 0.14, brass, 24);
  drum(tun, 0, 0.16, 0.65, 1.25, 1.25, 0.1, jade, 6);
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * Math.PI;
    block(tun, Math.cos(a) * 1.25, 1.05 + Math.sin(a) * 1.15, 0.12, 0.42, 0.42, 0.38, 0xb8a582).rotation.z = a;
  }
  const mus = cluster(g, L.museum.x, L.museum.z, 0, 1.14);
  house(mus, 0, -0.8, 4.4, 2.4, 2.8, 0xcab998, 0x405359);
  for (let x = -1.6; x <= 1.6; x += 0.8) drum(mus, x, 1.15, 0.48, 0.13, 0.11, 2.3, chalk, 8);
  const obs = cluster(g, L.observatory.x, L.observatory.z, 0, 1.15);
  drum(obs, 0.6, 1.65, -0.6, 1.32, 1.32, 3.3, 0xd0ba8a);
  orb(obs, 0.6, 3.35, -0.6, 1.3, jade);
  drum(obs, 0.6, 3.28, -0.6, 1.42, 1.42, 0.2, brass);
  drum(obs, 1.35, 4.25, -0.6, 0.18, 0.24, 2.3, ink).rotation.z = -0.95;
  const arch = cluster(g, L.archive.x, L.archive.z, 0, 1.22);
  house(arch, 0, -1.0, 5.4, 2.5, 2.8, 0x997358, slate);
  tower(arch, 0, -0.2, 3.6, false);
  for (let x = -2.0; x <= 2.0; x += 0.8) drum(arch, x, 1.2, 0.28, 0.13, 0.11, 2.4, chalk, 8);
  const cafe = cluster(g, L.garden.x, L.garden.z, 0, 1.15);
  house(cafe, -1.0, -1.4, 3.4, 2.0, 2.3, 0xd5a470, 0x763737);
  for (const cx of [-1.4, 0.4, 2.0]) {
    drum(cafe, cx, 0.58, 0.4, 0.58, 0.58, 0.12, chalk);
    drum(cafe, cx, 1.1, 0.4, 0.06, 0.06, 2.1, beam);
    drum(cafe, cx, 2.1, 0.4, 1.05, 0.08, 0.44, 0xa84326, 8);
  }

  // 8) 围墙之外 —— 圣玛丽医院 (SW)
  const clinic = cluster(g, L.clinic.x, L.clinic.z, 0, 1.28);
  house(clinic, 0, -1.0, 5.8, 2.8, 3.5, 0xcfb99b, slate);
  house(clinic, -3.0, -0.8, 2.1, 2.0, 2.6, 0xc7b296, slate);
  block(clinic, 0, 4.45, 0.1, 1.45, 1.2, 0.26, chalk);
  for (const rot of [0, Math.PI / 2]) block(clinic, 0, 4.45, 0.26, 0.22, 0.88, 0.08, 0xaa2f24).rotation.z = rot;

  // 9) 围墙之外 —— 真正的阿卡姆 Downtown 商业市区（平顶街铺、遮篷橱窗、基督教堂尖塔、路灯）
  townStorefront(g, L.speakeasy.x, L.speakeasy.z, 5.2, 2.8, 3.2, 0x4b352f, oxblood);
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

  // 10) 围墙之外 —— 殖民地老住宅区、魔女之屋、古墓地与法兰西山
  block(g, L.buryingGround.x, 0.28, L.buryingGround.z - 2.4, 7.6, 0.56, 0.26, 0x5c5b55);
  for (let i = 0; i < 16; i++) {
    const gx = L.buryingGround.x - 3.0 + (i % 6) * 1.15 + (rand() - 0.5) * 0.28;
    const gz = L.buryingGround.z - 1.5 + Math.floor(i / 6) * 1.3;
    const st = block(g, gx, 0.42, gz, 0.34, 0.8 + rand() * 0.35, 0.14, 0x9aa09a);
    st.rotation.z = (rand() - 0.5) * 0.24;
  }
  colonialHouse(g, L.witchHouse.x, L.witchHouse.z, 4.2, 3.0, 3.2, 0x48423d, 0x1e1b1d);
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
  tenementBlock(g, L.simpson.x, L.simpson.z, 5.2, 2.9, 4.2, 0x6f685f);
  tenementBlock(g, 22.0, 18.2, 4.4, 2.7, 3.4, 0x5c5750);
  tenementBlock(g, 35.8, 18.6, 4.6, 2.7, 3.6, 0x625a54);
  tenementBlock(g, 28.0, 23.6, 4.8, 2.5, 3.0, 0x58524c);
  drum(g, 32.8, 1.2, 20.6, 0.07, 0.05, 2.4, ink, 6);
  orb(g, 32.8, 2.45, 20.6, 0.16, 0xffd27a);

  // 12) 密斯卡托尼克河畔 “赛船” 餐厅（开阔北河岸，无遮挡视廊）
  const bh = cluster(g, L.boathouse.x, L.boathouse.z, 0, 1.22);
  block(bh, 0, 0.15, -2.0, 2.4, 0.18, 3.0, 0x6b472d);
  for (const px of [-0.95, 0.95]) block(bh, px, 0.35, -3.3, 0.14, 0.65, 0.14, beam);
  block(bh, 0, 0.72, 0, 5.6, 1.4, 2.4, 0x864f33);
  drum(bh, -2.8, 0.72, 0, 1.18, 0.96, 1.4, 0x7a462c, 6);
  drum(bh,  2.8, 0.72, 0, 1.18, 1.18, 1.4, 0x7a462c, 6);
  block(bh, 0, 1.46, 0, 5.8, 0.16, 2.55, chalk);
  for (const wx of [-1.9, -0.95, 0, 0.95, 1.9]) {
    drum(bh, wx, 0.85, 1.24, 0.21, 0.21, 0.08, 0xffd27a, 10).rotation.x = Math.PI / 2;
  }
  drum(bh, 0, 2.75, 0, 0.1, 0.06, 3.9, chalk, 8);
  block(bh, 0.9, 2.75, 0, 1.95, 1.75, 0.08, 0xf2e4c4);
  orb(bh, 0, 4.75, 0, 0.17, 0xffd27a);

  // 13) 西南山坡：旧卡特公馆庄园（围墙铁栅、歪斜烟囱、枯树）
  const cm = cluster(g, L.carterMansion.x, L.carterMansion.z, 0.14, 1.3);
  colonialHouse(cm, 0, -1.0, 5.4, 3.2, 3.6, 0x4b4742, 0x1e2122);
  tower(cm, -2.2, -1.2, 4.4, true);
  const chim = block(cm, 1.9, 4.1, -1.4, 0.54, 1.9, 0.54, 0x3b3632);
  chim.rotation.z = -0.14;
  for (let fx = -3.8; fx <= 3.8; fx += 0.9) {
    if (Math.abs(fx) < 0.8) continue;
    block(cm, fx, 0.48, 1.8, 0.1, 0.96, 0.1, ink);
  }
  block(cm, -2.3, 0.86, 1.8, 3.0, 0.08, 0.08, ink);
  block(cm,  2.3, 0.86, 1.8, 3.0, 0.08, 0.08, ink);
  drum(cm, 3.6, 1.35, -0.4, 0.16, 0.06, 2.7, 0x2c2623, 6);
  drum(cm, 3.9, 2.25, -0.4, 0.06, 0.02, 1.2, 0x2c2623, 5).rotation.z = -0.65;

  // 14) 大尺度多层森林系统（270+ 株松杉与秋枫）
  const placed = [];
  for (const zone of forestZones) {
    let added = 0, tries = 0;
    while (added < zone.count && tries < zone.count * 4) {
      tries++;
      const x = zone.minX + rand() * (zone.maxX - zone.minX);
      const z = zone.minZ + rand() * (zone.maxZ - zone.minZ);
      if (Math.hypot(x - L.practice.x, z - L.practice.z) < 4.8) continue;
      if (Math.hypot(x - L.forest.x, z - L.forest.z) < 3.6) continue;
      if (Math.abs(z - 33.4) < 1.5 && x > 11 && x < 35) continue;
      if (placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 1.7)) continue;
      placed.push([x, z]);
      tree(g, x, z, 1.0 + rand() * 0.95, rand() < zone.fallRatio);
      added++;
    }
  }
  pineLine(g, [
    [-26.5, -1.0, 1.35, true], [-16.0, -5.2, 1.25], [-8.5, -5.8, 1.3, true], [-21.5, 4.5, 1.3],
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
  const press = cluster(g, 1.2, -5.2, 0, 1.22);
  house(press, 0, 0, 5.0, 2.6, 3.0, 0xc8a477, 0x4f3830);
  block(press, 0, 2.25, 1.36, 2.2, 0.42, 0.12, ink);
  block(press, 0, 2.25, 1.43, 1.8, 0.16, 0.05, brass);

  // 鹌鹑乡警局（红砖警署 + 门前暖灯）
  const pd = cluster(g, 8.8, -5.0, 0, 1.2);
  house(pd, 0, 0, 4.8, 2.6, 2.9, 0x8f4b3e, slate);
  for (const lx of [-1.2, 1.2]) {
    orb(pd, lx, 1.5, 1.38, 0.12, 0xffd27a);
  }

  // 道格拉斯探长老宅（石烟囱农舍、白木栅栏与菜园）
  const dg = cluster(g, 13.8, 5.8, -0.1, 1.22);
  house(dg, 0, 0, 4.6, 2.7, 2.8, 0xd4c8b2, 0x3b4950);
  block(dg, -1.9, 2.2, -0.8, 0.56, 2.5, 0.56, 0x7b756c); // 粗石烟囱
  // 白木篱笆
  for (let fx = -3.4; fx <= 3.4; fx += 0.85) {
    if (Math.abs(fx) < 0.7) continue;
    block(dg, fx, 0.4, 2.0, 0.09, 0.72, 0.09, chalk);
  }
  block(dg, -2.1, 0.62, 2.0, 2.7, 0.07, 0.07, chalk);
  block(dg,  2.1, 0.62, 2.0, 2.7, 0.07, 0.07, chalk);
  block(dg, 3.0, 0.09, 0.6, 1.8, 0.12, 2.2, 0x5c4b37); // 菜畦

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
  block(g, 0, h / 2, -d / 2 + 0.14, w, h, 0.28, wallColor);
  block(g, 0, 0.85, -d / 2 + 0.3, w - 0.1, 1.7, 0.08, wainscot);
  block(g, -w / 2 + 0.14, h * 0.42, -0.4, 0.28, h * 0.84, d - 0.8, wallColor);
  block(g,  w / 2 - 0.14, h * 0.42, -0.4, 0.28, h * 0.84, d - 0.8, wallColor);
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

function expedition(region) {
  const g = new T.Group();
  const ship = region === 'wreck';
  const cave = region === 'depths';
  const ancient = region === 'cretaceous';
  slab(g, 32, 24, ship ? sea : cave ? 0x383c46 : ancient ? 0x485c49 : grass);
  if (ship) {
    for (let i = -7; i <= 7; i++) {
      const width = 8 - Math.abs(i) * 0.6;
      block(g, i, 0.14, 0, 1, 0.33, width, beam);
      for (const sign of [-1, 1]) block(g, i, 0.5, sign * width / 2, 1, 0.62, 0.16, brass);
    }
    for (const x of [-4, 3]) {
      block(g, x, 3.2, -1, 0.23, 6.4, 0.23, beam);
      block(g, x, 5, -1, 0.2, 0.2, 5, brass);
      block(g, x, 4, -1, 0.08, 1.9, 4.4, chalk);
    }
  } else {
    for (let i = 0; i < 21; i++) {
      const angle = i * Math.PI * 2 / 21;
      const x = 12 * Math.cos(angle), z = 8 * Math.sin(angle);
      const h = 2 + (i * 13 % 7) * 0.65;
      if (ancient) {
        drum(g, x, h/2, z, 1.3, 1.6, h, jade, 7);
        orb(g, x, h, z, 1.25, brass).scale.y = 0.45;
      } else {
        const rock = orb(g, x, 0, z, 1, cave ? slate : stone);
        rock.scale.set(2.6, h, 2.2);
        if (!cave) tree(g, x * 0.72, z * 0.75, 1.6, false);
      }
    }
    if (cave) {
      for (let i = 0; i < 5; i++) block(g, -4 + 2*i, 0.3, -2, 1.8, 0.63, 2, jade);
    } else block(g, -4, 0.03, 0, 2, 0.09, 24, sea);
  }
  return g;
}

export function buildRegionMap(regionId) {
  if (['wreck','depths','cretaceous','mountain'].includes(regionId)) return expedition(regionId);
  if (regionId === 'shanghai') return buildShanghai();
  if (regionId === 'pacific') return buildPacific();
  if (regionId === 'eastcoast') return buildEastCoast();
  if (regionId === 'quail') return buildQuailRidge();
  return buildArkham();
}
