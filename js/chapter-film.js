// 章节专属过场与开场动画（1.2 第一卷 OP / 2.2 第二卷像素 OP / 3.2 第三卷公路 OP / 4.4 第四卷 OP / 2.12 天圣几何片尾）
window.ChapterFilm = (() => {
  let video, overlay, timer, watchdog, openingDone;
  let credit, creditedChapter, creditTimer;
  const opening = node => node?.chapterId === '1.2' && node.bgm === 'carolDistant';
  const summerPage = n => n?.chapterId === '5.1' && n.text?.trimEnd().endsWith('苍山啊…苍山…');
  const goodbyePage = n => n?.id === '6.2:6908';
  const vol6EdPage = n => n?.chapterId === '6.26' && n.text?.includes('在旁边把自己的也添上了');
  const roadPage = node => node?.chapterId === '3.2' && node.text?.includes('背上背包，离开了寝室。');
  const vol2OpPrep = node => node?.chapterId === '2.2' && node.bgm === 'crowsPrelude';
  const vol2OpBoundary = (page, end) =>
    page?.chapterId === '2.2' && /对未知的恐惧和期盼/.test(page.text || '') &&
    end?.chapterId === '2.2' && /^从校园区往东南方向/.test((end.text || '').trim());
  function reset(keepCredit = false) {
    openingDone?.();
    openingDone = null;
    if (!keepCredit) creditedChapter = null;
    clearTimeout(creditTimer);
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

  function showMusicCredit(kind, parent) {
    clearTimeout(creditTimer);
    credit?.remove();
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
    if (kind === 'vol1') {
      credit.classList.add('carol-credit');
      credit.querySelector('small').textContent = 'MUSIC';
      credit.querySelector('small').lang = 'en';
      credit.querySelector('i').textContent = 'The Carol of the Old Ones';
      credit.querySelector('em').nextSibling.textContent = ' HPLHS';
      credit.querySelector('span').remove();
    } else if (kind === 'vol2op' || kind?.music) {
      credit.classList.add('carol-credit');
      credit.querySelector('small').textContent = 'MUSIC';
      credit.querySelector('small').lang = 'en';
      credit.querySelector('i').textContent = kind.music || 'Crows Over The City';
      credit.querySelector('em').nextSibling.textContent = ' ' + (kind.artist || 'Carlos Viola');
      credit.querySelector('span').remove();
    }
    (parent || document.getElementById('vn-root')).append(credit);
    creditTimer = setTimeout(() => {
      credit?.remove();
      credit = null;
    }, 2800);
  }

  function prepare(node) {
    if (overlay?.dataset.roadHold || overlay?.dataset.titleHold) return;
    const intro = opening(node);
    const v2op = vol2OpPrep(node);
    const road = roadPage(node), summer = summerPage(node), goodbye = goodbyePage(node), vol6Ed = vol6EdPage(node);
    const dies = node?.chapterId === '2.12' && node.bgm === 'diesPrelude';
    if (creditedChapter !== node?.chapterId) creditedChapter = null;
    if (!intro && !v2op && !road && !summer && !goodbye && !vol6Ed && !dies) {
      if (video) reset(true);
      return;
    }
    if (video && video.dataset.chapter !== node.chapterId) reset();
    if (!road && !summer && !goodbye && !vol6Ed && creditedChapter !== node.chapterId) {
      creditedChapter = node.chapterId;
      const kind = intro ? 'vol1' : v2op ? 'vol2op' : 'dies';
      const parent = (intro || v2op) ? document.getElementById('vn-root') : document.getElementById('cinema-text-layer');
      showMusicCredit(kind, parent);
    }
    if (video) return;
    video = document.createElement('video');
    video.playsInline = true;
    video.preload = 'auto';
    video.dataset.chapter = node.chapterId;
    video.src = vol6Ed ? window.vol06EdFilm.src : goodbye ? window.goodbyeFilm.src : summer ? window.summerFilm.src : road ? 'assets/video/vol03-road.mp4?v=5' : intro
      ? 'assets/video/welcome-ink-v4.mp4?v=20261230starring'
      : v2op
        ? 'assets/video/vol02-investigator-op-v1.mp4?v=20261230starring'
        : 'assets/video/sacred-geometry-v06.mp4';
  }

  function afterTitle(engine) {
    reset();
    engine.audio.playBGM(null);
    engine.audio.stopAmbientFallback();
    return new Promise(resolve => {
      openingDone = resolve;
      video = document.createElement('video');
      video.playsInline = true;
      video.src = 'assets/video/vol04-hymn.mp4?v=5';
      start(engine);
    });
  }

  function start(engine, continuousClip) {
    const hymn = Boolean(openingDone);
    const page = engine.currentNode;
    const end = engine.script[engine.state.idx + 1];
    const intro = opening(page) && page.cutaway === 'planeBreakup' && end?.cutaway === 'arrival';
    const v2op = vol2OpBoundary(page, end);
    const road = roadPage(page) && end?.chapterId === '3.2' && end.text?.trimStart().startsWith('俄克拉荷马州，宾格镇');
    const summer = summerPage(page) && end?.chapterId === '5.1' && end.text?.trimStart().startsWith('到站的时候');
    const goodbye = goodbyePage(page) && end?.id === '6.2:6921';
    const dies = page?.chapterId === '2.12' && Boolean(end?.chapterEnd);
    const woods = page?.chapterId === '5.12' && Boolean(end?.chapterEnd);
    const vol6Ed = page?.chapterId === '6.26' && Boolean(end?.volumeEnd);
    const ending = woods || vol6Ed || (page?.chapterId === '4.bonus' && Boolean(end?.volumeEnd));
    if (!ending && !hymn && !intro && !v2op && !road && !summer && !goodbye && !dies) return false;
    if (ending) {
      if (!vol6Ed || !video || video.dataset.chapter !== '6.26') {
        reset();
        video = document.createElement('video');
        video.playsInline = true;
        video.src = vol6Ed ? window.vol06EdFilm.src : woods ? window.woodsFilm.src : 'assets/video/vol04-windmills.mp4?v=8';
      }
      engine.audio.playBGM(null);
      engine.audio.stopAmbientFallback();
    } else if (continuousClip) video = continuousClip;
    else if (!hymn) prepare(page);
    if (!video) return false;
    const clip = video;
    clearTimeout(engine.autoTimer);
    engine.voice.stop();
    engine.audio.stopSFX();
    const layer = overlay = document.createElement('section');
    layer.className = summer || goodbye || woods || vol6Ed ? 'chapter-film summer-film' : 'chapter-film';
    if (intro) layer.classList.add('welcome-film');
    if (v2op) layer.classList.add('vol2op-film');
    layer.setAttribute('aria-label', vol6Ed ? '直到群星归位 · 第六卷片尾动画' : goodbye ? '猫与死灵之书 · 第六卷开场动画' : woods ? '林中小屋 · 第五卷片尾动画' : summer ? '清凉一夏 · 第五卷开场动画' : ending ? '少一格的圆 · 第四卷片尾动画' : hymn ? '他来自白垩纪 · 第四卷开场动画' : road ? '寒假生活 · 第三卷开场动画' : intro ? '欢迎来到密大 · 第一卷' : v2op ? '调查员初体验 · 第二卷开场动画' : '天圣几何 · 片尾动画');
    layer.innerHTML = `<button class="film-play" hidden>播放动画</button>
      <button class="film-skip">跳过</button>`;
    layer.prepend(clip);
    document.body.append(layer);
    const play = layer.querySelector('.film-play');
    function finish() {
      if (overlay !== layer || layer.dataset.finishing) return;
      layer.dataset.finishing = '1';
      clip.onended = clip.onerror = clip.onplaying = clip.onwaiting = null;
      clip.pause();
      engine.audio.playBGM(null);
      engine.audio.stopAmbientFallback();
      if (hymn) {
        clearTimeout(watchdog);
        layer.dataset.titleHold = '1';
        layer.querySelector('.film-skip').hidden = true;
        openingDone?.(async () => {
          if (overlay !== layer) return;
          try {
            await layer.animate([{opacity:1},{opacity:0}], {duration:480,fill:'forwards'}).finished;
          } finally { if (overlay === layer) reset(); }
        });
        openingDone = null;
        return;
      }
      if (road && clip.ended && engine.currentNode === page) {
        // 下一页加载背景时保留镇前定格，随后淡入实景。
        layer.dataset.roadHold = '1';
        layer.querySelector('.film-skip').hidden = true;
        engine.renderNode(engine.indexMap.get(end.id), false, false, true)
          .then(() => {
            if (overlay === layer) return layer.animate([{opacity: 1}, {opacity: 0}],
              {duration: 480, fill: 'forwards'}).finished;
          })
          .finally(() => { if (overlay === layer) reset(); });
      } else if (intro && engine.currentNode === page) {
        // 末帧与落地 CG 相同，保留末帧直到下页就绪。
        const still = layer.cloneNode(false);
        still.classList.add('landing-still');
        document.body.append(still);
        reset(true);
        engine.renderNode(engine.indexMap.get(end.id), false, false, true)
          .finally(() => still.remove());
      } else {
        // 保留黑层直到目标页就位，避免异步渲染或淡入期间闪露上一页背景。
        if (engine.currentNode === page) {
          Promise.resolve(engine.renderNode(engine.indexMap.get(end.id), false, false, true))
            .finally(() => {
              if (overlay === layer) reset();
            });
        } else {
          reset();
        }
      }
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
        if ((intro || v2op || road || summer || goodbye) && !layer.classList.contains('running')) {
          engine.audio.playBGM(null);
          engine.audio.stopAmbientFallback();
        }
        if (hymn && !layer.classList.contains('running'))
          showMusicCredit({music:'Hymnus Ad Bacchum',artist:'Tyrtarion'}, layer);
        layer.classList.add('running');
      };
      if (continuousClip && !clip.paused && clip.readyState >= 3) {
        clip.onplaying();
        return;
      }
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
    if (ending || hymn || intro || v2op || road || goodbye) {
      credit?.remove();
      begin();
      return true;
    }
    credit?.classList.add('retiring');
    engine.audio.playBGM(null);
    engine.audio.stopAmbientFallback();
    timer = setTimeout(begin, 1050);
    return true;
  }
  window.addEventListener('keydown', e => {
    if (!overlay) return;
    if (e.key === 'Tab') return;
    if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) return;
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
  return { afterTitle, showMusicCredit, verses, prepare, start, reset, get active() { return !!overlay; } };
})();
