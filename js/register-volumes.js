(function registerVolumes() {
  for (const volume of window.NOVEL_VOLUMES) {
    if (typeof volume.chaptersSource === 'function') volume.status = 'playable';
  }
})();
