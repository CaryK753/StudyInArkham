// 西蒙的小蛇附在邵杨棋子上，不使用人类大小的独立底座。
import * as T from '../../assets/vendor/three/three.module.min.js';
import {block,orb} from './models.js?v=20270102simon';
const dark=new T.MeshStandardMaterial({color:0x15191e,roughness:.48});
function tube(root,points,r=.026) {
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  const mesh=new T.Mesh(new T.TubeGeometry(curve,24,r,6,false),dark);
  root.add(mesh);return mesh;
}
export function addSimonCompanion(pawn,pose,name) {
  if(name==='西蒙') block(pawn,.06,1.49,.02,.12,.1,.16,0x1d2226).rotation.z=-.35;
  if(!['simonWrist','simonBuds','simonShoulder'].includes(pose)) return;
  const g=new T.Group();g.name='simon-companion';g.userData.form=pose;pawn.add(g);
  const shoulder=pose==='simonShoulder';
  if(shoulder) {
    tube(g,[[.25,1.08,-.14],[.3,1.1,0],[.31,1.01,.17],[.27,.86,.27],[.22,.81,.28]]);
    orb(g,.22,.85,.29,.043,0x15191e);
    for(const s of [-1,1]) orb(g,.22+s*.019,.861,.325,.008,0x030405);
    for(const s of [-1,1]) orb(g,.22+s*.02,.898,.285,.012,0x242a31);
  } else {
    // 横置的小臂与一圈细蛇；蛇头位于腕上方，保持可辨识轮廓。
    block(g,.31,.72,.18,.12,.17,.13,0x344653).rotation.z=.28;
    block(g,.35,.64,.24,.21,.08,.08,0xebd3b3);
    const coil=new T.Mesh(new T.TorusGeometry(.065,.022,6,20),dark);
    coil.rotation.y=Math.PI/2;coil.position.set(.35,.64,.24);g.add(coil);
    tube(g,[[.35,.69,.27],[.34,.73,.28],[.32,.77,.3],[.29,.78,.31]],.019);
    orb(g,.28,.78,.31,.035,0x15191e);
    for(const s of [-1,1]) orb(g,.28+s*.016,.788,.338,.007,0x030405);
    tube(g,[[.35,.59,.22],[.4,.59,.21],[.46,.61,.2]],.012);
    if(pose==='simonBuds') for(const s of [-1,1]) orb(g,.28+s*.015,.82,.305,.01,0x242a31);
  }
}

// 同一张公寓沙盘复用：面条和厨房异象按剧情进度显示，避免倒椅时提前摆好晚餐。
export function syncSimonApartment(root,chapterId,stop) {
  root.traverse(object=>{
    if(object.name==='apartment-noodles') object.visible=stop.meal===true || chapterId==='6.16.alt' && stop.key==='altApartment';
    if(object.name==='apartment-blood') object.visible=chapterId==='6.16.alt' && stop.key!=='altApartment';
  });
}
