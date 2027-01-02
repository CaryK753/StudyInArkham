(() => {
  const song = 'The Windmills Of Your Mind';
  const shared = {
    poster: 'assets/video/vol04-windmills-poster.jpg?v=title1',
    volTag: '第四卷',
    search: '第四卷 他来自白垩纪 番外 少一格的圆 片尾 ED 简森 苹果 风车 Mel Tormé Mel Torme the windmills of your mind',
  };
  window.windmillsGallery = {
    video: {
      ...shared, id: 'vol04-windmills', name: '少一格的圆',
      sub: '第四卷 · 片尾动画', tag: '片尾动画 · ENDING FILM',
      src: 'assets/video/vol04-windmills.mp4?v=8',
      bio: '一枚苹果在星空里旋转，落回简森手中。纸轮转过一圈，告别的那一刻又回到了眼前。\n\n对应章节：第四卷番外末尾\n配乐：' + song + '（Mel Tormé）',
    },
    music: {
      ...shared, id: 'windmills-of-your-mind', name: song,
      sub: '第四卷 · 4.bonus 背景音乐', tag: '背景音乐 · Mel Tormé',
      poster: 'assets/bgm/covers/cover-windmills-of-your-mind.webp',
      src: 'assets/bgm/windmills-of-your-mind.mp3',
      bio: 'Mel Tormé 演唱。第四卷《他来自白垩纪》片尾动画《少一格的圆》选用的完整录音。',
    },
  };
})();
