// 第三卷 3.2 · 宾格镇与土丘
(() => {
  const sprite = 'assets/sprites/benniu.webp';
  const face = { eyes: .14, mouth: .21 };
  const avatar = { x: .51, span: .42 };
  CHARACTERS.benniu = {
    id: 'benniu', name: '奔牛', title: '纪念品店主', tag: '第三卷 · 宾格镇',
    bio: '在宾格镇长大的店主。听说客人要去镇西的土丘，他急忙出声劝阻。',
    color: '#b07b5c', sprite, face, avatar, scale: 1, build: 1.06, offsetY: .03,
    live2d: { breathSpeed: 1.1, breathAmp: .002, trackStrength: 9 },
    forms: { default: { label: '店主', sprite, face, avatar } },
  };
  CHARACTERS.shao_yang.forms.binger = {
    label: '宾格镇 · 乔装', sprite: 'assets/sprites/shao-knyan.webp',
    face: { eyes: .15, mouth: .205 }, avatar: { x: .50, span: .40 },
    scale: 1, build: .98, offsetY: .03,
    bio: '安为邵杨挑选的披肩和前往昆扬前的乔装。',
  };
  for (const [key,label,particle] of [
    ['shop','宾格镇 · 奔牛的纪念品店','dust'],
    ['road','镇西公路 · 车内','none'],
    ['mound','宾格镇 · 日落时的土丘','dust'],
    ['torch','镇西土丘 · 缇拉的蓝焰','mist'],
    ['gate','土丘下的玄武岩大门','mist'],
    ['dome','昆扬入口 · 神像圆厅','dust'],
    ['sentry','昆扬入口 · 伊莫比合哨卫','dust'],
    ['passage','昆扬 · 石阶隧道','mist'],
  ]) BACKGROUNDS['binger_'+key] = { label, particle, src:'assets/bg/binger-'+key+'.webp' };
  // 只在谈及检修时切入旧景，实际地点仍为议会厅和客房。
  storyIllustrations.bingerClosedGate = { ...BACKGROUNDS.binger_gate, label: '宾格镇 · 紧闭的玄武岩大门' };
  storyIllustrations.bingerClosedPassage = { ...BACKGROUNDS.binger_passage, label: '宾格镇 · 暂时封闭的通道' };
})();

window.bingerGallery = (() => {
  const poster = 'assets/video/vol03-road-poster.webp?v=title1';
  const search = '第三卷 寒假生活 winter break 3.2 宾格镇与土丘 邵杨 安 wicked games ramin djawadi 西部世界 westworld';
  return {
    video: {
      id: 'vol03-road', name: '寒假生活', sub: '第三卷 · 3.2 过场动画',
      tag: '过场动画 · OPENING FILM', volTag: '第三卷', poster,
      src: 'assets/video/vol03-road.mp4?v=5',
      bio: '收起奈亚的折刀，邵杨与安踏上去往宾格镇的旅途。车窗外的红土平原渐渐暗下来，镇上的灯火在远方亮起。\n\n对应章节：3.2 宾格镇与土丘\n配乐：Wicked Games（Ramin Djawadi）',
      search: search + ' op 过场动画',
    },
    music: {
      id: 'wicked-games', name: 'Wicked Games', sub: '第三卷 · 3.2 背景音乐',
      tag: '背景音乐 · Ramin Djawadi', volTag: '第三卷',
      poster: 'assets/bgm/covers/cover-wicked-games.webp',
      src: 'assets/bgm/wicked-games.mp3',
      bio: '《西部世界》第三季原声，Ramin Djawadi 改编。第三卷开场动画《寒假生活》选用了这首曲子的片段，此处收录完整录音。\n\n对应章节：3.2 宾格镇与土丘',
      search: search + ' 背景音乐 配乐',
    },
  };
})();
