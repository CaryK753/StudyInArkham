import * as T from '../../assets/vendor/three/three.module.min.js';
import {block,cluster,drum,orb,brass,ink,chalk,buildCharacterPawn} from './models.js?v=20261226g';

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

// 伊斯伟大种族圆锥体棋子（参考 cg-4-yith-conclave.webp：青铜绿虹彩圆锥身、黄铜环饰、四条顶生触肢与双目）
function yithCone(root, x, z, scale) {
  const g = cluster(root, x, z, 0, scale);
  const body = 0x5c7262;
  const trim = 0x8e7d52;
  // 圆形底座
  drum(g, 0, 0.06, 0, 0.42, 0.46, 0.12, ink, 16);
  drum(g, 0, 0.13, 0, 0.40, 0.42, 0.04, brass, 16);
  // 标志性粗壮圆锥躯干（下宽上窄，带棱纹层次）
  drum(g, 0, 0.48, 0, 0.27, 0.40, 0.68, body, 10);
  drum(g, 0, 0.94, 0, 0.17, 0.27, 0.34, 0x6b8272, 10);
  drum(g, 0, 0.80, 0, 0.24, 0.24, 0.055, brass, 12);
  drum(g, 0, 1.15, 0, 0.10, 0.17, 0.16, trim, 10);
  // 头部两侧大眼珠与额眼
  orb(g, -0.10, 0.98, 0.16, 0.068, 0x9cd8e4);
  orb(g,  0.10, 0.98, 0.16, 0.068, 0x9cd8e4);
  orb(g,  0.00, 1.07, 0.14, 0.032, 0xffe49c);
  // 顶部四条触肢：两根高耸喇叭状感官触手 + 两根外展蟹钳触肢
  for (const side of [-1, 1]) {
    const outer = drum(g, side * 0.20, 1.32, 0.02, 0.026, 0.032, 0.44, 0x7b8a7a, 6);
    outer.rotation.z = side * -0.46;
    orb(g, side * 0.30, 1.50, 0.02, 0.052, brass);
    const inner = drum(g, side * 0.08, 1.38, -0.02, 0.022, 0.026, 0.50, 0x7b8a7a, 6);
    inner.rotation.z = side * -0.18;
    orb(g, side * 0.13, 1.62, -0.02, 0.044, 0x9ee8dc);
  }
  return g;
}

export function storyPawn(root,name,x,z,scale,pose) {
  if (pose==='hound' || pose==='downDog') return animal(root,x,z,scale,pose==='hound');
  if (pose==='yith') return yithCone(root,x,z,scale);
  const g=buildCharacterPawn(root,name,x,z,scale);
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
