import {block, cluster, drum, brass, jade, chalk, beam, ink} from './models.js?v=20270102simon';

// 城市坐标下 1 单位约合 1.8 米，床面与棋子落点共用同一高度。
const floor = .16;
const mattress = .48;
const bedX = -1.32;
const bedZ = -.48;

function shell(root, x, z, medical, elevY = 0) {
  const room = cluster(root,x,z);
  room.position.y = elevY;
  const wood = medical ? 0x386661 : 0x69402c;
  const wallColor = medical ? 0xe7ddc5 : 0xdfbc88;
  block(room,0,.06,0,4.6,.12,3.6,wood);
  for (let i=0;i<12;i++) {
    block(room,0,.145,-1.65+i*.3,4.54,.03,.292,
      medical ? (i%2 ? 0xc3cbbb : 0xcbd1c0) : (i%2 ? 0xbc895b : 0xc69162));
  }
  // 背墙（-z）
  block(room,0,1.04,-1.76,4.6,1.76,.12,wallColor);
  block(room,0,.53,-1.68,4.6,.74,.05,wood);
  block(room,0,.91,-1.67,4.6,.045,.07,brass);
  block(room,0,1.94,-1.76,4.66,.08,.17,wood);
  // 左右两侧满高侧墙（仅挖空天花板与朝向读者的 +z 正面墙）
  for (const side of [-1, 1]) {
    block(room,side*2.24,1.04,0,.12,1.76,3.6,wallColor);
    block(room,side*2.165,.53,.04,.05,.74,3.48,wood);
    block(room,side*2.155,.91,.04,.07,.045,3.48,brass);
    block(room,side*2.24,1.94,0,.17,.08,3.66,wood);
  }
  for (const wx of [-1.48,1.48]) {
    block(room,wx,1.28,-1.67,.92,.89,.06,wood);
    for (const dx of [-.21,.21]) {
      for (const dy of [-.2,.2]) block(room,wx+dx,1.28+dy,-1.63,.37,.36,.04,0x93bdc1);
    }
    block(room,wx,.82,-1.6,1.02,.06,.18,chalk);
  }
  return room;
}

function bed(room, cover) {
  const bed = cluster(room,bedX,bedZ);
  for (const x of [-.41,.41]) {
    for (const z of [-.62,.62]) block(bed,x,.32,z,.07,.32,.07,beam);
  }
  block(bed,0,.35,0,.98,.12,1.47,beam);
  block(bed,0,mattress-.035,0,.94,.07,1.44,chalk);
  block(bed,0,.52,-.72,1,.68,.08,beam);
  block(bed,0,.51,-.49,.62,.06,.3,0xfffaeb);
  block(bed,0,.5,.32,.96,.04,.74,cover);
  block(bed,0,.523,.04,.96,.012,.06,chalk);
}

function desk(room,x,z) {
  const table = cluster(room,x,z);
  for (const dx of [-.56,.56]) {
    for (const dz of [-.23,.23]) block(table,dx,.37,dz,.065,.42,.065,beam);
  }
  block(table,0,.6,0,1.3,.07,.62,beam);
  block(table,-.21,.65,0,.34,.025,.24,chalk);
  block(table,.29,.67,0,.25,.07,.32,0x7e3529);
  drum(table,.49,.73,-.12,.075,.075,.19,brass,12);
}

export const DORM_ELEV_Y = 1.8;
export const CLINIC_ELEV_Y = 2.8;

export function buildCampusRooms(root, landmarks) {
  // 密大东宿舍楼底层红砖楼体（托起二楼男生寝室）
  const dormBase = cluster(root, landmarks.dorm.x, landmarks.dorm.z);
  block(dormBase, 0, DORM_ELEV_Y / 2, 0, 4.74, DORM_ELEV_Y, 3.74, 0x7b4538);
  block(dormBase, 0, DORM_ELEV_Y - 0.06, 0, 4.92, 0.14, 3.92, chalk);
  block(dormBase, 0, 0.72, 1.90, 0.96, 1.38, 0.12, 0x3b261c); // 一楼宿舍大门
  for (const wx of [-1.42, 1.42]) block(dormBase, wx, 0.98, 1.89, 0.76, 0.86, 0.08, 0xf2c87c);

  const dorm = shell(root,landmarks.dorm.x,landmarks.dorm.z,false, DORM_ELEV_Y);
  bed(dorm,0x814642);
  desk(dorm,.98,-1.1);
  block(dorm,.45,floor+.011,.49,2.4,.022,1.54,0x345754);

  // 圣玛丽医院两层主楼与北侧翼楼底座（托起顶层诊室、病房与特护区，医院正门留在地面）
  const hosp = cluster(root, landmarks.clinic.x - 2.37, landmarks.clinic.z);
  block(hosp, 0, CLINIC_ELEV_Y / 2, 0, 9.54, CLINIC_ELEV_Y, 3.76, 0x8e5648); // 南主楼两层红砖
  block(hosp, 0, CLINIC_ELEV_Y - 0.08, 0, 9.82, 0.18, 4.02, chalk);           // 石质挑檐
  block(hosp, 0, 0.20, 0, 9.86, 0.40, 4.06, 0x6e6a62);                        // 花岗岩基座
  block(hosp, 2.37, CLINIC_ELEV_Y / 2, -3.76, 4.86, CLINIC_ELEV_Y, 3.76, 0x865044); // 北侧特护区翼楼底座
  block(hosp, 2.37, CLINIC_ELEV_Y - 0.08, -3.76, 5.06, 0.18, 3.96, chalk);
  // 圣玛丽医院地面正门雨棚与台阶（紧贴 hospitalSteps）
  block(hosp, 2.37, 0.88, 1.92, 1.48, 1.66, 0.16, 0x2a3b3c);
  block(hosp, 2.37, 1.78, 2.28, 2.15, 0.16, 0.88, jade);
  block(hosp, 2.37, 0.18, 2.32, 2.25, 0.24, 0.92, chalk);
  // 底层与二层成排医院窗户 + 红十字石徽
  for (const wx of [-3.6, -2.0, -0.4, 1.0, 3.75]) {
    block(hosp, wx, 0.95, 1.90, 0.72, 0.78, 0.08, 0xf2dca0);
    block(hosp, wx, 2.02, 1.90, 0.72, 0.78, 0.08, 0xd8eadc);
  }
  block(hosp, 2.37, 2.24, 1.92, 0.56, 0.16, 0.08, 0xb8362e);
  block(hosp, 2.37, 2.24, 1.92, 0.16, 0.56, 0.08, 0xb8362e);

  const ward = shell(root,landmarks.clinic.x,landmarks.clinic.z,true, CLINIC_ELEV_Y);
  bed(ward,jade);
  for (const angle of [0,Math.PI/2]) block(ward,0,1.39,-1.63,.18,.72,.07,0xa53026).rotation.z=angle;
  block(ward,1.59,.48,-1.28,.88,.64,.59,chalk);
  block(ward,1.59,.82,-1.28,.92,.05,.62,jade);
  for (const x of [1.4,1.63]) drum(ward,x,.94,-1.28,.075,.075,.19,0x945126,12);
  const exam = shell(root,landmarks.clinic.x-4.74,landmarks.clinic.z,true, CLINIC_ELEV_Y);
  desk(exam,-.65,-1.07);
  block(exam,1.36,.71,-1.22,1.37,1.1,.52,beam);
  for (let i=0;i<8;i++) block(exam,.84+i*.15,1.37,-1.22,.13,.22,.35,i%2 ? jade : ink);
  for (const x of [-.24,0,.24]) block(exam,x,1.36,-1.65,.18,.36,.04,chalk);
}

// 坐标相对房间中心，第三项是表面高度，第四项是棋身姿态。
export function roomSlot(dx, dz, state) {
  if (state === 'resting') return [bedX,bedZ+.49,mattress+.045,'resting'];
  if (state==='slumped') return [1.46,-1.1,.64,state];
  return [dx,dz,floor,state];
}
