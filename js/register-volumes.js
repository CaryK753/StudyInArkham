(function registerVolumes() {
  const isLocal = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
  for (const volume of window.NOVEL_VOLUMES) {
    if (volume.id === 'vol6') {
      volume.status = isLocal ? 'playable' : 'upcoming';
    } else {
      volume.status = 'playable';
    }
  }
})();
