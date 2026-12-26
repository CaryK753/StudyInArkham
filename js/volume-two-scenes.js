// 第二卷专用景片、事件插画与逐句演出微调；场景切换统一由 stage-cues.js 的 venues 负责。
Object.assign(window.BACKGROUNDS, {
  southAlley: { label: '低地南区 · 雨巷', src: 'assets/bg/south-alley.webp', particle: 'rain' },
  simpson: { label: '辛普森公寓 · 客厅', src: 'assets/bg/simpson.webp', particle: 'dust' },
  speakeasy: { label: '北区 · 地下酒吧', src: 'assets/bg/speakeasy.webp', particle: 'dust' },
  quail: { label: '鹌鹑乡 · 雾中街道', src: 'assets/bg/quail.webp', particle: 'mist' },
  familyParlor: { label: '道格拉斯老宅 · 客厅', src: 'assets/bg/douglas.webp', particle: 'dust' },
  manor: { label: '旧卡特公馆 · 夜色', src: 'assets/bg/carter.webp', particle: 'mist' },
  foyer: { label: '旧卡特公馆 · 门厅（残破）', src: 'assets/bg/manor-hall.webp', particle: 'dust' },
  mansionLit: { label: '旧卡特公馆 · 门厅', src: 'assets/bg/mansion-lit.webp', particle: 'dust' },
  brokenLobby: { label: '旧卡特公馆 · 坍塌门厅', src: 'assets/bg/broken-lobby.webp', particle: 'dust' },
  chalkRoom: { label: '储藏室 · 石膏封角', src: 'assets/bg/chalk-room.webp', particle: 'dust' },
  winterQuay: { label: '密斯卡托尼克河岸 · 赛船餐厅', src: 'assets/bg/winter-river.webp', particle: 'snow' },
  snowRiverBank: { label: '密斯卡托尼克河岸 · 雪夜灯径', src: 'assets/bg/river-lamp.webp', particle: 'snow' },
});

// 限定在对应动作内，不能把特写带到下一段。
const illustrations = {
  '2.4': [[426, 451, 'alleyFlash']],
  '2.10': [[7447, 7580, 'chandelier']],
  '2.15': [[8402, 8427, 'winterPromise']],
  '2.16': [[0, 252, 'winterPromise'], [13333, Infinity, 'emptyDeck']],
};

const accents = {
  '2.5': {
    6743: ['shock'], 6941: ['uneasy'], 7595: ['mysterious'],
    7667: ['uneasy'], 7683: ['angry'], 7724: ['happy'], 7736: ['angry'], 7750: ['shock'],
  },
  '2.10': {
    7112: ['angry'], 7144: ['mysterious'], 7248: ['mysterious'], 7306: ['angry'],
    7414: ['angry', 'chant'], 7443: ['shock'], 7580: ['shock'], 7627: ['uneasy'],
    7684: ['angry'], 7764: ['uneasy'],
  },
  '2.13': {
    2760: ['uneasy'], 2872: ['happy'], 2909: ['happy'], 2930: ['shock'], 2952: ['uneasy'],
    2965: ['happy'], 3044: ['mysterious'], 3098: ['happy'], 3111: ['shock'],
    3129: ['uneasy'], 3138: ['happy'], 3179: ['happy'], 3214: ['shock'], 3229: ['angry'],
  },
};

function volumeTwoDirection(page) {
  const { chapterId: id, offset, speaker } = page;
  const contains = ([start, stop]) => offset >= start && offset < stop;
  const insert = illustrations[id]?.find(contains);
  if (insert) {
    page.cutaway = insert[2];
    page.prop = null;
    if (offset === insert[0] && id === '2.10') page.sfx = 'glass';
  }
  if (id === '2.16' && offset >= 13333) {
    page.cinema = { style: 'epilogue', kicker: '第二卷　·　河畔初雪' };
    page.effect = null;
  }
  if (id === '2.12' && speaker === 'voice') page.speaker = 'hunger';
  const accent = accents[id]?.[offset];
  if (accent && speaker) {
    page.emotion = accent[0];
    if (accent[1]) page.effect = accent[1];
  }
}

window.volumeTwoDirection = volumeTwoDirection;
