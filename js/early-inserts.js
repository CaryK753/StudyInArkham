// 仅在当场出现的对白中使用半身立绘，电话、引语沿用头像。
const localCast = {
  allen: [.94,.49], will:[.99,.51], piloson:[1.02,.52], gilman:[1,.49],
  duraji:[.92,.51], mona:[.93,.48], lucia:[.68,.54], mother:[.95,.49]
};
for (const [id,[scale,x]] of Object.entries(localCast)) {
  const role = DIALOGUE_PORTRAITS[id];
  CHARACTERS[id] = {
    id, name:role.name, title:role.name, color:role.color,
    sprite:'assets/sprites/cast-'+id+'.webp', scale, build:1, offsetY:0,
    face:{eyes:.17,mouth:.245}, avatar:{x,span:.44},
    live2d:{breathSpeed:1.28,breathAmp:.002,trackStrength:5},
    voice:{providerVoiceId:''},tag:'配角',bio:''
  };
}

const insertLabels = {
  'pill-case':'停滞块中的两颗红色药丸', 'red-vial':'丹取出的小瓶',
  'margin-notes':'丹的批注', 'dan-log':'丹的日志',
  'torn-label':'撕去标签的小瓶', 'club-band':'荧光手环', scrap:'地上的纸片',
  chalk:'粉笔', 'ritual-book':'查默斯的笔记', alert:'紧急通讯', relics:'药剂与笔记'
};
for (const [id,label] of Object.entries(insertLabels)) {
  storyProps[id] = {src:'assets/props/'+id+'.webp',label};
}
for (const [id,label] of Object.entries({
  'iris-light':'手机光下的虹膜','copper-pass':'图鲁金属通行证',
  'chalk-light':'乳白的微光'
})) storyIllustrations[id] = {src:'assets/cg/'+id+'.webp',label};

const evidence = {
  '2.3': {3781:'torn-label',5614:'flat-key'},
  '2.4': {9858:'pill-case'},
  '2.interlude': {69:'dan-log',3752:'dan-log'},
  '2.5': {4359:'club-band',4849:'club-band'},
  '2.7': {6352:'silver-band'},
  '2.9': {3588:'alert',4843:'elderSign',7002:'alert',9421:'red-vial'},
  '2.12': {3415:'scrap',3734:'scrap',4285:'ritual-book',5038:'scrap',5926:'chalk'},
  '2.15': {8079:'knyanPass'},
  '2.16': {10133:'relics'}
};
const closeups = {
  '2.8:4801':'iris-light', '2.12:7456':'chalk-light',
  '2.15:8130':'copper-pass'
};
function earlyInsert(p) {
  if (p.chapterId === '2.15' && p.offset >= 4198 && p.offset < 8396) {
    p.bgm = 'cafe_autumn';
    if (p.offset === 4198) p.sfx = null;
  }
  if (p.chapterId === '2.16' && p.offset >= 10133 && p.offset < 11217) p.bgm = 'dark_archive';
  if (p.chapterId === '2.16' && p.offset >= 12643 && p.offset < 13333) {
    // 雪夜河岸灯径作为三人聊天的纯背景，而非 CG 遮挡立绘
    p.bg = 'snowRiverBank';
    p.location = '密斯卡托尼克河岸 · 雪夜灯径';
  }
  if (p.chapterId === '2.16' && p.offset === 12807) p.sfx = 'wind';
  if (p.chapterId === '2.12' && p.offset === 4713) p.sfx = 'page';
  if (p.chapterId === '2.13' && p.offset === 3600) p.sfx = null;
  // 文稿分段会改变页起点；道具按原文动作定位，不再依赖旧偏移。
  const anchored = p.chapterId === '2.4'
    ? (p.text.includes('我把电击炮的功能转移到了手机上') ? 'stunGun'
      : p.text.includes('在丹的批注中，') ? 'margin-notes' : null)
    : p.chapterId === '2.9' && p.text.includes('[上楼，我在正厅等你。]') ? 'alert' : null;
  const prop = anchored || evidence[p.chapterId]?.[p.offset];
  const frame = closeups[p.chapterId+':'+p.offset];
  if (!prop && !frame) return;
  p.prop = prop || null;
  p.cutaway = frame || null;
  p.stageOnly = false;
  p.cinema = null;
  if (['scrap','ritual-book','margin-notes'].includes(prop)) p.sfx = 'page';
  if (prop === 'red-vial') p.sfx = 'glass';
  if (prop === 'chalk') p.sfx = 'ink';
  if (frame === 'chalk-light') p.effect = 'chant';
  if (frame === 'river-lamp') p.sfx = 'wind';
}
window.earlyInsert = earlyInsert;
window.localCast = localCast;
