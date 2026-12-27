import {block, drum, orb, brass, jade, chalk, beam, ink, oxblood} from './models.js?v=20270102simon';

// 人体约 0.94，桌面高 0.45，坐面高 0.25。物品中心相对房间中心。
export const deck = .22;
const walnut = 0x452a24;
export function table(g,x,z,width=1.36) {
  for (const side of [-1,1]) {
    block(g,x+side*(width/2-.09),deck+.2,z,.085,.4,.5,walnut);
  }
  block(g,x,deck+.425,z,width,.07,.63,beam);
  block(g,x-.14,deck+.47,z,.36,.02,.23,chalk).rotation.y=.17;
  block(g,x+.33,deck+.495,z-.04,.23,.07,.28,oxblood);
}

function books(g,x,z,width) {
  const count = Math.floor(width/.116);
  block(g,x,deck+.8,z,width,1.6,.33,walnut);
  for (let row=0; row<4; row++) {
    const y = deck+.08+row*.37;
    block(g,x,y,z+.09,width,.05,.35,beam);
    for (let i=1;i<count;i++) {
      const px=x-width/2+i*width/count;
      const h=.21+((i*7+row*5)%9)*.013;
      block(g,px,y+.03+h/2,z+.19,.096,h,.16,[jade,oxblood,brass,ink,0x966146][(i+row)%5]);
    }
  }
}

function lecture(g,kind) {
  block(g,0,1.29,-1.62,3.54,1.03,.12,beam);
  block(g,0,1.3,-1.55,3.4,.91,.04,0x183e38);
  for (let i=0;i<4;i++) {
    block(g,-1.12,1.58-i*.16,-1.52,1.18-i*.14,.021,.015,chalk);
  }
  if (kind==='stars') {
    for(let i=0;i<9;i++) orb(g,.58+i*.12,1.4+.22*Math.sin(i),-1.5,.034,brass);
    drum(g,-2,.81,-1.04,.048,.048,1.22,brass);
    orb(g,-2,1.51,-1.04,.34,0x43799a);
  } else {
    for (let i=0;i<3;i++) {
      drum(g,.81,1.31,-1.5,.41-i*.11,.41-i*.11,.024,i%2?jade:brass,6).rotation.x=Math.PI/2;
    }
  }
  table(g,.71,-.54,1.05);
  for(const x of [-1.76,-.22,1.32]) table(g,x,1.39,1.23);
}

function tavern(g,restaurant) {
  for (const x of [-1.84,1.84]) {
    if (restaurant) {
      drum(g,x,1.27,-1.64,.42,.42,.08,brass,20).rotation.x=Math.PI/2;
      drum(g,x,1.27,-1.59,.34,.34,.045,0x558593,20).rotation.x=Math.PI/2;
      continue;
    }
    for (const y of [.94,1.39]) {
      block(g,x,y,-1.54,1.26,.06,.37,beam);
      for (let i=0;i<6;i++) {
        const px=x-.5+i*.2;
        const tint=[jade,0x884325,0xc17f31][i%3];
        drum(g,px,y+.14,-1.45,.055,.06,.23,tint,8);
        drum(g,px,y+.29,-1.45,.026,.026,.08,tint,8);
        block(g,px,y+.14,-1.39,.085,.071,.01,chalk);
      }
    }
  }
  const z = restaurant ? .08 : -.29;
  block(g,0,deck+.24,z,restaurant?2.45:3.85,.48,.56,walnut);
  block(g,0,deck+.51,z,restaurant?2.58:4,.07,.7,restaurant?chalk:beam);
  for(const x of [-.8,0,.8]) {
    drum(g,x,deck+.56,z,.14,.14,.02,restaurant?jade:brass,16);
    drum(g,x+.24,deck+.63,z,.055,.052,.17,0xe6d4a9,10);
  }
  if (!restaurant) for (const x of [-1.83,1.83]) {
    drum(g,x,.4,.73,.07,.07,.36,brass);
    drum(g,x,.61,.73,.216,.216,.08,oxblood,14);
  }
}

function mansion(g,kind) {
  if (kind==='study') {
    for(const x of [-1.82,1.82]) {
      block(g,x,.55,-1.1,.85,.66,.76,beam);
      block(g,x,.91,-1.1,.91,.06,.82,walnut);
    }
    for(let i=0;i<3;i++) {
      const ring=drum(g,0,deck+.012+i*.004,0,.94-i*.23,.94-i*.23,.007,chalk,48);
      ring.scale.y=1;
      drum(g,0,deck+.014+i*.004,0,.91-i*.23,.91-i*.23,.008,0x746454,48);
    }
    for(let i=0;i<6;i++) block(g,0,deck+.033,0,.028,.011,1.84,chalk).rotation.y=i*Math.PI/6;
    return;
  }
  if(kind==='passage') {
    block(g,0,.237,0,4.95,.025,1.32,oxblood);
    for(const x of [-1.91,0,1.91]) {
      block(g,x,1,-1.61,.91,1.57,.14,walnut);
      block(g,x,1,-1.52,.72,1.38,.05,beam);
      orb(g,x+.26,.97,-1.46,.06,brass);
    }
    return;
  }
  for(const side of [-1,1]) {
    const x=side*1.72;
    block(g,x,.99,-.75,.28,1.54,.28,0x827264);
    block(g,x,1.8,-.75,.4,.14,.4,brass);
    for(let i=0;i<5;i++) block(g,side*1.09,.28+i*.1,-.82-.17*i,.8,.115,.19,beam);
  }
  if(kind==='wreck') {
    const broken=drum(g,.13,.32,.08,.51,.51,.07,brass,8);
    broken.rotation.z=.12;
    for(let i=0;i<9;i++) {
      const a=i*Math.PI*2/9;
      block(g,.72*Math.cos(a),.265,.08+.42*Math.sin(a),.15,.06,.1,chalk).rotation.y=a;
    }
  } else {
    block(g,0,.24,.29,1.7,.04,2.77,oxblood);
    block(g,0,1.3,-1.62,1.14,1.18,.1,brass);
    block(g,0,1.3,-1.55,1,1.04,.05,ink);
    orb(g,0,1.5,-1.46,.18,0x988875);
  }
}

export function furnish(g,kind) {
  switch(kind) {
    case 'library':
      for(const x of [-1.58,0,1.58]) books(g,x,-1.47,1.5);
      table(g,.05,.12,1.36);
      drum(g,.53,.85,.12,.038,.038,.35,brass);
      drum(g,.53,1.04,.12,.14,.22,.18,jade,10);
      break;
    case 'stars': case 'geometry': case 'test': lecture(g,kind); break;
    case 'bar': case 'dining': tavern(g,kind==='dining'); break;
    case 'foyer': case 'wreck': case 'passage': case 'study': mansion(g,kind); break;
    case 'flat': case 'home':
      block(g,-1.32,.42,-1.16,1.96,.4,.71,kind==='home'?oxblood:jade);
      block(g,-1.32,.72,-1.49,1.96,.72,.16,kind==='home'?oxblood:jade);
      table(g,1.28,-1.06);
      if(kind==='flat') {
        block(g,.24,1.29,-1.59,.63,.63,.23,ink);
        block(g,.24,1.29,-1.46,.51,.5,.04,0x64645b);
        drum(g,.24,1.29,-1.4,.103,.103,.07,brass).rotation.x=Math.PI/2;
      }
      break;
    case 'wardHall':
      for(const x of [-1.5,1.5]) block(g,x,1,-1.56,1,1.59,.08,jade);
      for(const r of [0,Math.PI/2]) block(g,0,1.3,-1.56,.14,.55,.06,oxblood).rotation.z=r;
      break;
    default:
      books(g,-1.71,-1.46,1.32);
      table(g,.87,-.57);
      if(kind==='press') {
        for(let i=0;i<3;i++) block(g,-.34,.3+i*.14,-1.1,.57,.13,.45,chalk);
        block(g,.92,.79,-.67,.43,.22,.29,ink);
      } else {
        block(g,.94,1.34,-1.61,1.62,.75,.07,beam);
        block(g,.94,1.34,-1.56,1.49,.62,.045,0xc4a06a);
        for(let i=0;i<4;i++) block(g,.42+i*.33,1.32+(i%2)*.12,-1.51,.23,.31,.03,chalk);
      }
  }
}
