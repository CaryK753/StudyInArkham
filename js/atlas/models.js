/**
 * 主要角色与配角的专属低精度 3D 棋子模型定义（供第一卷及后续各卷复用）。
 * 不依赖头顶姓名牌，仅通过配色、帽饰、发廓与胸前/底座特征辨识角色。
 */
import * as T from '../../assets/vendor/three/three.module.min.js';
import { SUPPORT_PAWNS } from './volume-six-support-pawns.js?v=20261228a';

const shapes = new Map();
const paints = new Map();
export const brass = 0xd8aa5c, jade = 0x2a6e66, chalk = 0xebe0c6;
export const slate = 0x29424f, ink = 0x1d2b30, beam = 0x623b2f, oxblood = 0x8f3a2e;

export function solid(parent, geometry, color, x, y, z) {
  if (!paints.has(color)) paints.set(color, new T.MeshStandardMaterial({ color, roughness: 0.84, metalness: 0.08 }));
  const mesh = new T.Mesh(geometry, paints.get(color));
  mesh.position.set(x, y, z);
  mesh.receiveShadow = mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function shape(key, create) {
  if (!shapes.has(key)) shapes.set(key, create());
  return shapes.get(key);
}

export function block(root, x, y, z, w, h, d, color) {
  const mesh = solid(root, shape('cube', () => new T.BoxGeometry()), color, x, y, z);
  mesh.scale.set(w, h, d);
  return mesh;
}

export function drum(root, x, y, z, bottom, top, height, color, n = 12) {
  const key = [bottom, top, height, n].join('/');
  return solid(root, shape(key, () => new T.CylinderGeometry(top, bottom, height, n)), color, x, y, z);
}

export function orb(root, x, y, z, radius, color) {
  const mesh = solid(root, shape('sphere', () => new T.DodecahedronGeometry(1, 0)), color, x, y, z);
  mesh.scale.setScalar(radius);
  return mesh;
}

export function cluster(root, x, z, angle = 0, size = 1) {
  const group = new T.Group();
  group.position.set(x, 0, z);
  group.rotation.y = angle;
  group.scale.setScalar(size);
  root.add(group);
  return group;
}

// 专属角色棋子外观表：配色、身高、身宽、特征配件
export const PAWN_DESIGNS = {
  ...SUPPORT_PAWNS,
  邵杨:   { body: 0xd99b38, accent: 0x263136, hair: 0x1d2226, skin: 0xebd3b3, scale: 1.06, width: 1.0,  trait: 'elder_sign' },
  '“伊斯1219”': { body: 0xc29348, accent: 0x2a363c, hair: 0x1d2226, skin: 0xebd3b3, scale: 1.06, width: 1.0, trait: 'elder_sign' },
  '伊斯1925':   { body: 0xc29348, accent: 0x2a363c, hair: 0x1d2226, skin: 0xebd3b3, scale: 1.06, width: 1.0, trait: 'elder_sign' },
  德克斯特: { body: 0x3b2333, accent: 0x9b3632, hair: 0x17181c, skin: 0xc19874, scale: 1.18, width: 0.94, trait: 'nyar_hat' },
  戴尔:   { body: 0x265963, accent: 0x7b5336, hair: 0x6c665c, skin: 0xe3c7a7, scale: 1.12, width: 1.05, trait: 'professor' },
  史都华: { body: 0x252c38, accent: 0xc2ccd4, hair: 0x12151b, skin: 0xe8e0d6, scale: 1.14, width: 0.96, trait: 'shoggoth' },
  查理:   { body: 0x9e3b35, accent: 0x33534e, hair: 0x6a4731, skin: 0xf1dec8, scale: 1.16, width: 1.18, trait: 'quartz' },
  格蕾:   { body: 0x3e6b6b, accent: 0xede5d2, hair: 0x3c2c24, skin: 0xf0e0cd, scale: 0.98, width: 0.9,  trait: 'bob_book' },
  约书亚: { body: 0x2e3038, accent: 0xd8a1b2, hair: 0xeef0eb, skin: 0xf4f2ee, scale: 1.06, width: 0.9,  trait: 'seer_key' },
  // 配角棋子
  邵父:   { body: 0x345e6e, accent: 0xc4a77b, hair: 0x222528, skin: 0xe5caab, scale: 1.08, width: 1.08 },
  邵母:   { body: 0x9f4b44, accent: 0xefe3cb, hair: 0x2c201b, skin: 0xebd3ba, scale: 1.0,  width: 0.96, trait: 'bun' },
  空乘:   { body: 0x35697c, accent: 0xd9a84e, hair: 0x2b2420, skin: 0xebd6bd, scale: 1.02, width: 0.92, trait: 'cap' },
  家长:   { body: 0x8f5642, accent: 0xd9c7a6, hair: 0x2a2320, skin: 0xe2c6a6, scale: 1.04, width: 1.06 },
  艾伦:   { body: 0x303f54, accent: 0xb9c7d1, hair: 0x796353, skin: 0xf0d4c8, scale: 1.08, width: 1.02 },
  卡特:   { body: 0x7c3a54, accent: 0xe6d5b8, hair: 0x2b1f1e, skin: 0xebd6c0, scale: 1.02, width: 0.95, trait: 'bun' },
  阿米蒂奇: { body: 0x5c3728, accent: 0xc8a468, hair: 0xd6d2c7, skin: 0xe2c9ae, scale: 1.1, width: 1.06, trait: 'spectacles' },
  威尔女士: { body: 0x4d3458, accent: 0xc8a062, hair: 0x1c181e, skin: 0xeee0d0, scale: 1.04, width: 0.94, trait: 'witch_brim' },
  吉尔曼: { body: 0x324b69, accent: 0x9eb8c4, hair: 0x453b31, skin: 0xe5cfba, scale: 1.06, width: 0.96, trait: 'professor' },
  夜行者: { body: 0x1b2d34, accent: 0x6ba89b, hair: 0x12181c, skin: 0x9cb3ad, scale: 1.08, width: 1.0,  trait: 'hood' },
  // 第二卷新增角色棋子
  丹:     { body: 0x26323e, accent: 0x5c96a4, hair: 0x201c1a, skin: 0xe6d3c0, scale: 1.12, width: 1.0,  trait: 'spectacles' },
  安:     { body: 0x4b384e, accent: 0xd9a86c, hair: 0x1a151b, skin: 0xecd9c6, scale: 1.04, width: 0.94, trait: 'bun' },
  希尔斯: { body: 0x3b2c26, accent: 0xc9964c, hair: 0x28211c, skin: 0xe2c5a6, scale: 1.1,  width: 1.08, trait: 'cap' },
  杜拉吉: { body: 0x6e443c, accent: 0xd8c6a8, hair: 0x4d3c34, skin: 0xe4c7a8, scale: 1.02, width: 1.08, trait: 'bun' },
  莫娜:   { body: 0x586b72, accent: 0xded4c0, hair: 0x4c3626, skin: 0xedd8c6, scale: 0.98, width: 0.92 },
  道格拉斯:{ body: 0x38464d, accent: 0xc9a86c, hair: 0x9a968e, skin: 0xe0c4a6, scale: 1.08, width: 1.08, trait: 'spectacles' },
  奥萝拉: { body: 0x2c5c4b, accent: 0xe0bc6e, hair: 0x8f5932, skin: 0xf2e1ce, scale: 1.01, width: 0.92, trait: 'bun' },
  李华:   { body: 0x2c3844, accent: 0xd0a252, hair: 0x1b1e22, skin: 0xe5caab, scale: 1.10, width: 1.02, trait: 'spectacles' },
  '伦道夫·卡特': { body:0xd6cbb2,accent:0x93816c,hair:0x78614e,skin:0xe6c6ab,scale:1.10,width:.98 },
  西蒙:   { body: 0x657077, accent: 0x353c40, hair: 0x1d2226, skin: 0xe7d4c8, scale: 0.94, width: 0.86 },

  // 名称别名映射（消除 2.x 等章节因全名/名氏差异回退为灰棋的问题）
  亨利:       { body: 0x5c3728, accent: 0xc8a468, hair: 0xd6d2c7, skin: 0xe2c9ae, scale: 1.10, width: 1.06, trait: 'spectacles' },
  博比:       { body: 0x3b2c26, accent: 0xc9964c, hair: 0x28211c, skin: 0xe2c5a6, scale: 1.10, width: 1.08, trait: 'cap' },
  杜拉吉夫人: { body: 0x6e443c, accent: 0xd8c6a8, hair: 0x4d3c34, skin: 0xe4c7a8, scale: 1.02, width: 1.08, trait: 'bun' },
  道格拉斯探长:{ body: 0x38464d, accent: 0xc9a86c, hair: 0x9a968e, skin: 0xe0c4a6, scale: 1.08, width: 1.08, trait: 'spectacles' },
  瑟蕾娜:     { body: 0x7c3a54, accent: 0xe6d5b8, hair: 0x2b1f1e, skin: 0xebd6c0, scale: 1.02, width: 0.95, trait: 'bun' },
  白发男生:   { body: 0x2e3038, accent: 0xd8a1b2, hair: 0xeef0eb, skin: 0xf4f2ee, scale: 1.06, width: 0.90, trait: 'seer_key' },

  // 第一至第六卷补全角色棋子
  金发女生:   { body: 0x4d747a, accent: 0xebe2ce, hair: 0xdcb86a, skin: 0xf2e0cc, scale: 0.98, width: 0.92, trait: 'bun' },
  人影:       { body: 0x1c242c, accent: 0x5c6a72, hair: 0x12161b, skin: 0x2c343c, scale: 1.12, width: 1.02, trait: 'hood' },
  皮洛森教授: { body: 0x683c34, accent: 0xd4ae68, hair: 0x7c7268, skin: 0xe4cbb0, scale: 1.09, width: 1.06, trait: 'professor' },
  爱丽丝:     { body: 0x587862, accent: 0xebe4d2, hair: 0x5c3e2c, skin: 0xf0decb, scale: 0.98, width: 0.92, trait: 'bun' },
  安妮:       { body: 0x33363e, accent: 0xf0e8d8, hair: 0xd6b068, skin: 0xf3e2ce, scale: 0.97, width: 0.92, trait: 'ribbon_book' },
  哈维:       { body: 0x5b4a38, accent: 0xd8c49e, hair: 0x6b6054, skin: 0xe4cab0, scale: 1.10, width: 1.04, trait: 'professor' },
  露希娅:     { body: 0x9e6478, accent: 0xf2e8da, hair: 0x583e2e, skin: 0xf4e3d2, scale: 0.82, width: 0.84, trait: 'bun' },
  跟踪者:     { body: 0x2b2826, accent: 0x5e5c54, hair: 0x1e1c1b, skin: 0xd8bfa6, scale: 1.08, width: 1.04, trait: 'cap' },
  小报主编:   { body: 0x7e684c, accent: 0xece2cc, hair: 0x6a5c50, skin: 0xe8d0b8, scale: 1.02, width: 0.96, trait: 'spectacles' },
  乔:         { body: 0x3f5e4e, accent: 0xd6bd94, hair: 0x2e2520, skin: 0xe6ccb2, scale: 1.02, width: 0.94, trait: 'cap' },
  简森:       { body: 0x6f8c86, accent: 0xdce2de, hair: 0x4d3d32, skin: 0xdfc9b6, scale: 1.06, width: 0.96, trait: 'bandaged' },
  护士:       { body: 0xdce6e2, accent: 0x6a9692, hair: 0x4e3a2e, skin: 0xf1dfd0, scale: 0.98, width: 0.92, trait: 'nurse_cap' },

  // 第三卷 · 皮克曼 / 昆扬 / 江海
  '纳尔逊·皮克曼': { body: 0x5e3c36, accent: 0xcfa868, hair: 0x6b5c4e, skin: 0xe5ccb2, scale: 1.10, width: 1.04, trait: 'gentleman' },
  '尼尔森·皮克曼': { body: 0x5e3c36, accent: 0xcfa868, hair: 0x6b5c4e, skin: 0xe5ccb2, scale: 1.10, width: 1.04, trait: 'gentleman' },
  让:         { body: 0x4d3f68, accent: 0xd9b86c, hair: 0x1a1920, skin: 0xd1a988, scale: 0.97, width: 0.90, trait: 'knyan_crest' },
  吉因阿耿:   { body: 0x4a2e4c, accent: 0xd8ae58, hair: 0x1a151c, skin: 0xcca280, scale: 1.12, width: 1.02, trait: 'knyan_crest' },
  昆扬人:     { body: 0x2c4654, accent: 0xb89658, hair: 0x181c22, skin: 0xcaa07e, scale: 1.08, width: 1.00, trait: 'knyan_crest' },
  闫良:       { body: 0xb8663a, accent: 0xebd8b8, hair: 0x22201e, skin: 0xe8cfb0, scale: 1.10, width: 1.08, trait: 'scarf' },
  林娴:       { body: 0x4b3f5a, accent: 0xc8bed6, hair: 0x1a1b20, skin: 0xecd7c4, scale: 1.00, width: 0.94, trait: 'hood_tail' },

  // 第四卷 · 塞勒姆 / 草甸山 / 澳洲 / 苍山
  小维:       { body: 0x7a4e64, accent: 0xdcccd8, hair: 0x262028, skin: 0xefded0, scale: 0.96, width: 0.90, trait: 'bun' },
  '小柯顿·马瑟': { body: 0x443a34, accent: 0xeee8dc, hair: 0x4a3828, skin: 0xebd6c0, scale: 0.94, width: 0.92, trait: 'puritan' },
  马瑟大人:   { body: 0x282428, accent: 0xede8dc, hair: 0x82807c, skin: 0xdfc6ae, scale: 1.14, width: 1.08, trait: 'puritan' },
  '凯夏·梅森': { body: 0x3c2538, accent: 0x8e6b84, hair: 0x3c343a, skin: 0xe4d4c6, scale: 1.02, width: 0.94, trait: 'witch_brim' },
  艾莉:       { body: 0xa66a5c, accent: 0xf0e2cc, hair: 0x7b563c, skin: 0xf2e0cc, scale: 0.97, width: 0.92, trait: 'bun' },
  '奥伯伦·詹金': { body: 0x4c2228, accent: 0xc8964e, hair: 0x1b1718, skin: 0xe2d4c8, scale: 1.12, width: 0.96, trait: 'gentleman' },
  神秘男子:   { body: 0x222630, accent: 0x687288, hair: 0x14171e, skin: 0x262a34, scale: 1.12, width: 0.98, trait: 'shadow_collar' },
  苍山女孩:   { body: 0xa67c5c, accent: 0xe8dcc4, hair: 0x1e1b18, skin: 0xe8cfb4, scale: 0.92, width: 0.90, trait: 'bun' },

  // 第五卷 · 苍山 / 江海艺术区 / 休幕桌游店
  邵堂:       { body: 0x7b8c6e, accent: 0xe4d9be, hair: 0x1c2024, skin: 0xecd5ba, scale: 0.80, width: 0.84, trait: 'jade_seal' },
  大伯:       { body: 0x3e6282, accent: 0xc4b496, hair: 0x2e2d2c, skin: 0xd8b898, scale: 1.08, width: 1.10 },
  沈山:       { body: 0x7a7165, accent: 0xe6dfd2, hair: 0x242220, skin: 0xefe5da, scale: 1.04, width: 0.90, trait: 'apron' },
  齐颜:       { body: 0x537278, accent: 0xebe2d0, hair: 0x2e2420, skin: 0xefdccc, scale: 1.00, width: 0.92, trait: 'scarf' },
  钟辰:       { body: 0x393638, accent: 0x803845, hair: 0x281e1c, skin: 0xe6d4c2, scale: 1.12, width: 0.98, trait: 'spectacles' },
  KP:         { body: 0x1c1e26, accent: 0xd4aa54, hair: 0x14161c, skin: 0x242830, scale: 1.12, width: 1.02, trait: 'plague_mask' },

  // 第六卷 · 芝加哥 / 密大听证 / 北荒
  顾玄寒:     { body: 0x3e5872, accent: 0xcbd6e2, hair: 0x1c2228, skin: 0xe8d2bc, scale: 1.08, width: 0.96, trait: 'spectacles' },
  莫里斯:     { body: 0x5c3e32, accent: 0x9e8462, hair: 0x241e1c, skin: 0xdec2a8, scale: 1.10, width: 1.06, trait: 'cap' },
  里德:       { body: 0x324256, accent: 0xbac4ce, hair: 0x26282e, skin: 0xe6ceb8, scale: 1.10, width: 1.02, trait: 'spectacles' },
  韦恩斯科特: { body: 0x7d6542, accent: 0xe6dbc4, hair: 0xbcb29e, skin: 0xe8d2bc, scale: 1.11, width: 1.06, trait: 'gentleman' },
  韦斯特:     { body: 0xebefe8, accent: 0x863638, hair: 0x523c2c, skin: 0xefdccc, scale: 1.06, width: 0.98, trait: 'spectacles' },
};

/**
 * 构建单个静态角色棋子（可被后续各卷直接按角色名复用）
 * @param {number} sizeMult 室外沙盘使用 ~0.68 保持与建筑比例协调，室内特写使用 ~1.0 贴合家具比例
 */
export function buildCharacterPawn(root, name, x, z, sizeMult = 1, pose) {
  const spec = name==='钟辰' && pose==='casual' ? {...PAWN_DESIGNS[name],body:0xc2b39c,accent:0x455448} : PAWN_DESIGNS[name] || { body: 0x6d756f, accent: brass, hair: ink, skin: chalk, scale: 1.02, width: 1.0 };
  const g = cluster(root, x, z, 0, spec.scale * sizeMult);
  const w = spec.width;

  // 经典西洋棋底座（深墨 + 暗黄铜圈）
  drum(g, 0, 0.055, 0, 0.44 * w, 0.43 * w, 0.11, ink, 24);
  drum(g, 0, 0.135, 0, 0.42 * w, 0.35 * w, 0.07, brass, 24);

  // 躯干（带轻微收腰的立体棋身）
  drum(g, 0, 0.25, 0, 0.35 * w, 0.27 * w, 0.18, spec.body, 14);
  drum(g, 0, 0.61, 0, 0.29 * w, 0.18 * w, 0.62, spec.body, 12);
  drum(g, 0, 0.92, 0, 0.19 * w, 0.28 * w, 0.15, spec.accent, 14);
  drum(g, 0, 1.01, 0, 0.26 * w, 0.24 * w, 0.06, brass, 16);

  // 头部与发冠基础
  orb(g, 0, 1.27, 0, 0.24, spec.skin);
  const hairCap = orb(g, 0, 1.37, -0.05, 0.23, spec.hair);
  hairCap.scale.set(0.23 * 1.06, 0.23 * 0.72, 0.23 * 1.02);

  // 角色专属辨识特征
  switch (spec.trait) {
    case 'elder_sign': {
      // 邵杨：斜挎书包带 + 胸前黄铜旧印星徽 + 微翘黑发簇
      const strap = block(g, 0, 0.64, 0.21, 0.07, 0.72, 0.05, 0x4d3426);
      strap.rotation.z = 0.45;
      const sign = drum(g, 0, 0.79, 0.245, 0.11, 0.11, 0.04, 0xf2c96b, 5);
      sign.rotation.x = Math.PI / 2;
      block(g, 0.08, 1.49, 0.02, 0.12, 0.11, 0.18, spec.hair).rotation.z = -0.35;
      break;
    }
    case 'nyar_hat': {
      // 德克斯特/奈亚：高礼帽 + 暗红领结/袋巾 + 金表链 + 手中黑金宣传册
      drum(g, 0, 1.46, 0, 0.39, 0.39, 0.045, ink, 20);
      drum(g, 0, 1.61, 0, 0.23, 0.21, 0.28, ink, 16);
      drum(g, 0, 1.50, 0, 0.235, 0.235, 0.04, oxblood, 16);
      block(g, 0, 0.76, 0.23, 0.07, 0.28, 0.04, oxblood);
      block(g, 0.29, 0.56, 0.08, 0.14, 0.26, 0.06, 0x261d18);
      block(g, 0.29, 0.56, 0.115, 0.10, 0.18, 0.015, brass);
      break;
    }
    case 'professor': {
      // 戴尔/吉尔曼：呢帽 + 细框金丝眼镜横条 + 斜挎邮差包与卷图
      drum(g, 0, 1.45, 0, 0.36, 0.35, 0.045, spec.accent, 18);
      drum(g, 0, 1.56, 0, 0.22, 0.19, 0.18, spec.accent, 14);
      block(g, 0, 1.29, 0.235, 0.28, 0.055, 0.03, brass);
      block(g, -0.27, 0.49, 0.04, 0.14, 0.24, 0.22, 0x6b452e);
      const scroll = drum(g, 0.25, 0.62, 0.12, 0.055, 0.055, 0.42, chalk, 10);
      scroll.rotation.z = -0.3;
      break;
    }
    case 'shoggoth': {
      // 史都华：严整领带夹 + 底座四周若隐若现的漆黑原生质触须暗纹
      block(g, 0, 0.75, 0.22, 0.065, 0.30, 0.04, ink);
      block(g, 0, 0.80, 0.245, 0.09, 0.025, 0.02, 0xc8d2da);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const wisp = drum(g, Math.cos(a) * 0.46, 0.12, Math.sin(a) * 0.46, 0.075, 0.01, 0.22, 0x0e1316, 6);
        wisp.rotation.z = Math.cos(a) * 0.45;
        wisp.rotation.x = Math.sin(a) * 0.45;
      }
      break;
    }
    case 'quartz': {
      // 查理：宽厚双肩 + 胸前晶莹白水晶吊坠 + 暖棕格纹领口
      block(g, 0, 0.76, 0.24, 0.11, 0.18, 0.06, 0xd8eff2);
      orb(g, 0, 0.66, 0.25, 0.065, 0xe8fafc);
      break;
    }
    case 'bob_book': {
      // 格蕾：利落短发波波头 + 象牙丝带 + 手持观测笔记册
      block(g, 0, 1.24, -0.06, 0.48, 0.26, 0.38, spec.hair);
      block(g, 0, 0.84, 0.22, 0.12, 0.06, 0.04, 0xebe5d2);
      block(g, 0.24, 0.60, 0.14, 0.16, 0.24, 0.06, 0x4c372a);
      block(g, 0.24, 0.60, 0.175, 0.11, 0.17, 0.015, chalk);
      break;
    }
    case 'seer_key': {
      // 约书亚：垂肩月白长发 + 宽檐深礼帽 + 银色门之钥徽章 + 粉红微光双眸点
      block(g, 0, 1.15, -0.14, 0.46, 0.42, 0.22, spec.hair);
      drum(g, 0, 1.44, 0, 0.38, 0.38, 0.04, 0x202228, 18);
      drum(g, 0, 1.54, 0, 0.22, 0.18, 0.19, 0x202228, 14);
      orb(g, -0.08, 1.28, 0.22, 0.032, 0xe3889e);
      orb(g, 0.08, 1.28, 0.22, 0.032, 0xe3889e);
      orb(g, 0, 0.82, 0.23, 0.06, 0xd8dce0);
      block(g, 0, 0.72, 0.23, 0.03, 0.14, 0.03, 0xd8dce0);
      break;
    }
    case 'witch_brim': {
      // 威尔女士：典雅宽檐学者帽
      drum(g, 0, 1.46, 0, 0.44, 0.41, 0.045, ink, 18);
      drum(g, 0, 1.60, 0, 0.22, 0.08, 0.30, ink, 12);
      break;
    }
    case 'spectacles': {
      block(g, 0, 1.29, 0.235, 0.28, 0.055, 0.03, brass);
      break;
    }
    case 'cap': {
      drum(g, 0, 1.45, 0.02, 0.25, 0.22, 0.12, spec.body, 14);
      block(g, 0, 1.40, 0.19, 0.28, 0.03, 0.14, spec.accent);
      break;
    }
    case 'bun': {
      orb(g, 0, 1.38, -0.22, 0.12, spec.hair);
      break;
    }
    case 'hood': {
      const hood = orb(g, 0, 1.33, -0.03, 0.30, spec.body);
      hood.scale.set(0.30 * 1.06, 0.30 * 1.08, 0.30 * 1.08);
      break;
    }
    case 'hood_tail': {
      // 林娴：宽大帽衫兜帽 + 身后微翘的蜥蜴尾巴
      const hood = orb(g, 0, 1.33, -0.04, 0.29, spec.body);
      hood.scale.set(0.29 * 1.05, 0.29 * 1.06, 0.29 * 1.06);
      const t1 = drum(g, 0, 0.24, -0.34, 0.06, 0.042, 0.38, 0x3b4840, 8);
      t1.rotation.x = -0.82;
      const t2 = drum(g, 0.08, 0.17, -0.56, 0.04, 0.018, 0.30, 0x4b5c50, 8);
      t2.rotation.x = -1.25;
      t2.rotation.z = -0.25;
      break;
    }
    case 'ribbon_book': {
      // 安妮：金色卷发侧丝带 + 酒红领结 + 手持皮面笔记
      orb(g, 0, 1.24, -0.14, 0.22, spec.hair);
      block(g, -0.20, 1.36, -0.04, 0.09, 0.12, 0.07, 0x262930);
      block(g, 0, 0.86, 0.22, 0.13, 0.07, 0.04, 0x863238);
      block(g, 0.25, 0.60, 0.14, 0.15, 0.24, 0.06, 0x5c3e2c);
      break;
    }
    case 'bandaged': {
      // 简森：病号服缠绕绷带与微乱发簇
      drum(g, 0, 1.35, 0, 0.255, 0.255, 0.085, 0xebe6dc, 16);
      block(g, 0.12, 1.27, 0.21, 0.11, 0.07, 0.04, 0xebe6dc);
      break;
    }
    case 'nurse_cap': {
      // 圣玛丽护士：白色翼帽与胸前红十字徽章
      block(g, 0, 1.49, 0.02, 0.30, 0.12, 0.14, 0xf2f6f4);
      block(g, 0, 1.49, 0.095, 0.08, 0.026, 0.015, oxblood);
      block(g, 0, 1.49, 0.095, 0.026, 0.08, 0.015, oxblood);
      break;
    }
    case 'gentleman': {
      // 皮克曼/奥伯伦·詹金/韦恩斯科特：礼帽 + 领巾/手杖
      drum(g, 0, 1.45, 0, 0.36, 0.36, 0.042, spec.body, 18);
      drum(g, 0, 1.56, 0, 0.22, 0.20, 0.20, spec.body, 14);
      block(g, 0, 0.78, 0.22, 0.08, 0.22, 0.04, spec.accent);
      drum(g, 0.32, 0.56, 0.12, 0.026, 0.026, 0.96, ink, 8);
      orb(g, 0.32, 1.06, 0.12, 0.048, brass);
      break;
    }
    case 'knyan_crest': {
      // 昆扬人（让/吉因阿耿/护卫）：古金额环 + 胸前章鱼头铸币徽章
      drum(g, 0, 1.38, 0, 0.26, 0.26, 0.045, spec.accent, 16);
      const coin = drum(g, 0, 0.78, 0.23, 0.095, 0.095, 0.036, spec.accent, 12);
      coin.rotation.x = Math.PI / 2;
      break;
    }
    case 'scarf': {
      // 闫良/齐颜：立体围巾圈与垂襟
      drum(g, 0, 0.98, 0, 0.27, 0.27, 0.10, spec.accent, 16);
      block(g, 0.11, 0.74, 0.23, 0.11, 0.34, 0.05, spec.accent);
      break;
    }
    case 'puritan': {
      // 1692 塞勒姆清教徒（马瑟父子）：宽檐高顶帽 + 宽白领
      drum(g, 0, 1.44, 0, 0.40, 0.40, 0.042, ink, 18);
      drum(g, 0, 1.58, 0, 0.23, 0.19, 0.25, ink, 14);
      block(g, 0, 1.47, 0.21, 0.11, 0.07, 0.025, brass);
      drum(g, 0, 0.95, 0, 0.33, 0.24, 0.08, spec.accent, 16);
      break;
    }
    case 'shadow_collar': {
      // 4.27 澳洲神秘男子（钟辰）：竖起深色风衣高领 + 压低宽帽檐遮掩面部
      drum(g, 0, 1.06, -0.02, 0.29, 0.31, 0.24, spec.body, 14);
      drum(g, 0, 1.42, 0.02, 0.37, 0.35, 0.04, 0x161920, 18);
      drum(g, 0, 1.52, 0, 0.22, 0.19, 0.18, 0x161920, 14);
      break;
    }
    case 'jade_seal': {
      // 邵堂：胸前微微泛青的大夏龙印方玉挂坠
      block(g, 0, 0.76, 0.23, 0.12, 0.12, 0.055, 0x7bc2a8);
      break;
    }
    case 'apron': {
      // 沈山：沾染微彩的艺术家围裙与手持画笔/刮刀
      block(g, 0, 0.56, 0.21, 0.28, 0.56, 0.05, 0xd8d0c0);
      block(g, -0.05, 0.62, 0.24, 0.08, 0.10, 0.015, 0x5288a8);
      block(g, 0.06, 0.48, 0.24, 0.09, 0.08, 0.015, 0x9b5a8a);
      drum(g, 0.29, 0.66, 0.12, 0.022, 0.022, 0.42, 0x4c3728, 6).rotation.z = -0.25;
      break;
    }
    case 'plague_mask': {
      // 5.break 桌游店 KP：深黑兜帽斗篷 + 金边鸟嘴面具 + 胸前守秘人帷幕
      const hood = orb(g, 0, 1.33, -0.04, 0.31, spec.body);
      hood.scale.set(0.31 * 1.06, 0.31 * 1.10, 0.31 * 1.08);
      const beak = drum(g, 0, 1.24, 0.32, 0.085, 0.016, 0.30, 0xdbd3c2, 6);
      beak.rotation.x = Math.PI / 2 + 0.18;
      orb(g, -0.085, 1.30, 0.22, 0.04, spec.accent);
      orb(g,  0.085, 1.30, 0.22, 0.04, spec.accent);
      block(g, 0, 0.72, 0.25, 0.34, 0.24, 0.035, 0x2f2520);
      block(g, 0, 0.72, 0.27, 0.28, 0.18, 0.012, spec.accent);
      break;
    }
    default:
      break;
  }
  return g;
}

// 随剧情季节实时切换的树冠材质（仅秋季呈现红黄落叶色，冬/春/夏严格禁止黄树）
const SEASON_PALETTES = {
  autumn: {
    deciduous: [0xb6582c, 0xdca03c, 0xcf7232],
    evergreen: [0x1e5046, 0x356b56, 0x4b7a58],
  },
  winter: {
    deciduous: [0x8c9aa4, 0xdce5ec, 0xb2c0ca],
    evergreen: [0x1c3d38, 0x2c524a, 0xc8d8e0],
  },
  summer: {
    deciduous: [0x3a6a38, 0x528446, 0x457640],
    evergreen: [0x1e5046, 0x326a52, 0x487c54],
  },
  spring: {
    deciduous: [0x4c8244, 0x6ba058, 0x5c904e],
    evergreen: [0x22584c, 0x38725a, 0x528a62],
  },
};

const deciduousMats = SEASON_PALETTES.autumn.deciduous.map(
  (c) => new T.MeshStandardMaterial({ color: c, roughness: 0.86, metalness: 0.04 }),
);
const evergreenMats = SEASON_PALETTES.autumn.evergreen.map(
  (c) => new T.MeshStandardMaterial({ color: c, roughness: 0.86, metalness: 0.04 }),
);
// 冬季专属树顶积雪盖层材质（非冬季自动隐藏，冬季覆盖在每棵树冠顶部）
const snowCapMat = new T.MeshStandardMaterial({ color: 0xf0f6fa, roughness: 0.92, metalness: 0.02 });
snowCapMat.visible = false;

export function setFoliageSeason(season = 'autumn') {
  const pal = SEASON_PALETTES[season] || SEASON_PALETTES.autumn;
  pal.deciduous.forEach((hex, i) => {
    deciduousMats[i].color.setHex(hex);
    deciduousMats[i].emissive.setHex(0x000000);
    deciduousMats[i].emissiveIntensity = 0;
  });
  pal.evergreen.forEach((hex, i) => {
    evergreenMats[i].color.setHex(hex);
    evergreenMats[i].emissive.setHex(0x000000);
    evergreenMats[i].emissiveIntensity = 0;
  });
  snowCapMat.visible = season === 'winter';
}

// 星之彩局部异常生态控制（仅影响 center + radius 内的一小块树木，绝不污染其他区域或共享材质）
const _tmpTreePos = new T.Vector3();
const ANOMALY_OVERGROWTH_PAL = [
  { color: 0x1d5e54, emissive: 0x104c48, inten: 0.42 }, // 深渊翡翠
  { color: 0x3b326c, emissive: 0x2c1a64, inten: 0.48 }, // 幽暗紫外
  { color: 0x1c4a6e, emissive: 0x10386e, inten: 0.44 }, // 靛蓝折射
  { color: 0x2e5e3e, emissive: 0x184c28, inten: 0.40 }, // 荧光苔绿
];

function restoreTree(obj) {
  if (obj.userData.baseScale !== undefined) {
    obj.scale.setScalar(obj.userData.baseScale);
  }
  if (!obj.userData.origMats) return;
  obj.userData.origMats.forEach(({ mesh, mat }) => {
    if (mesh.material && mesh.material !== mat) mesh.material.dispose?.();
    mesh.material = mat;
  });
  delete obj.userData.origMats;
}

export function setFoliageAnomaly(mode = 'none', group = null, center = null, radius = 12) {
  if (!group) return;
  group.updateMatrixWorld(true);
  let idx = 0;
  group.traverse((obj) => {
    if (!obj.userData?.isTree) return;
    restoreTree(obj);
    if (mode === 'none' || !center) return;
    obj.getWorldPosition(_tmpTreePos);
    const dist = Math.hypot(_tmpTreePos.x - center.x, _tmpTreePos.z - center.z);
    if (dist > radius) return; // 仅一小块受影响，远处树木保持正常

    const falloff = Math.max(0.25, 1 - dist / Math.max(1, radius));
    const base = obj.userData.baseScale || 1;
    const pal = ANOMALY_OVERGROWTH_PAL[(idx++) % ANOMALY_OVERGROWTH_PAL.length];
    const saved = [];
    let layer = 0;
    obj.traverse((child) => {
      if (!child.isMesh) return;
      const mat = child.material;
      if (mat === snowCapMat || mat === beam) return;
      saved.push({ mesh: child, mat });
      const cloned = mat.clone();
      if (mode === 'overgrowth') {
        cloned.color.setHex(pal.color);
        cloned.emissive.setHex(pal.emissive);
        // 同一棵树使用统一异变色系，顶部略微泛出莹光渐变，避免彩虹积木感
        cloned.emissiveIntensity = pal.inten * (0.45 + 0.35 * falloff + 0.14 * (layer++));
      } else if (mode === 'withered') {
        cloned.color.setHex(0x565250);
        cloned.emissive.setHex(0x161220);
        cloned.emissiveIntensity = 0.14 * falloff;
      }
      child.material = cloned;
    });
    obj.userData.origMats = saved;
    if (mode === 'overgrowth') {
      const sXZ = 1 + (0.28 + 0.18 * falloff);
      const sY  = 1 + (0.42 + 0.28 * falloff);
      obj.scale.set(base * sXZ, base * sY, base * sXZ);
    } else if (mode === 'withered') {
      obj.scale.set(base * 0.72, base * 0.76, base * 0.72);
    }
  });
}

export function tree(root, x, z, scale = 1, fall = false) {
  const g = cluster(root, x, z, 0, scale);
  g.userData.isTree = true;
  g.userData.baseScale = scale;
  drum(g, 0, 0.55, 0, 0.13, 0.07, 1.1, beam, 6);
  const sph = shape('sphere', () => new T.DodecahedronGeometry(1, 0));
  if (fall) {
    [
      [0, 1.43, 0, 0.85, deciduousMats[0]],
      [0.24, 1.85, 0.07, 0.61, deciduousMats[1]],
      [-0.35, 1.52, 0.25, 0.49, deciduousMats[2]],
    ].forEach(([ox, oy, oz, r, mat]) => {
      const m = new T.Mesh(sph, mat);
      m.position.set(ox, oy, oz);
      m.scale.setScalar(r);
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    });
    // 冬季阔叶树顶盖雪帽
    const cap1 = new T.Mesh(sph, snowCapMat);
    cap1.position.set(0.14, 2.22, 0.06);
    cap1.scale.set(0.68, 0.26, 0.64);
    g.add(cap1);
    const cap2 = new T.Mesh(sph, snowCapMat);
    cap2.position.set(-0.28, 1.86, 0.22);
    cap2.scale.set(0.46, 0.20, 0.44);
    g.add(cap2);
  } else {
    [
      [0, 1.1, 0, 0.76, 1.68, evergreenMats[0]],
      [0, 1.72, 0, 0.58, 1.5, evergreenMats[1]],
      [0, 2.2, 0, 0.38, 1.25, evergreenMats[2]],
    ].forEach(([cx, cy, cz, r, h, mat]) => {
      const geo = shape(`pine/${r}/${h}`, () => new T.CylinderGeometry(0, r, h, 7));
      const m = new T.Mesh(geo, mat);
      m.position.set(cx, cy, cz);
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    });
    // 冬季针叶松顶厚雪帽
    const pineCapGeo = shape('pine/snowcap', () => new T.CylinderGeometry(0, 0.44, 0.92, 7));
    const pineCap = new T.Mesh(pineCapGeo, snowCapMat);
    pineCap.position.set(0, 2.46, 0);
    g.add(pineCap);
  }
}

function roof(g, w, h, d, paint) {
  const a = w / 2 + 0.1, b = d / 2 + 0.14;
  for (const sign of [-1, 1]) {
    const slab = block(g, 0, h + 0.36, sign * b / 2, 2 * a, 0.14, Math.hypot(0.8, b), paint);
    slab.rotation.x = sign * Math.atan2(0.8, b);
  }
  block(g, 0, h + 0.78, 0, 2 * a + 0.1, 0.1, 0.13, beam);
  for (const side of [-1, 1]) {
    const face = drum(g, side * (a - 0.13), h + 0.23, 0, 0.82, 0.82, 0.09, chalk, 3);
    face.rotation.z = Math.PI / 2;
    face.scale.x = b / 0.74;
  }
}

export function house(root, x, z, w, d, h, wall = 0xbe8455, roofTint = slate, angle = 0) {
  const g = cluster(root, x, z, angle);
  block(g, 0, h / 2, 0, w, h, d, wall);
  block(g, 0, 0.14, 0, w + 0.12, 0.28, d + 0.12, 0x7b6753);
  const bays = Math.max(2, Math.floor(w / 0.72));
  for (let y = 0.72; y < h - 0.1; y += 0.84) {
    for (let i = 0; i < bays; i++) {
      const px = ((i + 0.5) / bays - 0.5) * w;
      block(g, px, y, d / 2 + 0.02, 0.31, 0.48, 0.06, ink);
      block(g, px, y + 0.03, d / 2 + 0.055, 0.2, 0.3, 0.035, i % 3 === 0 ? brass : 0x7aaeb3);
    }
    block(g, 0, y + 0.32, 0, w + 0.08, 0.065, d + 0.08, chalk);
  }
  roof(g, w, h, d, roofTint);
  block(g, 0, 0.52, d / 2 + 0.075, 0.5, 1.0, 0.08, beam);
  return g;
}

/**
 * 新英格兰殖民地复折屋顶民宅（区分于密大校园建筑：木百叶板、双折陡坡顶、红砖烟囱）
 */
export function colonialHouse(root, x, z, w, d, h, siding = 0x6c7c80, roofTint = 0x2a2d30, angle = 0) {
  const g = cluster(root, x, z, angle);
  block(g, 0, h / 2, 0, w, h, d, siding);
  block(g, 0, 0.16, 0, w + 0.16, 0.32, d + 0.16, 0x56544e);
  const cols = Math.max(2, Math.floor(w / 0.95));
  for (let y = 0.78; y < h - 0.18; y += 0.95) {
    for (let i = 0; i < cols; i++) {
      const px = ((i + 0.5) / cols - 0.5) * w;
      block(g, px, y, d / 2 + 0.03, 0.28, 0.48, 0.06, chalk);
      block(g, px, y, d / 2 + 0.065, 0.18, 0.38, 0.03, i % 2 === 0 ? 0xffd27a : 0x2b3e48);
    }
  }
  // 经典复折屋顶（Gambrel roof）
  for (const s of [-1, 1]) {
    const low = block(g, 0, h + 0.45, s * (d * 0.42), w + 0.22, 0.16, d * 0.45, roofTint);
    low.rotation.x = s * 0.92;
    const top = block(g, 0, h + 0.96, s * (d * 0.18), w + 0.22, 0.15, d * 0.42, roofTint);
    top.rotation.x = s * 0.34;
  }
  block(g, -w * 0.32, h + 1.0, -d * 0.16, 0.48, 1.35, 0.48, 0x6b3a30); // 砖烟囱
  block(g, 0, 0.48, d / 2 + 0.12, 0.92, 0.12, 0.42, chalk); // 门廊雨棚
  block(g, 0, 0.45, d / 2 + 0.05, 0.44, 0.9, 0.07, 0x3b2820);
  return g;
}

/**
 * 阿卡姆 Downtown 1920s 商业街铺（平顶女儿墙、底层遮篷橱窗、黄铜招牌）
 */
export function townStorefront(root, x, z, w, d, h, brick = 0x7c463c, awning = 0x2e5e54, angle = 0) {
  const g = cluster(root, x, z, angle);
  block(g, 0, h / 2, 0, w, h, d, brick);
  block(g, 0, h + 0.14, 0, w + 0.24, 0.28, d + 0.24, 0x45413e); // 女儿墙压顶
  block(g, 0, h + 0.32, d / 2 + 0.02, w * 0.86, 0.16, 0.18, chalk);
  // 底层大橱窗与条纹遮篷
  block(g, 0, 0.56, d / 2 + 0.03, w * 0.84, 0.92, 0.06, 0x243438);
  block(g, 0, 0.56, d / 2 + 0.065, w * 0.72, 0.72, 0.03, 0xe8ba68);
  const awn = block(g, 0, 1.15, d / 2 + 0.36, w * 0.92, 0.12, 0.72, awning);
  awn.rotation.x = 0.28;
  // 上层对称窄窗
  const cols = Math.max(2, Math.floor(w / 0.88));
  for (let y = 1.9; y < h - 0.25; y += 0.95) {
    for (let i = 0; i < cols; i++) {
      const px = ((i + 0.5) / cols - 0.5) * w;
      block(g, px, y, d / 2 + 0.03, 0.3, 0.52, 0.06, ink);
      block(g, px, y, d / 2 + 0.065, 0.2, 0.38, 0.03, i % 3 === 1 ? 0xffd27a : 0x45626d);
    }
  }
  return g;
}

/**
 * 低地南区拥挤廉价公寓（灰暗外墙、锈蚀铁梯、平顶水箱）
 */
export function tenementBlock(root, x, z, w, d, h, wall = 0x6b645c, angle = 0) {
  const g = cluster(root, x, z, angle);
  block(g, 0, h / 2, 0, w, h, d, wall);
  block(g, 0, h + 0.12, 0, w + 0.14, 0.24, d + 0.14, 0x3b3835);
  const cols = Math.max(3, Math.floor(w / 0.82));
  for (let y = 0.8; y < h - 0.2; y += 0.86) {
    for (let i = 0; i < cols; i++) {
      const px = ((i + 0.5) / cols - 0.5) * w;
      block(g, px, y, d / 2 + 0.03, 0.26, 0.44, 0.05, ink);
      block(g, px, y, d / 2 + 0.06, 0.17, 0.32, 0.025, (i + Math.round(y)) % 4 === 0 ? 0xe0aa5c : 0x2a3336);
    }
  }
  // 铁梯阳台与斜梯
  for (let fy = 1.1; fy < h - 0.2; fy += 1.05) {
    block(g, w / 2 + 0.26, fy, 0, 0.52, 0.08, 1.05, ink);
  }
  block(g, w / 2 + 0.42, h * 0.48, 0.2, 0.08, h * 0.72, 0.08, ink).rotation.x = 0.32;
  // 屋顶旧木水箱
  drum(g, -w * 0.24, h + 0.65, -d * 0.15, 0.42, 0.42, 0.78, 0x4d3a2c, 10);
  drum(g, -w * 0.24, h + 1.16, -d * 0.15, 0.46, 0, 0.34, 0x2d2b29, 10);
  return g;
}

/**
 * 新英格兰白色/石砌尖顶教堂（阿卡姆基督教堂）
 */
export function gothicChurch(root, x, z, scale = 1) {
  const g = cluster(root, x, z, 0, scale);
  block(g, 0, 1.6, 0, 3.8, 3.2, 5.2, 0xd8d2c4);
  roof(g, 3.8, 3.2, 5.2, 0x2e353a);
  // 钟塔与白色尖顶
  block(g, 0, 2.8, 2.4, 1.85, 5.6, 1.85, 0xe4dec8);
  drum(g, 0, 6.2, 2.4, 1.25, 0.72, 1.4, 0xede8da, 8);
  drum(g, 0, 8.2, 2.4, 0.68, 0.04, 2.9, 0x353f44, 8);
  // 彩色玫瑰窗
  drum(g, 0, 2.35, 3.35, 0.56, 0.56, 0.1, brass, 16).rotation.x = Math.PI / 2;
  drum(g, 0, 2.35, 3.39, 0.44, 0.44, 0.06, 0xa84336, 16).rotation.x = Math.PI / 2;
  block(g, 0, 0.65, 3.35, 0.78, 1.3, 0.1, 0x452d22);
  return g;
}

export function tower(root, x, z, h, point = true) {
  const g = cluster(root, x, z);
  block(g, 0, h / 2, 0, 1.48, h, 1.5, 0x977355);
  for (const a of [-0.65, 0.65]) for (const b of [-0.68, 0.68]) {
    block(g, a, h / 2, b, 0.22, h + 0.3, 0.22, chalk);
    drum(g, a, h + 0.37, b, 0.17, 0, 0.52, slate, 4);
  }
  block(g, 0, h, 0, 1.72, 0.22, 1.74, chalk);
  if (point) drum(g, 0, h + 0.94, 0, 1.16, 0.04, 1.88, slate, 4).rotation.y = Math.PI / 4;
  drum(g, 0, h - 0.66, 0.84, 0.4, 0.4, 0.12, brass, 24).rotation.x = Math.PI / 2;
  for (const angle of [0, 1.3]) block(g, 0, h - 0.64, 0.91, 0.05, 0.5, 0.04, ink).rotation.z = angle;
}

export function pineLine(root, points) {
  for (const [x, z, height, autumn] of points) tree(root, x, z, height, autumn);
}

export function lectern(root, x, z) {
  block(root, x, 0.42, z, 1.02, 0.84, 0.68, beam);
  block(root, x, 0.88, z, 1.16, 0.11, 0.82, 0xd89f56);
  block(root, x, 0.96, z, 0.72, 0.06, 0.58, chalk);
  block(root, x, 0.48, z + 0.36, 0.38, 0.4, 0.04, brass);
}

export function bookshelf(root, x, z, width = 4.4) {
  const g = cluster(root, x, z);
  block(g, 0, 1.85, -0.26, width, 3.7, 0.24, beam);
  for (let r = 0; r < 4; r++) {
    const y = r * 0.88;
    block(g, 0, y + 0.12, 0, width + 0.1, 0.15, 0.86, 0x4d3226);
    for (let b = 0; b < Math.floor(width * 3.5); b++) {
      const h = 0.42 + ((b + 3 * r) % 4) * 0.07;
      const bx = b * 0.27 - width / 2 + 0.28;
      block(g, bx, y + 0.21 + h / 2, 0.1, 0.22, h, 0.4, [jade, oxblood, 0x47403d, 0xa28049][(b + r) % 4]);
      block(g, bx, y + 0.32, 0.31, 0.18, 0.03, 0.02, brass);
    }
  }
  block(g, 0, 3.74, 0, width + 0.24, 0.22, 0.94, 0x4a2f22);
  return g;
}
