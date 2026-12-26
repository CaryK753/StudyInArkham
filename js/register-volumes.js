(function registerVolumes() {
  // 仅开放第一卷与第二卷；第三至第六卷保持 upcoming 筹备状态，不对外开放进入
  for (const volume of window.NOVEL_VOLUMES.slice(2)) {
    volume.status = 'upcoming';
  }
})();
