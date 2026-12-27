import * as T from '../../assets/vendor/three/three.module.min.js';
import {block,cluster,drum,orb,brass,ink,chalk,buildCharacterPawn} from './models.js?v=20261231v5q';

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
