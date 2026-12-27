(function registerVolumes() {
  // 开放第一至第五卷；第六卷保持 upcoming 筹备状态
  for (const volume of window.NOVEL_VOLUMES.slice(5)) {
    volume.status = 'upcoming';
  }
})();
