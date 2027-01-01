// 第三卷专用场景背景与逐页演出微调；场景切换统一由 story-cues-volume3.js 的 cues 负责。
Object.assign(window.BACKGROUNDS, {
  pickman_hall: { label: '皮克曼庄园 · 正厅', src: 'assets/bg/bg-pickman-hall.webp', particle: 'dust' },
  yoth_wasteland: { label: '幽嘶红光荒原', src: 'assets/bg/bg-yoth-wasteland.webp', particle: 'embers' },
  nkai_temple: { label: '恩凯通道 · 黑玄武岩神庙', src: 'assets/bg/bg-nkai-temple.webp', particle: 'eldritch' },
  tsath_arena: { label: '撒托 · 斗兽场', src: 'assets/bg/bg-tsath-arena.webp', particle: 'embers' },
  tsath_palace: { label: '撒托王城 · 客房', src: 'assets/bg/bg-tsath-palace.webp', particle: 'dust' },
  tsath_council: { label: '撒托 · 最高议会厅', src: 'assets/bg/bg-tsath-council.webp', particle: 'eldritch' },
  jianghai_roof: { label: '江海医院 · 住院部天台', src: 'assets/bg/bg-jianghai-roof.webp', particle: 'snow' },
  gallery_clock: { label: '江海艺术馆 · 时间展厅', src: 'assets/bg/bg-gallery-clock.webp', particle: 'dust' },
  train_wreck: { label: '脱轨列车 · 昏暗车厢', src: 'assets/bg/bg-train-wreck.webp', particle: 'dust' },
  train_washroom: { label: '脱轨列车 · 盥洗室', src: 'assets/bg/bg-train-washroom.webp', particle: 'mist' },
  jianghai_teahouse: { label: '江海 · 车站旁茶餐厅', src: 'assets/bg/bg-jianghai-teahouse.webp', particle: 'dust' },
  jianghai_ward: { label: '江海医院 · 病房', src: 'assets/bg/bg-jianghai-ward.webp', particle: 'dust' },
  gallery_dark: { label: '江海艺术馆 · 断电正厅', src: 'assets/bg/bg-gallery-dark.webp', particle: 'dust' },
  security_room: { label: '江海艺术馆 · 午夜监控室', src: 'assets/bg/bg-security-room.webp', particle: 'dust' },
  surface_night: { label: '归途 · 星夜荒原', src: 'assets/bg/bg-surface-night.webp', particle: 'mist' },
});

// 复用既有场景的粒子氛围：车站落雪、老街烤串飞灰、梦境星海气泡。
if (window.BACKGROUNDS.jianghai_station) Object.assign(window.BACKGROUNDS.jianghai_station, { particle: 'snow' });
if (window.BACKGROUNDS.jianghai_winter) Object.assign(window.BACKGROUNDS.jianghai_winter, { particle: 'embers' });
if (window.BACKGROUNDS.dream) Object.assign(window.BACKGROUNDS.dream, { particle: 'bubbles' });
if (window.BACKGROUNDS.tsath_arena) Object.assign(window.BACKGROUNDS.tsath_arena, { particle: 'embers' });

// 特写 CG 只挂在对应动作的页面上，动作结束即撤下。
const vol3Illustrations = {
  '3.1': [[2292, 2701, 'gardenCafeTrio']],
  '3.3': [[1802, 2038, 'tsathVista']],
  // 盖艾幽嘶掀飞铁头盔（6435 页内动作）至露出少年面容的揭示段；6749 起切回立绘与回忆对照。
  '3.7': [[3689, 3715, 'bingerClosedGate'], [6435, 6749, 'jeanUnmask']],
  '3.8': [[7105, 7164, 'bingerClosedPassage']],
  '3.11': [[2917, 3423, 'langTergos']],
  '3.13': [[7545, 7822, 'nyarlathotep']],
};

// 道具焦点：只展示翻到该页时手中确实拿着/正在发生的物件。
const vol3Props = {
  '3.2': [[439, 'nyarlathotepKnife'], [1543, 'nyarlathotepKnife'], [6254, 'knyanPass']],
  '3.3': [[3344, 'knyanPass'], [4825, 'nyarlathotepKnife']],
  '3.4': [[4256, 'nyarlathotepKnife'], [5975, 'nyarlathotepKnife']],
  '3.7': [[5357, 'knyanCoin']],
  '3.10': [[2116, 'nyarlathotepKnife']],
  '3.11': [[4839, 'talisman']],
  '3.12': [[0, 'talisman']],
};

// 音效节拍（原文坐标，落在实际分页内时触发；与动作/声音描写同页）。
const vol3Beats = {
  '3.1': [[6110, 'door']],
  '3.2': [[441, 'page'], [5368, 'door'], [5626, 'wind']],
  '3.3': [[4286, 'door'], [5699, 'train']],
  '3.4': [[5370, 'burst'], [6288, 'pour'], [7798, 'hinge']],
  '3.5': [[2914, 'door']],
  '3.6': [[5189, 'burst']],
  '3.7': [[5878, 'applause']],
  '3.8': [[397, 'applause'], [7288, 'night']],
  '3.9': [[0, 'night'], [3459, 'sip']],
  '3.10': [[2116, 'drip'], [2799, 'knock'], [3238, 'breath'], [6088, 'clock']],
  '3.11': [[1038, 'wind'], [2917, 'chimes'], [4533, 'sip'], [4624, 'burst'], [4995, 'door'], [5418, 'knock']],
  '3.12': [[1129, 'tick'], [2098, 'alarm'], [3264, 'clock'], [4422, 'clock'], [5504, 'thunder']],
  '3.13': [[6403, 'clock'], [6893, 'fire'], [7440, 'burst'], [7446, 'glass']],
  '3.14': [[160, 'steps'], [6294, 'wind'], [6478, 'chimes']],
};

// 全屏光影特效区间（含起止偏移，末段用大值表示延续至章末）。
const vol3Effects = {
  '3.1': [[5563, 5791, 'omen']], // 皮克曼宅的食尸鬼画作与整屋恶感
  '3.3': [[5847, 6301, 'fire']], // 车窗外的幽嘶：玫瑰色天穹在熊熊燃烧
  '3.4': [[4633, 4640, 'chant']], // 对图鲁神像念出的祈词
  '3.5': [[368, 1382, 'omen']], // 银黑黏液钻入心口、饥饿者睁眼
  '3.6': [[5073, 99999, 'rift']], // 柱神之力自心口迸发
  '3.8': [[1373, 1648, 'omen']], // 斗兽场中与心中声音的重叠
  '3.10': [[4711, 99999, 'omen']], // 身后响起老闫的声音
  '3.11': [[2917, 3036, 'chant'], [3036, 3423, 'omen'], [4624, 4841, 'omen']], // 兰·提戈斯显形 / 蜡像拔地而起
  '3.12': [[2098, 2149, 'system'], [5504, 5900, 'quake']], // 天选者系统提示 / 地面剧震
  '3.13': [[6403, 6410, 'flash'], [6893, 7822, 'fire'], [7822, 99999, 'rift']], // 六点钟响的晨光 / 燃烧蜡像 / 银黑物质涌现
  '3.interlude40': [[3609, 99999, 'system']], // 来源未知 · 天选者系统日志
};

function volumeThreeDirection(page) {
  const { chapterId: id, offset: n, speaker } = page;
  const within = ([a, b]) => n >= a && n < b;

  // 每页默认清空上一页遗留的道具特写与全屏滤镜；需要时按区间重新挂上。
  page.prop = null;
  page.effect = null;
  const fx = vol3Effects[id]?.find(within);
  if (fx) page.effect = fx[2];
  const prop = vol3Props[id]?.find(([at]) => at === n);
  if (prop) page.prop = prop[1];

  const shot = vol3Illustrations[id]?.find(within);
  if (shot) page.cutaway = shot[2];
  else if (id === '3.3' && page.cutaway === 'tsathVista') page.cutaway = null;

  const beat = vol3Beats[id]?.find(([at]) => at >= n && at < n + page.text.length);
  if (beat && !page.sfx) page.sfx = beat[1];

  // 3.8 戴尔教授、查理、格蕾的越洋来电：不展示远方立绘，展示通讯手机道具并在对话框显示远方头像。
  if (id === '3.8' && n >= 7746 && n < 8060 && (speaker === 'dyer' || speaker === 'charlie' || speaker === 'grace')) {
    page.remote = true;
    page.phoneCall = 'phoneCall';
    page.prop = 'phoneCall';
    page.speakerLabel = speaker === 'dyer' ? '威廉·阿蒙森·戴尔 · 来电' : speaker === 'charlie' ? '查理·皮克曼 · 来电' : '格蕾·匹斯里 · 来电';
  }
  // 3.1 纳尔逊·皮克曼并非真身在场，而是通过桌面留声装置对话：不展示人物立绘，对话框显示留声机头像。
  if (id === '3.1' && n >= 6280 && n < 7820 && speaker === 'nelson_pickman') {
    page.remote = true;
    page.speakerLabel = '纳尔逊·皮克曼 · 留声装置';
  }
  // 3.2 奈亚拉托提普来信（556..927）：全篇信文均展示信件物品图片，并以头像署名为来信而非人物立绘。
  if (id === '3.2' && n >= 550 && n <= 960) {
    page.prop = 'letter';
    page.remote = true;
    page.dialogue = true;
    page.speaker = 'dexter';
    page.speakerLabel = '奈亚拉托提普 · 来信';
  }
}

window.volumeThreeDirection = volumeThreeDirection;
