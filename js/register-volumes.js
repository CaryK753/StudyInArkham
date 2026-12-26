(function registerVolumes() {
  // 当前开放第一卷至第四卷；第五至第六卷保持 upcoming 筹备状态
  for (const volume of window.NOVEL_VOLUMES.slice(4)) {
    volume.status = 'upcoming';
  }
})();
