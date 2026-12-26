// 第三卷专用场景背景与逐页演出微调；场景切换统一由 story-cues-volume3.js 的 cues 负责。
Object.assign(window.BACKGROUNDS, {
  pickman_hall: { label: '皮克曼庄园 · 正厅', src: 'assets/bg/bg-pickman-hall.webp', particle: 'dust' },
  yoth_wasteland: { label: '幽嘶红光荒原', src: 'assets/bg/bg-yoth-wasteland.webp', particle: 'dust' },
  nkai_temple: { label: '恩凯通道 · 黑玄武岩神庙', src: 'assets/bg/bg-nkai-temple.webp', particle: 'eldritch' },
  tsath_arena: { label: '撒托 · 斗兽场', src: 'assets/bg/bg-tsath-arena.webp', particle: 'dust' },
  tsath_palace: { label: '撒托王城 · 客房', src: 'assets/bg/bg-tsath-palace.webp', particle: 'dust' },
  tsath_council: { label: '撒托 · 最高议会厅', src: 'assets/bg/bg-tsath-council.webp', particle: 'eldritch' },
  jianghai_roof: { label: '江海医院 · 住院部天台', src: 'assets/bg/bg-jianghai-roof.webp', particle: 'snow' },
});

// 特写 CG 只挂在对应动作的页面上，动作结束即撤下。
const vol3Illustrations = {
  '3.3': [[1802, 2038, 'tsathVista']],
  '3.11': [[2917, 3423, 'langTergos']],
  '3.13': [[7545, 7822, 'nyarlathotep']],
};

// 道具焦点：只展示翻到该页时手中确实拿着/正在发生的物件。
const vol3Props = {
  '3.2': [[441, 'nyarlathotepKnife'], [6254, 'knyanPass']],
  '3.7': [[5359, 'knyanCoin']],
  '3.11': [[4841, 'talisman']],
  '3.12': [[0, 'talisman']],
};

// 音效节拍（原文坐标，落在实际分页内时触发）。
const vol3Beats = {
  '3.1': [[6110, 'door']],
  '3.2': [[441, 'page']],
  '3.9': [[0, 'night']],
  '3.11': [[2917, 'chimes']],
  '3.14': [[6294, 'wind']],
};

function volumeThreeDirection(page) {
  const { chapterId: id, offset: n, speaker } = page;
  const within = ([a, b]) => n >= a && n < b;

  // 每页默认清空上一页遗留的道具特写与全屏滤镜；需要时按区间重新挂上。
  page.prop = null;
  page.effect = null;
  if (id === '3.11' && n >= 2917 && n < 3036) page.effect = 'chant';
  const prop = vol3Props[id]?.find(([at]) => at === n);
  if (prop) page.prop = prop[1];

  const shot = vol3Illustrations[id]?.find(within);
  if (shot) page.cutaway = shot[2];
  else if (id === '3.3' && page.cutaway === 'tsathVista') page.cutaway = null;

  const beat = vol3Beats[id]?.find(([at]) => at >= n && at < n + page.text.length);
  if (beat && !page.sfx) page.sfx = beat[1];

  // 3.8 戴尔教授的越洋来电：只出声音，不让本人站上舞台。
  if (id === '3.8' && n >= 7756 && n < 8238 && speaker === 'dyer') {
    page.remote = true;
    page.speakerLabel = '戴尔教授 · 来电';
  }
}

window.volumeThreeDirection = volumeThreeDirection;
