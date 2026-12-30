import * as T from '../../assets/vendor/three/three.module.min.js';
import {block,cluster, drum, orb, brass, jade, chalk, beam, ink, oxblood} from './models.js?v=20270103pawn1';
import {deck,furnish} from './furnishings.js?v=20270103pawn1';

// 同一栋楼的地图锚点和室内陈设读取同一份平面图。第 5 项 elevY 为楼层/地穴标高（负值=地下剖面，正值=楼上/高地）。
export const plans = {
  archive: ['archive','records',0,0,0],
  library: ['library','library',0,0,0],
  stacks: ['library','library',0,0,0],
  readingDesk: ['library','library',0,0,0],
  tunnel: ['tunnel','test',0,0,-2.6],
  observatory: ['observatory','stars',0,0,3.6],
  science: ['science','geometry',0,0,0],
  faculty: ['science','faculty',-4.81,0,0],
  testHall: ['llAndA','test',0,0,0],
  office: ['llAndA','office',-4.82,0,0],
  simpson: ['simpson','flat',0,0,2.1],
  neighbor: ['simpson','home',-4.81,0,2.1],
  speakeasy: ['speakeasy','bar',0,0,-2.4],
  lobby: ['carterMansion','foyer',0,0,2.2],
  rubble: ['carterMansion','wreck',0,0,2.2],
  carter: ['carterMansion','study',4.88,0,2.2],
  restaurant: ['boathouse','dining',0,0,0],
  quietHall: ['clinic','wardHall',0,-3.76,2.8],
  garden: ['garden','cafe',0,0,0],
  home: [null,'home',0,0,0],
  newsroom: [null,'press',0,0,0],
  douglasHome: [null,'home',0,0,0],
  sidePassage: ['carterMansion','passage',0,-3.72,2.2],
  streetDoor: ['speakeasy','door',0,2.34,0],
  apartmentDoor: ['simpson','door',0,2.31,0],
  lane: ['carterMansion','door',0,2.32,2.2],
  cityCorner: ['speakeasy','door',-.19,3.54,0],
  librarySteps: ['library','door',0,2.29,0],
  hospitalSteps: ['clinic','door',0,2.26,0],
};

// 需要从阿卡姆主地表挖开的地下剖面坑洞坐标（供 buildArkham 切分地表，防止 y=0 平板遮挡负 y 地下室）
export const ARKHAM_PIT_CUTOUTS = [
  { id: 'tunnel',    cx: -3.8, cz: 2.8,   w: 5.5, d: 4.5 },
  { id: 'speakeasy', cx: 10.5, cz: -21.0, w: 5.5, d: 4.5 },
];

export function connectRooms(anchors,landmarks) {
  for(const [key,[id,kind,dx,dz,elevY=0]] of Object.entries(plans)) {
    const source=anchors[key];
    const center=id ? landmarks[id] : {x:source.cx,z:source.cz};
    const isSunken = elevY < -0.5;
    const isElevated = elevY > 0.5;
    anchors[key]={
      region:source?.region || 'arkham', cx:center.x+dx, cz:center.z+dz,
      baseY: elevY,
      fy: elevY + (isSunken ? 0.65 : 0.8),
      pitch: isSunken ? 0.96 : isElevated ? 0.88 : undefined,
      lighting:source?.lighting || 'indoor_dim', interior:false, openRoom:true,
      dist:key==='streetDoor' ? 12.6 : kind==='door' ? 10.1 : (isSunken ? 11.2 : isElevated ? 11.4 : 9.2), layout:kind,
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

function construct(root,x,z,kind,elevY=0) {
  const room=cluster(root,x,z);
  room.position.y = elevY;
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

// 为地下室构建真实负 y 岩土剖面坑壁、下沉石阶与地表入口建筑对照
function buildSubterraneanPit(root, x, z, depth, style = 'campus') {
  const pit = cluster(root, x, z);
  const w = 5.5, d = 4.5;
  const earthCol = style === 'bar' ? 0x3b2c28 : 0x343832;
  const stoneCol = style === 'bar' ? 0x5c3c34 : 0x585c56;
  const curbCol  = style === 'bar' ? 0x6f6860 : 0x8b867a;
  // 坑底厚岩层基座
  block(pit, 0, -depth - 0.35, 0, w + 0.8, 0.72, d + 0.8, 0x1b1e20);
  // 坑壁四围砖石挡墙（南侧略低于地面方便俯视室内，北/东/西满高衔接地面）
  block(pit, 0, -depth / 2, -d / 2 - 0.16, w + 0.64, depth + 0.08, 0.36, stoneCol);
  block(pit, -w / 2 - 0.16, -depth / 2, 0, 0.36, depth + 0.08, d + 0.32, stoneCol);
  block(pit,  w / 2 + 0.16, -depth / 2, 0, 0.36, depth + 0.08, d + 0.32, stoneCol);
  block(pit, 0, -depth / 2 - 0.05, d / 2 + 0.16, w + 0.64, depth - 0.02, 0.36, earthCol);
  // 地表石砌护栏石缘（清晰界定地下坑口）
  block(pit, 0, 0.09, -d / 2 - 0.22, w + 0.86, 0.18, 0.44, curbCol);
  block(pit, -w / 2 - 0.22, 0.09, 0, 0.44, 0.18, d + 0.44, curbCol);
  block(pit,  w / 2 + 0.22, 0.09, 0, 0.44, 0.18, d + 0.44, curbCol);

  if (style === 'campus') {
    // 形而上学院楼地表入口石亭（位于坑口北侧，标示“地下隧道入口”）
    block(pit, -1.65, 0.95, -d / 2 - 0.85, 2.3, 1.9, 1.5, 0x6f685c);
    block(pit, -1.65, 2.02, -d / 2 - 0.85, 2.6, 0.34, 1.78, 0x2c3840);
    block(pit, -1.65, 0.72, -d / 2 - 0.08, 1.15, 1.44, 0.16, 0x161a1e); // 幽暗入口拱门
    // 沿西壁下沉的石砌台阶（从地面 y=0 逐级下到 y=-depth）
    const steps = 8;
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      block(pit, -w / 2 + 0.24, -t * depth, -d / 2 + 0.35 + i * 0.42, 0.54, 0.24, 0.42, 0x7e7a70);
    }
    const glow = new T.PointLight(0x9ed8e2, 2.6, 14);
    glow.position.set(0, -depth + 2.2, 0.4);
    pit.add(glow);
  } else {
    // 北区地下酒吧：南侧街角入口石阶下沉至地下室 + 铁艺扶手 + 暗红暖光灯笼
    const steps = 7;
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      block(pit, 1.75 - i * 0.12, -t * depth, d / 2 + 0.08 - i * 0.22, 1.25, 0.26, 0.36, 0x5d4c46);
    }
    // 街面小门廊招牌（置于右侧坑缘外，避免遮挡酒吧内棋子视线）
    block(pit, 2.75, 0.62, d / 2 + 0.42, 0.10, 1.24, 0.10, ink);
    block(pit, 1.95, 0.62, d / 2 + 0.42, 0.10, 1.24, 0.10, ink);
    block(pit, 2.35, 1.22, d / 2 + 0.42, 1.05, 0.14, 0.24, 0x5c2420);
    orb(pit, 2.35, 1.02, d / 2 + 0.54, 0.13, 0xff9448);
    // 北侧贴街砖墙立面（增强街区地下室临街感）
    block(pit, 0, 0.42, -d / 2 - 0.35, w + 0.6, 0.72, 0.28, 0x5c3e36);
    const barGlow = new T.PointLight(0xff9c54, 3.0, 14);
    barGlow.position.set(0, -depth + 2.1, 0.3);
    pit.add(barGlow);
  }
}

// 为高楼层房间构建下层建筑主体（天文楼塔基、辛普森公寓一楼、圣玛丽医院底层）
function buildElevatedBase(root, landmarks) {
  // 1) 天文楼塔楼底座 (observatory: elevY = 3.6)
  const obs = cluster(root, landmarks.observatory.x, landmarks.observatory.z);
  block(obs, 0, 1.8, 0, 4.92, 3.6, 3.82, 0x7a6c5a);
  block(obs, 0, 0.25, 0, 5.26, 0.5, 4.16, 0x5c574e); // 砂岩基座
  block(obs, 0, 3.52, 0, 5.18, 0.22, 4.08, chalk);   // 顶层檐口石带
  for (const sx of [-2.25, 2.25]) {
    for (const sz of [-1.72, 1.72]) drum(obs, sx, 1.8, sz, 0.34, 0.30, 3.6, 0x8e806c, 8);
  }
  for (const wx of [-1.35, 0, 1.35]) {
    block(obs, wx, 1.15, 1.93, 0.64, 1.05, 0.08, 0xf2c87c);
    block(obs, wx, 2.55, 1.93, 0.64, 1.05, 0.08, 0x3b4d5c);
  }
  block(obs, -2.56, 0.65, 0, 0.45, 1.3, 1.3, 0x453b32); // 西侧入口门廊

  // 2) 低地南区 · 辛普森公寓底层 (simpson + neighbor: elevY = 2.1)
  const simpCx = landmarks.simpson.x - 2.405;
  const simp = cluster(root, simpCx, landmarks.simpson.z);
  block(simp, 0, 1.05, 0, 9.72, 2.1, 3.74, 0x624d42); // 老旧红褐砖一楼
  block(simp, 0, 2.04, 0, 9.94, 0.16, 3.92, 0x4a433d); // 楼层分隔石条
  block(simp, 2.405, 0.85, 1.90, 1.24, 1.62, 0.14, 0x2c221d); // 一楼公寓大门（正对 apartmentDoor）
  block(simp, 2.405, 1.74, 2.02, 1.56, 0.14, 0.42, 0x45403b); // 门楣雨棚
  orb(simp, 2.405, 1.58, 2.05, 0.10, 0xffc876);
  for (const wx of [-3.6, -1.6, 0.4, 3.9]) {
    block(simp, wx, 1.12, 1.89, 0.78, 0.92, 0.08, wx > 3 ? 0xe8b96a : 0x353b40); // 一楼房东与住户窗
  }
  // 东侧锈铁防火梯（连接地面与二楼，呼应低地南区公寓特征）
  block(simp, 5.05, 2.12, 0.2, 0.56, 0.10, 1.8, 0x25282c);
  for (const rz of [-0.6, 1.0]) block(simp, 5.05, 1.05, rz, 0.08, 2.15, 0.08, 0x25282c);
  block(simp, 5.05, 1.15, 0.2, 0.10, 2.2, 0.10, 0x25282c).rotation.x = 0.48;
}

export function buildDistrictRooms(root,landmarks) {
  buildElevatedBase(root, landmarks);
  const built=new Set();
  for(const [id,kind,dx,dz,elevY=0] of Object.values(plans)) {
    if(!id || kind==='door' || built.has([id,dx,dz].join(':'))) continue;
    built.add([id,dx,dz].join(':'));
    const {x,z}=landmarks[id];
    if (elevY < -0.5) {
      buildSubterraneanPit(root, x + dx, z + dz, -elevY, kind === 'bar' ? 'bar' : 'campus');
    }
    const room=construct(root,x+dx,z+dz,kind,elevY);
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
  construct(root,x,z,plans[key][1],0);
}

// 著作中的门口、过道和临街点都使用本街区的地面，不再切换成室内场景。
export function districtSlot(kind,x,z,state) {
  return [x,z,kind==='door' ? .14 : deck+.022,state];
}
