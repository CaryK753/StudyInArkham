// 第六卷 6.2 · 前奏跨页连续播放，影片结束才切入教室。
window.goodbyeFilm = {
  id: 'vol06-goodbye', name: '猫与死灵之书', sub: '第六卷 · 6.2 开场动画',
  tag: '过场动画 · OPENING FILM', volTag: '第六卷',
  poster: 'assets/video/vol06-goodbye-poster.webp', src: 'assets/video/vol06-goodbye-transition-v7.mp4',
  bio: '邵杨睡了过去。镜子另一侧，西蒙也抬起了手。\n\n配乐：Goodbye（Apparat feat. Soap&Skin）',
  search: '第六卷 猫与死灵之书 6.2 西蒙 邵杨 op 开场动画 goodbye apparat soap skin',
};
window.vol06EdFilm = {
  id: 'vol06-ed', name: '直到群星归位', sub: '第六卷 · 6.26 片尾动画',
  tag: '过场动画 · ENDING FILM', volTag: '第六卷',
  poster: 'assets/video/vol06-ed-poster.webp', src: 'assets/video/vol06-ed-v1.mp4?v=3',
  bio: '从指缝间度过的漫长岁月，直到那两根手指终于被轻轻分开。南行机舱里，纸上并排写下了两个名字。\n\n配乐：Promise（山岡晃）',
  search: '第六卷 猫与死灵之书 6.26 南行 西蒙 邵杨 ed 片尾动画 直到群星归位 promise 山冈晃 山岡晃 akira yamaoka',
};
BGM_TRACKS.goodbyePrelude = {label:'Goodbye · Apparat feat. Soap&Skin',src:'assets/bgm/goodbye-prelude-v5.m4a'};
window.goodbyeDreamCues = [
  ['“教授，卡特教授？”', { bgm: 'goodbyePrelude' }],
  ['满月已经升起，邵杨，可以开始了。', { bg: 'geology', sfx: 'chimes', effect: 'omen', reverb: 'hall', location: '戴尔教授的办公室' }],
  ['他睡了过去。', { effect: null, cast: ['shao_yang', 'ulthar_cat'] }],
  ['“喂，人类，邵杨，快醒醒！', { bg: 'memory_classroom', bgm: 'shadowlands_horizon', location: '江海中学教室', transition: true }],
];
