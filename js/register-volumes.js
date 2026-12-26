(function registerVolumes() {
  // 当前对外开放第一卷至第三卷；第四至第六卷保持 upcoming 筹备状态
  for (const volume of window.NOVEL_VOLUMES.slice(3)) {
    volume.status = 'upcoming';
  }
})();
