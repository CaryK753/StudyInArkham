// Special scenes use media time, independent of the player's normal auto preference.
window.ForcedPlayback = (() => {
  const road = {
    chapter: '3.2',
    src: 'assets/video/vol03-road-story.mp4?v=2',
    music: 'Wicked Games',
    artist: 'Ramin Djawadi',
    // [source text offset, media seconds]. The first visible film frame is at 120.
    pages: [[439,0],[593,13.2],[702,22.9],[782,30.1],[920,42.4],[1011,50.7],
      [1043,53.8],[1155,63.8],[1211,68.9],[1245,72.1],[1378,84.1],[1484,93.6],
      [1543,98.9],[1681,111],[1726,115]],
    filmAt: 120,
  };
  let session;
  const button = id => document.getElementById(id);
  function controls(engine, locked) {
    const auto = button('btn-auto');
    auto.disabled = button('btn-prev').disabled = button('btn-next').disabled = locked;
    auto.title = locked ? '强制自动播放' : '自动播放';
    auto.setAttribute('aria-label', auto.title);
    auto.classList.toggle('active', locked || engine.autoPlay);
    auto.setAttribute('aria-pressed', String(locked || engine.autoPlay));
    clearTimeout(engine.autoTimer);
  }
  function stop(transfer = false) {
    if (!session) return;
    const {engine, clip, raf, listeners} = session;
    session = null;
    cancelAnimationFrame(raf);
    listeners.abort();
    controls(engine, false);
    if (clip && !transfer) {
      clip.pause();
      clip.removeAttribute('src');
      clip.load();
    }
  }
  function sync(s) {
    const {clip, engine} = s;
    clip.muted = engine.audio.muted || !engine.audio.volume;
    clip.volume = engine.audio.volume;
  }
  function play(s) {
    if (s.pending || s.blocked) return;
    s.pending = true;
    s.clip.play().catch(error => {
      if (s !== session || error.name === 'AbortError') return;
      if (error.name !== 'NotAllowedError') return fallback(s);
      s.blocked = true;
      const retry = () => {
        s.blocked = false;
        play(s);
      };
      document.addEventListener('click', retry, {once:true, signal:s.listeners.signal});
    }).finally(() => { s.pending = false; });
  }
  function fallback(s) {
    if (session !== s) return;
    stop();
    s.engine.audio.playBGM(s.engine.currentNode.bgm);
    if (s.engine.autoPlay && !s.engine.typing) s.engine.scheduleAuto();
  }
  function tick(s) {
    if (session !== s) return;
    const {engine, clip, scene, index} = s;
    s.raf = requestAnimationFrame(() => tick(s));
    sync(s);
    if (engine.paused || document.hidden || document.querySelector('dialog[open],.modal-backdrop:not(.hidden)')) {
      s.lastProgress = performance.now();
      if (!clip.paused) clip.pause();
      return;
    }
    if (s.lastTime !== clip.currentTime || s.blocked) {
      s.lastTime = clip.currentTime;
      s.lastProgress = performance.now();
    } else if (performance.now() - s.lastProgress > 15000) {
      return fallback(s);
    }
    if (clip.paused && !clip.ended) play(s);
    if (s.rendering || clip.seeking || engine.transition.busy) return;
    const next = scene.pages[index + 1];
    if (clip.currentTime < (next?.[1] ?? scene.filmAt)) return;
    if (engine.typing) engine.finishTypewriter();
    if (!next) {
      stop(true);
      if (!ChapterFilm.start(engine, clip)) {
        clip.pause();
        if (engine.autoPlay) engine.scheduleAuto();
      }
      return;
    }
    s.rendering = true;
    engine.renderNode(engine.state.idx + 1, false, false, true)
      .finally(() => { s.rendering = false; });
  }
  // Existing films keep their own prelude players, chapter cues and voice tracks.
  const preludes = {'1.2':'carolDistant', '2.2':'crowsPrelude', '2.12':'diesPrelude'};
  function beginPage(engine, node) {
    stop();
    controls(engine, true);
    const s = session = {engine, listeners:new AbortController()};
    let last = performance.now(), elapsed = 0;
    const duration = Math.max(1300, 360 + node.text.trim().length * 79);
    function frame(now) {
      if (s !== session) return;
      if (engine.currentNode !== node) return stop();
      const dt = now - last;
      last = now;
      if (!engine.paused && !engine.transition.busy && !document.hidden &&
          !document.querySelector('dialog[open],.modal-backdrop:not(.hidden)')) {
        elapsed += Math.min(dt, 100);
        if (elapsed >= duration && !engine.typing && !s.waiting) {
          s.waiting = true;
          Promise.allSettled([engine.voiceDone, engine.sfxDone]).then(() => { s.ready = true; });
        }
        if (s.ready) {
          stop();
          if (!ChapterFilm.start(engine)) engine.renderNode(engine.state.idx + 1);
          return;
        }
      }
      s.raf = requestAnimationFrame(frame);
    }
    s.raf = requestAnimationFrame(frame);
  }
  function enter(engine, node) {
    if (node.bgm && preludes[node.chapterId] === node.bgm) {
      beginPage(engine, node);
      return false;
    }
    const scene = road;
    const index = node.chapterId === scene.chapter
      ? scene.pages.findIndex(([offset]) => offset === node.offset) : -1;
    if (index < 0) { stop(); return false; }
    if (session?.engine === engine && session.rendering && index === session.index + 1) {
      session.index = index;
      return true;
    }
    stop();
    ChapterFilm.reset();
    engine.audio.playBGM(null);
    engine.audio.stopAmbientFallback();
    const clip = document.createElement('video');
    const s = session = {engine, clip, scene, index, listeners:new AbortController()};
    controls(engine, true);
    clip.playsInline = true;
    clip.preload = 'auto';
    clip.dataset.chapter = node.chapterId;
    const signal = s.listeners.signal;
    clip.addEventListener('error', () => fallback(s), {signal});
    clip.addEventListener('playing', () => ChapterFilm.showMusicCredit(scene, button('vn-root')), {once:true, signal});
    document.addEventListener('visibilitychange', () => { if (document.hidden) clip.pause(); }, {signal});
    clip.src = scene.src;
    if (index) clip.currentTime = scene.pages[index][1];
    tick(s);
    return true;
  }
  return {enter, stop, get active() { return !!session; }};
})();
