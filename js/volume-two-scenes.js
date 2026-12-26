// 已有的场景调度继续负责配乐与转场。按原文位置补充专用景片、事件镜与角色入场。
Object.assign(window.BACKGROUNDS, {
  southAlley: { label: '低地南区 · 雨巷', src: 'assets/bg/south-alley.webp', particle: 'rain' },
  simpson: { label: '辛普森公寓 · 客厅', src: 'assets/bg/simpson.webp', particle: 'dust' },
  speakeasy: { label: '北区 · 地下酒吧', src: 'assets/bg/speakeasy.webp', particle: 'dust' },
  quail: { label: '鹌鹑乡 · 雾中街道', src: 'assets/bg/quail.webp', particle: 'mist' },
  familyParlor: { label: '道格拉斯老宅 · 客厅', src: 'assets/bg/douglas.webp', particle: 'dust' },
  manor: { label: '旧卡特公馆 · 雨夜', src: 'assets/bg/carter.webp', particle: 'rain' },
  foyer: { label: '旧卡特公馆 · 门厅', src: 'assets/bg/manor-hall.webp', particle: 'dust' },
  winterQuay: { label: '密斯卡托尼克河岸 · 赛船餐厅', src: 'assets/bg/winter-river.webp', particle: 'snow' },
});

const sceneCuts = {
  '2.2': [[3374, 3773, 'southAlley'], [3773, 4614, 'simpson']],
  '2.3': [[0, 6033, 'simpson'], [6033, Infinity, 'southAlley']],
  '2.4': [[0, 2569, 'southAlley']],
  '2.5': [[4204, Infinity, 'speakeasy']],
  '2.7': [[0, 456, 'quail'], [6748, Infinity, 'quail']],
  '2.8': [[0, 2016, 'familyParlor'], [3233, 5202, 'manor'], [5202, 5567, 'familyParlor'], [5567, Infinity, 'manor']],
  '2.9': [[0, 3588, 'manor'], [3588, Infinity, 'foyer']],
  '2.10': [[0, 3491, 'foyer'], [3491, 4723, 'manor'], [4723, Infinity, 'foyer']],
  '2.11': [[0, 874, 'manor'], [874, 5043, 'foyer'], [5043, Infinity, 'manor']],
  '2.15': [[8396, Infinity, 'winterQuay']],
  '2.16': [[0, 4517, 'winterQuay'], [8791, 9556, 'winterQuay'],
    [9556, 11217, 'familyParlor'], [11217, Infinity, 'winterQuay']],
};

// 限定在对应动作内，不能把特写带到下一段。
const illustrations = {
  '2.4': [[426, 451, 'alleyFlash']],
  '2.10': [[7580, 7627, 'chandelier']],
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
    7414: ['angry','chant'], 7443: ['shock'], 7580: ['shock'], 7627: ['uneasy'],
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
  const scene = sceneCuts[id]?.find(contains);
  if (scene && !page.stageOnly && !page.cinema) {
    page.bg = scene[2];
    page.location = window.BACKGROUNDS[page.bg].label;
  }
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
