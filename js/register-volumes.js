(function registerVolumes() {
  for (const volume of window.NOVEL_VOLUMES) {
    volume.status = 'playable';
  }
})();
