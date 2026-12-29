// 天圣几何 · 片尾演出
window.ChapterFilm = (() => {
  let video, overlay, timer, watchdog;
  let credit;
  function reset() {
    credit?.remove();
    credit = null;
    clearTimeout(timer);
    clearTimeout(watchdog);
    overlay?.remove();
    overlay = null;
    if (video) {
      video.onended = video.onerror = video.onplaying = video.onwaiting = null;
      video.pause();
      video.removeAttribute('src');
      video.load();
      video = null;
    }
  }

  function prepare(node) {
    if (node.chapterId !== '2.12' || node.bgm !== 'diesPrelude') {
      if (video) reset();
      return;
    }
    if (!credit) {
      const holder = document.createElement('div');
      holder.innerHTML = `<div class="film-credit">
      <div class="film-deck" aria-hidden="true">
        <b class="film-vinyl"></b>
        <svg viewBox="0 0 100 100" fill="none" stroke="#e0bf85">
          <circle cx="89" cy="12" r="7" fill="#17191d" stroke-width="2"/>
          <path d="M89 12 L93 49 Q94 53 89 58 L75 72" stroke="#181510" stroke-width="5"/>
          <path d="M89 12 L93 49 Q94 53 89 58 L75 72" stroke-width="2.5"/>
          <path d="M79 68 L71 76" stroke-width="6"/>
          <circle cx="89" cy="12" r="3" fill="#d4ae6c"/>
        </svg>
      </div>
      <small lang="it">MESSA DA REQUIEM</small>
      <div><i>Dies irae</i> <em>by</em> Giuseppe Verdi</div>
      <span>Tullio Serafin　·　1939</span>
      </div>`;
      credit = holder.firstElementChild;
      document.getElementById('cinema-text-layer').append(credit);
    }
    if (video) return;
    video = document.createElement('video');
    video.playsInline = true;
    video.preload = 'auto';
    video.src = 'assets/video/sacred-geometry-v04.mp4';
  }

  function start(engine) {
    const page = engine.currentNode;
    const end = engine.script[engine.state.idx + 1];
    if (page?.chapterId !== '2.12' || !end?.chapterEnd) return false;
    prepare(page);
    if (!video) return false;
    const clip = video;
    clearTimeout(engine.autoTimer);
    engine.voice.stop();
    engine.audio.stopSFX();
    const layer = overlay = document.createElement('section');
    layer.className = 'chapter-film';
    layer.setAttribute('aria-label', '天圣几何 · 片尾动画');
    layer.innerHTML = `<button class="film-play" hidden>播放动画</button>
      <button class="film-skip">跳过</button>`;
    layer.prepend(clip);
    document.body.append(layer);
    const play = layer.querySelector('.film-play');
    function finish() {
      if (overlay !== layer) return;
      engine.audio.playBGM(null);
      engine.audio.stopAmbientFallback();
      reset();
      if (engine.currentNode === page) engine.renderNode(engine.indexMap.get(end.id));
    }
    function stall() {
      clearTimeout(watchdog);
      watchdog = setTimeout(fail, 15000);
    }
    function fail() {
      if (overlay !== layer) return;
      clearTimeout(watchdog);
      clip.pause();
      play.hidden = false;
      play.textContent = '载入失败 · 重试';
      play.onclick = () => { clip.load(); begin(); };
    }
    function begin() {
      if (overlay !== layer) return;
      play.hidden = true;
      clip.muted = engine.audio.muted || !engine.audio.volume;
      clip.volume = engine.audio.volume;
      clip.onended = finish;
      clip.onerror = fail;
      clip.onwaiting = stall;
      clip.onplaying = () => {
        clearTimeout(watchdog);
        layer.classList.add('running');
      };
      stall();
      clip.play().catch(error => {
        if (overlay !== layer) return;
        if (error.name !== 'NotAllowedError') return fail();
        clearTimeout(watchdog);
        play.hidden = false;
        play.textContent = '播放动画';
        play.onclick = begin;
      });
    }
    layer.querySelector('.film-skip').onclick = finish;
    credit.classList.add('retiring');
    engine.audio.playBGM(null);
    engine.audio.stopAmbientFallback();
    timer = setTimeout(begin, 1050);
    return true;
  }
  window.addEventListener('keydown', e => {
    if (!overlay) return;
    if (e.key === 'Tab') return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') overlay.querySelector('.film-skip').click();
    if (e.target.tagName !== 'BUTTON' && [' ', 'Enter'].includes(e.key)) {
      e.preventDefault();
      const play = overlay.querySelector('.film-play');
      if (!play.hidden) play.click();
    }
  }, true);
  function verses(engine, text) {
    const lines = text.trim().split(/\n+/);
    const groups = [];
    for (const line of lines) {
      if (!groups.length || /^(祂是$|是门|祂是过去|一生万物|祂即是|来吧|犹格)/.test(line.trim())) groups.push([]);
      groups.at(-1).push(line);
    }
    const body = engine.$cinemaBody;
    let index = 0, elapsed = 0, duration, last = performance.now();
    function show() {
      const group = groups[index];
      const stanza = document.createElement('div');
      stanza.className = 'invocation' + (index === groups.length - 1 ? ' divine-name' : '');
      group.forEach((line, i) => {
        const span = document.createElement('span');
        span.textContent = line;
        span.style.animationDelay = (i * 280) + 'ms';
        stanza.append(span);
      });
      body.replaceChildren(stanza);
      duration = Math.max(1750, group.join('').length * 144 + 420);
    }
    show();
    engine.typeTimer = setInterval(() => {
      const now = performance.now(), dt = now - last; last = now;
      if (engine.paused || document.hidden || document.getElementById('archive')?.open) return;
      elapsed += dt;
      if (index < groups.length - 1 && elapsed > duration - 300) body.firstElementChild?.classList.add("dissolve");
      if (elapsed < duration) return;
      elapsed = 0;
      if (++index === groups.length) engine.finishTypewriter();
      else show();
    }, 50);
  }
  return { verses, prepare, start, reset, get active() { return !!overlay; } };
})();
