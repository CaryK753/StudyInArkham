(function registerVolumes() {
  // 本地开发解锁第五卷；第六卷保持 upcoming 筹备状态
  for (const volume of window.NOVEL_VOLUMES.slice(5)) {
    volume.status = 'upcoming';
  }
})();
