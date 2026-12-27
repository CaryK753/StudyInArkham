import {block,cluster, drum, orb, brass, jade, chalk, beam, ink, oxblood} from './models.js?v=20270102simon';
import {deck,furnish} from './furnishings.js';

// 同一栋楼的地图锚点和室内陈设读取同一份平面图。门厅的完好和坍塌状态共用地板。
export const plans = {
  archive: ['archive','records',0,0],
  library: ['library','library',0,0],
  stacks: ['library','library',0,0],
  readingDesk: ['library','library',0,0],
  tunnel: ['tunnel','test',0,0],
  observatory: ['observatory','stars',0,0],
  science: ['science','geometry',0,0],
  faculty: ['science','faculty',-4.81,0],
  testHall: ['llAndA','test',0,0],
  office: ['llAndA','office',-4.82,0],
  simpson: ['simpson','flat',0,0],
  neighbor: ['simpson','home',-4.81,0],
  speakeasy: ['speakeasy','bar',0,0],
  lobby: ['carterMansion','foyer',0,0],
  rubble: ['carterMansion','wreck',0,0],
  carter: ['carterMansion','study',4.88,0],
  restaurant: ['boathouse','dining',0,0],
  quietHall: ['clinic','wardHall',0,-3.76],
  garden: ['garden','cafe',0,0],
  home: [null,'home',0,0],
  newsroom: [null,'press',0,0],
  douglasHome: [null,'home',0,0],
  sidePassage: ['carterMansion','passage',0,-3.72],
  streetDoor: ['speakeasy','door',0,2.34],
  apartmentDoor: ['simpson','door',0,2.31],
  lane: ['carterMansion','door',0,2.32],
  cityCorner: ['speakeasy','door',-.19,3.54],
  librarySteps: ['library','door',0,2.29],
  hospitalSteps: ['clinic','door',0,2.26],
};
export function connectRooms(anchors,landmarks) {
  for(const [key,[id,kind,dx,dz]] of Object.entries(plans)) {
    const source=anchors[key];
    const center=id ? landmarks[id] : {x:source.cx,z:source.cz};
    anchors[key]={
      region:source?.region || 'arkham', cx:center.x+dx, cz:center.z+dz,
      lighting:source?.lighting || 'indoor_dim', interior:false, openRoom:true,
      dist:kind==='door' ? 10.1 : 9.2, layout:kind,
    };
  }
}

const styles = {
  library:[0x735134,0xdebd8d,jade], bar:[0x38292b,0x542a2c,brass],
  dining:[0x794832,0xe1c48b,0x184256], test:[0xaf8963,0xba956b,oxblood],
  geometry:[0xad8a62,0xceb797,ink], stars:[0x675953,0x22334b,brass],
  flat:[0x806248,0xb5ab8e,0x665342], home:[0xae8057,0xe2c69a,oxblood],
  wardHall:[0xd0d5c9,0xd3ddd2,jade], foyer:[0x614437,0x827264,0x382820]
};

function construct(root,x,z,kind) {
  const room=cluster(root,x,z);
  room.name='open:'+kind;
  const [tile,paint,rail] = styles[kind] || (['wreck','passage','study'].includes(kind)
    ? styles.foyer : [0x94613e,0xd7b785,beam]);
  block(room,0,.08,0,4.72,.16,3.6,ink);
  for(let i=0;i<12;i++) {
    block(room,0,.19,-1.65+i*.3,4.68,.06,.296,tile);
  }
  // 背墙（-z）
  block(room,0,1.08,-1.76,4.7,1.72,.12,paint);
  block(room,0,2,-1.76,4.76,.12,.19,rail);
  block(room,0,.52,-1.68,4.7,.6,.07,rail);
  block(room,0,.845,-1.65,4.7,.05,.1,brass);
  // 左右两侧满高侧墙（仅挖空天花板与朝向读者的 +z 正面墙）
  for(const side of [-1, 1]) {
    block(room,side*2.30,1.08,0,.12,1.72,3.6,paint);
    block(room,side*2.30,2,0,.19,.12,3.66,rail);
    block(room,side*2.22,.52,.04,.07,.6,3.48,rail);
    block(room,side*2.195,.845,.04,.1,.05,3.48,brass);
    block(room,side*2.27,1.12,-1.64,.14,1.84,.19,rail);
    block(room,side*2.27,1.12,1.70,.14,1.84,.16,rail);
  }
  for(const x of [-1.52,1.52]) {
    block(room,x,.247,1.69,1.59,.05,.13,rail);
  }
  if(kind==='cafe') {
    for(const x of [-1.55,1.55]) drum(room,x,.46,-.85,.49,.49,.47,beam,16);
    for(let i=0;i<12;i++) block(room,-2.14+i*.39,1.94,-1.48,.382,.08,.56,i%2?chalk:oxblood);
  } else furnish(room,kind);
  return room;
}

export function buildDistrictRooms(root,landmarks) {
  const built=new Set();
  for(const [id,kind,dx,dz] of Object.values(plans)) {
    if(!id || kind==='door' || built.has([id,dx,dz].join(':'))) continue;
    built.add([id,dx,dz].join(':'));
    const {x,z}=landmarks[id];
    const room=construct(root,x+dx,z+dz,kind);
    if(kind==='foyer') {
      // 无顶剖面的横梁与背墙上的灯座共用位置，场景变更只切换可见性。
      const fixture=cluster(room,0,-1.34);
      drum(fixture,0,1.81,0,.03,.03,.24,brass);
      drum(fixture,0,1.63,0,.25,.25,.045,brass,10);
      for(const x of [-.21,0,.21]) orb(fixture,x,1.71,.04,.063,0xffdc82);
      root.userData.hallLamp=fixture;
      // 两个时间点共享门厅，在同一栋楼内换掉吊灯和碎片。
      const debris=cluster(room,0,0);
      for(let i=0;i<10;i++) {
        const a=i*Math.PI/5;
        block(debris,.52*Math.cos(a),.28,.43+.28*Math.sin(a),.12,.09,.08,i%2?brass:chalk).rotation.y=a;
      }
      drum(debris,0,.31,.43,.37,.37,.075,brass,8);
      debris.name='fallen-light';
      debris.visible=false;
      root.userData.fallenLight=debris;
    }
  }
}

export function buildLocalRoom(root,key,x,z) {
  construct(root,x,z,plans[key][1]);
}

// 著作中的门口、过道和临街点都使用本街区的地面，不再切换成室内场景。
export function districtSlot(kind,x,z,state) {
  return [x,z,kind==='door' ? .14 : deck+.022,state];
}
