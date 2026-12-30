import { buildHarvardRooms, HARVARD_PIT_CUTOUTS } from './harvard-rooms.js?v=20270103pawn1';
import { buildDistrictRooms, buildLocalRoom, ARKHAM_PIT_CUTOUTS } from './district-rooms.js?v=20270103pawn1';
import { buildCampusRooms } from './open-rooms.js?v=20270103pawn1';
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
} from './models.js?v=20270103pawn1';
import { ARKHAM_WORLD } from './world-blueprint.js?v=20270103vert4';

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

// 矩形挖洞工具：在主地表/铺装/道路中精准切出负 y 地下剖面坑洞，避免 y=0 平面遮挡地下室
function subtractHoles(x1, x2, z1, z2, holes) {
  let rects = [[x1, x2, z1, z2]];
  for (const h of holes) {
    const hx1 = h.cx - h.w / 2, hx2 = h.cx + h.w / 2;
    const hz1 = h.cz - h.d / 2, hz2 = h.cz + h.d / 2;
    const next = [];
    for (const [rx1, rx2, rz1, rz2] of rects) {
      if (rx2 <= hx1 || rx1 >= hx2 || rz2 <= hz1 || rz1 >= hz2) {
        next.push([rx1, rx2, rz1, rz2]);
        continue;
      }
      if (hx1 > rx1) next.push([rx1, hx1, rz1, rz2]);
      if (hx2 < rx2) next.push([hx2, rx2, rz1, rz2]);
      const mx1 = Math.max(rx1, hx1), mx2 = Math.min(rx2, hx2);
      if (hz1 > rz1) next.push([mx1, mx2, rz1, hz1]);
      if (hz2 < rz2) next.push([mx1, mx2, hz2, rz2]);
    }
    rects = next;
  }
  return rects;
}

function blockWithHoles(g, cx, y, cz, w, h, d, color, holes) {
  const pieces = subtractHoles(cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2, holes);
  for (const [x1, x2, z1, z2] of pieces) {
    if (x2 - x1 < 0.04 || z2 - z1 < 0.04) continue;
    block(g, (x1 + x2) / 2, y, (z1 + z2) / 2, x2 - x1, h, z2 - z1, color);
  }
}

function slabWithHoles(g, w, d, surface, holes) {
  blockWithHoles(g, 0, -0.85, 0, w, 1.45, d, 0x1a2627, holes);
  blockWithHoles(g, 0, -0.01, 0, w, 0.08, d, surface, holes);
  // 保留外缘沙盘木框与铜线装饰
  const hw = w / 2, hd = d / 2;
  for (const side of [-1, 1]) {
    block(g, 0, -0.15, side * (hd + 0.08), w + 0.34, 0.24, 0.18, 0x563928);
    block(g, side * (hw + 0.08), -0.15, 0, 0.18, 0.24, d + 0.34, 0x563928);
    block(g, 0, -0.48, side * (hd + 0.06), w + 0.24, 0.10, 0.14, 0xc3924a);
    block(g, side * (hw + 0.06), -0.48, 0, 0.14, 0.10, d + 0.24, 0xc3924a);
  }
}

function roadStripWithHoles(g, x1, z1, x2, z2, width, color, holes) {
  if (Math.abs(z1 - z2) < 0.01) {
    blockWithHoles(g, (x1 + x2) / 2, 0.06, z1, Math.abs(x2 - x1), 0.09, width, color, holes);
  } else if (Math.abs(x1 - x2) < 0.01) {
    blockWithHoles(g, x1, 0.06, (z1 + z2) / 2, width, 0.09, Math.abs(z2 - z1), color, holes);
  } else {
    roadStrip(g, x1, z1, x2, z2, width, color);
  }
}

// 连接两个不同高度点 (x1,y1,z1) -> (x2,y2,z2) 的斜坡道路/梯道
function slopedStrip(g, x1, y1, z1, x2, y2, z2, width = 1.8, color = road, thickness = 0.14) {
  const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
  const horiz = Math.hypot(dx, dz);
  const len = Math.hypot(horiz, dy);
  if (len < 0.05) return;
  const yaw = Math.atan2(dx, dz);
  const pitch = -Math.atan2(dy, horiz);
  const wrap = new T.Group();
  wrap.position.set((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2);
  wrap.rotation.order = 'YXZ';
  wrap.rotation.y = yaw;
  wrap.rotation.x = pitch;
  block(wrap, 0, 0, 0, width, thickness, len, color);
  g.add(wrap);
  return wrap;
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

function treeAt(parent, x, y, z, scale = 1, fall = false) {
  const idx = parent.children.length;
  tree(parent, x, z, scale, fall);
  const node = parent.children[idx];
  if (node) node.position.y = y;
  return node;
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

  // 1) 124×92 大尺度基座与分区地面肌理（精准切出地下教室/地下酒吧坑洞，让负 y 地下剖面完整可见）
  const pits = ARKHAM_PIT_CUTOUTS;
  slabWithHoles(g, size.w, size.d, grass, pits);
  // 密大主校区外围的阿卡姆城市整体铺装底色（北岸、市区、西区、南区四面合围）
  blockWithHoles(g, -2.0, 0.02, -3.5, 92.0, 0.03, 52.0, 0x5d574f, pits);
  block(g, -2.0, 0.02, -41.0, 108.0, 0.03, 8.2, 0x59534c);
  // 密大主校区整洁绿茵方院（被石墙与阿卡姆市区明确隔开，形成城中校园视觉核心）
  blockWithHoles(g, (cw.minX + cw.maxX) / 2, 0.04, (cw.minZ + cw.maxZ) / 2, cw.maxX - cw.minX, 0.06, cw.maxZ - cw.minZ, 0x678146, pits);
  // Downtown 商业区石板铺装（北侧与东侧，完全位于校外）
  blockWithHoles(g, 19.0, 0.035, -20.0, 56.0, 0.05, 13.5, 0x54504a, pits);
  blockWithHoles(g, -2.0, 0.035, -20.5, 48.0, 0.05, 10.5, 0x59544d, pits);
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

  // 4) 正交阿卡姆街道网（Main / Church / Garrison / Peabody / Pickman / High，自动避开地下酒吧剖面坑口）
  for (const r of roads.eastWest) roadStripWithHoles(g, r.x1, r.z, r.x2, r.z, r.w, road, pits);
  for (const r of roads.northSouth) roadStripWithHoles(g, r.x, r.z1, r.x, r.z2, r.w, road, pits);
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

  // 10) 围墙之外 —— 殖民地老住宅区、魔女之屋、古墓地、法兰西山高台与皮克曼老宅
  // 法兰西山双层岩土高台（托起皮克曼老宅至 y = 2.4，含石砌挡墙与登山台阶）
  block(g, 44.8, 0.60, -20.6, 16.4, 1.20, 13.2, 0x4f5642);
  block(g, 44.5, 1.80, -21.0, 13.6, 1.20, 10.4, 0x5d644d);
  block(g, 44.5, 2.34, -15.72, 13.8, 0.24, 0.34, 0x7b756b); // 南缘石砌挡墙顶盖
  block(g, 37.62, 1.80, -21.0, 0.34, 1.28, 10.6, 0x6f6a61); // 西缘挡土石墙
  // 沿法兰西山南坡攀升至老宅铁门的石阶坡道
  for (let s = 0; s < 6; s++) {
    block(g, 44.5, 0.20 + s * 0.40, -14.2 - s * 0.38, 3.2, 0.40, 0.46, 0x827b6e);
  }
  const pm = cluster(g, L.pickmanManor.x, L.pickmanManor.z, -0.06, 1.05);
  pm.position.y = 2.4;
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
    [-43.5,   6.8, 3.8, 2.5, 0x636c64, 0x282d2b],
    [-33.2,  17.2, 4.0, 2.6, 0x6b645c, 0x2c2927],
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
  // 13) 西南山坡：旧卡特公馆庄园（双层草坡台地 y = 2.2 + 挡土石墙 + 上坡石径 + 铁门）
  // 屋前铁门留出中间的入口，避免与两侧的棋子重合。
  block(g, -43.4, 0.55, 15.2, 18.6, 1.10, 12.6, 0x4b583b); // 底层山坡基座
  block(g, -43.2, 1.65, 15.0, 15.4, 1.10, 10.6, 0x5b6645); // 上层公馆台地 (top y = 2.2)
  block(g, -43.2, 2.16, 20.32, 15.6, 0.22, 0.34, 0x747067); // 南坡石砌挡墙檐
  block(g, -35.42, 1.65, 15.0, 0.34, 1.16, 10.8, 0x6d6960); // 东坡挡土石墙
  // 由 Miskatonic Ave. 爬升至旧卡特公馆铁门的斜坡车道
  slopedStrip(g, -45.5, 0.08, 22.8, -45.5, 2.22, 19.6, 2.4, 0x9b8e78, 0.22);
  const cm = cluster(g,L.carterMansion.x,L.carterMansion.z);
  cm.position.y = 2.2;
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
  // 第三卷 / 第六卷：完整昆扬四级阶梯深地剖面（96×64，从地表逐层深入地底）
  // Tier 0 地表 (y=+5.6): 宾格镇西侧土丘入口与戈扬山脉
  // Tier 1 第一深层 (y=0.0): 蓝光昆扬 · 黄金城撒托、最高议会、斗兽场与地下列车站
  // Tier 2 第二深层 (y=-5.4): 红光幽嘶荒原（悬崖斜坡铁道、脱轨车厢、蛇人岗哨）
  // Tier 3 最深层 (y=-10.4): 无光深渊 · 恩凯玄武岩撒托古亚神庙与祭坛
  const g = new T.Group();
  const rand = mulberry32(3030605);
  const Y_SURFACE = 5.6;
  const Y_TSATH   = 0.0;
  const Y_YOTH    = -5.4;
  const Y_NKAI    = -10.4;
  const Y_BASE    = -13.0;

  const depthsY = (x, z) => {
    if (x < -23.5) return Y_SURFACE;
    if (x <= 16.5) return Y_TSATH;
    return z < 0.2 ? Y_NKAI : Y_YOTH;
  };

  // —— 地质剖面四级实体岩层底座（每层向下延伸至统一底板 y=-13.0，形成震撼的厚切地质模型） ——
  const addStratum = (x1, x2, z1, z2, topY, rockCol, topCol, trimCol) => {
    const w = x2 - x1, d = z2 - z1, cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
    const h = topY - Y_BASE;
    block(g, cx, Y_BASE + h / 2 - 0.05, cz, w, h, d, rockCol);
    block(g, cx, topY - 0.02, cz, w, 0.14, d, topCol);
    if (trimCol) block(g, cx, topY - 0.35, cz, w + 0.16, 0.16, d + 0.16, trimCol);
  };
  // Tier 0: 西侧地表土丘高原 (x: -48..-23.5)
  addStratum(-48, -23.5, -32, 32, Y_SURFACE, 0x26282a, 0x5c533c, 0x7a684a);
  // Tier 1: 中央蓝光昆扬撒托层 (x: -23.5..16.5)
  addStratum(-23.5, 16.5, -32, 32, Y_TSATH, 0x141d26, 0x18212a, 0x2a4858);
  // Tier 2: 东南红光幽嘶层 (x: 16.5..48, z: 0.2..32)
  addStratum(16.5, 48, 0.2, 32, Y_YOTH, 0x201216, 0x2e181d, 0x6b2c2a);
  // Tier 3: 东北无光深渊恩凯层 (x: 16.5..48, z: -32..0.2)
  addStratum(16.5, 48, -32, 0.2, Y_NKAI, 0x0b070a, 0x120b0f, 0x3b1822);

  // 岩层断崖横向沉积岩纹带（强化从地表→撒托→幽嘶→恩凯的深度层次感）
  for (const sy of [3.8, 2.0, -2.4, -7.8]) {
    if (sy > 0) block(g, -23.42, sy, 0, 0.18, 0.28, 63.6, 0x3c3730);
    else if (sy > -5) block(g, 16.58, sy, 0, 0.18, 0.30, 63.6, 0x3c2228);
    else {
      block(g, 16.58, sy, -15.9, 0.18, 0.30, 31.8, 0x2b141a);
      block(g, 32.25, sy, 0.12, 31.2, 0.30, 0.18, 0x381920);
    }
  }

  // —— 1. Tier 0 地表 (y=+5.6)：俄克拉荷马州宾格镇西侧土丘入口与下沉隧道斜坡 ——
  // 地表荒原草甸色块
  block(g, -35.8, Y_SURFACE + 0.06, 0, 23.0, 0.08, 56.0, 0x4b563a);
  const h1 = hillMound(g, -38.5, -15, 9.5, 4.8, 8.8, 0x5c523c); h1.position.y += Y_SURFACE;
  const h2 = hillMound(g, -37.5,  16, 10.0, 4.6, 8.5, 0x554c38); h2.position.y += Y_SURFACE;
  const entry = cluster(g, -33, 2.0, 0, 1.1);
  entry.position.y = Y_SURFACE;
  block(entry, -1.8, 2.4, -2.6, 1.6, 4.8, 1.6, 0x36404a);
  block(entry, -1.8, 2.4,  2.6, 1.6, 4.8, 1.6, 0x36404a);
  block(entry, -1.8, 4.9,  0.0, 2.0, 1.2, 7.2, 0x46525e);
  block(entry, -1.5, 2.2,  0.0, 0.3, 3.8, 3.6, 0x4ae0d4); // 蓝光洞口通道
  // 地表通向蓝光撒托的凿岩下沉石阶与斜坡引道 (y: +5.6 -> 0.0)
  block(g, -28.0, Y_SURFACE + 0.08, 2.0, 9.4, 0.12, 3.2, 0x625a48);
  slopedStrip(g, -23.6, Y_SURFACE + 0.05, 2.0, -21.2, Y_TSATH + 0.15, 2.0, 3.2, 0x465460, 0.28);
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const sx = -24.2 + t * 3.4;
    const sy = Y_SURFACE * (1 - t) + 0.18;
    block(g, sx, sy, 2.0, 0.52, 0.34, 3.3, 0x5a6876);
    if (i % 3 === 0) orb(g, sx, sy + 0.85, 0.35, 0.16, 0x6cf5e8);
  }

  // —— 2. Tier 1 第一深层 (y=0.0)：蓝光昆扬 · 地下荧光冥河与黄金城撒托 ——
  block(g, -18.5, 0.05, 0, 6.4, 0.08, 60, 0x176272);
  for (let i = 0; i < 28; i++) {
    block(g, -18.5 + Math.sin(i * 0.9) * 1.6, 0.11, -26 + i * 1.9, 0.16, 0.03, 1.1, 0x62efe4);
  }
  roadStrip(g, -21.5, 2.0, 14.5, 2.0, 3.0, 0x3b4754);
  roadStrip(g, -4, -20, -4, 22, 2.8, 0x3b4754);
  block(g, -18.5, 0.34, 2.0, 8.2, 0.36, 3.6, 0x546270);
  for (const sz of [0.4, 3.6]) {
    for (const sx of [-21.5, -18.5, -15.5]) {
      drum(g, sx, 0.95, sz, 0.22, 0.18, 1.2, 0x6e7d8a, 8);
      orb(g, sx, 1.65, sz, 0.18, 0x6cf5e8);
    }
  }

  // 中央偏北：黄金城撒托 · 最高议会黑玄武岩金顶神殿 (-4, -10.5)
  const council = cluster(g, -4.0, -10.5, 0, 1.2);
  block(council, 0, 0.6, 0, 15.6, 1.2, 10.4, 0x2a333e);
  block(council, 0, 1.65, -0.4, 12.0, 1.1, 7.8, 0x333f4c);
  block(council, 0, 2.75, -0.7, 8.2, 1.2, 5.4, 0x3d4b5a);
  block(council, 0, 1.22, 0, 15.8, 0.14, 10.6, brass);
  block(council, 0, 2.22, -0.4, 12.2, 0.14, 8.0, brass);
  block(council, 0, 3.4, -0.7, 8.4, 0.16, 5.6, brass);
  block(council, 0, 2.2, 2.1, 3.0, 2.8, 0.5, 0x141b22);
  block(council, 0, 2.1, 2.25, 1.7, 2.2, 0.18, 0x52eee2);
  for (const ox of [-6.4, 6.4]) {
    drum(council, ox, 2.5, 3.0, 0.65, 0.32, 5.0, 0x485666, 4);
    orb(council, ox, 5.25, 3.0, 0.32, 0x76f6ea);
  }

  // 撒托王城 · 黄金阶梯宫殿群
  const tsathBlocks = [
    [-12.5, -4.5, 4.4, 3.2, 3.6], [-12.5, 8.0, 4.2, 2.6, 3.4],
    [4.5, -4.2, 4.6, 3.6, 3.8],   [4.5, 8.2, 4.4, 2.8, 3.4],
    [10.2, -11.5, 4.0, 4.2, 3.6], [-13.0, -14.5, 4.2, 3.8, 3.8],
    [9.8, -4.0, 3.8, 2.9, 3.2],   [-11.8, 14.2, 3.8, 2.4, 3.0],
    [4.8, 15.2, 4.0, 2.6, 3.2],   [10.6, 13.8, 3.6, 3.0, 3.0],
  ];
  for (const [bx, bz, w, h, d] of tsathBlocks) {
    block(g, bx, h / 2, bz, w, h, d, 0x2c3642);
    block(g, bx, h + 0.12, bz, w + 0.2, 0.16, d + 0.2, brass);
    block(g, bx, h * 0.55, bz + d / 2 + 0.05, w * 0.45, h * 0.35, 0.08, 0x4ae0d4);
  }

  // 中央偏南：撒托斗兽场 (-4, 17.5)
  const arena = cluster(g, -4.0, 17.5, 0, 1.05);
  drum(arena, 0, 0.18, 0, 6.8, 6.8, 0.36, 0x8f7c5c, 20);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const ax = Math.cos(a) * 6.8, az = Math.sin(a) * 6.8;
    const wall = block(arena, ax, 1.25, az, 2.4, 2.5, 1.1, 0x34404d);
    wall.rotation.y = -a + Math.PI / 2;
    if (i % 4 === 0) orb(arena, ax, 2.85, az, 0.24, 0x6cf5e8);
  }

  // 撒托地下蒸汽列车站（立于东崖边缘）+ 向下俯冲至红光幽嘶的高架铁道斜桥！
  const station = cluster(g, 11.8, 2.0, 0, 1.0);
  block(station, 0, 0.4, -2.2, 7.2, 0.8, 2.2, 0x4a5562);
  block(station, 0, 2.4, -2.2, 7.4, 0.24, 2.4, brass);
  for (const sx of [-3.0, 0, 3.0]) drum(station, sx, 1.4, -2.2, 0.12, 0.12, 2.0, 0x627080, 6);
  block(station, -1.6, 1.05, 0.2, 3.2, 1.2, 1.35, 0x3b4856);
  block(station,  2.0, 1.05, 0.2, 3.2, 1.2, 1.35, 0x3b4856);
  drum(station, -2.8, 1.9, 0.2, 0.22, 0.28, 0.8, brass, 8);
  // 俯冲栈桥：从撒托东崖 (x=15.4, y=0.05) 倾斜下沉至幽嘶红光层 (x=24.0, y=-5.35)
  slopedStrip(g, 15.2, 0.08, 2.0, 24.2, Y_YOTH + 0.12, 2.6, 1.75, 0x4b3f3d, 0.28);
  slopedStrip(g, 15.2, 0.24, 1.5, 24.2, Y_YOTH + 0.28, 2.1, 0.16, 0x8a7d72, 0.10);
  slopedStrip(g, 15.2, 0.24, 2.5, 24.2, Y_YOTH + 0.28, 3.1, 0.16, 0x8a7d72, 0.10);
  for (const [px, pyTop] of [[18.2, -1.8], [21.0, -3.5]]) {
    const ph = pyTop - Y_YOTH;
    block(g, px, Y_YOTH + ph / 2, 2.25, 0.55, ph, 1.6, 0x3a282c);
  }

  // —— 3. Tier 2 第二深层 (y=-5.4)：红光幽嘶荒原（脱轨车厢 + 蛇人岗哨） ——
  block(g, 31.0, Y_YOTH + 0.06, 2.8, 14.5, 0.10, 1.5, 0x483836); // 幽嘶层铁轨残段
  const wreckCar = cluster(g, 26.5, 3.5, 0.35, 1.0);
  wreckCar.position.y = Y_YOTH;
  wreckCar.rotation.z = 0.22;
  block(wreckCar, 0, 0.85, 0, 4.2, 1.3, 1.5, 0x483236);
  block(wreckCar, 0, 0.9, 0.78, 3.0, 0.45, 0.08, 0xe86448);

  const outpost = cluster(g, 28.0, 13.0, -0.2, 1.0);
  outpost.position.y = Y_YOTH;
  block(outpost, 0, 1.1, 0, 4.8, 2.2, 4.2, 0x3d2a2d);
  for (const [px, pz] of [[-2.0, 2.4], [2.0, 2.4]]) {
    drum(outpost, px, 1.6, pz, 0.32, 0.24, 3.2, 0x4c3438, 6);
    orb(outpost, px, 3.35, pz, 0.22, 0xff6b4a);
  }
  const yothGlow = new T.PointLight(0xff6b4a, 4.4, 36);
  yothGlow.position.set(27.0, Y_YOTH + 4.8, 7.5);
  g.add(yothGlow);

  // —— 4. Tier 3 最深层 (y=-10.4)：无光深渊 · 恩凯撒托古亚神庙 + 悬崖下沉黑石阶 ——
  // 沿幽嘶北崖 (z=0.2, y=-5.4) 盘旋下切至恩凯深渊 (z=-6.2, y=-10.4) 的绝壁石阶
  for (let i = 0; i < 10; i++) {
    const t = i / 9;
    const sx = 21.5 + t * 5.2;
    const sy = Y_YOTH - t * (Y_YOTH - Y_NKAI);
    const sz = -0.1 - t * 6.0;
    block(g, sx, sy - 0.16, sz, 2.2, 0.36, 0.9, 0x2a1820);
    if (i % 3 === 0) orb(g, sx - 0.85, sy + 0.35, sz, 0.14, 0xff5a3c);
  }
  const nkai = cluster(g, 34.0, -14.8, -0.12, 1.1);
  nkai.position.y = Y_NKAI;
  block(nkai, 0, 0.6, 0, 10.5, 1.2, 8.2, 0x22161a);
  block(nkai, 0, 1.7, -0.5, 7.2, 1.4, 5.4, 0x2d1b20);
  block(nkai, 0, 2.6, -0.8, 4.2, 1.8, 3.2, 0x1a1014);
  orb(nkai, 0, 3.9, -0.8, 0.65, 0xff5a3c); // 恩凯祭坛红光核心
  for (const ox of [-4.2, 4.2]) {
    drum(nkai, ox, 2.0, 2.4, 0.48, 0.26, 4.0, 0x382026, 6);
    orb(nkai, ox, 4.2, 2.4, 0.25, 0xff6e4a);
  }
  const nkaiGlow = new T.PointLight(0xff8462, 8.0, 38);
  nkaiGlow.position.set(33.5, Y_NKAI + 5.6, -8.5);
  g.add(nkaiGlow);

  // 四周洞窟岩壁石笋 & 蓝/红荧光晶簇（全部自动贴合各自深度的真实地层高度）
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const x = Math.cos(a) * (41 + (rand() - 0.5) * 5.5);
    const z = Math.sin(a) * (27 + (rand() - 0.5) * 4.5);
    const base = depthsY(x, z);
    const h = 3.0 + rand() * 5.8;
    const isEast = x > 16.5;
    drum(g, x, base + h / 2, z, 1.5 + rand() * 1.1, 0.45 + rand() * 0.5, h, isEast ? 0x2d1a1e : (x < -23.5 ? 0x3f3c36 : 0x1e2833), 6);
  }
  for (const [cx, cz, col] of [
    [-27, -10, 0x4de2d4], [-26, 12, 0x4de2d4], [-10, -21, 0x4de2d4],
    [13, -18, 0x4de2d4],  [22, 18, 0xff6b4a],  [36, 8, 0xff6b4a],
    [24, -18, 0xff5a3c],  [41, -10, 0xff5a3c],
  ]) {
    const base = depthsY(cx, cz);
    for (let j = 0; j < 4; j++) {
      const c = drum(g, cx + (j - 1.5) * 0.5, base + 0.8 + (j % 2) * 0.45, cz + (j % 2 - 0.5) * 0.45, 0.3, 0.08, 1.6 + (j % 2) * 0.9, col, 5);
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
  // 第四/五卷复用：炎国 · 苍山镇村与群峰四级抬升地形（108×84，自南向北逐级攀升）
  // Tier 0 谷底平坝 (y=0.0, z>=23): 苍山镇（汽车站、小镇主街、镇小学、卫生院）
  // Tier 1 河谷缓台 (y=1.6, 8<=z<23): 苍山村（大伯家河边农院、麦田、村口牌坊、木桥）
  // Tier 2 半山陡坡 (y=3.2..4.6, -6.5<=z<8): 上山古道与倾斜泥石流冲沟
  // Tier 3 巍峨高崖 (y=7.4, z<-6.5): 悬崖古墓洞口、高崖飞瀑幽潭、东崖苍山古观与夜星亭
  const g = new T.Group();
  const rand = mulberry32(5051926);
  const Y_TOWN    = 0.0;
  const Y_VILLAGE = 1.6;
  const Y_MID_LOW = 3.2;
  const Y_SLOPE   = 4.6;
  const Y_CLIFF   = 7.4;

  const mountainY = (x, z) => {
    if (z >= 23.0) return Y_TOWN;
    if (z >= 8.0)  return Y_VILLAGE;
    if (z >= 1.5)  return Y_MID_LOW;
    if (z >= -6.5) return Y_SLOPE;
    return Y_CLIFF;
  };

  // 基础谷底大地板
  slab(g, 108, 84, 0x4b6442);

  // —— 四级逐层抬升山地台地与天然断崖岩壁 ——
  // Tier 1: 苍山村河谷缓台 (z: 8..23, y=1.6)
  block(g, 0, Y_VILLAGE / 2, 15.5, 108, Y_VILLAGE, 15.0, 0x48603f);
  block(g, 0, Y_VILLAGE - 0.14, 23.08, 108, 0.28, 0.36, 0x5c684c); // 村镇坡坎
  // Tier 2a: 山脚第一级坡台 (z: 1.5..8, y=3.2)
  block(g, 0, Y_MID_LOW / 2, 4.75, 108, Y_MID_LOW, 6.5, 0x405838);
  block(g, 0, Y_MID_LOW - 0.65, 8.08, 108, 1.30, 0.36, 0x52584c); // 坡坎岩壁
  // Tier 2b: 半山泥石流坡台 (z: -6.5..1.5, y=4.6)
  block(g, 0, Y_SLOPE / 2, -2.5, 108, Y_SLOPE, 8.0, 0x3b5235);
  block(g, 0, Y_SLOPE - 0.72, 1.58, 108, 1.44, 0.36, 0x545950);
  // Tier 3: 悬崖古墓与东崖古观高崖平台 (z: -42..-6.5, y=7.4)
  block(g, 0, Y_CLIFF / 2, -24.25, 108, Y_CLIFF, 35.5, 0x344930);
  block(g, 0, Y_CLIFF - 1.42, -6.42, 108, 2.84, 0.56, 0x525752); // 裸露峭壁悬崖岩面！
  // 悬崖立面参差岩柱（强化陡崖层次）
  for (let rx = -46; rx <= 46; rx += 9.5) {
    if (Math.abs(rx + 22.5) < 4.5 || Math.abs(rx + 4.5) < 4.5) continue;
    drum(g, rx + (rand() - 0.5) * 2.0, Y_SLOPE + 1.4, -6.2, 1.8, 1.3, 3.0, 0x4f554f, 6);
  }

  // —— 1. 北部巍峨苍山主峰群（坐落在 y=7.4 高崖之上直入云雾） ——
  for (const [mx, mz, rx, h, rz, col] of [
    [-38, -28, 22.0, 13.8, 16.5, 0x2f4630],
    [-14, -31, 25.0, 16.8, 18.0, 0x293f2a],
    [ 12, -30, 24.0, 15.2, 17.0, 0x2d432e],
    [ 37, -27, 21.0, 12.6, 15.5, 0x334b33],
    [-12, -23, 14.5, 8.6, 10.5, 0x495348],
    [ 24, -18, 12.5, 6.2,  9.5, 0x3b5338],
  ]) {
    const pk = hillMound(g, mx, mz, rx, h, rz, col);
    pk.position.y += Y_CLIFF;
  }
  // 东西翼群峰合抱成天然屏障
  for (const [mx, mz, rx, h, rz, col] of [
    [-43, -4, 15.5, 8.8, 16.0, 0x395238],
    [ 43, -2, 16.0, 9.2, 16.5, 0x385037],
    [-42, 16, 13.0, 5.2, 12.0, 0x415c3d],
    [ 42, 18, 13.5, 5.6, 12.5, 0x3f593b],
  ]) {
    const pk = hillMound(g, mx, mz, rx, h, rz, col);
    pk.position.y += mountainY(mx, mz);
  }
  const mistMat = new T.MeshBasicMaterial({
    color: 0xd8e5e8, transparent: true, opacity: 0.32, depthWrite: false,
  });
  for (const [cx, cy, cz, sx, sz] of [
    [-26, 16.2, -23, 4.4, 1.5],
    [ -8, 17.8, -24, 5.2, 1.6],
    [ 16, 16.6, -22, 4.8, 1.5],
    [ 34, 15.0, -20, 3.6, 1.3],
  ]) {
    const mist = new T.Mesh(new T.SphereGeometry(2.5, 14, 10), mistMat);
    mist.position.set(cx, cy, cz);
    mist.scale.set(sx, 0.28, sz);
    g.add(mist);
  }

  // —— 2. 高崖飞瀑、山腰幽潭与逐级跌落的苍山河 ——
  block(g, -22.5, Y_CLIFF + 5.6, -21.5, 3.2, 10.6, 1.0, 0x9cdce8); // 顶峰飞瀑
  drum(g, -22.5, Y_CLIFF + 0.10, -16.2, 5.2, 5.6, 0.18, 0x266f7a, 16); // 高崖深潭
  // 分级跌水河道：每层水面贴合当前台地高度，台地交界处化作白色叠水急流！
  const riverSegs = [
    [-22.5, Y_CLIFF,   -16.2, -22.5, Y_CLIFF,   -6.6, 4.6, 0x2b7986],
    [-22.5, Y_CLIFF,    -6.6, -22.5, Y_SLOPE,   -6.0, 4.4, 0x9cdce8], // 悬崖叠瀑
    [-22.5, Y_SLOPE,    -6.0, -22.0, Y_SLOPE,    1.4, 4.8, 0x2b7986],
    [-22.0, Y_SLOPE,     1.4, -21.6, Y_MID_LOW,  2.1, 4.6, 0x8fd2e0], // 中坡跌水
    [-21.6, Y_MID_LOW,   2.1, -19.2, Y_MID_LOW,  7.9, 5.0, 0x2b7986],
    [-19.2, Y_MID_LOW,   7.9, -18.5, Y_VILLAGE,  8.6, 4.8, 0x8fd2e0], // 村北急滩
    [-18.5, Y_VILLAGE,   8.6, -15.2, Y_VILLAGE, 15.0, 5.2, 0x2b7986],
    [-15.2, Y_VILLAGE,  15.0, -12.2, Y_VILLAGE, 22.8, 5.4, 0x2b7986],
    [-12.2, Y_VILLAGE,  22.8, -11.6, Y_TOWN,    23.6, 5.2, 0x8fd2e0], // 村镇叠水
    [-11.6, Y_TOWN,     23.6, -10.4, Y_TOWN,    31.0, 5.6, 0x2b7986],
    [-10.4, Y_TOWN,     31.0,  -9.2, Y_TOWN,    41.5, 5.8, 0x2b7986],
  ];
  for (const [x1, y1, z1, x2, y2, z2, rw, col] of riverSegs) {
    slopedStrip(g, x1, y1 + 0.08, z1, x2, y2 + 0.08, z2, rw, col, 0.16);
  }

  // —— 3. 高崖悬崖古墓洞口 (y=7.4)、保护线、残碑与倾斜泥石流冲沟 ——
  const tomb = cluster(g, -5.5, -13.5, 0, 1.15);
  tomb.position.y = Y_CLIFF;
  hillMound(tomb, 0, -2.5, 7.2, 5.6, 5.2, 0x4b514a);
  block(tomb, 0, 1.45, 0.55, 2.8, 2.7, 2.2, 0x101416);
  block(tomb, 0, 2.95, 0.72, 3.6, 0.48, 2.5, 0x616760);
  block(tomb, -2.2, 0.95, 2.2, 0.78, 1.85, 0.30, 0x82847e);
  block(tomb, -2.2, 1.05, 2.38, 0.46, 0.95, 0.05, 0x8f4c42);
  const fallenStatue = block(tomb, 2.6, 0.42, 2.4, 1.9, 0.68, 0.78, 0x6e756d);
  fallenStatue.rotation.set(0.12, 0.38, 0.25);
  for (const [px, pz] of [[-3.4, 3.6], [0.0, 4.0], [3.5, 3.5]]) {
    drum(tomb, px, 0.55, pz, 0.06, 0.06, 1.1, 0xd8a832, 6);
  }
  block(tomb, -1.7, 0.88, 3.8, 3.4, 0.06, 0.06, 0xe8c448);
  block(tomb,  1.75, 0.88, 3.75, 3.5, 0.06, 0.06, 0xe8c448);

  // 倾斜下泻的泥石流冲沟（紧贴各层坡面与断崖，避免穿插悬浮）
  slopedStrip(g, -4.6, Y_CLIFF + 0.10, -7.2, -3.6, Y_SLOPE + 0.12, -4.6, 4.6, 0x6c5a44, 0.22);
  slopedStrip(g, -3.6, Y_SLOPE + 0.10, -4.6, -2.4, Y_SLOPE + 0.10,  1.2, 4.4, 0x6c5a44, 0.14);
  slopedStrip(g, -2.4, Y_SLOPE + 0.10,  1.2, -1.6, Y_MID_LOW + 0.10, 2.8, 4.2, 0x6c5a44, 0.20);
  slopedStrip(g, -1.6, Y_MID_LOW + 0.10, 2.8, 0.2, Y_MID_LOW + 0.10, 7.6, 4.0, 0x6c5a44, 0.14);
  slopedStrip(g,  0.2, Y_MID_LOW + 0.10, 7.6, 0.8, Y_VILLAGE + 0.10, 9.2, 3.8, 0x6c5a44, 0.18);
  const boulders = [
    [-8.6, -7.2, 1.4], [-2.8, -5.8, 1.8], [-5.2, -2.4, 1.2],
    [-1.2, -1.2, 2.0], [ 0.6,  1.8, 1.6], [-2.6,  3.4, 1.2],
    [ 1.4,  5.0, 1.4], [-9.2, -9.8, 1.1],
  ];
  for (const [bx, bz, br] of boulders) {
    const by = mountainY(bx, bz);
    const rock = orb(g, bx, by + br * 0.42, bz, br, 0x6f726c);
    rock.scale.set(1.15, 0.72, 0.96);
  }
  for (const [lx, lz, ry] of [[-1.6, -4.2, 0.65], [-3.6, 1.6, -0.52], [0.8, 3.4, 0.88]]) {
    const ly = mountainY(lx, lz);
    const log = drum(g, lx, ly + 0.32, lz, 0.20, 0.14, 3.8, beam, 6);
    log.rotation.set(0, ry, Math.PI / 2 - 0.14);
  }

  // —— 4. 东崖苍山古观 (y=7.4) 与凌空岩台八角夜星亭 (y=6.2) ——
  const hall = cluster(g, 24.0, -13.0, 0, 1.15);
  hall.position.y = Y_CLIFF;
  block(hall, 0, 0.35, 0, 10.6, 0.7, 7.2, 0x8a8275);
  block(hall, 0, 1.75, -0.6, 7.6, 2.1, 4.6, 0xd8cbb2);
  for (const px of [-3.2, -1.0, 1.0, 3.2]) drum(hall, px, 1.7, 1.8, 0.15, 0.14, 2.1, 0x9e3428, 8);
  block(hall, 0, 3.05, -0.4, 9.2, 0.44, 5.8, 0x2a3338);
  block(hall, 0, 3.62, -0.4, 6.4, 0.54, 3.8, 0x242c30);
  drum(hall, 0, 0.92, 2.6, 0.4, 0.52, 0.62, brass, 8);
  // 东崖八角夜星亭：坐落在突出山岩台座上 (y = 6.2)
  drum(g, 35.5, Y_SLOPE + 0.8, -5.0, 3.8, 3.1, 1.65, 0x525750, 8);
  const pav = cluster(g, 35.5, -5.0, 0, 1.05);
  pav.position.y = Y_SLOPE + 1.6;
  drum(pav, 0, 0.24, 0, 2.4, 2.1, 0.48, 0x8a8275, 8);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    drum(pav, Math.cos(a) * 1.5, 1.25, Math.sin(a) * 1.5, 0.11, 0.10, 1.85, 0x9e3428, 6);
  }
  drum(pav, 0, 2.55, 0, 2.6, 0.24, 1.15, 0x2a3338, 8);
  orb(pav, 0, 1.85, 0, 0.20, 0xdcf0ff);

  // —— 5. 逐级攀升的镇道、村道、盘山古道与两座过河桥 ——
  slopedStrip(g, -2.0, Y_TOWN + 0.08, 37.5, -2.0, Y_TOWN + 0.08, 23.6, 3.0, 0x767b7c, 0.12); // 镇上水泥路
  slopedStrip(g, -2.0, Y_TOWN + 0.08, 23.8, -1.2, Y_VILLAGE + 0.08, 21.8, 2.6, 0x8e8678, 0.18); // 镇→村爬坡道
  slopedStrip(g, -1.2, Y_VILLAGE + 0.08, 22.0, 2.5, Y_VILLAGE + 0.08, 10.5, 2.2, 0x9e9584, 0.12); // 进村土石路
  slopedStrip(g, -28.0, Y_VILLAGE + 0.08, 14.5, 30.0, Y_VILLAGE + 0.08, 14.5, 1.9, 0x9a9080, 0.12); // 苍山村东西村道
  slopedStrip(g, -30.0, Y_TOWN + 0.08, 30.0, 32.0, Y_TOWN + 0.08, 30.0, 2.8, 0x767b7c, 0.12); // 苍山镇主街
  // 村口牌坊 → 半山陡坡 → 悬崖古墓 & 东崖古观（全部贴地延伸至崖脚，再沿悬崖凿石阶攀升）
  slopedStrip(g, 2.5, Y_VILLAGE + 0.08, 9.2, 2.5, Y_MID_LOW + 0.10, 6.8, 1.8, 0x8f826b, 0.20);
  slopedStrip(g, 2.5, Y_MID_LOW + 0.08, 6.8, 2.5, Y_MID_LOW + 0.08, 2.4, 1.7, 0x8f826b, 0.12);
  slopedStrip(g, 2.5, Y_MID_LOW + 0.08, 2.4, 2.5, Y_SLOPE + 0.10, 0.5, 1.7, 0x8f826b, 0.20);
  // 通往悬崖古墓的半山贴地路径 + 攀崖石阶
  slopedStrip(g, 2.5, Y_SLOPE + 0.08, 0.5, -2.5, Y_SLOPE + 0.08, -5.2, 1.5, 0x867860, 0.12);
  slopedStrip(g, -2.5, Y_SLOPE + 0.08, -5.2, -4.5, Y_CLIFF + 0.10, -7.8, 1.6, 0x8a8274, 0.24);
  // 通往东崖古观的半山贴地石道 + 攀崖石阶
  slopedStrip(g, 2.5, Y_SLOPE + 0.08, 0.5, 19.5, Y_SLOPE + 0.08, -5.2, 1.5, 0x948b7c, 0.12);
  slopedStrip(g, 19.5, Y_SLOPE + 0.08, -5.2, 21.5, Y_CLIFF + 0.10, -8.2, 1.6, 0x9b9282, 0.24);
  // 两座过河桥（村西木桥位于 y=1.6 河谷层，镇西公路桥位于 y=0.0 谷底层）
  block(g, -15.4, Y_VILLAGE + 0.34, 14.5, 7.6, 0.30, 2.7, 0x8c5636);
  block(g, -10.6, Y_TOWN + 0.34, 30.0, 8.2, 0.30, 3.2, 0x8a9094);

  // —— 6. Tier 1 苍山村 (y=1.6)：大伯家河边农院、成片农田与村口牌坊 ——
  const uncleHome = cluster(g, -5.2, 16.5, 0, 1.0);
  uncleHome.position.y = Y_VILLAGE;
  block(uncleHome, 0, 0.08, 0, 9.6, 0.14, 7.2, 0x9b9282);
  block(uncleHome, 0, 1.6, -1.6, 6.4, 3.0, 4.0, 0xe2dcd0);
  block(uncleHome, 0, 3.25, -1.6, 7.0, 0.42, 4.6, 0x353e44);
  block(uncleHome, -3.5, 1.15, 0.6, 2.2, 2.1, 2.8, 0xd8d0c2);
  block(uncleHome, -3.5, 2.35, 0.6, 2.5, 0.30, 3.1, 0x3c454a);
  for (const wx of [-1.6, 1.6]) block(uncleHome, wx, 1.5, 0.44, 0.95, 0.95, 0.08, 0xffcc78);
  block(uncleHome, -4.6, 0.55, 0.8, 0.24, 1.1, 5.8, 0xcac2b4);
  block(uncleHome,  4.6, 0.55, 0.8, 0.24, 1.1, 5.8, 0xcac2b4);
  block(uncleHome, -2.6, 0.55, 3.5, 3.8, 1.1, 0.24, 0xcac2b4);
  block(uncleHome,  2.6, 0.55, 3.5, 3.8, 1.1, 0.24, 0xcac2b4);

  const fieldColors = [0x4c7c3e, 0x5c8c44, 0x3f6f36, 0x628f4a];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const fx = 5.0 + col * 3.8;
      const fz = 11.2 + row * 2.9;
      block(g, fx, Y_VILLAGE + 0.09, fz, 3.3, 0.14, 2.3, fieldColors[(row + col) % fieldColors.length]);
    }
  }
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      block(g, -30.5 + col * 3.9, Y_VILLAGE + 0.09, 17.5 + row * 2.8, 3.4, 0.14, 2.3, fieldColors[(row * 2 + col) % fieldColors.length]);
    }
  }

  const arch = cluster(g, 2.2, 8.8, 0, 1.05);
  arch.position.y = Y_VILLAGE;
  for (const px of [-1.8, 1.8]) drum(arch, px, 1.4, 0, 0.16, 0.14, 2.8, 0x9e3428, 8);
  block(arch, 0, 2.7, 0, 4.4, 0.36, 0.55, 0x9e3428);
  block(arch, 0, 3.08, 0, 5.2, 0.28, 1.1, 0x2b3438);
  orb(arch, -1.5, 2.08, 0.38, 0.16, 0xffbe6b);
  orb(arch,  1.5, 2.08, 0.38, 0.16, 0xffbe6b);

  const villageHouses = [
    [-25.5, 11.5, 4.8, 2.6, 3.6], [-19.8, 10.6, 4.4, 2.4, 3.4], [-25.0, 21.5, 5.0, 2.5, 3.5],
    [ -5.8,  9.8, 4.6, 2.6, 3.4], [ 11.5, 18.8, 4.8, 2.6, 3.6], [ 21.5, 12.0, 5.2, 2.7, 3.8],
    [ 27.6, 12.2, 4.6, 2.5, 3.5], [ 22.8, 19.2, 5.0, 2.6, 3.6], [ 29.2, 19.0, 4.4, 2.4, 3.4],
    [ 15.8, 10.2, 4.2, 2.4, 3.2],
  ];
  for (const [hx, hz, hw, hh, hd] of villageHouses) {
    block(g, hx, Y_VILLAGE + hh / 2, hz, hw, hh, hd, 0xddd6c9);
    block(g, hx, Y_VILLAGE + hh + 0.18, hz, hw + 0.45, 0.34, hd + 0.45, 0x3b444a);
    block(g, hx, Y_VILLAGE + hh * 0.52, hz + hd / 2 + 0.05, 0.85, 0.85, 0.08, 0xf2c672);
  }

  // —— 7. Tier 0 南部苍山镇 (y=0.0)：汽车站、小镇主街、镇卫生院与镇中心小学 ——
  const bus = cluster(g, -22.5, 29.8, 0, 1.0);
  block(bus, 0, 0.1, 0, 11.8, 0.16, 7.6, 0x8f9290);
  block(bus, 0, 1.75, -1.8, 9.2, 3.2, 3.6, 0xc8ccd0);
  block(bus, 0, 3.55, -1.8, 9.8, 0.42, 4.2, 0x3a5264);
  block(bus, 0, 2.1, 0.75, 8.2, 0.22, 1.9, 0x4b6376);
  for (const bx of [-2.4, 1.8]) {
    block(bus, bx, 0.9, 2.4, 3.0, 1.35, 1.35, bx < 0 ? 0xd9a846 : 0x4d7e8a);
  }

  const townBlocks = [
    [-2.0, 26.2, 5.2, 3.4, 3.6, 0xcbc6bc], [ 4.2, 26.2, 4.8, 3.8, 3.6, 0xc2b8a8],
    [10.2, 26.2, 5.0, 3.2, 3.6, 0xd0c9bc], [-3.2, 34.4, 5.4, 3.6, 3.8, 0xbec2c4],
    [ 3.6, 34.4, 4.6, 3.2, 3.6, 0xc8c0b4], [10.0, 34.4, 5.2, 4.0, 3.8, 0xd2cbc0],
    [-19.5, 36.2, 6.2, 3.6, 3.6, 0xd0d4d6],
    [-28.5, 34.5, 5.0, 3.0, 3.6, 0xc8c2b8],
  ];
  for (const [tx, tz, tw, th, td, tcol] of townBlocks) {
    block(g, tx, th / 2, tz, tw, th, td, tcol);
    block(g, tx, th + 0.18, tz, tw + 0.35, 0.36, td + 0.35, 0x3b444c);
    for (const wx of [-tw * 0.28, tw * 0.28]) {
      block(g, tx + wx, th * 0.56, tz + td / 2 + 0.05, 0.85, 0.9, 0.08, 0xffd284);
    }
  }
  block(g, -19.5, 3.9, 36.2, 1.3, 0.2, 0.36, 0xb83c32);
  block(g, -19.5, 3.9, 36.2, 0.36, 0.2, 1.3, 0xb83c32);

  const school = cluster(g, 24.0, 31.0, 0, 1.0);
  block(school, 0, 0.08, 2.0, 13.5, 0.12, 8.2, 0xb6a484);
  block(school, 0, 2.1, -2.2, 11.4, 3.8, 3.4, 0xdbd3c2);
  block(school, 0, 4.18, -2.2, 12.0, 0.38, 3.9, 0x4b5c68);
  block(school, -5.0, 1.5, 1.4, 2.8, 2.8, 4.8, 0xd4ccbc);
  drum(school, 0, 2.4, 0.6, 0.05, 0.05, 4.6, 0xdce0e4, 6);
  block(school, 0.55, 4.2, 0.6, 1.05, 0.65, 0.05, 0xc23832);

  // —— 8. 西麓翠竹林、古碑与全山随地形落位的苍松/樟树 ——
  for (let i = 0; i < 16; i++) {
    const bx = -36 + rand() * 11;
    const bz = -4 + rand() * 14;
    const by = mountainY(bx, bz);
    drum(g, bx, by + 1.8, bz, 0.11, 0.08, 3.6, 0x4b7840, 6);
  }
  block(g, -30.0, mountainY(-30.0, 7.6) + 0.9, 7.6, 0.72, 1.8, 0.28, 0x7c8280);

  for (let i = 0; i < 145; i++) {
    const x = (rand() - 0.5) * 98;
    const z = (rand() - 0.5) * 76;
    if (z > 22.5) continue;
    if (z > 8.2 && z < 23 && x > -34 && x < 34) continue;
    if (Math.hypot(x + 5.5, z + 13.5) < 7.8) continue;
    if (Math.hypot(x - 24.0, z + 13.0) < 9.0) continue;
    if (Math.hypot(x - 35.5, z + 5.0) < 5.2) continue;
    if (Math.hypot(x + 22.5, z + 16.2) < 6.5) continue;
    if (Math.abs(x + 20) < 4.5 && z > -16 && z < 10) continue;
    if (Math.abs(x + 2.5) < 3.6 && z > -10 && z < 10) continue;
    treeAt(g, x, mountainY(x, z), z, 0.92 + rand() * 1.05, rand() < 0.16);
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
  // 第四卷重头戏：阿卡姆北郊 · 草甸山（68×52，山脚溪谷 y=0 → 阶梯草坡 → 山顶白石祭坛高台 y=3.8）
  const g = new T.Group();
  const rand = mulberry32(4042026);
  const Y_HILL = 3.8;
  slab(g, 68, 52, 0x2a362c);

  // 逐级抬升的草甸山丘台地（山脚溪谷在南侧 z>=10，山顶草甸高台位于北中段 y=3.8）
  block(g, 0, 0.65, -7.8, 66, 1.30, 35.6, 0x2e3b31);  // 第一阶山脚缓坡 (z <= 10.0, top y=1.3)
  block(g, 0, 1.95, -9.0, 56, 1.30, 33.0, 0x334136);  // 第二阶山腰草坡 (z <= 7.5,  top y=2.6)
  block(g, 0, 3.20, -9.6, 44, 1.20, 30.8, 0x38473a);  // 山顶草甸高台   (z <= 5.8,  top y=3.8)
  // 山坡草坎边缘岩石点缀
  for (const [rx, ry, rz] of [[-18, 2.6, 7.6], [-9, 1.3, 10.1], [10, 1.3, 10.1], [17, 2.6, 7.6], [-13, 3.8, 5.9], [14, 3.8, 5.9]]) {
    orb(g, rx, ry + 0.25, rz, 0.95, 0x626b62).scale.set(1.4, 0.65, 1.0);
  }

  const meadowY = (x, z) => {
    if (z <= 5.8 && Math.abs(x) <= 22) return Y_HILL;
    if (z <= 7.5 && Math.abs(x) <= 28) return 2.6;
    if (z <= 10.0 && Math.abs(x) <= 33) return 1.3;
    return 0.0;
  };

  // 合围谷地的黑色山峦（随山体底座一起抬升，仍巍峨环抱草甸山顶）
  for (const [mx, mz, rx, h, rz, col] of [
    [-25, -18, 14.0, 8.0, 10.5, 0x1e2220],
    [  0, -21, 16.5, 7.6,  9.2, 0x212624],
    [ 24, -17, 14.5, 8.4, 10.8, 0x1c201e],
    [-28,   2, 11.5, 5.0,  9.0, 0x242c26],
    [ 28,   2, 11.2, 4.8,  8.8, 0x242c26],
  ]) {
    const m = hillMound(g, mx, mz, rx, h, rz, col);
    m.position.y += meadowY(mx, mz);
  }

  // 山脚低地溪谷与白石带 (z = 12.2, y = 0.0)
  block(g, 0, 0.05, 12.2, 64, 0.08, 3.6, 0x2a5a66);
  for (let i = 0; i < 20; i++) {
    const sx = -24 + i * 2.5 + (rand() - 0.5) * 0.6;
    const sz = 12.2 + (rand() - 0.5) * 2.4;
    const w = 0.65 + rand() * 0.7;
    const h = 0.45 + rand() * 1.1;
    block(g, sx, h / 2, sz, w, h, w * 0.85, 0xd8dfd8).rotation.y = rand() * Math.PI;
  }

  // 谷底石桥、爬坡上山土径与山顶引道 (y=0 -> y=3.8)
  roadStrip(g, 0, 24, 0, 10.2, 2.8, 0x625a48);
  block(g, 0, 0.25, 12.2, 3.8, 0.34, 4.6, 0x706c64); // 溪谷石桥
  slopedStrip(g, 0, 0.14, 10.2, 0, Y_HILL + 0.08, 5.6, 3.0, 0x6e644e, 0.24); // 登山斜坡土径
  for (let s = 0; s < 7; s++) {
    const t = s / 6;
    block(g, 0, 0.30 + t * (Y_HILL - 0.25), 9.9 - t * 4.2, 3.1, 0.16, 0.46, 0x7e7664); // 登山石阶踏步
  }
  block(g, 0, Y_HILL + 0.05, 2.2, 2.8, 0.09, 6.8, 0x625a48); // 山顶引道

  const festiveStart = g.children.length;
  // 谷底临时停车坪与撤离防线 (y = 0.0)
  block(g, -12.5, 0.06, 18.8, 13.0, 0.08, 7.2, 0x45433b);
  for (const [cx, cz, col, ang] of [[-15.2, 18.0, 0x4a6268, 0.15], [-10.8, 17.6, 0x6e443b, -0.08], [-13.0, 20.6, 0x5c5b52, 0.05]]) {
    const car = cluster(g, cx, cz, ang, 1.0);
    block(car, 0, 0.52, 0, 1.7, 0.62, 3.2, col);
    block(car, 0, 1.02, -0.1, 1.5, 0.56, 1.8, 0x35383c);
  }
  for (const fx of [-6.0, -3.5, 3.5, 6.0]) block(g, fx, 0.55, 15.2, 1.8, 0.18, 0.18, 0x8a7048);
  const drone = cluster(g, -5.8, 12.8, 0.4, 1.0);
  drone.position.y = 5.4;
  block(drone, 0, 0, 0, 0.72, 0.18, 0.72, 0x3b4448);
  orb(drone, 0, -0.18, 0, 0.16, 0xd8ecff);

  // 山顶草甸高台 (y = 3.8)：白石核心区 + 临时五朔节广场木地板 + 炽光灯铁架圆环
  const summit = cluster(g, 0, 0, 0, 1.0);
  summit.position.y = Y_HILL;
  drum(summit, 0, 0.14, -3.2, 8.6, 8.2, 0.28, 0x5c4f3a, 16);
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * Math.PI * 2;
    const lx = Math.cos(a) * 8.2;
    const lz = -3.2 + Math.sin(a) * 8.2;
    drum(summit, lx, 1.8, lz, 0.08, 0.07, 3.6, 0x363b3e, 6);
    orb(summit, lx, 3.65, lz, 0.22, 0xfff0c8);
    const px = Math.cos(a) * 5.6;
    const pz = -3.2 + Math.sin(a) * 5.6;
    block(summit, px, 1.35, pz, 0.92, 2.7, 0.72, 0xd4dcd4).rotation.y = -a;
  }
  const whiteStone = block(g, 0, Y_HILL + 0.65, -3.2, 2.6, 0.95, 1.8, 0xd4dad2);
  const redSign = new T.Mesh(
    new T.TorusGeometry(3.6, 0.065, 6, 32),
    new T.MeshStandardMaterial({ color: 0xe05872, emissive: 0x5c1828, roughness: 0.35 }),
  );
  redSign.rotation.x = Math.PI / 2;
  redSign.position.set(0, 0.32, -3.2);
  summit.add(redSign);
  orb(summit, 0, 1.55, -3.2, 0.44, 0xc880f0);

  // 山顶东侧巨型五朔节杉木篝火 (y = 3.8)
  const fire = cluster(summit, 11.4, -0.4, 0, 1.1);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const log = drum(fire, Math.cos(a) * 0.95, 1.35, Math.sin(a) * 0.95, 0.16, 0.11, 3.0, 0x4e3522, 6);
    log.rotation.z = Math.cos(a) * 0.42;
    log.rotation.x = -Math.sin(a) * 0.42;
  }
  drum(fire, 0, 1.9, 0, 1.15, 0.22, 3.2, 0xff6b2e, 10);
  drum(fire, 0, 2.8, 0, 0.65, 0.10, 2.4, 0xffd270, 8);

  const domeRing = new T.Mesh(
    new T.TorusGeometry(15.2, 0.11, 6, 48),
    new T.MeshStandardMaterial({ color: 0x72e0d4, emissive: 0x1c5c58, transparent: true, opacity: 0.55 }),
  );
  domeRing.rotation.x = Math.PI / 2;
  domeRing.position.set(0.8, Y_HILL + 0.32, -2.6);
  g.add(domeRing);

  g.userData.festivalProps = g.children.slice(festiveStart).filter(node => node !== whiteStone);

  // 山坡与谷地密林（全部按真实草坡高度落位）
  for (let i = 0; i < 68; i++) {
    const x = (rand() - 0.5) * 60;
    const z = (rand() - 0.5) * 44;
    if (Math.hypot(x, z + 3.2) < 10.6) continue;
    if (Math.hypot(x - 11.4, z + 0.4) < 4.5) continue;
    if (Math.hypot(x + 12.5, z - 18.8) < 8.5) continue;
    if (Math.abs(z - 12.2) < 2.8) continue;
    if (Math.abs(x) < 2.8 && z > -2) continue;
    treeAt(g, x, meadowY(x, z), z, 0.85 + rand() * 0.78, false);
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

  // 北侧苍山阶梯山坡、半山石台、逐级攀升石阶与夜星亭（1925 与女孩立约处）
  block(g, 2.0, 1.3, -10.8, 34.0, 2.6, 8.0, 0x2b362f);  // 半山第一级草岩坡台 (top y=2.6)
  block(g, 2.0, 3.9, -15.6, 26.0, 2.6, 7.6, 0x26312a);  // 山顶夜星亭高台底座 (top y=5.2)
  hillMound(g, -14.5, -14.5, 13.5, 7.4, 9.2, 0x26312a);
  hillMound(g,  15.5, -14.0, 13.0, 6.8, 8.8, 0x232d28);
  hillMound(g,   2.0, -18.2, 14.5, 6.2, 6.8, 0x2b362f);
  // 第一段上山石阶（邵府后园 y=0.1 -> 半山石台 y=2.6）
  slopedStrip(g, 2.0, 0.14, -4.6, 2.0, 2.66, -7.2, 2.1, 0x80847e, 0.24);
  for (let s = 0; s < 6; s++) {
    const t = s / 5;
    block(g, 2.0, 0.30 + t * 2.25, -4.8 - t * 2.2, 2.2, 0.16, 0.42, 0x929690);
  }
  // 半山石台休憩平台与石灯笼 (y=2.6)
  block(g, 2.0, 2.68, -8.8, 4.4, 0.24, 3.2, 0x767a74);
  drum(g, 0.2, 3.35, -8.8, 0.16, 0.14, 1.1, 0x626660, 6);
  orb(g, 0.2, 4.02, -8.8, 0.20, 0xffd088);
  // 第二段攀崖石阶（半山石台 y=2.6 -> 山顶夜星亭 y=5.2）
  slopedStrip(g, 2.0, 2.72, -10.2, 2.0, 5.26, -12.4, 2.0, 0x80847e, 0.24);
  for (let s = 0; s < 6; s++) {
    const t = s / 5;
    block(g, 2.0, 2.86 + t * 2.30, -10.4 - t * 1.9, 2.1, 0.16, 0.38, 0x929690);
  }
  // 山顶八角夜星亭 (y=5.2)
  drum(g, 2.0, 5.4, -14.4, 2.9, 2.6, 0.45, 0x646864, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    drum(g, 2.0 + Math.cos(a) * 2.0, 6.7, -14.4 + Math.sin(a) * 2.0, 0.15, 0.14, 2.3, 0x7c342b, 6);
  }
  drum(g, 2.0, 8.1, -14.4, 3.1, 0.18, 1.25, 0x263036, 6);
  orb(g, 2.0, 7.1, -14.4, 0.30, 0xd8ecff);

  // 苍山古松与翠竹（山坡上的古松自动贴合北山阶梯坡度落位）
  const yanY = (x, z) => {
    if (z < -11.8 && Math.abs(x - 2.0) < 13) return 5.2;
    if (z < -6.8 && Math.abs(x - 2.0) < 17) return 2.6;
    return 0.0;
  };
  for (let i = 0; i < 54; i++) {
    const x = (rand() - 0.5) * 56;
    const z = (rand() - 0.5) * 40;
    if (x > -10 && x < 14 && z > -6 && z < 13.5) continue;
    if (Math.hypot(x - 2.0, z + 14.4) < 5.0) continue;
    if (Math.abs(x - 2.0) < 2.8 && z < -4.5 && z > -13) continue;
    if (Math.abs(x + 18.5) < 3.0) continue;
    if (x < -21 && z > 6) continue;
    if (x > 16 && z > 1) continue;
    treeAt(g, x, yanY(x, z), z, 0.9 + rand() * 0.72, false);
  }
  return g;
}

function buildAustralia1935() {
  // 第四卷 4.27：1935 澳大利亚大沙沙漠 · 半埋纳克特玄武岩残垣、真实下沉活板门地下地窟与西南方风吹帐篷营地
  const g = new T.Group();
  const rand = mulberry32(19350427);
  const Y_CRYPT = -3.6;
  const cryptHoles = [{ cx: 3.6, cz: -7.8, w: 7.4, d: 6.4 }];
  slabWithHoles(g, 68, 50, 0x9b6d46, cryptHoles);

  // 赤红新月形风蚀沙丘与荒漠岩脊
  hillMound(g, -22, -16, 13.0, 5.2, 9.8, 0x8a5b37);
  hillMound(g,   0, -19, 15.0, 5.8, 8.6, 0x825433);
  hillMound(g,  24, -15, 13.8, 5.6, 9.8, 0x865735);
  hillMound(g,  26,  12, 10.5, 3.8, 8.4, 0x91603a);
  hillMound(g, -28,   3,  9.2, 3.4, 7.6, 0x8d5d38);

  // 半掩在黄沙下的多边形玄武岩铺装砖石（避开地下地窟坑口）
  for (let px = -6; px <= 14; px += 2.6) {
    for (let pz = -10; pz <= 4; pz += 2.6) {
      if (px > -0.6 && px < 7.8 && pz > -11.4 && pz < -4.2) continue;
      if (rand() < 0.36) continue;
      drum(g, px + (rand() - 0.5) * 0.4, 0.05, pz + (rand() - 0.5) * 0.4, 1.05, 1.08, 0.10, 0x56544e, 6);
    }
  }

  // 倒坍的中央档案室废墟（最坚固的残存拱门、断裂高柱与黑色无窗塔基）
  const ruinColor = 0x3b3d3e;
  const sandstone = 0x8e7652;
  block(g, -3.2, 2.8, -5.2, 2.4, 6.0, 2.4, ruinColor).rotation.z = 0.14;
  block(g, -0.8, 2.1, -6.8, 2.2, 4.4, 2.0, ruinColor).rotation.z = -0.18;
  block(g,  9.8, 3.2, -5.0, 2.8, 6.6, 2.6, ruinColor).rotation.z = 0.08;
  block(g, 14.5, 1.5, -1.8, 3.8, 2.6, 2.0, ruinColor).rotation.y = 0.42;
  block(g, -2.0, 4.9, -6.0, 5.2, 0.9, 1.8, sandstone).rotation.z = -0.10;
  drum(g,  6.2, 0.65, -0.8, 0.85, 0.85, 3.4, sandstone, 8).rotation.z = Math.PI / 2 - 0.12;
  drum(g, 11.4, 0.52,  2.4, 0.72, 0.72, 2.2, ruinColor, 8).rotation.x = Math.PI / 2;
  for (const [rx, rz, a] of [[11.0, 7.6, 0.3], [14.2, 5.4, -0.5], [7.8, 8.8, 0.8]]) {
    const slabStone = block(g, rx, 0.65, rz, 2.4, 1.4, 0.6, 0x766246);
    slabStone.rotation.set(0.22, a, -0.16);
    block(g, rx, 0.7, rz + 0.25, 1.6, 0.6, 0.08, brass).rotation.set(0.22, a, -0.16);
  }

  // —— 真实向下挖开的玄武岩活板门地下地窟剖面 (y = 0 -> y = -3.6) ——
  const crypt = cluster(g, 3.6, -7.8);
  const cw = 7.4, cd = 6.4, ch = -Y_CRYPT;
  block(crypt, 0, Y_CRYPT - 0.35, 0, cw + 1.0, 0.72, cd + 1.0, 0x101318); // 地窟玄武岩底板
  // 四周沙岩→黑玄武岩地质切面挡墙
  block(crypt, 0, -ch / 2, -cd / 2 - 0.22, cw + 0.88, ch + 0.12, 0.44, 0x26292d);
  block(crypt, -cw / 2 - 0.22, -ch / 2, 0, 0.44, ch + 0.12, cd + 0.44, 0x2d2f33);
  block(crypt,  cw / 2 + 0.22, -ch / 2, 0, 0.44, ch + 0.12, cd + 0.44, 0x2d2f33);
  block(crypt, 0, -ch / 2 - 0.08, cd / 2 + 0.22, cw + 0.88, ch - 0.14, 0.44, 0x4b3b2c);
  // 坑口地表风蚀砂岩断缘与倾斜碎裂活板门
  block(crypt, 0, 0.14, -cd / 2 - 0.32, cw + 1.2, 0.30, 0.65, 0x5c5850);
  block(crypt, -1.8, 0.22, cd / 2 + 0.38, 2.4, 0.30, 1.7, 0x454749).rotation.set(0.18, 0.35, 0.22);
  block(crypt,  1.9, 0.26, cd / 2 + 0.42, 2.1, 0.28, 1.5, 0x454749).rotation.set(-0.14, -0.32, -0.18);
  // 盘旋下沉的巨型玄武岩石阶（直抵地下地窟深处）
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    block(crypt, -cw / 2 + 0.85, -t * ch, cd / 2 - 0.55 - i * 0.58, 1.45, 0.34, 0.62, 0x3b3e42);
  }
  // 地下深窟内部：苍青能量裂隙、残破伊斯石柱与向上浮现的魔力金环
  block(crypt, 0.6, Y_CRYPT + 0.08, -0.6, 3.8, 0.16, 2.4, 0x0b161c);
  orb(crypt, 0.6, Y_CRYPT + 0.55, -0.6, 0.92, 0x62e2ec).scale.set(1.4, 0.45, 1.1);
  for (const [px, pz] of [[-1.6, -2.2], [2.4, -2.2], [2.6, 1.4]]) {
    drum(crypt, px, Y_CRYPT + 1.4, pz, 0.46, 0.38, 2.8, 0x2c3035, 6);
  }
  for (let i = 0; i < 2; i++) {
    const chain = new T.Mesh(
      new T.TorusGeometry(1.25 + i * 0.36, 0.055, 6, 24),
      new T.MeshStandardMaterial({ color: 0xffe09c, emissive: 0x6a4e1c, roughness: 0.3, metalness: 0.7 }),
    );
    chain.position.set(0.6, Y_CRYPT + 2.2 + i * 0.75, -0.4);
    chain.rotation.set(0.8 + i * 0.45, i * 0.9, 0.3);
    crypt.add(chain);
  }
  const cryptLight = new T.PointLight(0x62e4f0, 5.2, 22);
  cryptLight.position.set(0.6, Y_CRYPT + 3.2, 0.2);
  crypt.add(cryptLight);

  // 叙事核心道具：金属盒子、邵杨手记与发光水晶立方体
  block(g, 0.4, 0.46, 2.4, 1.6, 0.92, 1.2, 0x5c646a);
  block(g, 0.4, 0.96, 2.4, 0.82, 0.14, 0.60, 0xe8dec2);
  block(g, 1.9, 0.40, 2.6, 0.92, 0.68, 0.72, 0x5e442c);
  block(g, 1.9, 0.92, 2.6, 0.42, 0.42, 0.42, 0x74f5f0);
  orb(g, 1.2, 1.15, 2.1, 0.26, 0xffd07a);

  // 西南方人类科考营地（4.27：恶作剧吹翻的三顶帐篷 + 货箱 + 提灯 + 科考卡车）
  const camp = cluster(g, -11.8, 6.2, 0.24, 1.0);
  for (const [tx, tz, tiltZ, yaw] of [[-4.2, -1.8, 0.28, 0.2], [0.2, -2.6, -0.34, -0.4], [-2.0, 2.4, 0.24, 0.65]]) {
    const tent = cluster(camp, tx, tz, yaw, 1.0);
    const body = drum(tent, 0, 0.95, 0, 1.85, 0.14, 1.9, 0xd8cdb4, 4);
    body.rotation.y = Math.PI / 4;
    tent.rotation.z = tiltZ;
  }
  const truck = cluster(camp, 4.8, 2.0, -0.65, 1.0);
  block(truck, 0, 0.68, 0, 1.8, 0.75, 3.8, 0x4b5848);
  block(truck, 0, 1.32, 0.9, 1.72, 0.85, 1.45, 0x3b4639);
  block(truck, 0, 1.34, -0.8, 1.75, 0.9, 2.1, 0xcabfa6);
  for (const wx of [-0.95, 0.95]) {
    for (const wz of [-1.2, 1.2]) {
      drum(truck, wx, 0.36, wz, 0.36, 0.36, 0.22, ink, 12).rotation.z = Math.PI / 2;
    }
  }
  block(camp, 2.4, 0.38, -0.8, 1.4, 0.76, 1.0, 0x6b4e34);
  block(camp, 2.4, 0.80, -0.8, 0.9, 0.06, 0.65, 0xe8ddc2);
  drum(camp, -5.8, 1.1, 1.4, 0.05, 0.06, 2.2, ink, 6);
  orb(camp, -5.8, 2.25, 1.4, 0.20, 0xffc668);
  drum(camp, 4.0, 1.1, -1.6, 0.05, 0.06, 2.2, ink, 6);
  orb(camp, 4.0, 2.25, -1.6, 0.20, 0xffc668);
  for (let t = 0; t < 5; t++) {
    block(g, -6.5 + t * 1.65, 0.04, 4.8 - t * 0.62, 0.85, 0.03, 0.3, 0x6e4a2e).rotation.y = 0.36;
  }

  for (let i = 0; i < 36; i++) {
    const sx = (rand() - 0.5) * 58;
    const sz = (rand() - 0.5) * 42;
    if (Math.hypot(sx - 2, sz + 4) < 11.2) continue;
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
  // 第四卷 4.13：白垩纪 · 南极古老者极地巨城（高崖北城 y=+2.4 + 深切万丈深渊 y=-8.5 + 11 单位落差大瀑布 + 凌空观景石桥）
  const g = new T.Group();
  const rand = mulberry32(4130000);
  const Y_NORTH = 2.4;
  const Y_SOUTH = 0.0;
  const Y_ABYSS = -8.4;
  const Y_BASE  = -9.6;

  // —— 真实劈开的南北双崖台地与深切万丈深渊 ——
  // 北侧极地高崖 (z: -26..+0.4, top y=+2.4)
  const northH = Y_NORTH - Y_BASE;
  block(g, 0, Y_BASE + northH / 2, -12.8, 68, northH, 26.4, 0x26323a);
  block(g, 0, Y_NORTH - 0.02, -12.8, 68, 0.14, 26.4, 0x3f5058);
  // 南侧观景台地 (z: +7.4..+26, top y=0.0)
  const southH = Y_SOUTH - Y_BASE;
  block(g, 0, Y_BASE + southH / 2, 16.7, 68, southH, 18.6, 0x222c34);
  block(g, 0, Y_SOUTH - 0.02, 16.7, 68, 0.14, 18.6, 0x3a4a52);
  // 中央深切万丈深渊底板与地下海洋微光 (z: +0.4..+7.4, floor y=-8.4)
  block(g, 0, Y_BASE + (Y_ABYSS - Y_BASE) / 2, 3.9, 68, Y_ABYSS - Y_BASE, 7.0, 0x070d12);
  block(g, 0, Y_ABYSS + 0.06, 3.9, 68, 0.12, 6.8, 0x0c2430);
  block(g, 0, Y_ABYSS + 0.14, 3.9, 26, 0.08, 5.4, 0x1a4858); // 瀑布落点荧光地下海
  // 深渊两侧裸露层理岩纹
  for (const sy of [-1.2, -4.4, -7.0]) {
    block(g, 0, sy, 0.46, 67.6, 0.28, 0.18, 0x36444e);
    block(g, 0, sy, 7.34, 67.6, 0.28, 0.18, 0x2c3842);
  }
  const abyssGlow = new T.PointLight(0x4cb8cc, 4.6, 32);
  abyssGlow.position.set(0, Y_ABYSS + 4.2, 3.9);
  g.add(abyssGlow);

  // 横贯世界北缘的极高黑石山脉（疯狂山脉：矗立于 y=+2.4 高崖之上直顶苍穹）
  for (const [mx, mz, mw, mh, md] of [
    [-26, -20, 12.5, 16.5, 10.0],
    [-14, -22, 13.5, 20.5, 10.5],
    [ -2, -23, 14.0, 22.0, 11.0],
    [ 11, -22, 13.8, 19.5, 10.5],
    [ 25, -20, 13.2, 16.0, 10.0],
    [-31, -10,  9.5, 13.0, 11.0],
    [ 31, -10,  9.5, 13.5, 11.0],
  ]) {
    const peak = drum(g, mx, Y_NORTH + mh / 2, mz, mw * 0.55, 1.4, mh, 0x262e34, 6);
    peak.rotation.y = rand() * 0.6;
    drum(g, mx, Y_NORTH + mh * 0.78, mz, mw * 0.24, 0.8, mh * 0.42, 0x3c4a52, 5);
  }

  // 贯穿群山直坠万丈深渊的白色大河与 11 单位壮观大瀑布！
  block(g, 0, Y_NORTH + 0.12, -8.2, 6.4, 0.16, 17.6, 0xcbe4ea);
  const fallH = Y_NORTH - Y_ABYSS + 0.2;
  block(g, 0, Y_ABYSS + fallH / 2, 0.72, 6.2, fallH, 0.75, 0xe2f4f8); // 垂直飞瀑白练
  for (const [mx, my, mz, mr] of [[-2.0, Y_ABYSS + 0.8, 1.6, 1.6], [0, Y_ABYSS + 1.1, 1.9, 1.9], [2.1, Y_ABYSS + 0.8, 1.6, 1.5], [-1.2, Y_NORTH - 0.1, 0.9, 1.0], [1.2, Y_NORTH - 0.1, 0.9, 1.0]]) {
    orb(g, mx, my, mz, mr, 0xe2f4f8).scale.y = 0.36;
  }

  // 瀑布两侧北崖岬角上的壮观入口高塔 (y=+2.4 起算)
  for (const hx of [-6.8, 6.8]) {
    drum(g, hx, Y_NORTH + 4.6, -0.8, 2.1, 1.4, 9.2, 0x4b5c66, 5);
    drum(g, hx, Y_NORTH + 9.6, -0.8, 1.3, 0.55, 1.4, 0x7c929c, 5);
    drum(g, hx, Y_NORTH + 10.6, -0.8, 0.16, 0.12, 2.2, 0xb8ccd4, 6);
    orb(g, hx, Y_NORTH + 11.7, -0.8, 0.32, 0xa2eef2);
  }

  // 跨越深渊中央的凌空外交观景石台（top y = 0.62，巨型桥墩直插 y=-8.4 深渊底！）
  block(g, 0, 0.38, 5.4, 8.4, 0.48, 5.2, 0x566872);
  block(g, 0, 0.72, 2.92, 8.2, 0.24, 0.22, 0x3a4850); // 俯瞰深渊护栏
  for (const px of [-3.2, 3.2]) {
    const pierH = 0.2 - Y_ABYSS;
    block(g, px, Y_ABYSS + pierH / 2, 4.4, 1.15, pierH, 1.45, 0x36444e);
  }
  // 跨越深渊的两座高架石桥（带深插深渊底的巨型石墩，斜连北崖 y=+2.4 与南崖 y=0.0）
  for (const bx of [-13.5, 13.5]) {
    slopedStrip(g, bx, Y_NORTH + 0.12, 0.2, bx, Y_SOUTH + 0.12, 7.6, 3.4, 0x566872, 0.44);
    for (const [pz, pyTop] of [[2.2, 1.6], [5.4, 0.7]]) {
      const ph = pyTop - Y_ABYSS;
      block(g, bx, Y_ABYSS + ph / 2, pz, 1.2, ph, 1.2, 0x34424c);
    }
  }

  // 北崖岩洞神殿 (y=+2.4)
  for (const sx of [-11.5, 11.5]) {
    block(g, sx, Y_NORTH + 2.1, -13.5, 6.4, 4.2, 3.6, 0x46565e);
    block(g, sx, Y_NORTH + 1.5, -11.6, 3.2, 2.8, 0.5, 0x10181d);
    drum(g, sx - 2.2, Y_NORTH + 1.8, -11.5, 0.32, 0.36, 3.4, 0x7e949c, 5);
    drum(g, sx + 2.2, Y_NORTH + 1.8, -11.5, 0.32, 0.36, 3.4, 0x7e949c, 5);
  }

  // 精密五角 / 四方 / 圆柱混合城塔群（北塔立于 y=+2.4 高崖，南塔立于 y=0.0）
  const towers = [
    [-12.0, -4.4, 9.8, 2.6, 5, true,  Y_NORTH],
    [-19.5, -7.0, 7.6, 2.2, 4, true,  Y_NORTH],
    [-22.5, -2.0, 5.8, 1.9, 8, false, Y_NORTH],
    [-16.5, -10.5, 6.6, 2.0, 5, true, Y_NORTH],
    [ 12.2, -4.4, 10.4, 2.5, 5, true, Y_NORTH],
    [ 19.6, -6.8, 7.8, 2.2, 4, true,  Y_NORTH],
    [ 22.8, -1.8, 6.0, 2.0, 8, false, Y_NORTH],
    [ 16.8, -10.6, 7.0, 2.1, 5, true, Y_NORTH],
    [-15.5, 11.2, 5.4, 1.9, 5, false, Y_SOUTH],
    [ 15.8, 11.2, 5.8, 2.0, 5, true,  Y_SOUTH],
  ];
  for (const [tx, tz, h, r, sides, antenna, baseY] of towers) {
    drum(g, tx, baseY + h / 2, tz, r, r * 0.72, h, sides === 4 ? 0x43545c : 0x4d6068, sides);
    drum(g, tx, baseY + h + 0.5, tz, r * 0.72, r * 0.36, 1.1, 0x748892, sides);
    if (antenna) {
      drum(g, tx, baseY + h + 2.1, tz, 0.12, 0.08, 2.4, 0xb6cad2, 6);
      for (const dy of [1.45, 2.0, 2.55]) {
        drum(g, tx, baseY + h + dy, tz, 0.68 - (dy - 1.45) * 0.3, 0.68 - (dy - 1.45) * 0.3, 0.12, 0x9ab0b8, 12);
      }
    }
    orb(g, tx, baseY + h + (antenna ? 3.35 : 1.3), tz, 0.28, 0x9ee6ec);
  }

  // 主外交高塔顶停靠的伊斯飞船
  hoverShip(g, -12.0, Y_NORTH + 10.7, -1.2, 0.3, 0.72);

  // 南岸黑曜石水池与修格斯奴隶群
  drum(g, 11.2, 0.14, 11.6, 3.6, 3.8, 0.24, 0x111a20, 12);
  for (const [sx, sz, carry] of [[11.0, 11.6, false], [13.5, 9.2, true], [-13.5, 9.4, true], [8.8, 13.2, true]]) {
    orb(g, sx, 0.42, sz, 0.52, 0x1a262c).scale.set(1.25, 0.72, 1.0);
    if (carry) block(g, sx, 0.92, sz, 0.55, 0.45, 0.55, 0x3b444a);
  }

  // 南缘及外围乳白色浓雾高墙
  for (let i = 0; i < 24; i++) {
    const a = Math.PI * 0.08 + (i / 23) * Math.PI * 0.84;
    const x = Math.cos(a) * 30.0;
    const z = Math.sin(a) * 20.5 + 2.5;
    if (z < 8.5) continue;
    hillMound(g, x, z, 5.4 + rand() * 1.8, 3.8 + rand() * 2.4, 4.2, 0xd4dfe4);
  }
  return g;
}

// ==================== 第六卷专属沙盘：浅层梦境 / 幻梦境 / 江海中学 / 芝加哥 / 哈佛大学 ====================

function addGlowRing(g, x, y, z, radius, tube, color, emissive, opacity = 0.85) {
  const mat = new T.MeshStandardMaterial({
    color, emissive, roughness: 0.35, metalness: 0.2,
    transparent: opacity < 1, opacity,
  });
  const mesh = new T.Mesh(new T.TorusGeometry(radius, tube, 8, 48), mat);
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, y, z);
  g.add(mesh);
  return mesh;
}

function addEmissiveOrb(g, x, y, z, r, color, emissive, intensity = 0.85) {
  const mat = new T.MeshStandardMaterial({
    color, emissive, emissiveIntensity: intensity, roughness: 0.25, metalness: 0.05,
  });
  const mesh = new T.Mesh(new T.DodecahedronGeometry(r, 1), mat);
  mesh.position.set(x, y, z);
  g.add(mesh);
  return mesh;
}

function addVintageCar(g, x, z, yaw, bodyColor = 0x26323c, lightsOn = false) {
  const car = cluster(g, x, z, yaw, 1.0);
  block(car, 0, 0.52, 0, 1.72, 0.58, 3.6, bodyColor);
  block(car, 0, 1.02, -0.18, 1.48, 0.56, 1.85, bodyColor);
  block(car, 0, 1.02, -0.18, 1.52, 0.34, 1.45, 0x22303c); // 车窗带
  block(car, 0, 0.34, 1.82, 1.56, 0.16, 0.14, 0x9aa2a8); // 前保险杠
  block(car, 0, 0.34, -1.82, 1.56, 0.16, 0.14, 0x9aa2a8);
  for (const wx of [-0.9, 0.9]) {
    for (const wz of [-1.1, 1.1]) {
      drum(car, wx, 0.32, wz, 0.32, 0.32, 0.2, 0x16191e, 12).rotation.z = Math.PI / 2;
    }
  }
  if (lightsOn) {
    addEmissiveOrb(car, -0.56, 0.58, 1.86, 0.12, 0xfff1c4, 0xffd27a, 1.2);
    addEmissiveOrb(car,  0.56, 0.58, 1.86, 0.12, 0xfff1c4, 0xffd27a, 1.2);
    addEmissiveOrb(car, -0.58, 0.56, -1.86, 0.10, 0xff6258, 0xd82820, 1.1);
    addEmissiveOrb(car,  0.58, 0.56, -1.86, 0.10, 0xff6258, 0xd82820, 1.1);
  }
  return car;
}

function addStreetLamp(g, x, z, h = 4.0, warm = true) {
  drum(g, x, 0.18, z, 0.22, 0.16, 0.36, 0x22262b, 8);
  drum(g, x, h / 2, z, 0.08, 0.06, h, 0x262c32, 6);
  block(g, x, h, z, 0.42, 0.08, 0.42, 0x1e2226);
  addEmissiveOrb(g, x, h + 0.18, z, 0.2, warm ? 0xffe4ad : 0xd0e6ff, warm ? 0xffb858 : 0x7ab4f0, 1.1);
}

// 1) 浅层梦境 · 虚空大理石台阶（独立于幻梦境）
function buildShallowDream() {
  const g = new T.Group();
  const rand = mulberry32(6003);
  slab(g, 58, 46, 0x0b1220);

  // 虚空星渊底纹与同心梦境银蓝光环
  addGlowRing(g, 0, 0.08, 0, 9.5, 0.08, 0x6ea8d4, 0x224a78, 0.72);
  addGlowRing(g, 0, 0.10, 0, 16.5, 0.06, 0x8ea8dc, 0x263e6c, 0.52);
  addGlowRing(g, 0, 0.12, 0, 22.8, 0.05, 0x5c7aa8, 0x1a2848, 0.38);
  drum(g, 0, 0.16, 11.5, 4.8, 4.5, 0.32, 0xcfd6e2, 16); // 梦境起踏圆台
  drum(g, 0, 0.34, 11.5, 3.6, 3.6, 0.08, 0xe8edf4, 16);

  // 虚空中盘旋上升的 40 级大理石台阶（三段折转 + 悬空断裂平台 + 护栏石柱）
  const stepMatCol = 0xe8edf2;
  const trimCol = 0xb8c4d2;
  const steps = [];
  // 第一段：南侧起步向西北爬升 (0..13)
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    steps.push({ x: -1.5 - t * 11.5, y: 0.55 + i * 0.34, z: 9.2 - t * 9.5, ry: -0.68, w: 3.1, d: 1.45 });
  }
  // 第一悬空平台
  block(g, -14.2, 4.95, -2.2, 5.2, 0.55, 5.2, 0xd8e0ea);
  addGlowRing(g, -14.2, 5.26, -2.2, 2.2, 0.05, 0xa8d4ff, 0x3b6ca8, 0.7);
  for (const [lx, lz] of [[-16.2, -4.2], [-12.2, -0.2]]) {
    drum(g, lx, 6.2, lz, 0.28, 0.24, 2.0, 0xc8d2de, 8);
    addEmissiveOrb(g, lx, 7.5, lz, 0.24, 0xdcecff, 0x7cb8ff, 0.95);
  }
  // 第二段：折返向东北横越虚空 (14..26)
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    steps.push({ x: -11.4 + t * 19.5, y: 5.45 + i * 0.34, z: -4.2 - Math.sin(t * Math.PI) * 3.8, ry: 0.16, w: 2.9, d: 1.45 });
  }
  // 第二悬空平台（带裂隙偏移）
  block(g, 10.6, 9.65, -4.4, 5.4, 0.55, 4.8, 0xdde4ee);
  block(g, 14.2, 9.15, -3.6, 1.8, 0.42, 1.6, 0xc0cad6).rotation.set(0.18, 0.3, -0.22);
  addEmissiveOrb(g, 8.6, 11.4, -6.2, 0.26, 0xffe4b8, 0xd4a25a, 0.95);
  drum(g, 8.6, 10.55, -6.2, 0.22, 0.2, 1.35, 0xc8d0dc, 8);
  // 第三段：最后直攀向北方梦境之门 (27..39)
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    steps.push({ x: 8.6 - t * 8.6, y: 10.1 + i * 0.34, z: -6.8 - t * 8.6, ry: -0.78, w: 3.1, d: 1.4 });
  }
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i];
    const m = block(g, s.x, s.y, s.z, s.w, 0.32, s.d, i % 5 === 0 ? trimCol : stepMatCol);
    m.rotation.y = s.ry;
    // 两侧偶有短护柱与漂浮小石片
    if (i % 4 === 0) {
      drum(g, s.x + Math.cos(s.ry) * 1.4, s.y + 0.55, s.z - Math.sin(s.ry) * 1.4, 0.14, 0.12, 0.85, 0xc6d0dc, 6);
    }
  }

  // 顶端梦境拱门平台（微光星门）
  const apex = cluster(g, 0, -16.8);
  block(apex, 0, 14.3, 0, 8.4, 0.65, 5.4, 0xdde5f0);
  drum(apex, -2.5, 17.5, -0.4, 0.45, 0.52, 6.0, 0xe8eef6, 10);
  drum(apex,  2.5, 17.5, -0.4, 0.45, 0.52, 6.0, 0xe8eef6, 10);
  block(apex, 0, 20.7, -0.4, 6.8, 0.85, 1.35, 0xd2dce8);
  block(apex, 0, 21.4, -0.4, 5.2, 0.55, 1.0, 0xe8eef6);
  // 拱门内微光幕
  const veil = new T.Mesh(
    new T.PlaneGeometry(4.1, 5.8),
    new T.MeshStandardMaterial({ color: 0xaad4ff, emissive: 0x3866a8, emissiveIntensity: 0.75, transparent: true, opacity: 0.42, side: T.DoubleSide }),
  );
  veil.position.set(0, 17.4, -0.4);
  apex.add(veil);

  // 漂浮的断柱、碎大理石与梦境星光（避开三段台阶主视野）
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + rand() * 0.25;
    const rad = 16 + rand() * 12;
    const fx = Math.cos(a) * rad;
    const fz = Math.sin(a) * rad * 0.78;
    if (Math.abs(fx) < 16 && Math.abs(fz + 2) < 10) continue;
    const fy = 2.0 + rand() * 14.5;
    if (i % 3 === 0) {
      const pil = drum(g, fx, fy, fz, 0.42, 0.46, 2.2 + rand() * 2.4, 0x9aa8bc, 8);
      pil.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
    } else {
      const shard = block(g, fx, fy, fz, 0.8 + rand() * 1.4, 0.4 + rand() * 0.6, 0.7 + rand() * 1.1, i % 2 === 0 ? 0xcad4e4 : 0x768ba8);
      shard.rotation.set(rand(), rand(), rand());
    }
  }
  for (let i = 0; i < 34; i++) {
    const sx = (rand() - 0.5) * 52;
    const sy = 1.5 + rand() * 20;
    const sz = (rand() - 0.5) * 40;
    addEmissiveOrb(g, sx, sy, sz, 0.1 + rand() * 0.16, i % 3 === 0 ? 0xffe6b2 : 0xbce0ff, i % 3 === 0 ? 0xdca854 : 0x5696e0, 1.1);
  }
  return g;
}

// 2) 幻梦境 · 奥拉索尔白色废墟 / 避风神庙 / 因伽诺克黑帆商船 / 玄武岩海洞 / 高空云海与夏塔克鸟
function buildDreamlands() {
  const g = new T.Group();
  const rand = mulberry32(6009);
  // 底层 112×82：西部极寒雪原与东部深蓝北方海域
  slab(g, 112, 82, 0xd8e2ea);
  block(g, 30, 0.04, 2, 50, 0.09, 78, 0x132838);
  // 海岸碎冰、雪丘与起伏峡湾岩壁
  for (let i = 0; i < 24; i++) {
    const iz = -34 + i * 3.0 + (rand() - 0.5) * 1.2;
    hillMound(g, 5.2 + (rand() - 0.5) * 2.8, iz, 2.8 + rand() * 2.0, 1.1 + rand() * 1.2, 2.6 + rand() * 1.4, i % 2 === 0 ? 0xc8d4e0 : 0x9ab0c4);
  }
  for (let i = 0; i < 12; i++) {
    const floe = block(g, 11 + rand() * 34, 0.12, -32 + rand() * 64, 2.4 + rand() * 3.8, 0.18, 1.8 + rand() * 2.6, 0xbad0e0);
    floe.rotation.y = rand() * Math.PI;
  }
  // 西缘远山雪脊
  for (const [mx, mz, rx, h, rz] of [[-48, -28, 11, 10.5, 10], [-50, -8, 10, 9.2, 13], [-48, 16, 12, 11.4, 11], [-32, -34, 13, 8.6, 8]]) {
    hillMound(g, mx, mz, rx, h, rz, 0x95a8bc);
  }

  // 西部：奥拉索尔白色大理石古城废墟（双层广场 + 柱廊 + 残破凯旋门 + 方尖碑 + 雕像基座 + 积雪）
  const ruins = cluster(g, -28, 14);
  block(ruins, 0, 0.16, 0, 26, 0.32, 20, 0xcad4de);
  block(ruins, -4, 0.42, -3, 14, 0.32, 11, 0xd8e0e8); // 内层高台
  // 东侧引道石阶
  for (let s = 0; s < 4; s++) {
    block(ruins, 13.6 + s * 0.7, 0.28 - s * 0.06, 2, 0.85, 0.18, 5.2, 0xdbe2e8);
  }
  // 成排大理石断柱（14 根）
  const cols = [
    [-10, -7, 6.2], [-6, -7, 5.8], [-2, -7, 6.4], [2, -7, 3.8], [6, -7, 5.6], [10, -7, 4.9],
    [-10, -1, 4.4], [-10, 5, 5.1], [10, -1, 3.1], [10, 5, 5.7],
    [-5, 6, 3.6], [1, 6, 4.8], [5, 6, 2.6], [-2, 1, 2.1],
  ];
  for (const [px, pz, h] of cols) {
    drum(ruins, px, h / 2 + 0.3, pz, 0.56, 0.48, h, 0xe8edf2, 12);
    block(ruins, px, 0.46, pz, 1.32, 0.34, 1.32, 0xd2dce6);
    if (h > 4.6) block(ruins, px, h + 0.4, pz, 1.25, 0.3, 1.25, 0xdce4ec);
  }
  // 横梁残拱与凯旋门框
  block(ruins, -6, 6.5, -7, 9.6, 0.72, 1.25, 0xdce3eb);
  block(ruins,  4, 5.9, -7, 4.8, 0.65, 1.15, 0xd2dbe4);
  block(ruins, -10, 5.5, 2, 1.25, 0.68, 7.6, 0xdbe2ea);
  // 完整方尖碑与倾倒方尖碑
  drum(ruins, -7, 5.2, 2.8, 0.85, 0.42, 8.6, 0xe2e8ee, 4).rotation.y = Math.PI / 4;
  drum(ruins, -7, 9.8, 2.8, 0.42, 0.04, 1.0, brass, 4).rotation.y = Math.PI / 4;
  const fallenOb = drum(ruins, 2.4, 0.82, 2.5, 0.72, 0.36, 7.2, 0xdce3ec, 4);
  fallenOb.rotation.set(0.08, 0.45, Math.PI / 2.05);
  // 倾倒柱鼓与残破雕像基座
  const fallenCol = drum(ruins, -3.5, 0.78, -2.5, 0.54, 0.54, 4.4, 0xe4e9ef, 10);
  fallenCol.rotation.z = Math.PI / 2.1;
  block(ruins, 6.2, 1.15, -2.6, 2.0, 1.7, 2.0, 0xcad3de);
  drum(ruins, 6.2, 2.5, -2.6, 0.48, 0.56, 1.3, 0xe0e6ec, 8);
  // 废墟雪堆
  hillMound(ruins, -8.5, 7.2, 3.2, 1.1, 2.2, 0xeef3f8);
  hillMound(ruins,  7.5, -6.2, 2.8, 0.9, 2.1, 0xeef3f8);
  // 残破引水渠延伸
  for (let i = 0; i < 3; i++) {
    block(g, -40 - i * 3.4, 2.2, 4, 1.3, 4.4, 1.5, 0xcfd7e0);
    if (i < 2) block(g, -41.7 - i * 3.4, 4.5, 4, 3.8, 0.7, 1.6, 0xdce2e8);
  }

  // 西南：开放式白色神庙剖面（拆掉屋顶与正面墙，清晰展示祭坛活火焰与室内棋子）
  const temple = cluster(g, -30, -10);
  block(temple, 0, 0.25, 0, 14, 0.5, 11.2, 0xc4cdd8);
  block(temple, 0, 0.65, 0, 12.2, 0.36, 9.6, 0xd6dee6);
  block(temple, 0, 2.75, -4.4, 12.2, 4.0, 0.72, 0xe2e8ee); // 背墙（-z）
  block(temple, -5.7, 2.75, 0.0, 0.72, 4.0, 9.2, 0xd8dfe6); // 左侧墙
  block(temple,  5.7, 2.75, 0.0, 0.72, 4.0, 9.2, 0xd8dfe6); // 右侧墙
  // 后壁装饰柱墩与左右角柱（不挡正面视线）
  for (const px of [-4.2, -1.8, 1.8, 4.2]) {
    drum(temple, px, 2.7, -3.9, 0.34, 0.30, 3.8, 0xe9eef4, 10);
  }
  drum(temple, -5.2, 1.85, 4.2, 0.42, 0.38, 2.1, 0xe2e8ee, 10);
  drum(temple,  5.2, 1.85, 4.2, 0.42, 0.38, 2.1, 0xe2e8ee, 10);
  // 祭坛与活火焰
  block(temple, 0, 1.25, -0.6, 2.4, 1.0, 1.8, 0xbac4cf);
  drum(temple, 0, 1.82, -0.6, 0.85, 0.98, 0.32, 0x424850, 10);
  addEmissiveOrb(temple, 0, 2.45, -0.6, 0.68, 0xff922e, 0xe05818, 1.25);
  addEmissiveOrb(temple, 0.18, 3.05, -0.55, 0.38, 0xffdc78, 0xffa634, 1.4);
  addEmissiveOrb(temple, -0.22, 2.85, -0.72, 0.28, 0xffb84c, 0xf26c1e, 1.2);
  addGlowRing(temple, 0, 0.88, -0.6, 2.2, 0.05, 0xffb866, 0xb85818, 0.65);
  const flameGlow = new T.PointLight(0xff9b40, 3.6, 24);
  flameGlow.position.set(0, 3.4, 0.6);
  temple.add(flameGlow);

  // 中西雪原：坠落的因伽诺克黑帆桨帆船（一体化开放剖面，面向读者 +z 无前墙与天花板，内含货舱/厨房/檀木走廊/客舱/舵楼）
  const wreck = cluster(g, -2, 23);
  // 龙骨与主甲板（室内统一底面 top y = 1.05）
  block(wreck, 0, 0.48, 0, 24.4, 0.96, 7.6, 0x1c1512); // 龙骨底舱
  block(wreck, 0, 1.00, 0, 25.0, 0.14, 7.8, 0x593d2c); // 内部檀木甲板
  // 背墙（-z）、前侧低矮剖面门槛（+z，不遮挡室内与棋子）
  block(wreck, 0, 2.85, -3.86, 25.0, 3.7, 0.42, 0x2b201b);
  block(wreck, 0, 1.16, 3.86, 25.0, 0.24, 0.26, 0x3b2a20);
  // 船首（-x）：尖首、斜桅与黄金漩涡徽记
  block(wreck, -13.3, 2.05, 0, 3.4, 1.9, 5.2, 0x241b17).rotation.y = Math.PI / 4;
  block(wreck, -12.35, 2.55, 0, 0.36, 3.1, 7.2, 0x33241c); // 船首低隔板
  const bowsprit = drum(wreck, -16.8, 3.35, 0, 0.2, 0.11, 6.2, 0x2a201d, 8);
  bowsprit.rotation.z = Math.PI / 2 - 0.32;
  block(wreck, -13.6, 2.35, 2.2, 1.8, 0.82, 0.18, brass);
  block(wreck, -13.6, 2.35, -2.2, 1.8, 0.82, 0.18, brass);
  // 船尾舵楼（+x）：高台、船舵与暖光尾灯
  block(wreck, 12.6, 2.15, 0, 3.4, 2.3, 7.6, 0x33251e);
  block(wreck, 12.6, 3.45, -3.65, 3.4, 1.15, 0.28, 0x453125);
  block(wreck, 14.18, 3.45, 0, 0.28, 1.15, 7.5, 0x453125);
  drum(wreck, 11.4, 4.05, 0, 0.56, 0.56, 0.14, brass, 12).rotation.z = Math.PI / 2; // 船舵
  addEmissiveOrb(wreck, 14.1, 4.2, -2.2, 0.24, 0xffd686, 0xd88828, 1.25);
  addEmissiveOrb(wreck, 14.1, 4.2,  2.2, 0.24, 0xffd686, 0xd88828, 1.25);
  // 背墙黄铜舷窗（从外到内清晰呼应）
  for (const px of [-8.8, -1.6, 6.8]) {
    drum(wreck, px, 3.15, -3.62, 0.68, 0.68, 0.16, brass, 12).rotation.x = Math.PI / 2;
    addEmissiveOrb(wreck, px, 3.15, -3.56, 0.44, 0xd8ecff, 0x628eb8, 0.68);
  }
  // 船体后缘（-z）断裂主桅、后桅与撕裂黑帆（不遮挡面向读者的房间剖面）
  const mainMast = drum(wreck, -2.2, 6.1, -3.95, 0.3, 0.2, 10.2, 0x2a221f, 8);
  mainMast.rotation.x = -0.14; mainMast.rotation.z = -0.1;
  const yard1 = drum(wreck, -2.0, 8.6, -4.15, 0.12, 0.11, 8.4, 0x332824, 6);
  yard1.rotation.z = Math.PI / 2 - 0.12;
  const sail1 = block(wreck, -1.2, 6.9, -4.15, 6.8, 3.8, 0.14, 0x14171c);
  sail1.rotation.set(-0.14, 0.1, -0.1);
  const mizzen = drum(wreck, 8.8, 4.9, -3.95, 0.2, 0.13, 6.6, 0x2d2420, 8);
  mizzen.rotation.x = -0.1; mizzen.rotation.z = 0.18;
  const sail2 = block(wreck, 7.6, 5.4, -4.1, 3.6, 2.2, 0.12, 0x1b1f26);
  sail2.rotation.set(-0.12, -0.1, 0.14);

  // ——— 内部分隔：左→右 货舱 / 厨房 / 客舱，后侧贯通檀木走廊（z = -3.6..-1.9） ———
  // 走廊地毯带与暖灯
  block(wreck, 2.6, 1.09, -2.75, 16.4, 0.06, 1.25, 0x6f4332);
  for (const lx of [-4.2, 1.4, 5.2]) {
    addEmissiveOrb(wreck, lx, 3.9, -3.35, 0.18, 0xffd280, 0xd8882a, 1.0);
  }
  // 隔墙 1：货舱 ↔ 厨房（x = -5.6，后侧留走廊开口）
  block(wreck, -5.6, 2.55, 0.85, 0.34, 3.05, 5.4, 0x483224);
  // 隔墙 2：厨房 ↔ 客舱（x = +2.8，留通道开口 + 空心黄铜圆形门框）
  block(wreck, 2.8, 2.55, 1.95, 0.34, 3.05, 3.2, 0x483224);
  block(wreck, 2.8, 2.55, -1.75, 0.34, 3.05, 0.55, 0x483224);
  const roundDoor = new T.Mesh(new T.TorusGeometry(0.86, 0.11, 10, 20), new T.MeshStandardMaterial({ color: brass, metalness: 0.65, roughness: 0.32 }));
  roundDoor.rotation.y = Math.PI / 2;
  roundDoor.position.set(2.8, 2.15, -0.55);
  wreck.add(roundDoor);
  // 隔墙 3：客舱 ↔ 舵楼（x = +10.8）
  block(wreck, 10.8, 2.55, 0, 0.34, 3.05, 7.2, 0x483224);

  // 房间 1：船首货舱（x = -12.0 .. -5.8）
  for (const [bx, bz, s, col] of [[-10.4, -0.8, 1.3, 0x6b4b30], [-9.2, 0.6, 1.05, 0x583c26], [-7.6, -1.2, 1.15, 0x765434]]) {
    block(wreck, bx, 1.07 + s * 0.46, bz, s, s * 0.92, s * 0.95, col).rotation.y = 0.14;
  }
  drum(wreck, -10.0, 1.56, 1.8, 0.48, 0.48, 1.02, 0x4e3726, 10);
  drum(wreck, -8.8, 1.56, 2.1, 0.44, 0.44, 1.02, 0x5b402c, 10);

  // 房间 2：厨房（x = -5.4 .. +2.6）
  block(wreck, -2.5, 1.62, -1.2, 4.6, 1.12, 1.35, 0x5c4638); // 操作台
  block(wreck, -3.9, 2.24, -1.2, 1.25, 0.14, 1.05, 0x26282e); // 铁炉灶
  drum(wreck, -1.4, 2.38, -1.25, 0.28, 0.28, 0.42, brass, 10); // 铜锅
  block(wreck, -0.8, 1.60, 1.55, 2.8, 0.16, 1.65, 0x7c5838); // 木餐桌
  for (const lx of [-1.85, 0.25]) block(wreck, lx, 1.32, 1.55, 0.12, 0.56, 1.35, 0x4b3526);
  addEmissiveOrb(wreck, -0.8, 1.86, 1.55, 0.26, 0xf2f0ff, 0x9ab0e8, 0.95); // 月亮果
  // 厨房角落：巨大的夏塔克鸟蛋（6.7 原著）
  const egg = new T.Mesh(new T.SphereGeometry(0.68, 16, 14), new T.MeshStandardMaterial({ color: 0xe6dfd0, roughness: 0.45 }));
  egg.scale.set(0.86, 1.26, 0.86);
  egg.position.set(1.55, 1.86, -0.65);
  wreck.add(egg);

  // 房间 3：客舱（x = +3.0 .. +10.6）—— 黄金螺旋床柱大床 + 灰色火山岩小雕像
  block(wreck, 6.2, 1.10, 1.25, 4.2, 0.06, 3.0, 0x6c3e32); // 客舱地毯
  block(wreck, 8.2, 1.44, -0.1, 3.2, 0.72, 2.25, 0x6e4434); // 床架
  block(wreck, 8.2, 1.86, -0.1, 2.9, 0.22, 1.95, 0xebe0c6); // 米白床褥
  for (const [bx, bz] of [[6.75, -1.12], [9.65, -1.12], [6.75, 0.92], [9.65, 0.92]]) {
    drum(wreck, bx, 2.15, bz, 0.11, 0.13, 2.15, brass, 8); // 黄金螺旋床柱
  }
  block(wreck, 5.65, 1.38, -0.85, 0.95, 0.68, 0.8, 0x5c3f2e); // 床边矮柜
  drum(wreck, 5.65, 1.94, -0.85, 0.16, 0.22, 0.48, 0x727880, 8); // 灰色火山岩雕像

  // 室内暖光（货舱微灯 + 厨房主灯 + 客舱暖灯）
  const holdGlow = new T.PointLight(0xffb86c, 1.6, 12);
  holdGlow.position.set(-8.8, 3.2, 1.0);
  wreck.add(holdGlow);
  const galleyGlow = new T.PointLight(0xffcb82, 3.0, 18);
  galleyGlow.position.set(-1.4, 3.8, 1.2);
  wreck.add(galleyGlow);
  const cabinGlow = new T.PointLight(0xffc074, 3.0, 18);
  cabinGlow.position.set(6.8, 3.8, 1.2);
  wreck.add(cabinGlow);

  // 散落在雪地前方的货箱与木桶（留出观察室内剖面的通道）
  for (const [cx, cz, s, col] of [[-11.8, 6.2, 1.05, 0x6b4b30], [-9.8, 6.9, 0.82, 0x583c26], [8.8, 6.4, 0.95, 0x765434], [11.2, 5.8, 0.88, 0x4f3622]]) {
    block(wreck, cx, s * 0.45, cz, s, s * 0.9, s * 0.95, col).rotation.y = rand() * 0.9;
  }
  drum(wreck, -8.2, 0.46, 6.3, 0.40, 0.40, 0.92, 0x4e3726, 10);
  drum(wreck, 7.2, 0.42, 6.9, 0.36, 0.36, 0.84, 0x5b402c, 10);

  // 东部北方海面：层叠六棱玄武岩柱林与终极深渊黑洞（6.9）
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2 + rand() * 0.12;
    const dist = 7.2 + (i % 3) * 4.2 + rand() * 3.8;
    const bx = 33 + Math.cos(a) * dist;
    const bz = 5 + Math.sin(a) * (dist * 1.15);
    const bh = 3.2 + rand() * 9.5;
    drum(g, bx, bh / 2 - 0.3, bz, 0.95 + rand() * 0.95, 1.05 + rand() * 0.85, bh, i % 3 === 0 ? 0x1e262e : 0x2a343e, 6);
  }
  // 中心漩涡黑洞与幽蓝紫晕环
  drum(g, 33, 0.16, 5, 6.2, 6.6, 0.32, 0x05070c, 20);
  drum(g, 33, 0.28, 5, 4.1, 4.4, 0.28, 0x010205, 20);
  addGlowRing(g, 33, 0.34, 5, 5.2, 0.12, 0x4b74b8, 0x223868, 0.72);
  addGlowRing(g, 33, 0.42, 5, 7.0, 0.08, 0x7056a8, 0x2a1a4e, 0.54);

  // 高空区域（北侧悬浮）：云海 + 逐阶升空残梯 + 精细夏塔克鸟 + 追逐的夜魇剪影群
  for (let i = 0; i < 16; i++) {
    block(g, -22 + i * 1.65, 5.2 + i * 0.58, -24 + Math.sin(i * 0.42) * 1.2, 2.3, 0.34, 1.8, 0xe8e4dc);
  }
  // 分层云海（压低至台阶下方形成托举云海）
  for (let i = 0; i < 34; i++) {
    const cx = -28 + rand() * 72;
    const cz = -34 + rand() * 22;
    const cy = 5.4 + rand() * 3.0;
    const cl = orb(g, cx, cy, cz, 2.8 + rand() * 2.8, i % 3 === 0 ? 0xf4f6fa : i % 3 === 1 ? 0xcbd6e4 : 0x9fb0c8);
    cl.scale.set(2.0, 0.34, 1.2);
  }
  // 鞍具幼年夏塔克鸟（鳞感长躯、弯颈、双角禽首、膜翼骨架与尾羽）
  const bird = cluster(g, 8, -21);
  bird.position.y = 13.8;
  bird.rotation.y = 0.42;
  const body = orb(bird, 0, 0, 0, 1.35, 0x506074);
  body.scale.set(2.2, 0.88, 0.92);
  const tail = drum(bird, -3.2, -0.35, 0, 0.38, 0.10, 3.0, 0x455366, 6);
  tail.rotation.z = Math.PI / 2 + 0.18;
  const neck = drum(bird, 2.8, 0.85, 0, 0.34, 0.54, 3.2, 0x506074, 8);
  neck.rotation.z = -1.08;
  orb(bird, 4.15, 1.75, 0, 0.52, 0x5c6d82);
  drum(bird, 4.7, 1.65, 0, 0.22, 0.06, 0.9, 0x768598, 6).rotation.z = -Math.PI / 2; // 尖喙
  drum(bird, 3.9, 2.35, 0.25, 0.1, 0.04, 0.65, 0x262d38, 5).rotation.x = 0.4;
  drum(bird, 3.9, 2.35, -0.25, 0.1, 0.04, 0.65, 0x262d38, 5).rotation.x = -0.4;
  // 双层展开膜翼与翼骨
  for (const s of [-1, 1]) {
    const spar = drum(bird, 0.3, 0.85, s * 3.4, 0.14, 0.08, 6.2, 0x3b4758, 6);
    spar.rotation.x = s * (Math.PI / 2 - 0.26);
    const wing = block(bird, -0.35, 0.72, s * 3.6, 3.3, 0.14, 6.4, 0x64748a);
    wing.rotation.x = s * 0.26; wing.rotation.y = -s * 0.28;
    const tip = block(bird, -1.2, 1.35, s * 6.8, 2.2, 0.10, 2.8, 0x4f5f75);
    tip.rotation.x = s * 0.38; tip.rotation.y = -s * 0.42;
  }
  block(bird, -0.1, 1.08, 0, 1.25, 0.44, 0.98, 0x9c683c); // 皮革鞍具
  const skyRim = new T.PointLight(0xaad4ff, 2.4, 28);
  skyRim.position.set(1.5, 4.0, 5.5);
  bird.add(skyRim);
  // 后方追逐的 5 只夜魇剪影
  for (const [nx, ny, nz, s] of [[-2, 15.8, -26, 0.68], [2, 13.8, -29, 0.62], [-6, 14.5, -24, 0.56], [5, 16.2, -27, 0.52], [-1, 17.2, -31, 0.60]]) {
    const ng = cluster(g, nx, nz, 0.42, s);
    ng.position.y = ny;
    orb(ng, 0, 0, 0, 0.52, 0x101319).scale.set(1.3, 0.65, 0.7);
    block(ng, -0.15, 0.2, 1.2, 1.1, 0.08, 2.2, 0x141820).rotation.x = 0.22;
    block(ng, -0.15, 0.2, -1.2, 1.1, 0.08, 2.2, 0x141820).rotation.x = -0.22;
    drum(ng, -1.0, -0.15, 0, 0.08, 0.03, 1.4, 0x0d1016, 5).rotation.z = Math.PI / 2;
  }
  return g;
}

// 3) 江海市 · 周边街区、学校、开放记忆教室剖面与郊外山林（104×76）
function buildJianghaiSchool() {
  const g = new T.Group();
  const rand = mulberry32(6015);
  slab(g, 104, 76, 0x5c7244);

  // 城市外围柏油主干道 + 斑马线 + 校园通路 + 登山石径
  roadStrip(g, -48, -24, 6, -24, 3.6, 0x45494e);
  roadStrip(g, -42, -34, -42, 34, 3.8, 0x45494e);
  for (let z = -30; z <= 30; z += 5.5) block(g, -42, 0.11, z, 0.16, 0.02, 2.2, 0xe8d9a8);
  roadStrip(g, -42, 7, 10, 7, 2.8, 0xbab4a6);
  roadStrip(g, -22, -24, -22, 28, 2.4, 0xbab4a6);
  // 路灯与停靠车辆
  for (const lz of [-18, -4, 12, 24]) addStreetLamp(g, -39.5, lz, 3.8, true);
  addVintageCar(g, -41.0, -14, 0, 0x3b5868, false);
  addVintageCar(g, -43.0, 2.5, Math.PI, 0xc8c0ae, false);

  // 西边缘：江海市居民楼群与街角便利店
  for (const [ax, az, h, col] of [[-48, -12, 8.2, 0xc8bfb0], [-48, 4, 10.6, 0xb9c2c6], [-48, 20, 7.6, 0xc6b49e]]) {
    block(g, ax, h / 2, az, 6.2, h, 10.4, col);
    block(g, ax, h + 0.3, az, 6.6, 0.5, 10.8, 0x4b535c);
    drum(g, ax + 1.2, h + 1.1, az - 2.2, 0.9, 0.9, 1.2, 0x7a8a94, 10); // 楼顶水塔
    for (let wy = 1.8; wy < h - 1.0; wy += 2.2) {
      for (const wz of [-3.4, 0, 3.4]) {
        block(g, ax + 3.15, wy, az + wz, 0.1, 1.15, 1.6, wy === 4.0 && wz === 0 ? 0xffe49e : 0x7c9cb2);
      }
    }
  }
  block(g, -48, 1.6, -29, 7.2, 3.2, 5.2, 0xd8c8ae); // 街角便利店
  block(g, -44.2, 2.1, -29, 0.8, 0.25, 4.6, 0x2a7882);

  // 校园围墙、校门与传达室
  block(g, -37.2, 0.9, -12, 0.45, 1.8, 20, 0xb0a898);
  block(g, -37.2, 0.9, 18, 0.45, 1.8, 16, 0xb0a898);
  block(g, -20, 0.9, -22, 34, 1.8, 0.45, 0xb0a898);
  // 校门拱柱与门卫室
  block(g, -37.2, 1.8, 4.4, 1.1, 3.6, 1.1, 0x9c4d3e);
  block(g, -37.2, 1.8, 9.6, 1.1, 3.6, 1.1, 0x9c4d3e);
  block(g, -37.2, 3.7, 7.0, 0.9, 0.6, 6.4, 0x4b5b66);
  block(g, -35.6, 1.35, 3.0, 2.4, 2.7, 2.0, 0xd4ccbc);

  // 西北：江海中学多翼教学楼（主楼 + 东实验翼 + 西玻璃楼梯井 + 车棚 + 旗台 + 田径操场 + 双篮球场）
  const campus = cluster(g, -20, -10);
  // 主教学楼
  block(campus, -1.5, 4.2, -7.2, 24, 8.4, 5.8, 0xcbc2b0);
  block(campus, -1.5, 8.65, -7.2, 24.8, 0.55, 6.4, 0x455662);
  for (let wx = -10.5; wx <= 7.5; wx += 3.6) {
    for (const wy of [2.1, 4.6, 6.9]) block(campus, wx, wy, -4.24, 2.3, 1.4, 0.12, 0x9dc4da);
  }
  // 东侧实验翼与连廊
  block(campus, 13.5, 3.4, -2.5, 5.6, 6.8, 12.5, 0xd2cab8);
  block(campus, 13.5, 7.0, -2.5, 6.2, 0.45, 13.0, 0x4b5b66);
  for (const wz of [-6.0, -2.5, 1.0]) {
    for (const wy of [2.0, 4.8]) block(campus, 10.65, wy, wz, 0.12, 1.45, 2.2, 0x8fb8cf);
  }
  block(campus, 10.2, 2.6, -7.0, 3.2, 0.35, 2.8, 0xb8b0a0);
  // 西侧玻璃楼梯塔
  block(campus, -14.8, 4.6, -7.0, 3.6, 9.2, 4.2, 0xb8c8d2);
  block(campus, -14.8, 9.4, -7.0, 4.0, 0.45, 4.6, 0x3b4852);
  // 升旗台
  block(campus, -1.5, 0.35, -1.6, 3.6, 0.65, 2.4, 0xd2cbc0);
  drum(campus, -1.5, 3.6, -1.6, 0.08, 0.06, 6.2, 0xe8e4dc, 6);
  block(campus, -0.7, 6.2, -1.6, 1.5, 0.92, 0.08, 0xc83c32);
  // 自行车棚
  block(campus, -14.5, 1.4, 6.2, 4.8, 0.18, 9.6, 0x4b6e78);
  for (const bz of [2.4, 6.2, 10.0]) drum(campus, -16.5, 0.7, bz, 0.08, 0.08, 1.4, 0x3b444a, 6);
  // 田径操场与足球草坪（白线跑道 + 球门）
  block(campus, -3.5, 0.07, 6.8, 16.5, 0.08, 11.2, 0xa24e3a);
  block(campus, -3.5, 0.10, 6.8, 12.2, 0.06, 7.2, 0x628a52);
  addGlowRing(campus, -3.5, 0.15, 6.8, 1.6, 0.04, chalk, 0x666666, 0.85);
  block(campus, -9.2, 0.6, 6.8, 0.16, 1.0, 2.6, chalk);
  block(campus,  2.2, 0.6, 6.8, 0.16, 1.0, 2.6, chalk);
  // 双联篮球场 + 篮板球架
  for (const cx of [8.8, 15.2]) {
    block(campus, cx, 0.08, 8.2, 5.6, 0.08, 9.8, 0x3f708a);
    block(campus, cx, 0.12, 8.2, 5.0, 0.04, 0.12, chalk);
    for (const bz of [3.8, 12.6]) {
      drum(campus, cx, 1.25, bz, 0.08, 0.08, 2.3, 0x353b42, 6);
      block(campus, cx, 2.15, bz + (bz < 8 ? 0.25 : -0.25), 1.35, 0.9, 0.08, chalk);
    }
  }

  // 西南：超精细开放式记忆教室剖面（窗墙/门/黑板/班级横幅/挂钟/讲台/4×4 桌椅书本/灯管）
  const cls = cluster(g, -22, 18);
  block(cls, 0, 0.16, 0, 18.5, 0.28, 14.0, 0xcac2ae);
  block(cls, 0, 3.1, -6.7, 18.5, 5.8, 0.5, 0xe4ded2); // 后（前）黑板墙
  block(cls, -9.0, 3.1, 0, 0.5, 5.8, 13.4, 0xd8d2c6); // 西采光窗墙
  for (const wz of [-4.2, 0, 4.2]) {
    block(cls, -8.68, 3.25, wz, 0.14, 2.5, 2.8, 0x9cd0ea); // 蓝天窗格
    block(cls, -8.52, 1.98, wz, 0.34, 0.16, 3.0, 0xb8b2a4); // 窗台
  }
  block(cls, 8.2, 1.65, -6.38, 1.6, 3.1, 0.14, 0x7c5434); // 教室木门
  // 绿黑板、粉笔槽、班级标语、圆挂钟
  block(cls, -0.6, 3.0, -6.38, 10.6, 2.5, 0.14, 0x224636);
  block(cls, -0.6, 1.72, -6.28, 10.6, 0.16, 0.24, 0xc2b8a6);
  block(cls, -0.6, 4.7, -6.36, 7.6, 0.62, 0.1, 0xb43c32); // 红底班训横幅
  drum(cls, 6.2, 4.5, -6.32, 0.58, 0.58, 0.14, 0xf4f0e4, 16).rotation.x = Math.PI / 2;
  // 讲台与教师桌
  block(cls, -0.6, 0.38, -4.6, 8.2, 0.24, 2.6, 0xb59b78);
  block(cls, -0.6, 0.96, -4.3, 3.2, 1.0, 1.35, 0x865d38);
  block(cls, -0.2, 1.5, -4.2, 0.65, 0.08, 0.48, 0xf0eadc);
  // 4×4 细节课桌椅（带桌腿、书本与靠背）
  for (let row = -1.6; row <= 4.7; row += 2.1) {
    for (let col = -6.0; col <= 6.0; col += 3.0) {
      block(cls, col, 0.92, row, 1.65, 0.11, 0.95, 0xae8658);
      for (const lx of [-0.68, 0.68]) block(cls, col + lx, 0.56, row, 0.08, 0.66, 0.72, 0x454a52);
      if ((row + col) % 2 === 0) block(cls, col - 0.25, 1.02, row, 0.52, 0.1, 0.38, 0xd8e0ea); // 课本
      block(cls, col, 0.5, row + 0.72, 0.92, 0.09, 0.68, 0x7c5a3c);
      block(cls, col, 0.86, row + 1.02, 0.92, 0.52, 0.09, 0x6b4c32); // 椅背
    }
  }
  // 闪烁荧光灯管与横杆
  for (const lx of [-4.2, 3.4]) {
    addEmissiveOrb(cls, lx, 5.5, -1.0, 0.22, 0xfffce8, 0xe8e0b8, 1.1);
    block(cls, lx, 5.5, -1.0, 4.4, 0.14, 0.28, 0xfffbe6);
  }

  // 东部：层次分明的郊外山林 + 盘山石阶步道 + 护栏观景巨石崖 + 地下青蓝能量脉络（6.15）
  for (const [hx, hz, rx, h, rz, c] of [
    [28, -16, 17, 13.5, 14, 0x425638],
    [38, -2, 14, 11.2, 16, 0x3b4e32],
    [22, 14, 15, 8.8, 13, 0x4b6240],
    [36, 18, 13, 8.2, 12, 0x394b30],
    [16, -24, 12, 7.6, 10, 0x4d6442],
  ]) hillMound(g, hx, hz, rx, h, rz, c);
  // 盘山青石台阶与木护栏
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    const sx = 9 + t * 17;
    const sz = 6.5 - t * 8.5 + Math.sin(t * Math.PI) * 3.0;
    const sy = 0.25 + t * 6.0;
    block(g, sx, sy, sz, 2.2, 0.28, 1.5, 0xa8a498).rotation.y = -0.45;
    if (i % 3 === 0) drum(g, sx - 0.9, sy + 0.5, sz + 0.65, 0.08, 0.08, 0.9, 0x6b4c30, 6);
  }
  // 观景巨石平台与矮灌木
  const boulder = orb(g, 28, 5.4, -3.2, 4.4, 0x767c80);
  boulder.scale.set(1.75, 0.86, 1.3);
  block(g, 28, 6.7, -3.2, 5.2, 0.4, 3.8, 0x8e9396);
  for (const fx of [26.0, 28.0, 30.0]) block(g, fx, 7.35, -4.9, 1.6, 0.14, 0.14, 0x7c5838);
  // 地下微弱“流淌”的幽蓝能量裂隙脉络（沿可见山脚沟谷显露）
  for (let i = 0; i < 12; i++) {
    addEmissiveOrb(g, 10 + i * 2.0, 0.42, 11.5 + Math.sin(i * 0.7) * 2.2, 0.68 + (i % 2) * 0.16, 0x52dce8, 0x168ea6, 1.2);
  }
  // 散落林木（严格避开教学楼、操场、开放教室、盘山石阶与城市主干道）
  for (let i = 0; i < 58; i++) {
    const tx = 8 + rand() * 38;
    const tz = -30 + rand() * 60;
    if (Math.hypot(tx - 28, tz + 3.2) < 5.6) continue;
    if (tx > 7 && tx < 29 && tz > -4 && tz < 11) continue; // 避开石阶步道与发光脉络
    tree(g, tx, tz, 0.95 + rand() * 0.85);
  }
  for (let i = 0; i < 24; i++) {
    const tx = -36 + rand() * 40;
    const tz = -22 + rand() * 52;
    if (tx > -38 && tx < 0 && tz > -22 && tz < 3) continue; // 教学楼/操场
    if (tx > -34 && tx < -10 && tz > 9 && tz < 27) continue; // 开放教室剖面
    tree(g, tx, tz, 0.82 + rand() * 0.55);
  }
  return g;
}

// 4) 芝加哥 · 阿斯平沃尔律所 / 西班牙餐厅二楼 / 暗巷 / 高架轻轨与夕阳公路（76×56）
function buildChicago() {
  const g = new T.Group();
  const rand = mulberry32(6013);
  slab(g, 76, 56, 0x3b3e42);

  // 城市主干道网格 + 人行道与斑马线
  roadStrip(g, -36, 14, 36, 14, 5.4, 0x26292e); // 南侧夕阳大道
  roadStrip(g, -36, -18, 36, -18, 4.4, 0x26292e);
  roadStrip(g, -2, -26, -2, 26, 4.8, 0x26292e);
  for (let x = -32; x <= 32; x += 6) {
    block(g, x, 0.11, 14, 2.4, 0.02, 0.16, 0xe8c468);
  }
  for (const lz of [-2, 6, 11]) addStreetLamp(g, -5.0, lz, 4.2, true);
  for (const lx of [-20, -10, 8, 22]) addStreetLamp(g, lx, 10.6, 4.2, true);

  // 北侧芝加哥高架轻轨钢桥（L-Train）
  block(g, 0, 5.4, -22, 74, 0.75, 2.8, 0x2c323a);
  for (let px = -30; px <= 30; px += 12) {
    drum(g, px, 2.6, -23.1, 0.28, 0.3, 5.2, 0x232830, 8);
    drum(g, px, 2.6, -20.9, 0.28, 0.3, 5.2, 0x232830, 8);
  }
  // 高架列车剪影
  block(g, 14, 6.5, -22, 12.5, 1.5, 2.1, 0x62707c);
  for (let wx = 9; wx <= 19; wx += 2.0) block(g, wx, 6.55, -20.92, 1.1, 0.65, 0.08, 0xffd892);

  // 西北：阿斯平沃尔律所（Art-Deco 分段塔楼 + 铜顶门廊 + 遇袭破损侧壁）
  const firm = cluster(g, -17, -4);
  block(firm, 0, 7.5, 0, 14.5, 15.0, 13.5, 0x706c64);
  block(firm, 0, 16.5, 0, 11.2, 3.8, 10.4, 0x827d73);
  block(firm, 0, 19.6, 0, 7.4, 3.2, 7.0, 0x908b80);
  drum(firm, 0, 22.8, 0, 1.2, 0.14, 3.8, brass, 8);
  // 门廊雨棚与大堂玻璃暖光
  block(firm, 0, 2.6, 7.6, 6.2, 0.38, 2.2, brass);
  block(firm, 0, 1.25, 6.76, 4.6, 2.4, 0.14, 0xffcf82);
  for (let fx = -5.4; fx <= 5.4; fx += 2.7) {
    for (let fy = 4.2; fy <= 13.5; fy += 2.4) {
      block(firm, fx, fy, 6.8, 1.1, 1.5, 0.1, rand() > 0.35 ? 0x3b4856 : 0xffd486);
    }
  }
  // 侧壁爆炸焦痕与碎石（绿眸袭击者突袭处）
  block(firm, 7.3, 2.2, 1.8, 0.35, 3.2, 4.2, 0x262220);
  for (const [dx, dz] of [[8.2, 1.0], [8.9, 2.4], [8.0, 3.2]]) block(firm, dx, 0.25, dz, 0.9, 0.5, 0.75, 0x5c5852).rotation.y = rand();

  // 东南：西班牙餐厅二楼开放式剖面（一楼门面与暗红雨棚保留，二楼拆掉屋顶与正面墙，露出餐桌、吧台与暖灯！）
  const rest = cluster(g, 11, 5);
  // 一楼外立面与雨棚
  block(rest, 0, 1.8, 0, 14.2, 3.6, 10.6, 0x9c6e56);
  block(rest, 0, 2.6, 6.0, 11.4, 0.42, 1.9, 0x8b2e28);
  for (const wx of [-4.2, 0, 4.2]) {
    block(rest, wx, 1.45, 5.34, 2.4, 2.1, 0.12, 0xffc670);
  }
  // 二楼开放地板 + 背墙（-z）+ 左右侧墙（无天花板，无面向读者的 +z 正面墙）
  block(rest, 0, 3.66, 0, 14.4, 0.16, 10.8, 0x6e4730);
  block(rest, 0, 5.45, -5.1, 14.4, 3.4, 0.48, 0xc99c7c);
  block(rest, -6.95, 5.45, 0, 0.48, 3.4, 10.6, 0xba8d6e);
  block(rest,  6.95, 5.45, 0, 0.48, 3.4, 10.6, 0xba8d6e);
  // 二楼后墙拱窗与暖光壁灯
  for (const wx of [-4.2, 0, 4.2]) {
    block(rest, wx, 5.55, -4.82, 2.0, 1.9, 0.12, 0x263444);
  }
  addEmissiveOrb(rest, -2.2, 6.1, -4.65, 0.22, 0xffd27c, 0xd88228, 1.3);
  addEmissiveOrb(rest,  2.2, 6.1, -4.65, 0.22, 0xffd27c, 0xd88228, 1.3);
  // 二楼餐桌（3 张圆桌 + 白桌布 + 烛光）与角落酒柜吧台
  for (const [tx, tz] of [[-3.6, 1.2], [0.4, 0.4], [4.0, 1.4]]) {
    drum(rest, tx, 4.18, tz, 0.12, 0.16, 0.86, 0x3b2820, 8);
    drum(rest, tx, 4.62, tz, 1.15, 1.15, 0.12, 0xf2e8d4, 14);
    addEmissiveOrb(rest, tx, 4.86, tz, 0.14, 0xffe096, 0xe89028, 1.25);
  }
  block(rest, -4.6, 4.35, -3.5, 4.0, 1.2, 1.2, 0x4b2a22);
  block(rest, -4.6, 5.02, -3.5, 4.1, 0.12, 1.3, brass);
  // 正面低矮铁艺护栏（不挡棋子）
  block(rest, 0, 4.0, 5.26, 14.2, 0.12, 0.14, 0x222528);
  const restGlow = new T.PointLight(0xffcb82, 3.6, 26);
  restGlow.position.set(0, 7.6, 2.5);
  rest.add(restGlow);

  // 东北：餐厅后侧阴暗小巷（双侧砖墙 + 黑色钢制防火梯 + 垃圾箱 + 昏暗壁灯）
  block(g, 11, 3.8, -11.5, 14.5, 7.6, 5.2, 0x5b3b34); // 对面红砖仓库
  for (let i = 0; i < 3; i++) {
    block(g, 6.8, 1.8 + i * 2.0, -8.65, 3.4, 0.16, 1.2, 0x262a30); // 防火梯平台
  }
  block(g, 15.2, 0.9, -6.2, 2.4, 1.6, 1.5, 0x2c4e3e); // 铁皮垃圾箱
  drum(g, 13.0, 0.65, -6.2, 0.42, 0.42, 1.2, 0x565c62, 8);
  addEmissiveOrb(g, 11.2, 3.4, -0.45, 0.18, 0xffbe68, 0xd07622, 1.2);
  const alleyGlow = new T.PointLight(0xffaa52, 3.2, 22);
  alleyGlow.position.set(11.0, 3.8, -4.5);
  g.add(alleyGlow);

  // 夕阳公路车流与背景天际线（含查理停在律所对面的轿车）
  addVintageCar(g, -14.5, 12.8, Math.PI / 2, 0x3b4b5c, true); // 查理的车
  addVintageCar(g, -2.2, 15.4, -Math.PI / 2, 0x7c342e, true);
  addVintageCar(g, 16.0, 12.8, Math.PI / 2, 0x2a2e34, true);
  // 东边缘配景商住楼
  for (const [bx, bz, bh, c] of [[29, 4, 11.5, 0x4e5258], [29, -10, 9.2, 0x5c5852], [-31, 3, 10.0, 0x4b5058]]) {
    block(g, bx, bh / 2, bz, 8.6, bh, 9.4, c);
  }
  return g;
}

// 5) 哈佛大学 · 威德纳图书馆红砖广场与死灵书地下修复室下沉剖面（72×54，6.12）
function buildHarvard() {
  const g = new T.Group();
  const rand = mulberry32(6012);
  slabWithHoles(g, 72, 54, 0x4e6840, HARVARD_PIT_CUTOUTS);

  // 十字砖石步道与铸铁校灯
  roadStrip(g, -30, 10, 4, 10, 2.8, 0xb8a492);
  roadStrip(g, -10, -2, -10, 22, 3.0, 0xb8a492);
  roadStrip(g, -26, 2, 6, -12, 2.0, 0xb8a492);
  for (const [lx, lz] of [[-13.5, 6], [-6.5, 6], [-13.5, 15], [-6.5, 15]]) addStreetLamp(g, lx, lz, 3.6, true);

  // 中北：威德纳图书馆（Widener Library —— 经典乔治亚红砖 + 宽大石阶 + 十柱门廊 + 栏杆）
  const widener = cluster(g, -10, -10);
  block(widener, 0, 0.9, 0, 26, 1.8, 16, 0xcbc2b0); // 浅石灰基座
  for (let s = 0; s < 5; s++) {
    block(widener, 0, 0.18 + s * 0.34, 8.2 + (4 - s) * 0.65, 17.6, 0.34, 0.85, 0xd8d0c0);
  }
  block(widener, 0, 5.4, -0.8, 24.4, 7.6, 13.4, 0x8e3b30); // 红砖主楼体
  block(widener, 0, 9.6, -0.8, 25.0, 0.85, 14.0, 0xd4ccbc); // 檐口石梁
  block(widener, 0, 10.6, -0.8, 14.2, 1.35, 9.0, 0x7c342b);
  drum(widener, 0, 12.1, -0.8, 2.2, 0.2, 1.8, 0x3b484e, 8); // 穹顶小亭
  // 十根宏伟门廊石柱
  for (let cx = -9.9; cx <= 9.9; cx += 2.2) {
    drum(widener, cx, 5.3, 6.8, 0.42, 0.38, 7.0, 0xe4dcd0, 10);
  }
  block(widener, 0, 9.0, 6.8, 21.8, 0.72, 2.2, 0xd8d0c0);
  // 拱形高窗
  for (const wx of [-9.2, -5.5, -1.8, 1.8, 5.5, 9.2]) {
    block(widener, wx, 5.2, 5.95, 1.4, 3.6, 0.12, 0x2c4252);
  }

  // 西侧邻楼（哈佛红砖院楼）
  const westHall = cluster(g, -28, 3);
  block(westHall, 0, 3.6, 0, 7.6, 7.2, 13.4, 0x8b4236);
  block(westHall, 0, 7.6, 0, 8.2, 1.2, 14.0, 0x2d343b);
  for (const wz of [-4.2, 0, 4.2]) {
    block(westHall, 3.85, 2.4, wz, 0.1, 1.4, 1.2, 0xf2e4c4);
    block(westHall, 3.85, 5.0, wz, 0.1, 1.4, 1.2, 0xd2e2ec);
  }

  buildHarvardRooms(g);

  // 哈佛庭院秋色枫树与橡树（严格避开图书馆、邻楼、修复室）
  for (let i = 0; i < 34; i++) {
    const tx = -32 + rand() * 64;
    const tz = -22 + rand() * 44;
    if (tx > -24 && tx < 4 && tz > -20 && tz < 1) continue;
    if (tx > -33 && tx < -22 && tz > -5 && tz < 11) continue;
    if (tx > 3 && tx < 27 && tz > -21 && tz < 20) continue;
    if (Math.abs(tx + 10) < 2.8 && tz > -1) continue;
    if (Math.abs(tz - 10) < 2.6 && tx > -30 && tx < 4) continue;
    tree(g, tx, tz, 0.9 + rand() * 0.65, i % 2 === 0);
  }
  return g;
}

// 6) 特殊江海市 · 高层玻璃城病房(y=+5.2)、高层公寓(y=+4.4)、地下密封暗室(y=-3.2)、铁门长廊(y=0)与下沉血水夹层(y=-2.2)
function buildJianghaiAlt() {
  const g = new T.Group();
  const Y_WARD = 5.2;
  const Y_APT  = 4.4;
  const Y_DARK = -3.2;
  const Y_RIFT = -2.2;
  const altHoles = [
    { id: 'darkRoom', cx: -24.0, cz: 21.0, w: 15.0, d: 12.2 },
    { id: 'rift',     cx:  11.2, cz: 33.0, w: 40.0, d: 12.4 },
  ];
  slabWithHoles(g, 112, 98, 0x222832, altHoles);

  // ——— 西北：海风洁白病房（开放剖面）与笔直宽阔的蓝黑玻璃幕墙大道 + 燃烧落日（6.15.alt） ———
  const cityZone = cluster(g, -22, -14);
  // 笔直新马路（分割玻璃城为两半）
  block(cityZone, 0, 0.08, -2, 6.4, 0.12, 34, 0x262b34);
  for (let z = -16; z <= 12; z += 4.2) block(cityZone, 0, 0.15, z, 0.2, 0.03, 1.8, 0xe8d094);
  // 两侧红砖人行道与翠绿行道树
  for (const sx of [-4.4, 4.4]) {
    block(cityZone, sx, 0.11, -2, 2.4, 0.12, 34, 0x8e4c40);
    for (const tz of [-13, -6, 1, 8]) {
      tree(cityZone, sx, tz, 0.92, false);
    }
  }
  // 钻石般闪耀的蓝黑玻璃幕墙大厦群（带金红夕阳反光条）
  for (const [bx, bz, w, h, d] of [
    [-11.5, -12, 7.6, 18.5, 7.4], [-11.5, -2, 7.2, 13.5, 6.8], [-11.5, 7, 7.0, 10.5, 6.4],
    [ 11.5, -12, 7.8, 20.0, 7.6], [ 11.5, -2, 7.4, 15.2, 6.8], [ 11.5, 7, 7.2, 11.2, 6.4],
  ]) {
    block(cityZone, bx, h / 2, bz, w, h, d, 0x1b2d44);
    // 幕墙反光格纹（金橙晚霞映照）
    for (let ry = 2.6; ry < h - 1.2; ry += 3.2) {
      block(cityZone, bx + (bx < 0 ? w / 2 + 0.06 : -w / 2 - 0.06), ry, bz, 0.1, 1.6, d * 0.78, ry > h * 0.55 ? 0xf2905c : 0x4b7496);
    }
  }
  // 马路尽头的火红夕阳球体与金边朱紫云霞
  addEmissiveOrb(cityZone, 0, 10.5, -21, 5.2, 0xff5a32, 0xd82818, 1.35);
  addGlowRing(cityZone, 0, 10.5, -20.5, 6.8, 0.25, 0xffbe68, 0xd04c34, 0.6);
  for (const [cx, cy, sx, col] of [[-9, 13.2, 3.2, 0xb8527a], [8.5, 12.6, 3.6, 0xc86274], [-4, 16.0, 2.8, 0xffae66], [5, 15.8, 2.6, 0x8e4a88]]) {
    const cl = orb(cityZone, cx, cy, -20.2, 1.6, col);
    cl.scale.set(sx, 0.45, 0.65);
  }
  const sunsetGlow = new T.PointLight(0xff7e4a, 4.0, 42);
  sunsetGlow.position.set(0, 10, -14);
  cityZone.add(sunsetGlow);

  // 医院高层洁白海风病房（抬升至 y=+5.2，下方为多层现代玻璃幕墙住院楼体，俯瞰玻璃城落日大道！）
  const wardBase = cluster(g, -22, 2);
  block(wardBase, 0, Y_WARD / 2, 0, 12.2, Y_WARD, 8.4, 0x2d3f50); // 下层蓝灰玻璃住院部
  block(wardBase, 0, Y_WARD - 0.12, 0, 12.6, 0.24, 8.8, 0xdce4ea);
  for (let wy = 1.2; wy < Y_WARD - 0.6; wy += 1.6) {
    for (const wx of [-4.0, -1.4, 1.4, 4.0]) {
      block(wardBase, wx, wy, 4.24, 1.8, 0.92, 0.08, wy > 2.5 ? 0x8cb8d6 : 0xffcf88);
    }
  }
  const ward = cluster(g, -22, 2);
  ward.position.y = Y_WARD;
  block(ward, 0, 0.16, 0, 12.0, 0.32, 8.2, 0xe8edf0);
  block(ward, 0, 2.15, -3.9, 12.0, 3.8, 0.36, 0xf2f5f7);
  block(ward, -5.82, 2.15, 0, 0.36, 3.8, 8.0, 0xe4eaee);
  block(ward,  5.82, 2.15, 0, 0.36, 3.8, 8.0, 0xe4eaee);
  block(ward, 0, 2.35, -3.68, 5.4, 2.2, 0.12, 0x8ec4e4); // 朝向落日大道的大窗
  // 洁白病床、床头柜与输液架
  block(ward, -2.6, 0.68, -1.2, 2.4, 0.56, 3.4, 0xcad2d8);
  block(ward, -2.6, 1.05, -1.2, 2.2, 0.22, 3.1, 0xffffff);
  block(ward, -2.6, 1.24, -2.3, 1.6, 0.18, 0.72, 0xf4f0e4);
  block(ward, 0.2, 0.66, -2.6, 1.1, 0.85, 1.0, 0xd8dfe4);
  drum(ward, -4.2, 1.4, -2.1, 0.06, 0.06, 2.6, 0x9aa4ac, 6);
  const wardLight = new T.PointLight(0xffcf98, 2.8, 22);
  wardLight.position.set(0, 3.6, 0.8);
  ward.add(wardLight);

  // ——— 西南：真实下沉的地下未知密封暗室 (y=-3.2，钢筋混凝土深井 + 检修竖梯 + 冷蓝手表微光) ———
  const darkPit = cluster(g, -24, 21);
  const dpw = 15.0, dpd = 12.2, dph = -Y_DARK;
  block(darkPit, 0, Y_DARK - 0.35, 0, dpw + 1.0, 0.72, dpd + 1.0, 0x0d1015);
  block(darkPit, 0, -dph / 2, -dpd / 2 - 0.22, dpw + 0.88, dph + 0.12, 0.44, 0x1d222b);
  block(darkPit, -dpw / 2 - 0.22, -dph / 2, 0, 0.44, dph + 0.12, dpd + 0.44, 0x1d222b);
  block(darkPit,  dpw / 2 + 0.22, -dph / 2, 0, 0.44, dph + 0.12, dpd + 0.44, 0x1d222b);
  block(darkPit, 0, -dph / 2 - 0.08, dpd / 2 + 0.22, dpw + 0.88, dph - 0.14, 0.44, 0x161a22);
  block(darkPit, 0, 0.10, -dpd / 2 - 0.28, dpw + 1.1, 0.20, 0.56, 0x3b424d);
  block(darkPit, -dpw / 2 - 0.28, 0.10, 0, 0.56, 0.20, dpd + 0.56, 0x3b424d);
  block(darkPit,  dpw / 2 + 0.28, 0.10, 0, 0.56, 0.20, dpd + 0.56, 0x3b424d);
  const darkRoom = cluster(g, -24, 21);
  darkRoom.position.y = Y_DARK;
  block(darkRoom, 0, 0.16, 0, 14.0, 0.32, 11.2, 0x22262e);
  block(darkRoom, 0, 2.35, -5.4, 14.0, 4.2, 0.45, 0x2c323c);
  block(darkRoom, -6.78, 2.35, 0, 0.45, 4.2, 11.0, 0x282d36);
  block(darkRoom,  6.78, 2.35, 0, 0.45, 4.2, 11.0, 0x282d36);
  block(darkRoom, 0, 1.95, -5.12, 3.4, 3.5, 0.26, 0x454c56);
  block(darkRoom, 2.5, 2.05, -5.06, 0.65, 0.85, 0.28, 0x101318);
  addEmissiveOrb(darkRoom, 2.5, 2.25, -4.88, 0.1, 0x62d0e6, 0x1c7a96, 1.2);
  addGlowRing(darkRoom, 0, 0.34, 0.4, 1.6, 0.04, 0x7cb8e8, 0x26486e, 0.62);
  addEmissiveOrb(darkRoom, 0, 0.45, 0.4, 0.22, 0xd8f0ff, 0x5c9ee0, 1.15);
  const watchGlow = new T.PointLight(0x88c4ff, 3.4, 20);
  watchGlow.position.set(0, 3.2, 1.2);
  darkRoom.add(watchGlow);

  // ——— 东北：邵杨高层公寓开放剖面 (抬升至 y=+4.4，下方为三层城市居民楼主体与暖灯邻户) ———
  const aptBase = cluster(g, 24, -14);
  block(aptBase, 0, Y_APT / 2, 0, 22.4, Y_APT, 15.4, 0x4c4a48);
  block(aptBase, 0, Y_APT - 0.12, 0, 22.8, 0.24, 15.8, 0x6e6a64);
  block(aptBase, 0, 1.15, 7.74, 3.2, 2.2, 0.18, 0x25282c); // 一楼单元门厅
  for (const wy of [1.5, 3.1]) {
    for (const wx of [-8.2, -4.4, 4.4, 8.2]) {
      block(aptBase, wx, wy, 7.74, 2.2, 1.0, 0.10, (wx > 0 && wy > 2) ? 0x3b4856 : 0xffcb80);
    }
  }
  const apt = cluster(g, 24, -14);
  apt.position.y = Y_APT;
  block(apt, 0, 0.16, 0, 22.0, 0.32, 15.0, 0x6e543e);
  block(apt, 0, 2.25, -7.28, 22.0, 4.0, 0.45, 0xaba292);
  block(apt, -10.78, 2.25, 0, 0.45, 4.0, 14.8, 0x9c9282);
  block(apt,  10.78, 2.25, 0, 0.45, 4.0, 14.8, 0x9c9282);
  // 内隔墙分隔厨房（左侧暗室）、客厅（中央）、卧室（右侧）
  block(apt, -3.2, 2.15, -2.6, 0.32, 3.8, 9.2, 0x8a8275);
  block(apt,  4.8, 2.15, -2.6, 0.32, 3.8, 9.2, 0x8a8275);
  // 左侧漆黑厨房：渗血水槽与敞开的渗血冰箱
  block(apt, -7.0, 0.2, -1.8, 7.2, 0.26, 10.6, 0x1e1d20);
  block(apt, -7.4, 0.85, -5.8, 4.8, 1.2, 1.7, 0x454a4e);
  block(apt, -9.2, 1.9, -2.6, 1.8, 3.2, 1.8, 0xd8d6d2); // 白色冰箱
  block(apt, -8.2, 0.36, -2.6, 2.4, 0.08, 2.8, 0x8f161b).name='apartment-blood'; // 涌出的血水
  block(apt, -6.2, 0.36, -4.6, 2.2, 0.08, 1.8, 0x7c1015).name='apartment-blood';
  addEmissiveOrb(apt, -8.25, 2.0, -2.6, 0.24, 0xfff0c4, 0xe8a852, 1.0); // 冰箱冷光
  // 中央客厅：餐桌碗筷与沙发
  block(apt, 0.8, 0.92, -2.4, 3.6, 0.16, 2.2, 0x5c3c28);
  for (const lx of [-0.6, 2.2]) block(apt, lx, 0.56, -2.4, 0.14, 0.68, 1.6, 0x3b2618);
  orb(apt, 0.3, 1.12, -2.4, 0.22, 0xebe4d4).name='apartment-noodles';
  orb(apt, 1.3, 1.12, -2.4, 0.22, 0xebe4d4).name='apartment-noodles';
  block(apt, 0.8, 0.68, 3.2, 5.2, 0.72, 1.8, 0x465258); // 沙发
  // 右侧卧室：床铺与药片床头柜
  block(apt, 8.0, 0.66, -3.4, 3.4, 0.62, 4.2, 0x5c463c);
  block(apt, 8.0, 1.04, -3.4, 3.2, 0.18, 3.9, 0xe8e4dc);
  block(apt, 6.2, 0.68, -4.8, 1.0, 0.72, 1.0, 0x6e4e34);
  const aptLight = new T.PointLight(0xffcb86, 2.6, 26);
  aptLight.position.set(1.0, 4.2, 1.8);
  apt.add(aptLight);

  // ——— 东南：幽暗无限铁门长廊 + 破门盥洗室 + 尽头深红太阳（6.16.alt） ———
  const corr = cluster(g, 24, 17);
  block(corr, 0, 0.16, 0, 34.0, 0.32, 11.4, 0x1a1c22);
  block(corr, 0, 2.35, -5.45, 34.0, 4.2, 0.45, 0x262932); // 背墙（无天花板，无面向读者的前墙）
  block(corr, -16.78, 2.35, 0, 0.45, 4.2, 11.2, 0x262932); // 起点钢铁门墙
  // 六扇紧闭厚重铁门与小观察口
  for (let i = 0; i < 6; i++) {
    const dx = -12.0 + i * 4.4;
    if (i === 3) continue; // 第 4 扇敞开为盥洗室剖面
    block(corr, dx, 1.95, -5.12, 2.2, 3.4, 0.24, 0x454a54);
    block(corr, dx, 2.75, -4.96, 0.65, 0.35, 0.08, 0x101318);
  }
  // 敞开的明亮盥洗室隔间（碎裂镜面 + 血染浴帘 + 暗红漩涡水池）
  const bath = cluster(corr, 1.2, -10.0);
  block(bath, 0, 0.18, 0, 6.4, 0.34, 8.6, 0xd8dfe2);
  block(bath, 0, 2.15, -4.1, 6.4, 3.8, 0.36, 0xe8edf0);
  block(bath, -3.02, 2.15, 0, 0.36, 3.8, 8.4, 0xdce2e6);
  block(bath,  3.02, 2.15, 0, 0.36, 3.8, 8.4, 0xdce2e6);
  block(bath, -1.6, 1.15, -3.4, 1.8, 0.72, 1.1, 0xf2f4f6);
  drum(bath, -1.6, 1.54, -3.4, 0.52, 0.52, 0.08, 0x7c1418, 12); // 血色漩涡
  block(bath, -1.6, 2.45, -3.86, 1.6, 1.2, 0.1, 0xa8c8d8); // 碎镜
  block(bath, 1.6, 1.85, -1.4, 2.2, 3.2, 0.16, 0x8f1e24); // 血染浴帘
  const bathLight = new T.PointLight(0xeef6ff, 2.4, 16);
  bathLight.position.set(0, 3.5, 0.6);
  bath.add(bathLight);
  // 走廊尽头悬浮的深红色“夜晚太阳”
  addEmissiveOrb(corr, 16.5, 2.8, 0, 2.6, 0xff2824, 0xb8080c, 1.45);
  addGlowRing(corr, 16.5, 2.8, 0, 3.6, 0.18, 0xff5a42, 0xa81018, 0.65);
  const redSunGlow = new T.PointLight(0xff3028, 4.6, 36);
  redSunGlow.position.set(14.5, 3.2, 0);
  corr.add(redSunGlow);

  // ——— 正南下沉夹层 (y=-2.2)：6.18 血水走廊与平行私人图书室（经血色下沉阶梯桥接入） ———
  slopedStrip(g, 11, 0.16, 22.6, 11, Y_RIFT + 0.18, 29.0, 6.2, 0x281318, 0.28);
  slopedStrip(g, 11, 0.28, 22.6, 11, Y_RIFT + 0.28, 29.0, 5.4, 0x6c1119, 0.10);
  // 下沉镜面夹层坑壁与底板
  const riftPit = cluster(g, 11.2, 33.0);
  const rpw = 40.0, rpd = 12.4, rph = -Y_RIFT;
  block(riftPit, 0, Y_RIFT - 0.35, 0, rpw + 1.0, 0.72, rpd + 1.0, 0x120a0d);
  block(riftPit, 0, -rph / 2, -rpd / 2 - 0.22, rpw + 0.88, rph + 0.10, 0.44, 0x28181c);
  block(riftPit, -rpw / 2 - 0.22, -rph / 2, 0, 0.44, rph + 0.10, rpd + 0.44, 0x28181c);
  block(riftPit,  rpw / 2 + 0.22, -rph / 2, 0, 0.44, rph + 0.10, rpd + 0.44, 0x28181c);
  block(riftPit, 0, -rph / 2 - 0.08, rpd / 2 + 0.22, rpw + 0.88, rph - 0.12, 0.44, 0x201216);

  const rift = cluster(g, 14, 33);
  rift.position.y = Y_RIFT;
  const wallAged = 0x5c5042;
  const woodDark = 0x3b261b;
  const woodWarm = 0x523424;
  // 西侧：逼仄血水公寓走廊（x: -22 -> 0，局部坐标）
  block(rift, -11, 0.08, 0, 22.8, 0.16, 7.6, 0x2a1416);
  const bloodFloor = new T.Mesh(
    new T.BoxGeometry(22.0, 0.08, 6.8),
    new T.MeshStandardMaterial({ color: 0x6c1119, emissive: 0x2b0508, emissiveIntensity: 0.65, roughness: 0.14, metalness: 0.5 }),
  );
  bloodFloor.position.set(-11, 0.20, 0);
  rift.add(bloodFloor);
  block(rift, -11, 2.25, -3.7, 22.8, 4.2, 0.36, wallAged);
  block(rift, -22.2, 2.25, 0, 0.36, 4.2, 7.6, wallAged);
  for (const dx of [-18.5, -14.0, -9.5, -5.0]) {
    block(rift, dx, 1.45, -3.46, 1.65, 2.7, 0.12, woodDark);
    addEmissiveOrb(rift, dx + 0.58, 1.38, -3.36, 0.06, 0xd4b072, 0x806030, 0.9);
  }
  block(rift, -21.9, 2.0, 0, 0.2, 3.2, 2.6, 0x321018);
  const portal = new T.Mesh(
    new T.BoxGeometry(0.14, 2.8, 2.2),
    new T.MeshStandardMaterial({ color: 0xd02636, emissive: 0xa01824, emissiveIntensity: 0.95, roughness: 0.1, metalness: 0.6 }),
  );
  portal.position.set(-21.75, 1.95, 0);
  rift.add(portal);
  for (const lx of [-16.5, -10.5, -4.5]) {
    block(rift, lx, 3.65, -2.1, 2.2, 0.12, 0.22, 0xe8f0e4);
  }
  for (const [px, pz, rot] of [[-15.2, 1.2, 0.3], [-12.6, -0.8, -0.4], [-7.8, 1.5, 0.2]]) {
    block(rift, px, 0.26, pz, 0.72, 0.03, 0.92, 0xe8dcc2).rotation.y = rot;
  }
  // 东侧：平行夹层 · 血红落日私人图书室（x: 0.5 -> 16.5，局部坐标）
  block(rift, 8.5, 0.12, 0, 16.4, 0.24, 11.4, 0x452d20);
  block(rift, 8.5, 2.6, -5.55, 16.4, 4.9, 0.38, woodDark);
  block(rift, 16.55, 2.6, 0, 0.38, 4.9, 11.4, woodDark);
  block(rift, 0.4, 2.6, -3.4, 0.36, 4.9, 4.5, woodDark);
  block(rift, 0.4, 2.6, 3.6, 0.36, 4.9, 4.0, woodDark);
  const sunsetWin = new T.Mesh(
    new T.BoxGeometry(5.6, 3.9, 0.16),
    new T.MeshStandardMaterial({ color: 0xff6232, emissive: 0xd83218, emissiveIntensity: 0.92, roughness: 0.2 }),
  );
  sunsetWin.position.set(8.5, 2.65, -5.3);
  rift.add(sunsetWin);
  addEmissiveOrb(rift, 8.5, 2.45, -6.9, 1.65, 0xffa058, 0xc82c18, 1.25);
  for (const sx of [3.2, 13.8]) {
    block(rift, sx, 2.3, -4.9, 3.6, 4.3, 0.78, woodDark);
    for (let r = 0; r < 5; r++) {
      for (let k = -3; k <= 3; k++) {
        block(rift, sx + k * 0.44, 0.85 + r * 0.78, -4.68, 0.34, 0.56, 0.52, k % 2 === 0 ? 0xe5d9c4 : 0xcfc2aa);
      }
    }
  }
  block(rift, 8.5, 0.92, -1.0, 4.4, 0.18, 2.2, woodWarm);
  for (const [lx, lz] of [[6.6, -1.8], [10.4, -1.8], [6.6, -0.2], [10.4, -0.2]]) {
    block(rift, lx, 0.48, lz, 0.24, 0.88, 0.24, woodDark);
  }
  block(rift, 8.5, 1.04, -1.0, 1.15, 0.04, 0.82, chalk);
  addEmissiveOrb(rift, 10.0, 1.48, -1.45, 0.18, 0xffc876, 0xd87c24, 1.35);
  const riftCorrLight = new T.PointLight(0xf05252, 4.6, 32);
  riftCorrLight.position.set(-12, 3.8, 1.8);
  rift.add(riftCorrLight);
  const riftLibLight = new T.PointLight(0xff7838, 4.2, 30);
  riftLibLight.position.set(8.5, 3.4, -2.5);
  rift.add(riftLibLight);
  return g;
}

// 7) 5.break 未知 · 悬浮虚空中的桌游店密室剖面（无大地底座，直浮星空虚空）
function buildBoardGameShop() {
  const g = new T.Group();
  const rand = mulberry32(5090);

  // 悬浮木质底盘（无 slab 草地/地图底座，四周留空融入虚空）
  drum(g, 0, -0.18, 0, 8.2, 8.6, 0.36, 0x261d17, 16);
  addGlowRing(g, 0, -0.34, 0, 8.65, 0.08, brass, 0x6e4b1c, 0.72);
  addGlowRing(g, 0, -0.42, 0, 10.6, 0.04, 0x86a8cc, 0x284068, 0.35);

  // 开放式木质圆弧/方形包间剖面（背墙 + 左右侧墙，无天花板、无朝向读者的 +z 正面墙）
  block(g, 0, 0.12, 0, 11.4, 0.24, 9.2, 0x4b3425);
  block(g, 0, 2.05, -4.4, 11.4, 3.8, 0.36, 0x24302c); // 墨绿墙纸背墙
  block(g, -5.52, 2.05, 0, 0.36, 3.8, 9.0, 0x202b28); // 左侧墙
  block(g,  5.52, 2.05, 0, 0.36, 3.8, 9.0, 0x202b28); // 右侧墙
  // 护墙板与暖黄铜腰线
  block(g, 0, 0.65, -4.18, 11.0, 0.85, 0.1, 0x3b261b);
  block(g, 0, 1.10, -4.16, 11.0, 0.08, 0.12, brass);

  // 后墙两侧 TRPG 跑团书架（彩色规则书与桌游盒）
  const boxCols = [0x9e3b35, 0x2e646e, 0xd8a64e, 0x5c3e68, 0x3e6e4a, 0xc87442];
  for (const sx of [-3.4, 3.4]) {
    block(g, sx, 1.95, -3.9, 2.8, 3.2, 0.65, 0x3a251a);
    for (const sy of [1.1, 1.9, 2.7]) {
      for (let k = -2; k <= 2; k++) {
        block(g, sx + k * 0.46, sy, -3.72, 0.38, 0.56, 0.48, boxCols[(Math.abs(k) + Math.floor(sy * 3)) % boxCols.length]);
      }
    }
  }
  // 背墙居中挂钟与微光壁灯
  drum(g, 0, 2.85, -4.16, 0.52, 0.52, 0.12, 0xf2ead6, 16).rotation.x = Math.PI / 2;
  addEmissiveOrb(g, -1.65, 2.75, -4.05, 0.18, 0xffd282, 0xd98428, 1.25);
  addEmissiveOrb(g,  1.65, 2.75, -4.05, 0.18, 0xffd282, 0xd98428, 1.25);

  // 居中大圆桌（深胡桃木 + 墨绿绒面 + 烛光 + 人物卡纸 + 发光二十面骰 d20）
  drum(g, 0, 0.56, -0.2, 0.46, 0.62, 0.72, 0x362318, 10);
  drum(g, 0, 0.96, -0.2, 2.35, 2.42, 0.16, 0x5c3c28, 24);
  drum(g, 0, 1.05, -0.2, 1.98, 1.98, 0.04, 0x204b3e, 24);
  // 四支暖光烛火
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const cx = Math.cos(a) * 1.15, cz = -0.2 + Math.sin(a) * 1.15;
    drum(g, cx, 1.18, cz, 0.07, 0.065, 0.22, 0xf2ead8, 8);
    addEmissiveOrb(g, cx, 1.34, cz, 0.08, 0xffc662, 0xe87820, 1.4);
  }
  // 居中 KP 骰盘与发光 d20 + 角色卡
  block(g, 0, 1.09, -0.2, 0.85, 0.06, 0.85, 0x4b2a22);
  addEmissiveOrb(g, 0, 1.22, -0.2, 0.18, 0xffe49c, 0xd89632, 1.15);
  for (const [px, pz, rot] of [[-1.25, 0.85, 0.3], [1.25, 0.85, -0.3], [0, -1.65, 0]]) {
    block(g, px, 1.08, pz, 0.56, 0.03, 0.72, chalk).rotation.y = rot;
  }
  // KP 高背扶手椅（北侧居中）+ 三张圆凳
  block(g, 0, 0.58, -2.95, 0.96, 0.68, 0.92, 0x5c2428);
  block(g, 0, 1.35, -3.32, 0.96, 1.18, 0.2, 0x4a1d20);
  for (const [sx, sz] of [[-2.9, 0.2], [2.9, 0.2], [0, 2.5]]) {
    drum(g, sx, 0.52, sz, 0.34, 0.38, 0.56, 0x4b3124, 12);
  }

  // 虚空中零星漂浮的微光星尘
  for (let i = 0; i < 26; i++) {
    const a = rand() * Math.PI * 2;
    const r = 9.5 + rand() * 8.5;
    addEmissiveOrb(g, Math.cos(a) * r, -1.5 + rand() * 6.5, Math.sin(a) * r * 0.75, 0.08 + rand() * 0.1, i % 2 === 0 ? 0xffe2a8 : 0x9ec8f0, 0xc89844, 1.0);
  }
  const tableGlow = new T.PointLight(0xffcb82, 3.8, 26);
  tableGlow.position.set(0, 3.8, 1.2);
  g.add(tableGlow);
  return g;
}

// 8) 6.17 / 6.19 夕阳之城 · 秘境卡达斯与猫的星尘阶梯（同人续写专属沙盘）
function buildKadathSunset() {
  const g = new T.Group();
  const rand = mulberry32(6160);
  const marble = 0xdfd5c3;
  const marbleShade = 0xc5b8a2;
  const onyx = 0x262638;
  const onyxMid = 0x35354c;
  const onyxTrim = 0x525474;
  const gold = 0xd6ae62;
  const sunsetRed = 0xff7b42;

  // 浮空云海底座与金色星轨环
  drum(g, 0, -0.5, 2, 34, 38, 0.7, 0x1c1e2a, 24);
  addGlowRing(g, 0, -0.82, 2, 35.5, 0.14, gold, 0x7a5020, 0.45);
  addGlowRing(g, 0, -0.95, 2, 41.0, 0.08, 0x7da4d4, 0x284068, 0.30);

  // ——— 南侧/中央：夕阳之城大理石广场、阶梯与伦道夫·卡特露台 ———
  block(g, 0, 0.15, 11, 28, 0.5, 22, marble);
  block(g, 0, 0.42, 11, 26.4, 0.08, 20.4, marbleShade);
  // 中央黄金喷泉（映出暗红血色镜面水池）
  drum(g, 0, 0.68, 12.5, 4.4, 4.8, 0.48, marble, 24);
  drum(g, 0, 0.96, 12.5, 3.85, 3.85, 0.12, gold, 24);
  const bloodMirror = new T.Mesh(
    new T.CylinderGeometry(3.48, 3.48, 0.08, 24),
    new T.MeshStandardMaterial({ color: 0x7c1420, emissive: 0x3b0810, emissiveIntensity: 0.75, roughness: 0.12, metalness: 0.55 }),
  );
  bloodMirror.name='sunset-fountain-water';
  bloodMirror.position.set(0, 1.01, 12.5);
  g.add(bloodMirror);
  drum(g, 0, 1.55, 12.5, 0.55, 0.82, 1.15, gold, 16);
  addEmissiveOrb(g, 0, 2.25, 12.5, 0.34, 0xffb27a, 0xc84020, 1.1);
  // 四角喷泉暖金街灯与花圃
  for (const [lx, lz] of [[-7.2, 8.2], [7.2, 8.2], [-7.2, 16.8], [7.2, 16.8]]) {
    drum(g, lx, 1.5, lz, 0.11, 0.16, 2.2, 0x383430, 8);
    addEmissiveOrb(g, lx, 2.75, lz, 0.22, 0xffd288, 0xd87c24, 1.25);
    block(g, lx * 1.18, 0.68, lz, 1.9, 0.48, 1.9, marbleShade);
    drum(g, lx * 1.18, 1.05, lz, 0.75, 0.55, 0.45, 0x3d6844, 8);
  }
  // 宽阔阶梯爬升至卡特的夕阳露台（z: 4 -> -4）
  for (let i = 0; i < 8; i++) {
    block(g, 0, 0.55 + i * 0.36, 4.4 - i * 0.85, 12.4 - i * 0.12, 0.36, 0.92, i % 2 === 0 ? marble : marbleShade);
  }
  // 露台本体与雕花围栏
  block(g, 0, 3.25, -4.4, 21.0, 0.48, 7.6, marble);
  for (let x = -9.6; x <= 9.6; x += 2.4) {
    drum(g, x, 4.05, -0.85, 0.18, 0.22, 1.2, marbleShade, 8);
    if (Math.abs(x) >= 6.8) {
      drum(g, x, 5.65, -7.2, 0.36, 0.42, 4.4, marble, 10);
      drum(g, x, 7.95, -7.2, 0.52, 0.38, 0.32, gold, 10);
    }
  }
  block(g, 0, 4.65, -0.85, 20.4, 0.22, 0.34, gold);
  // 露台两侧夕阳之城镀金尖塔与新英格兰山墙
  for (const side of [-1, 1]) {
    const bx = side * 14.2;
    block(g, bx, 2.5, 6.5, 5.8, 4.8, 6.2, 0x9b5a42);
    const roof = new T.Mesh(new T.ConeGeometry(4.4, 3.6, 4), new T.MeshStandardMaterial({ color: 0x3b6058, roughness: 0.65, metalness: 0.2 }));
    roof.position.set(bx, 6.7, 6.5);
    roof.rotation.y = Math.PI / 4;
    g.add(roof);
    drum(g, side * 12.2, 4.8, -1.8, 1.45, 1.9, 8.8, marble, 12);
    const spire = new T.Mesh(new T.ConeGeometry(1.65, 5.4, 12), new T.MeshStandardMaterial({ color: gold, roughness: 0.32, metalness: 0.72 }));
    spire.position.set(side * 12.2, 11.8, -1.8);
    g.add(spire);
    addEmissiveOrb(g, side * 12.2, 14.6, -1.8, 0.28, 0xffdf9a, 0xd8882c, 1.2);
  }
  // 夕阳巨日（悬于露台远方左后侧，避免与尖塔穿插）
  addEmissiveOrb(g, -22, 13.5, -20, 4.4, 0xff8c48, 0xc8321c, 1.15);
  addGlowRing(g, -22, 13.5, -20, 5.7, 0.16, 0xffba78, 0xc85828, 0.48);

  // ——— 北侧核心：秘境卡达斯 · 缟玛瑙峭壁与巍峨黑石巨城 ———
  const kadath = new T.Group();
  kadath.position.set(0, 0, -21.5);
  // 锯齿状缟玛瑙山体底座
  for (let i = 0; i < 11; i++) {
    const px = (i - 5) * 3.1 + (rand() - 0.5) * 1.4;
    const pz = (rand() - 0.5) * 6.5;
    const ph = 7.5 + (5 - Math.abs(i - 5)) * 1.9 + rand() * 3.2;
    const pr = 2.6 + rand() * 2.2;
    const peak = new T.Mesh(
      new T.ConeGeometry(pr, ph, 6),
      new T.MeshStandardMaterial({ color: i % 2 === 0 ? onyx : onyxMid, roughness: 0.42, metalness: 0.38 }),
    );
    peak.position.set(px, ph * 0.42, pz);
    peak.rotation.y = rand() * Math.PI;
    kadath.add(peak);
  }
  // 卡达斯巨型阶梯黑曜石城墙与主堡
  block(kadath, 0, 5.8, 0, 18.5, 4.8, 10.6, onyx);
  block(kadath, 0, 9.2, -0.6, 13.6, 3.8, 8.2, onyxMid);
  block(kadath, 0, 12.2, -1.0, 9.4, 3.6, 6.4, onyx);
  // 城堡正中微光拱门
  block(kadath, 0, 5.0, 5.38, 3.2, 3.2, 0.3, 0x2b2236);
  addEmissiveOrb(kadath, 0, 5.2, 5.55, 0.55, 0xffe0a8, 0xb86820, 1.3);
  // 九座耸入星海的缟玛瑙与银顶尖塔
  const turretSpecs = [
    [0, 18.2, -1.2, 1.75, 11.2, 0x9eb8f0],
    [-4.2, 15.6, -1.4, 1.25, 8.6, gold],
    [4.2, 15.6, -1.4, 1.25, 8.6, gold],
    [-7.6, 11.6, 1.6, 1.15, 7.2, 0x9eb8f0],
    [7.6, 11.6, 1.6, 1.15, 7.2, 0x9eb8f0],
    [-8.6, 10.8, -3.4, 1.05, 6.4, gold],
    [8.6, 10.8, -3.4, 1.05, 6.4, gold],
  ];
  for (const [tx, ty, tz, tr, th, tipCol] of turretSpecs) {
    drum(kadath, tx, ty - th * 0.45, tz, tr * 0.85, tr, th * 0.65, onyx, 8);
    const roof = new T.Mesh(
      new T.ConeGeometry(tr * 1.15, th * 0.55, 8),
      new T.MeshStandardMaterial({ color: onyxTrim, roughness: 0.28, metalness: 0.68 }),
    );
    roof.position.set(tx, ty + th * 0.1, tz);
    kadath.add(roof);
    addEmissiveOrb(kadath, tx, ty + th * 0.38, tz, 0.22, tipCol, 0x3b4880, 1.35);
    // 城堡暗窗中的点点琥珀灯火
    block(kadath, tx, ty - th * 0.35, tz + tr * 0.92, 0.28, 0.52, 0.08, 0xffd07a);
  }
  for (const wx of [-6.0, -3.0, 0, 3.0, 6.0]) {
    block(kadath, wx, 6.8, 5.36, 0.32, 0.62, 0.08, 0xffd07a);
  }
  for (const wx of [-4.2, -1.6, 1.6, 4.2]) {
    block(kadath, wx, 9.8, 3.55, 0.28, 0.56, 0.08, 0xffd07a);
  }
  // 环绕卡达斯主塔的幽蓝星环
  addGlowRing(kadath, 0, 19.6, -1.2, 6.2, 0.12, 0x96b8f2, 0x385090, 0.52);
  addGlowRing(kadath, 0, 17.0, -1.2, 8.8, 0.08, gold, 0x805020, 0.35);
  // 城堡周围盘旋的细小黑翼剪影（夜魇/夏塔克）
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const bx = Math.cos(a) * 12.5, bz = -1.0 + Math.sin(a) * 7.5, by = 14.5 + (i % 3) * 2.2;
    block(kadath, bx, by, bz, 1.5, 0.14, 0.45, 0x0a0b10).rotation.z = Math.sin(a) * 0.35;
  }
  g.add(kadath);

  // ——— 东南侧：6.19 乌撒猫群架起的金色星尘阶梯（弧形伸向虚空） ———
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    const sx = 9.5 + t * 14.5;
    const sy = 0.8 + Math.sin(t * Math.PI) * 3.8 - t * 2.6;
    const sz = 14.5 + t * 10.5;
    const step = block(g, sx, sy, sz, 2.2, 0.14, 1.15, 0xf2d48c);
    step.rotation.y = -0.6;
    if (i % 2 === 0) {
      addEmissiveOrb(g, sx + (i % 4 === 0 ? 0.9 : -0.9), sy + 0.55, sz, 0.12, 0xffe8a6, 0xd8a038, 1.3);
    }
  }
  addGlowRing(g, 24.5, -1.2, 25.5, 2.4, 0.14, 0x9ec6f2, 0x3b66a8, 0.65);

  // 氛围暖冷多光源（照亮卡达斯缟玛瑙棱面与银顶轮廓）
  const sunLight = new T.PointLight(sunsetRed, 4.8, 62);
  sunLight.position.set(-14, 14, -6);
  g.add(sunLight);
  const kadathFront = new T.PointLight(0x98bdf5, 6.2, 58);
  kadathFront.position.set(2, 16, -6);
  g.add(kadathFront);
  const kadathRim = new T.PointLight(0x8cb4f5, 4.4, 52);
  kadathRim.position.set(6, 20, -28);
  g.add(kadathRim);
  const fountainLight = new T.PointLight(0xffb86c, 2.8, 22);
  fountainLight.position.set(0, 3.8, 12.5);
  g.add(fountainLight);
  return g;
}

// 9) 6.20 / 6.21 芝加哥城郊 · 老松树汽车旅馆（含二楼 204/205 剖面与幽暗走廊）
function glowBox(g, x, y, z, w, h, d, color, emissiveIntensity = 0.9) {
  const m = new T.Mesh(
    new T.BoxGeometry(w, h, d),
    new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity, roughness: 0.35 })
  );
  m.position.set(x, y, z);
  g.add(m);
  return m;
}
function pineTree(g, x, y, z, s = 1.0) {
  const tr = new T.Group();
  tr.position.set(x, y, z);
  drum(tr, 0, 1.1 * s, 0, 0.24 * s, 0.32 * s, 2.2 * s, 0x3b2c22, 8);
  const c1 = new T.Mesh(new T.ConeGeometry(1.8 * s, 3.6 * s, 7), new T.MeshStandardMaterial({ color: 0x1d342b, roughness: 0.9 }));
  c1.position.y = 3.2 * s;
  tr.add(c1);
  const c2 = new T.Mesh(new T.ConeGeometry(1.35 * s, 2.8 * s, 7), new T.MeshStandardMaterial({ color: 0x244236, roughness: 0.9 }));
  c2.position.y = 4.8 * s;
  tr.add(c2);
  g.add(tr);
  return tr;
}
function buildPineMotel() {
  const g = new T.Group();
  // 湿润沥青停车场底座
  slab(g, 56, 42, 0x2c3340);
  block(g, 0, 0.14, 1.5, 50, 0.14, 34, 0x343c4b);
  // 停车位黄线（含一号显眼车位）
  for (let i = -3; i <= 3; i++) {
    block(g, i * 4.4 - 4, 0.22, 8.2, 0.14, 0.04, 6.2, 0xa89248);
  }
  // 停在一号车位的深色越野车（车灯微亮）
  const suv = new T.Group();
  suv.position.set(-1.8, 0.24, 8.2);
  block(suv, 0, 0.65, 0, 2.4, 0.85, 4.9, 0x2b3440);
  block(suv, 0, 1.28, -0.3, 2.15, 0.68, 2.9, 0x364150);
  block(suv, 0, 1.32, 0.9, 1.98, 0.48, 0.12, 0x8fb2cf);
  for (const wx of [-1.15, 1.15]) {
    for (const wz of [-1.45, 1.45]) {
      const wheel = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.28, 12), new T.MeshStandardMaterial({ color: 0x121418, roughness: 0.9 }));
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, 0.42, wz);
      suv.add(wheel);
    }
  }
  addEmissiveOrb(suv, -0.78, 0.72, 2.48, 0.18, 0xffe4a0, 0xd8a23e, 1.4);
  addEmissiveOrb(suv, 0.78, 0.72, 2.48, 0.18, 0xffe4a0, 0xd8a23e, 1.4);
  addEmissiveOrb(suv, -0.82, 0.78, -2.48, 0.13, 0xff4c4c, 0xa01e1e, 1.1);
  addEmissiveOrb(suv, 0.82, 0.78, -2.48, 0.13, 0xff4c4c, 0xa01e1e, 1.1);
  g.add(suv);

  // ——— 主楼（L 型两层，二楼面向读者剖开展示 204/205 与走廊！） ———
  const wallDark = 0x3a3e48;
  const trimWood = 0x5c4434;
  // 一楼底座与前台玻璃窗
  block(g, -4.5, 1.6, -7.5, 28, 3.0, 9.5, wallDark);
  glowBox(g, -13.5, 1.5, -2.6, 5.2, 1.6, 0.2, 0xe8b96a, 0.75); // 前台暖光窗
  block(g, -4.5, 3.15, -6.2, 30, 0.34, 12.2, 0x2c303a); // 二楼楼板与外走廊地面
  // 一楼走廊柱子
  for (let i = -3; i <= 3; i++) {
    block(g, i * 4.4 - 4.5, 1.6, -1.6, 0.28, 2.9, 0.28, trimWood);
  }
  // 东侧铁皮消防楼梯（莫里斯与肉傀儡登楼处）
  for (let i = 0; i < 8; i++) {
    block(g, 11.2, 0.4 + i * 0.36, -1.2 - i * 0.65, 2.0, 0.12, 0.62, 0x454c58);
  }
  block(g, 11.2, 3.15, -6.8, 2.4, 0.22, 2.8, 0x3a404c);

  // 二楼开放剖面：面向读者的前墙拆除，保留后墙、隔墙与顶部边缘线
  const floor2Y = 3.32;
  block(g, -4.5, floor2Y + 1.55, -12.0, 28, 3.1, 0.36, 0x434854); // 后墙
  block(g, -18.3, floor2Y + 1.55, -7.4, 0.36, 3.1, 9.2, 0x434854); // 西墙
  block(g, 9.3, floor2Y + 1.55, -7.4, 0.36, 3.1, 9.2, 0x434854); // 东墙
  // 205 与 204 室隔墙 + 走廊隔墙
  block(g, -9.8, floor2Y + 1.5, -8.8, 0.24, 3.0, 6.2, 0x525663); // 205/204 隔墙（留连通门）
  block(g, -1.8, floor2Y + 1.5, -8.8, 0.24, 3.0, 6.2, 0x525663); // 204 东隔墙
  block(g, -4.5, floor2Y + 0.05, -3.5, 27.6, 0.12, 4.4, 0x4a453c); // 泛黄旧走廊地毯
  // 204 室家具：双人床、床头暖灯、诱饵枕头、水桶
  block(g, -6.0, floor2Y + 0.42, -9.5, 3.4, 0.56, 2.6, 0xe8e0d2); // 204 床
  block(g, -6.0, floor2Y + 0.78, -10.3, 2.8, 0.28, 0.85, 0xcfd6de); // 诱饵被卷
  block(g, -3.5, floor2Y + 0.65, -10.6, 1.0, 1.1, 0.9, 0x5a4030); // 床头柜
  addEmissiveOrb(g, -3.5, floor2Y + 1.38, -10.6, 0.2, 0xffd17e, 0xd89238, 1.3);
  drum(g, -7.9, floor2Y + 0.42, -6.8, 0.28, 0.34, 0.62, 0x708ca8, 10); // 电击水桶
  // 205 室家具（奥萝拉避难处）
  block(g, -14.2, floor2Y + 0.42, -9.5, 3.2, 0.56, 2.5, 0xd9e0e8);
  addEmissiveOrb(g, -12.0, floor2Y + 1.32, -10.6, 0.18, 0xffdf9e, 0xc89a48, 1.1);
  // 走廊红色消防栓柜（邵杨伏击盲区）+ 幽绿安全出口灯
  block(g, 1.4, floor2Y + 1.1, -5.6, 0.9, 1.5, 0.45, 0xa82e2e);
  addEmissiveOrb(g, 8.6, floor2Y + 2.4, -3.4, 0.24, 0x54e08a, 0x208048, 1.4);

  // 老松树立式红蓝霓虹招牌（用四根竖向霓虹边框盒子，避免水平光环错误）
  const sign = new T.Group();
  sign.position.set(-12.6, 0.2, 7.6);
  block(sign, 0, 3.6, 0, 0.38, 7.2, 0.38, 0x353b46);
  block(sign, 0, 7.0, 0, 2.4, 4.2, 0.45, 0x20242c);
  glowBox(sign, -1.24, 7.0, 0.24, 0.12, 4.3, 0.12, 0xff5a66, 1.1);
  glowBox(sign, 1.24, 7.0, 0.24, 0.12, 4.3, 0.12, 0xff5a66, 1.1);
  glowBox(sign, 0, 9.16, 0.24, 2.6, 0.12, 0.12, 0x5ec2ff, 1.1);
  glowBox(sign, 0, 4.84, 0.24, 2.6, 0.12, 0.12, 0x5ec2ff, 1.1);
  for (let i = 0; i < 3; i++) {
    glowBox(sign, 0, 8.0 - i * 1.0, 0.26, 1.5, 0.34, 0.08, i === 2 ? 0x62bfff : 0xff6b72, 1.0);
  }
  g.add(sign);

  // 后方松树林（避开前景视线）
  for (const [tx, tz, s] of [[-21, -13, 1.3], [-16, -15, 1.0], [-4, -15.5, 1.4], [8, -14.5, 1.2], [18, -12, 1.5], [21, -5, 1.1]]) {
    pineTree(g, tx, 0.2, tz, s);
  }

  // 月光与霓虹补光，避免雨夜过暗
  const moonFill = new T.PointLight(0xa4c4f0, 9.5, 78);
  moonFill.position.set(-14, 20, 20);
  g.add(moonFill);
  const skyFill = new T.PointLight(0x88a8d8, 6.5, 75);
  skyFill.position.set(14, 18, 12);
  g.add(skyFill);
  const neonGlow = new T.PointLight(0xff5e72, 4.8, 28);
  neonGlow.position.set(-12.6, 7.6, 9.6);
  g.add(neonGlow);
  const roomGlow = new T.PointLight(0xffcf82, 5.2, 26);
  roomGlow.position.set(-5.8, 5.6, -7.2);
  g.add(roomGlow);
  return g;
}

// 10) 6.25 炎国北荒市 · 异常事务局临时安全屋（悬浮剖面沙盘）
function buildBeihuangSafeHouse() {
  const g = new T.Group();
  // 基地浮岛与厚木地板
  slab(g, 38, 28, 0x1b2028);
  block(g, 0, 0.28, 0, 26, 0.36, 18, 0x6f533a);
  // 墙体（前向拆除，保留后墙与左右侧墙）
  block(g, 0, 2.7, -8.8, 26.4, 4.8, 0.48, 0x2f3844);
  block(g, -13.0, 2.7, 0, 0.48, 4.8, 18, 0x2f3844);
  block(g, 13.0, 2.7, 0, 0.48, 4.8, 18, 0x2f3844);
  // 后墙防弹百叶窗（北荒冷蓝夜色透光）
  glowBox(g, -2.5, 3.0, -8.48, 11.2, 2.7, 0.16, 0x5c7ca8, 0.65);
  for (let i = 0; i < 6; i++) {
    block(g, -2.5, 2.0 + i * 0.42, -8.38, 11.0, 0.08, 0.14, 0x2c3642);
  }
  // 门口与两侧明黄隔绝符纸
  block(g, 9.2, 2.1, -8.48, 2.4, 3.8, 0.16, 0x4a382c);
  for (const fx of [7.6, 10.8, -12.68]) {
    glowBox(g, fx, 2.8, fx < 0 ? 1.5 : -8.42, 0.14, 0.9, 0.42, 0xe8c448, 0.6);
  }
  // 中央沙发茶几与冒泡的普洱玻璃壶
  block(g, -2.0, 0.92, -3.8, 6.2, 0.95, 2.1, 0x3b2c25);
  block(g, -2.0, 1.45, -4.65, 6.2, 1.15, 0.55, 0x48352c);
  block(g, -2.0, 0.72, 0.4, 4.4, 0.42, 2.2, 0x8a6d4f);
  drum(g, -2.2, 1.18, 0.4, 0.34, 0.42, 0.55, 0xe59c44, 12); // 玻璃养生壶
  addEmissiveOrb(g, -2.2, 1.25, 0.4, 0.24, 0xffb854, 0xc87420, 1.3);
  // 便携录音笔与红点指示灯
  block(g, -0.9, 1.0, 0.55, 0.48, 0.14, 0.24, 0x1c2026);
  addEmissiveOrb(g, -0.78, 1.1, 0.55, 0.06, 0xff3b3b, 0xc01818, 1.6);
  // 两侧扶手椅（顾玄寒、李华分坐茶几两侧，留出棋子站位空间）
  for (const sx of [-7.8, 3.8]) {
    block(g, sx, 0.85, 1.4, 1.8, 0.9, 1.8, 0x3b2c25);
  }
  // 右侧书桌与三防加密笔记本（幽蓝屏幕光）
  block(g, 7.8, 1.05, -0.5, 4.6, 0.2, 2.4, 0x5c422c);
  for (const [lx, lz] of [[5.8, -1.5], [9.8, -1.5], [5.8, 0.5], [9.8, 0.5]]) {
    block(g, lx, 0.6, lz, 0.22, 0.9, 0.22, 0x443020);
  }
  block(g, 7.8, 1.25, -0.4, 1.35, 0.14, 0.95, 0x2a3038);
  glowBox(g, 7.8, 1.65, -0.82, 1.35, 0.82, 0.12, 0x4ea8e8, 1.0);

  // 暖室灯光 + 电脑冷光
  const warm = new T.PointLight(0xffd28e, 6.8, 38);
  warm.position.set(-2.0, 5.6, 2.0);
  g.add(warm);
  const screenLight = new T.PointLight(0x5eb2ff, 2.6, 14);
  screenLight.position.set(7.8, 2.4, 0.4);
  g.add(screenLight);
  return g;
}

// 11) 6.26 阿卡姆郊外 · 极地科考机场停机坪与南极运输机
function buildArkhamAirfield() {
  const g = new T.Group();
  // 深秋冷风混凝土停机坪
  slab(g, 82, 56, 0x39424e);
  block(g, 0, 0.16, 0, 74, 0.18, 48, 0x4b5462);
  // 跑道中心虚线与两侧琥珀色引航灯
  for (let i = -5; i <= 5; i++) {
    block(g, i * 6.0, 0.27, -14.5, 3.0, 0.04, 0.55, 0xd8c994);
    addEmissiveOrb(g, i * 6.0, 0.42, -19.5, 0.18, 0xffb854, 0xc87c24, 1.2);
    addEmissiveOrb(g, i * 6.0, 0.42, -9.5, 0.18, 0xffb854, 0xc87c24, 1.2);
  }
  // 白色双发极地运输机（尾翼、宽翼、登机舷梯与旋转螺旋桨）
  const plane = new T.Group();
  plane.position.set(-4.5, 0.25, -4.5);
  plane.rotation.y = 0.22;
  block(plane, 0, 2.8, 0, 17.5, 2.6, 3.2, 0xe8edf2); // 机身
  block(plane, 9.6, 2.5, 0, 2.6, 1.9, 2.5, 0xdce3ea); // 机头
  block(plane, 8.8, 3.2, 0, 1.3, 0.72, 2.05, 0x46637e); // 驾驶舱窗
  block(plane, -1.0, 3.6, 0, 3.6, 0.36, 20.5, 0xdce3ea); // 高置主翼
  block(plane, -7.8, 5.2, 0, 2.8, 4.2, 0.36, 0xd8e0e8); // 垂直尾翼
  block(plane, -7.8, 3.6, 0, 2.0, 0.26, 7.6, 0xdce3ea); // 水平尾翼
  // 机身红橙极地条纹
  block(plane, -0.5, 2.6, 1.62, 16.5, 0.42, 0.08, 0xd15d3e);
  block(plane, -0.5, 2.6, -1.62, 16.5, 0.42, 0.08, 0xd15d3e);
  // 双发引擎舱与螺旋桨
  for (const ez of [-4.6, 4.6]) {
    drum(plane, 1.2, 3.1, ez, 0.65, 0.65, 2.8, 0x48525e, 10).rotation.z = Math.PI / 2;
    block(plane, 2.75, 3.1, ez, 0.12, 3.0, 0.24, 0x1c2026);
    block(plane, 2.75, 3.1, ez, 0.12, 0.24, 3.0, 0x1c2026);
  }
  // 机腹登机舷梯
  block(plane, 3.2, 1.2, 3.6, 1.4, 0.18, 3.8, 0x626b78).rotation.x = 0.48;
  g.add(plane);

  // 停机坪南侧铁丝网（丹与邵杨隔网击拳告别处）
  for (let i = -4; i <= 4; i++) {
    block(g, i * 4.2 + 8, 2.0, 12.2, 0.2, 3.6, 0.2, 0x626c78);
  }
  block(g, 8, 3.6, 12.2, 34, 0.14, 0.14, 0x768290);
  block(g, 8, 2.0, 12.2, 34, 0.1, 0.1, 0x5c6672);

  // 两辆极地白色重型越野车 + 物资木箱
  for (const [vx, vz] of [[-13.5, 11.5], [-6.2, 13.5]]) {
    const car = new T.Group();
    car.position.set(vx, 0.24, vz);
    block(car, 0, 0.72, 0, 4.6, 0.9, 2.3, 0xeaeef2);
    block(car, -0.3, 1.38, 0, 2.8, 0.72, 2.08, 0xd8e0e8);
    block(car, 0.9, 1.4, 0, 0.12, 0.48, 1.9, 0x4b6a86);
    addEmissiveOrb(car, 2.32, 0.78, -0.72, 0.16, 0xffe4a0, 0xd8a23e, 1.2);
    addEmissiveOrb(car, 2.32, 0.78, 0.72, 0.16, 0xffe4a0, 0xd8a23e, 1.2);
    g.add(car);
  }
  for (const [cx, cz] of [[-17.5, 6.2], [-15.2, 6.8], [-16.0, 4.4]]) {
    block(g, cx, 0.75, cz, 1.6, 1.0, 1.2, 0x3b444e);
  }

  // 秋暮天光与停机坪泛光灯
  const duskKey = new T.PointLight(0xffd8a8, 8.8, 105);
  duskKey.position.set(-22, 24, 20);
  g.add(duskKey);
  const coldFill = new T.PointLight(0x9bc4f0, 7.0, 105);
  coldFill.position.set(22, 22, -16);
  g.add(coldFill);
  return g;
}

export function buildRegionMap(regionId) {
  if (regionId === 'depths') return buildDepths();
  if (regionId === 'jianghai') return buildJianghai();
  if (regionId === 'jianghaiSchool') return buildJianghaiSchool();
  if (regionId === 'jianghaiAlt') return buildJianghaiAlt();
  if (regionId === 'boardGameShop') return buildBoardGameShop();
  if (regionId === 'kadathSunset') return buildKadathSunset();
  if (regionId === 'pineMotel') return buildPineMotel();
  if (regionId === 'beihuangSafeHouse') return buildBeihuangSafeHouse();
  if (regionId === 'arkhamAirfield') return buildArkhamAirfield();
  if (regionId === 'shallowDream') return buildShallowDream();
  if (regionId === 'dreamlands') return buildDreamlands();
  if (regionId === 'chicago') return buildChicago();
  if (regionId === 'harvard') return buildHarvard();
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
