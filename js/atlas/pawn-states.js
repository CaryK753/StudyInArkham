import {addSimonCompanion} from './simon-companion.js?v=20270103pawn1';
import * as T from '../../assets/vendor/three/three.module.min.js';
import {block,cluster,drum,orb,brass,ink,chalk,buildCharacterPawn} from './models.js?v=chen6';

function animal(root,x,z,scale,canine) {
  const g=cluster(root,x,z,0,scale);
  const fur=canine ? 0x214f59 : 0x56372b;
  orb(g,0,.59,0,.33,fur).scale.set(.68,.87,1.79);
  for (const sign of [-1,1]) {
    for(const f of [-1,1]) {
      block(g,sign*.15,.27,f*.34,.13,.51,.14,fur).rotation.x=.12*f;
      block(g,sign*.15,.055,f*.34+.05,.16,.11,.21,ink);
    }
    drum(g,sign*.13,1.01,.44,0,.12,.32,ink,4);
    orb(g,sign*.11,.84,.68,.045,canine ? 0x7affdc : brass);
  }
  orb(g,0,.8,.49,.25,fur);
  block(g,0,.74,.82,.22,.21,.35,ink);
  if(canine) {
    drum(g,0,.71,1.15,.036,.036,.51,0x68d5bc,7).rotation.x=Math.PI/2;
    for (let i=0;i<4;i++) block(g,0,.92-i*.045,.1-i*.15,.085,.29,.12,ink).rotation.x=-.46;
  }
  g.rotation.y=canine ? -Math.PI/2 : .91;
  return g;
}

// 第四卷 4.4 的伊斯解剖，球形三眼头部与两蟹钳、四红喇叭分别位于触手末端。
function yithCone(root,x,z,scale) {
  const g=cluster(root,x,z,0,scale);
  drum(g,0,.06,0,.43,.45,.12,0xc0c8ba,16);
  drum(g,0,.53,0,.09,.43,.86,0x718475,16);
  for(const side of [-1,1]) {
    drum(g,side*.3,1.05,0,.035,.045,.58,brass,8).rotation.z=side*-.82;
    for(const claw of [-1,1]) {
      drum(g,side*.51+claw*.06,1.32,0,.025,.06,.2,0xa38d59,5).rotation.z=claw*-.4;
    }
  }
  drum(g,.13,1.19,.13,.04,.05,.68,0x96a06f,8);
  orb(g,.13,1.54,.13,.18,0xd4c788);
  for(const [x,y] of [[.06,1.52],[.2,1.52],[.13,1.62]])orb(g,x,y,.285,.038,ink);
  for(let i=0;i<4;i++)orb(g,-.01+i*.09,1.71,.13,.037,0x86614e);
  for(let i=0;i<8;i++)drum(g,-.01+i*.04,1.31,.27,.012,.012,.19,0x4c8059,5);
  drum(g,-.16,1.1,-.15,.04,.05,.55,0x96a06f,8);
  for(let i=0;i<4;i++)drum(g,-.3+i*.09,1.38,-.15,.053,.025,.12,0x9e514a,8);
  return g;
}

// 第六卷专属：灰毛黑纹狸花猫形态邵杨（'cat'）与乌撒小黑猫（'blackCat'）
function ellip(root, x, y, z, r, sx, sy, sz, color) {
  const m = orb(root, x, y, z, r, color);
  m.scale.set(r * sx, r * sy, r * sz);
  return m;
}

function catPawn(root, x, z, scale, isBlack = false) {
  // 体型精致小巧（约合人类棋子身高 ~62% 狸花 / ~50% 小黑猫）
  const g = cluster(root, x, z, 0, scale * (isBlack ? 0.68 : 0.80));
  const fur = isBlack ? 0x1b1f26 : 0x8d9398;       // 乌撒黑猫 vs 灰毛狸花猫
  const stripe = isBlack ? 0x101318 : 0x383d44;    // 狸花黑纹
  const belly = isBlack ? 0x262b34 : 0xdad4c8;     // 胸腹浅毛
  const earInner = isBlack ? 0x5c424b : 0xc99392;  // 耳廓淡粉
  const eyeCol = isBlack ? 0x76e0a8 : 0xf2bc48;    // 黑猫碧眸 vs 狸花琥珀眸

  // 经典小号西洋棋底座（暗墨 + 黄铜/银圈）
  drum(g, 0, 0.045, 0, 0.34, 0.32, 0.09, ink, 20);
  drum(g, 0, 0.105, 0, 0.31, 0.27, 0.045, isBlack ? 0x8c96a4 : brass, 20);

  // 蹲坐/轻伏的猫躯（前胸浅毛 + 背部三道狸花条纹）
  ellip(g, 0, 0.34, -0.02, 0.22, 0.92, 1.15, 1.24, fur);
  ellip(g, 0, 0.35, 0.16, 0.14, 0.88, 0.96, 0.62, belly);
  if (!isBlack) {
    for (const tz of [-0.12, 0.0, 0.12]) {
      block(g, 0, 0.52, tz, 0.30, 0.042, 0.055, stripe);
    }
  }
  // 前爪与后腿
  for (const s of [-1, 1]) {
    drum(g, s * 0.11, 0.21, 0.18, 0.055, 0.065, 0.20, fur, 8);
    ellip(g, s * 0.11, 0.135, 0.22, 0.058, 1.0, 0.65, 1.2, belly);
    ellip(g, s * 0.16, 0.23, -0.12, 0.10, 0.72, 1.0, 1.2, fur);
  }
  // 圆润猫首、额纹、尖耳、亮眸与鼻吻
  ellip(g, 0, 0.68, 0.14, 0.19, 1.08, 0.94, 0.96, fur);
  if (!isBlack) {
    block(g, 0, 0.84, 0.23, 0.11, 0.045, 0.075, stripe);
  }
  for (const s of [-1, 1]) {
    const ear = drum(g, s * 0.13, 0.89, 0.12, 0.078, 0.014, 0.18, fur, 4);
    ear.rotation.z = -s * 0.22;
    ear.rotation.y = Math.PI / 4;
    const inner = drum(g, s * 0.13, 0.87, 0.155, 0.042, 0.01, 0.11, earInner, 4);
    inner.rotation.z = -s * 0.22;
    orb(g, s * 0.078, 0.69, 0.31, 0.032, eyeCol); // 猫眼
  }
  orb(g, 0, 0.64, 0.33, 0.024, 0xd89aa0); // 小粉鼻
  // 若是乌撒黑猫，颈间带一枚暗红项圈与铜铃
  if (isBlack) {
    drum(g, 0, 0.53, 0.11, 0.15, 0.15, 0.038, 0x8a3430, 14);
    orb(g, 0, 0.50, 0.25, 0.038, brass);
  }
  // 上翘弯曲的条纹猫尾
  const tail1 = drum(g, 0, 0.40, -0.31, 0.038, 0.034, 0.32, stripe, 8);
  tail1.rotation.x = -0.58;
  const tail2 = drum(g, 0, 0.62, -0.40, 0.033, 0.027, 0.26, fur, 8);
  tail2.rotation.x = 0.25;
  orb(g, 0, 0.75, -0.36, 0.032, stripe);
  return g;
}

// 第四卷 4.13 的南极古老者：五棱桶状躯干、基底五叶足、折叠膜翼与五角海星头冠
function elderThing(root, x, z, scale) {
  const g = cluster(root, x, z, 0, scale * 1.12);
  const bodyCol = 0x3b4844;
  const ridgeCol = 0x26312e;
  const wingCol = 0x202a29;
  const crownCol = 0x9ca98e;
  const footCol = 0x6f8069;

  // 经典西洋棋底座
  drum(g, 0, 0.055, 0, 0.48, 0.46, 0.11, ink, 20);
  drum(g, 0, 0.135, 0, 0.45, 0.39, 0.06, 0x8d9b84, 20);

  // 基底五叶足/触手
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const foot = drum(g, Math.cos(a) * 0.30, 0.21, Math.sin(a) * 0.30, 0.09, 0.04, 0.24, footCol, 6);
    foot.rotation.z = -Math.cos(a) * 0.58;
    foot.rotation.x = Math.sin(a) * 0.58;
  }

  // 五棱桶状躯干（中段略鼓，带五条深色纵棱）
  drum(g, 0, 0.44, 0, 0.22, 0.34, 0.40, bodyCol, 5);
  drum(g, 0, 0.86, 0, 0.34, 0.24, 0.46, bodyCol, 5);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + Math.PI / 5;
    const rib = block(g, Math.cos(a) * 0.31, 0.66, Math.sin(a) * 0.31, 0.075, 0.72, 0.075, ridgeCol);
    rib.rotation.y = -a;
  }

  // 折叠在背侧与肩侧的五片膜质扇翼
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const wing = block(g, Math.cos(a) * 0.40, 0.78, Math.sin(a) * 0.40, 0.04, 0.64, 0.26, wingCol);
    wing.rotation.y = -a;
    wing.rotation.z = -Math.cos(a) * 0.24;
    wing.rotation.x = Math.sin(a) * 0.24;
  }

  // 颈环与五角星形头冠（五枚尖端配暗红眼点）
  drum(g, 0, 1.15, 0, 0.16, 0.19, 0.14, footCol, 10);
  drum(g, 0, 1.28, 0, 0.24, 0.20, 0.14, crownCol, 5);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const arm = drum(g, Math.cos(a) * 0.27, 1.32, Math.sin(a) * 0.27, 0.068, 0.018, 0.30, crownCol, 5);
    arm.rotation.z = -Math.cos(a) * 1.15;
    arm.rotation.x = Math.sin(a) * 1.15;
    orb(g, Math.cos(a) * 0.34, 1.36, Math.sin(a) * 0.34, 0.036, 0xc94f3d);
  }
  // 顶部纤毛束
  orb(g, 0, 1.40, 0, 0.11, 0xb7c2a3);
  return g;
}

// 第三卷 3.4 的幽嘶蛇人：青铜绿鳞躯干、眼镜蛇兜帽头颅、赤金竖瞳与暗石权杖
function serpentMan(root, x, z, scale) {
  const g = cluster(root, x, z, 0, scale * 1.06);
  const scaleCol = 0x355342;
  const darkScale = 0x20352a;
  const bellyCol = 0x869a74;
  const robeCol = 0x3b2a2c;

  // 经典西洋棋底座
  drum(g, 0, 0.055, 0, 0.43, 0.42, 0.11, ink, 20);
  drum(g, 0, 0.135, 0, 0.40, 0.34, 0.065, 0xb88b4a, 20);

  // 盘绕后曳的蛇尾
  const tail1 = drum(g, 0.06, 0.22, -0.34, 0.095, 0.065, 0.40, darkScale, 8);
  tail1.rotation.x = -0.92;
  const tail2 = drum(g, 0.18, 0.16, -0.56, 0.065, 0.028, 0.34, scaleCol, 8);
  tail2.rotation.x = -1.32;
  tail2.rotation.z = -0.42;

  // 细长鳞躯与古铜祭袍腰带
  drum(g, 0, 0.26, 0, 0.32, 0.25, 0.20, robeCol, 12);
  drum(g, 0, 0.62, 0, 0.25, 0.17, 0.58, scaleCol, 10);
  block(g, 0, 0.64, 0.19, 0.16, 0.50, 0.06, bellyCol);
  drum(g, 0, 0.92, 0, 0.19, 0.27, 0.14, 0x9b723c, 12);

  // 蛇颈、宽展蛇冠兜帽与尖吻
  drum(g, 0, 1.07, 0.03, 0.11, 0.12, 0.20, scaleCol, 10);
  ellip(g, 0, 1.24, -0.02, 0.26, 1.32, 1.06, 0.42, darkScale);
  ellip(g, 0, 1.26, 0.10, 0.18, 0.88, 0.82, 1.35, scaleCol);
  block(g, 0, 1.22, 0.26, 0.15, 0.11, 0.18, scaleCol);
  for (const s of [-1, 1]) {
    orb(g, s * 0.085, 1.29, 0.24, 0.034, 0xe84d35);
  }

  // 右侧黑曜石青铜蛇杖
  drum(g, 0.32, 0.72, 0.10, 0.032, 0.032, 1.26, 0x262220, 8);
  orb(g, 0.32, 1.39, 0.10, 0.072, 0xc94234);
  return g;
}

export function storyPawn(root,name,x,z,scale,pose) {
  if (pose==='hound' || pose==='downDog') return animal(root,x,z,scale,pose==='hound');
  if (pose==='yith') return yithCone(root,x,z,scale);
  if (pose==='elderThing') return elderThing(root,x,z,scale);
  if (pose==='serpentMan') return serpentMan(root,x,z,scale);
  if (pose==='cat') return catPawn(root,x,z,scale,false);
  if (pose==='blackCat') return catPawn(root,x,z,scale,true);
  const g=buildCharacterPawn(root,name,x,z,scale,pose);
  if(name==='钟辰' && pose!=='casual'){
    block(g,0,.68,.24,.054,.34,.026,0x803845);
    block(g,.12,.75,.223,.09,.032,.03,0xefe7cc).rotation.z=.15;
  }
  addSimonCompanion(g,pose,name);
  if (pose==='bound') {
    for(const y of [.44,.56,.68]) drum(g,0,y,0,.31,.31,.066,0xc09859,16);
    block(g,0,1.21,.227,.32,.105,.052,chalk);
  }
  if (pose==='crutch') {
    for(const side of [-1,1]) block(g,.49+side*.06,.84,0,.05,.4,.06,brass).rotation.z=side*.28;
    block(g,.49,.35,0,.066,.7,.066,brass);
    block(g,.49,1.05,0,.39,.09,.13,ink);
    block(g,.49,.045,0,.096,.09,.09,ink);
  }
  return g;
}

export function settlePawn(pawn,pose,height) {
  if(pose==='standing') return;
  if(pose==='resting') pawn.rotation.x=-Math.PI/2;
  else if(pose==='slumped') pawn.rotation.x=Math.PI/2;
  else if(pose==='downDog') pawn.rotation.z=Math.PI/2;
  else if(pose==='fallen') pawn.rotation.z=-Math.PI/2;
  else return;
  // 旋转后从底座、发型与附件的实际最低点贴合地面或床面。
  const bounds = new T.Box3().setFromObject(pawn);
  pawn.position.y += height - bounds.min.y;
}
