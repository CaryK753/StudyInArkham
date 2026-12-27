// 原著6.12：展柜所在的地下书库与已撤走大部分工具的修复工作室是两个地点。
import * as T from '../../assets/vendor/three/three.module.min.js';
import {block,cluster,PAWN_DESIGNS} from './models.js?v=20270102simon';
PAWN_DESIGNS['朱诺']={body:0x52736e,accent:0xb4a799,hair:0x554039,skin:0xe8cdbb,scale:1.02,width:.92,trait:'bun'};
const gray=0x6a7074, paper=0xe0d5bd;
function room(root,name,x,z,w,d) {
  const g=cluster(root,x,z);g.name=name;
  block(g,0,.22,0,w,.42,d,0x444b50);
  block(g,0,1.05,-d/2,w,1.25,.25,gray);
  const light=new T.PointLight(0xe4edf0,2.4,18,1);light.position.set(0,4.2,0);g.add(light);
  return g;
}
function chair(root,x,z) {
  block(root,x,.81,z,.58,.12,.58,0x796c59);
  block(root,x,1.12,z+.25,.58,.58,.09,0x796c59);
  for(const a of [-.22,.22])for(const b of [-.22,.22])block(root,x+a,.59,z+b,.06,.36,.06,0x3c4145);
}
function table(root,x,z,w,d) {
  block(root,x,1.10,z,w,.16,d,0x8c8d85);
  for(const a of [-1,1])for(const b of [-1,1])block(root,x+a*(w/2-.15),.75,z+b*(d/2-.15),.11,.58,.11,gray);
}
export function buildHarvardRooms(root) {
  const vault=room(root,'harvard-vault',15,-12,16,13);
  // 书架纵向排列，中间保留通道；前沿人物位置无家具遮挡。
  for(const x of [-5,5]) {
    block(vault,x,1.25,-1,.10,1.65,6,0x596168);
    for(const z of [-4,2]) block(vault,x,1.25,z,1.05,1.65,.10,0x596168);
    for(const y of [.5,1.15,1.85]) block(vault,x,y,-1,1.05,.08,6,0x596168);
    for(const y of [.83,1.5]) for(let i=0;i<16;i++) for(const side of [-1,1]) {
      block(vault,x+side*.30,y,-3.7+i*.36,.44,.55,.23,i%3 ? 0x74604b : 0xb5a78c);
    }
  }
  const pedestal=block(vault,0,.85,-1,1.45,.82,1.15,0x454b50);
  pedestal.name='book-pedestal';
  const glass=new T.Mesh(new T.BoxGeometry(1.35,.85,1.05),new T.MeshStandardMaterial({color:0xc2d5da,transparent:true,opacity:.18,roughness:.22,depthWrite:false}));
  glass.position.set(0,1.69,-1);glass.name='secure-display';vault.add(glass);
  const book=block(vault,0,1.36,-1,.54,.15,.39,0x302a25);
  book.name='harvard-restored-book';book.rotation.x=-.25;
  block(vault,0,1.39,-1,.48,.08,.33,paper).rotation.x=-.25;
  block(vault,0,1.44,-1,.54,.035,.39,0x302a25).rotation.x=-.25;

  const lab=room(root,'harvard-conservation',15,10,12,10);
  // 现在只有工作台、椅子、空书柜和电脑。无古书、展柜、激活法阵或魔法光球。
  table(lab,0,-.8,4,1.7);
  chair(lab,-1.2,.65);chair(lab,1.2,.65);chair(lab,0,-2.25);
  const cupboard=cluster(lab,3.8,-4.2);
  block(cupboard,0,1.25,-.2,2.6,1.65,.1,0x74746b);
  for(const x of [-1.25,1.25])block(cupboard,x,1.25,0,.1,1.65,.55,0x74746b);
  cupboard.name='empty-cupboard';
  for(const y of [.72,1.25,1.8])block(lab,3.8,y,-3.88,2.4,.07,.07,0xa9a89a);
  table(lab,4,-.7,2.4,1.2);
  block(lab,4,1.48,-.9,.75,.57,.10,0x242c32);
  block(lab,4,1.13,-.45,.68,.04,.22,0x343b40);
  block(lab,4.7,1.27,-.8,.34,.25,.35,0x8b8170);
  block(lab,-3.5,1.25,-4.85,1.9,1.65,.1,0x92999d);
  for(const x of [-4.6,0,4.6]) {
    const camera=block(lab,x,1.87,-4.62,.24,.14,.27,0x292f33);
    camera.name='security-camera';camera.rotation.x=.3;
  }
  return {vault,lab};
}
