Object.assign(window.BACKGROUNDS, {
  roundHall: {src:'assets/bg/round-hall.webp',label:'密大 · 圆形教室',particle:'dust'},
  riverWalk: {src:'assets/bg/quay-night.webp',label:'密斯卡托尼克河岸',particle:'mist'},
  geology: {label:'地质学系 · 主任办公室',src:'assets/bg/geology.webp',particle:'dust'},
  auditorium: {label:'LL&A 大楼 · 中期考核礼堂',src:'assets/bg/auditorium.webp',particle:'dust'},
  cramped: {label:'辛普森公寓 · 莫娜母女的房间',src:'assets/bg/cramped.webp',particle:'dust'},
  press: {label:'鹌鹑乡 · 报社',src:'assets/bg/press.webp',particle:'mist'},
  corridor: {label:'旧卡特公馆 · 内廊',src:'assets/bg/corridor.webp',particle:'mist'},
  shelter: {label:'储藏室 · 石膏封角',src:'assets/bg/shelter.webp',particle:'dust'},
  rowing: {label:'河畔 · 赛船餐厅内',src:'assets/bg/rowing.webp',particle:'dust'},
  wardHall: {label:'圣玛丽医院 · 特护区走廊',src:'assets/bg/ward-hall.webp',particle:'dust'},
  consulting: {label:'圣玛丽医院 · 心理复查室',src:'assets/bg/consulting.webp',particle:'dust'},
  redHill: {label:'旧卡特公馆 · 暮色山坡',src:'assets/bg/red-hill.webp',particle:'dust'},
  privateBar: {label:'地下酒吧 · 雅间',src:'assets/bg/private-bar.webp',particle:'dust'},
  lateCar: {label:'夜车 · 加里森街',src:'assets/bg/car-night.webp',particle:'dust'},
  binger_town: {label:'俄克拉荷马州 · 宾格镇',src:'assets/bg/bg-binger-town.webp',particle:'dust'},
  knyan_train: {label:'昆扬 · 地下蒸汽列车包厢',src:'assets/bg/bg-knyan-train.webp',particle:'dust'},
  yith_chamber: {label:'纳克特 · 伊斯精神交换仪室',src:'assets/bg/bg-yith-chamber.webp',particle:'eldritch'},
  salem_1692: {label:'1692 · 塞勒姆古镇夜',src:'assets/bg/bg-salem-1692.webp',particle:'mist'},
  dreamlands_moon: {label:'幻梦境 · 残月石阶',src:'assets/bg/bg-dreamlands-moon.webp',particle:'eldritch'},
});
const chapterShots = {
  '1.2': [[639,787,'sky-window']],
  '1.4': [[3062,3212,'archive-surge']],
  '1.12': [[5549,5668,'study-table']],
  '2.2': [[1406,1529,'iris-light'],[4761,4830,'flat-key',true],[6935,6987,'wall-safe',true]],
  '2.7': [[6192,6232,'silver-band',true]],
  '2.11': [[466,579,'hound-angle'],[874,935,'time-break'],[4445,4484,'hound-angle']],
  '2.13': [[10939,11038,'alley-photo',true]],
  '2.14': [[7896,7998,'ward-bend']],
};

// 切换场地时一并重置过场遗留的滤镜、演员记忆、环境音及道具。
const venues = {
  '2.1': [[440,'geology'],[5311,'auditorium','mystery_campus']],
  '2.2': [[0,'library'],[2588,'car'],[3176,'road_town'],[3374,'southAlley'],[3568,'simpson']],
  '2.3': [[0,'simpson'],[1383,'cramped'],[4697,'simpson'],[6033,'car']],
  '2.4': [[0,'southAlley'],[2569,'hospital']],
  '2.5': [[3317,'lateCar','ny_transit'],[4204,'speakeasy','jazz_speakeasy'],[5577,'privateBar','jazz_speakeasy'],[9180,'lateCar','night_prowl']],
  '2.6': [[0,'wardHall'],[299,'hospital'],[2972,'wardHall'],[4046,'auditorium','noir_investigation']],
  '2.7': [[0,'press','field_notes'],[456,'quail'],[768,'geology'],[1976,'hospital','hospital_quiet'],[6748,'quail','field_notes']],
  '2.8': [[0,'familyParlor'],[2016,'hospital'],[2829,'car'],[2894,'speakeasy'],[3233,'redHill'],[4386,'corridor'],[5029,'quail'],[5202,'familyParlor'],[5567,'quail']],
  '2.9': [[0,'redHill'],[260,'quail'],[1606,'car'],[3437,'redHill'],[3655,'corridor'],[6476,'hospital'],[7002,'campus'],[7859,'library'],[7965,'mansionLit']],
  '2.10': [[0,'mansionLit'],[7580,'brokenLobby']],
  '2.11': [[0,'corridor','tense_horror'],[874,'brokenLobby','carter_dread'],[5043,'corridor','tense_horror']],
  '2.12': [[0,'corridor','tense_horror'],[560,'corridor','cosmic_dread'],[1864,'dream','threshold'],
    [1957,'corridor','carter_dread'],[3256,'chalkRoom','dark_archive'],[6172,'chalkRoom','cosmic_dread']],
  '2.13': [[0,'yog_cosmos','threshold'],[384,'hospital','hospital_quiet'],[3600,'hospital','reading_room'],[12669,'hospital','cosmic_dread']],
  '2.14': [[0,'hospital'],[901,'consulting','hospital_quiet'],[6781,'wardHall','dark_archive']],
  '2.15': [[0,'hospital'],[1052,'miskatonic_winter','warm_dorm'],[2044,'library','reading_room'],[4198,'rowing','winter_river'],[8396,'winterQuay']],
  '2.16': [[0,'winterQuay','winter_river'],[258,'winterQuay','noir_investigation'],
    [3026,'winterQuay','winter_river'],[9556,'familyParlor','field_notes'],[10899,'miskatonic_winter','field_notes'],[11217,'winterQuay','winter_river']],
};
const scenesByFrame = {
  '2.1': [[6707,6906]],
  '2.4': [[1810,2569]],
  '2.11': [[0,454],[5043,5321]],
  '2.12': [[1864,1957]],
  '2.13': [[0,384]],
};
const soundsByEvent = {
  '2.2': [[2588, 'door'], [3176, 'door'], [4761, 'door'], [6935, 'glass']],
  '2.3': [[1140, 'hinge'],[4697,'door']],
  '2.5': [[4359, 'door'], [5635, 'pour'], [6097, 'sip']],
  '2.6': [[2972, 'door']],
  '2.7': [[6192, 'page']],
  '2.8': [[4386, 'hinge']],
  '2.9': [[3588, 'hinge']],
  '2.10': [[3493, 'steps'], [6663, 'glass'], [7503, 'glass']],
  '2.11': [[874, 'glass'], [2221, 'sip']],
  '2.12': [[3256, 'door'], [3820, 'page'], [6923, 'sip'], [8487, 'wind']],
  '2.13': [[2038, 'door']],
  '2.14': [[5316, 'knock'], [6781, 'steps']],
  '2.15': [[4198, 'pour'], [8396, 'wind']],
  '2.16': [[9556, 'page'], [12643, 'steps']],
};

function stagePerformance(p) {
  const {chapterId:id, offset:n} = p;
  const within = ([a,b]) => n >= a && n < b;
  const second = id.startsWith('2.');
  correctVoice(p);
  if (id === '1.2' && ['oceanTentacle', 'planeBreakup'].includes(p.cutaway)) {
    p.bgm = 'carolDistant';
    p.musicIntent = 'plot';
  }
  if (id === '2.2' && n >= 2562 && n < 3080) {
    p.bgm = 'crowsPrelude';
    p.musicIntent = 'plot';
  }
  if (second) {
    if (p.speaker === 'voice' && id === '2.12') p.speaker = 'hunger';
    if (id === '2.12' && n >= 1957) {
      p.cinema = n >= 8583 ? {style: n >= 8662 ? 'invocation' : 'prelude'} : null;
    }
    if (id === '2.13' && n >= 384) p.cinema = null;
    if (id === '2.11' && n >= 874) p.cinema = null;
    if (id === '2.12' && n >= 1957 || id === '2.10' || id === '2.4' && n >= 457) p.prop = null;
    const entry = venues[id]?.findLast(([start]) => start <= n);
    if (entry && !p.stageOnly) {
      const [start,bg,bgm] = entry;
      p.bg = bg;
      p.location = BACKGROUNDS[bg].label;
      if (bgm) p.bgm = id === '2.12' && n >= 8583 ? 'diesPrelude' : bgm;
      if (n === start && start) p.transition = true;
    }
    if (id === '2.9' && n < 1047 && p.speaker === 'dan') { p.remote = true; p.phoneCall = 'phoneCall'; }
    if (id === '2.9' && [1160, 1262, 1314, 1420, 1459, 3588, 3810].includes(n) && p.speaker === 'dan') { p.remote = true; p.phoneCall = 'notice'; }
    if (id === '2.8' && n >= 2324 && n < 2680 && p.speaker === 'hills') { p.remote = true; p.phoneCall = 'phoneCall'; }
    if (id === '2.12' && p.speaker === 'larry' || id === '2.16' && n >= 10899 && n < 11217) p.remote = true;
    if (id === '2.13' && n < 384 || id === '2.11' && n < 874 || id === '2.4' && n >= 1715 && n < 2569) p.remote = true;
    if (id === '2.interlude') p.remote = true;
    if (id === '2.10' && n === 0 ||
        id === '2.4' && [426,744].includes(n) || id === '2.8' && n === 3233) p.sfx = null;
    if (['rain','shock','chant'].includes(p.effect)) p.effect = null;
    if (id === '2.11' && n >= 5043 || id === '2.8' && n >= 5567) p.flashback = null;
    if (id === '2.7' && n >= 768 && n < 6748) p.flashback = {label:'回忆 · 出发前'};
    if (id === '2.9' && (n >= 260 && n < 3437 || n >= 7002 && n < 7859)) p.flashback = {label:'此前'};
    const beat = soundsByEvent[id]?.find(([at])=>n <= at && at < n+p.text.length);
    if (beat) p.sfx = beat[1];
    if (['2.8','2.9','2.10','2.11','2.12'].includes(id)) {
      p.effect = null;
      p.prop = null;
      if ((id === '2.9' && n < 87) || (id === '2.11' && n === 2221) || (id === '2.12' && n === 6923)) p.prop = 'primordialWater';
    }
    if (id === '2.5' && n >= 4874 && (n < 5577 || n >= 5713)) p.prop = null;
    if (id === '2.2' && n > 109 && n < 2021) p.prop = null;
    if (id === '2.3' && n >= 6033) p.sfx = null;
    if (id === '2.4' && n >= 451) p.prop = null;
    if (id === '2.10' && n >= 3493 && n < 4723 || id === '2.11' && n < 874 || id === '2.12' && n < 442) p.effect = null;
    if (id === '2.11' && n === 1679 || id === '2.12' && n === 2596) p.sfx = null;
    if (id === '2.15' && n < 1052) p.sfx = null;
    if (id === '2.10' && n === 5053) p.feature = 'charlie';
    if (id === '2.12' && n >= 3834 && n < 4264) {
      p.remote = true;
      p.location = '拉里 · 遗留字条';
    }
    if (id === '2.9' && n === 7938) { p.remote = true; p.phoneCall = 'phoneCall'; }
    if (id === '2.8' && n === 5918) p.remote = true;
    if (id === '2.12' && n >= 1864 && n < 1957) p.remote = true;
    if (id === '2.11' && n < 874 && n >= 454) p.cinema = null;
    if (id === '2.11' && n >= 5043) p.flashback = null;
    if (id === '2.9' && n >= 260 && n < 3437) p.remote = true;
    if (id === '2.7' && n >= 6748) p.flashback = null;
    if (id === '2.15' && n >= 8396) p.location = '密斯卡托尼克河岸 · 赛船餐厅外';
    if (id === '2.16' && p.bg === 'winterQuay') p.location = '密斯卡托尼克河岸';
    if (id === '2.14' && n >= 7900 && n < 8327) p.location = '圣玛丽医院 · 特护区';
    if (id === '2.13' && n === 2025) p.remote = true;
    if (id === '2.13' && n >= 10939 && n < 11038) p.remote = true;
    if (id === '2.8' && n >= 2016 && n < 2829 && p.speaker === 'hills') p.remote = true;
    if (id === '2.11' && n >= 874 && n < 5043) p.flashback = {label:'十分钟前'};
    if (id === '2.4' && n >= 1894 && n < 2502) p.remote = true;
    if (id === '2.11' && p.speaker === 'hunger') p.remote = true;
    if (id === '2.11' && n >= 5043) p.location = '旧卡特公馆 · 走廊';
    if (id === '2.12' && n >= 1864 && n < 1957) p.location = '';
    if (id === '2.13' && n === 371) p.speakerLabel = '呼唤声';
    if (id === '2.14' && n >= 8717) p.remote = true;
    if (p.thought && p.speaker === 'hunger') p.remote = true;
  }
  const insert = chapterShots[id]?.find(within);
  if (insert) {
    const [,,key,isProp] = insert;
    p.prop = isProp ? key : null;
    p.cutaway = isProp ? null : key;
  }
  if (id === '1.4' && n >= 2573 && n < 3062) p.cutaway = null;
  if (id === '1.4' && n === 2573) p.feature = 'stewart';
  if (id === '2.10' && [2943,3049,3131,6579].includes(n)) p.feature = 'charlie';
  if ((id === '2.10' && n === 2784) || (id === '2.11' && [579,4484].includes(n))) p.feature = 'dan';
  if (id === '2.12' && [918,1052,1195,1276].includes(n)) p.feature = 'shao_yang';
  if (id === '2.12' && n === 2541) p.feature = 'dan';
  if (id === '2.11' && n === 874) p.feature = null;
  if (id === '1.10' && n === 4167) {
    p.remote = true;
    p.speakerLabel = '德克斯特 · 回忆';
  }
  if (id === '1.11' && n >= 1288 && n < 1854) {
    p.bg = 'roundHall';
    p.location = BACKGROUNDS.roundHall.label;
  }
  if (id === '2.6' && n >= 4046) p.location = '密大 · 考核汇报';
  if (id === '2.6' && n >= 4375 && n < 4500) {
    p.flashback = {label:'先前的商议'};
    p.remote = true;
  }
  if (id === '2.12' && n >= 560 && n < 1864) p.cutaway = null;
  if (id === '2.16' && p.bg === 'winterQuay' && n >= 11217 && n < 13333) p.bg = 'riverWalk';
  if (id === '2.13' && [9874,9882].includes(n)) p.speakerLabel = CHARACTERS[p.speaker]?.name;
  if (id === '1.12' && n >= 5129 && n < 5245) p.cutaway = 'forestTest';
  if (id === '2.4' && n >= 8519 && n < 8959) p.cutaway = 'gardenCafeAnn';
  if (id === '2.8' && n >= 2296 && n < 2327) p.cutaway = 'barCall';
  if (id === '2.9' && n >= 1240 && n < 1350) p.cutaway = 'townPhone';
  if (id === '2.12' && n >= 3588 && n < 3675) p.cutaway = 'geometry-note';
  if (p.cutaway) p.prop = null;
  if (p.feature) {
    p.cutaway = p.cinema = p.prop = null;
    p.stageOnly = false;
  }
  if (scenesByFrame[id]?.some(within) && !p.feature) p.remote = true;
  if (p.feature) p.remote = false;
  window.earlyInsert(p);
}
window.stagePerformance = stagePerformance;
