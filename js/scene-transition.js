/** 遮住镜头切换，等待新画面可用后再揭开。取消时旧切换不得盖回新舞台。 */
class SceneTransition {
  constructor(veil) {
    this.veil = veil;
    this.label = veil.firstElementChild;
    this.runId = 0;
    this.busy = false;
    this.showingChapter = false;
  }

  cancel() {
    this.runId++;
    this.animation?.cancel();
    this.veil.hidden = true;
    this.veil.classList.remove('has-chapter-bg');
    this.veil.style.removeProperty('--trans-bg');
    this.veil.querySelectorAll('.trans-loader').forEach((el) => el.remove());
    this.busy = false;
    this.showingChapter = false;
  }

  async fade(chapter, changeScene, tone, options = {}) {
    this.cancel();
    const id = this.runId;
    this.busy = true;
    const isChapter = Boolean(chapter && typeof chapter === 'object');
    this.showingChapter = isChapter;
    const { skipFadeIn = false, preloadTask = null, maxPreloadMs = 15000 } = options;
    this.label.innerHTML = '';
    let statusEl = null;
    let barFill = null;
    let loaderWrap = null;
    if (isChapter) {
      if (chapter.bgSrc) {
        const resolved = new URL(chapter.bgSrc, document.baseURI).href;
        this.veil.style.setProperty('--trans-bg', `url("${resolved}")`);
        this.veil.classList.add('has-chapter-bg');
      }
      const num = document.createElement('span');
      num.className = 'trans-num';
      num.textContent = chapter.id || '';
      const name = document.createElement('span');
      name.className = 'trans-name';
      name.textContent = chapter.name || '';
      this.label.append(num, name);
      if (chapter.enName) {
        const en = document.createElement('span');
        en.className = 'trans-name-en';
        en.textContent = chapter.enName;
        this.label.append(en);
      }
      if (typeof preloadTask === 'function') {
        loaderWrap = document.createElement('div');
        loaderWrap.className = 'trans-loader';
        const bar = document.createElement('div');
        bar.className = 'trans-bar';
        barFill = document.createElement('i');
        barFill.className = 'trans-bar-fill';
        bar.append(barFill);
        statusEl = document.createElement('span');
        statusEl.className = 'trans-status';
        statusEl.textContent = '正在准备当前画面…';
        loaderWrap.append(bar, statusEl);
        this.veil.append(loaderWrap);
      }
    } else {
      this.label.textContent = chapter || '';
    }
    this.veil.dataset.tone = tone;
    this.veil.style.opacity = skipFadeIn ? '1' : '';
    this.veil.hidden = false;
    const duration = tone === 'flashback' ? 380 : tone === 'arcane' ? 350 : tone === 'illustration' ? 270 : 170;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      const updateProgress = ({ loaded = 0, total = 0 } = {}) => {
        if (id !== this.runId || !loaderWrap) return;
        const pct = total > 0 ? Math.min(100, Math.round((loaded / total) * 100)) : 100;
        if (barFill) barFill.style.width = `${pct}%`;
        if (statusEl) {
          statusEl.textContent = total > 0 && loaded < total
            ? `正在准备画面 · ${loaded} / ${total}`
            : '资源已就绪';
        }
      };
      const preloadPromise = typeof preloadTask === 'function'
        ? Promise.race([
            Promise.resolve(preloadTask(updateProgress)).catch(() => null),
            new Promise(resolve => setTimeout(resolve, maxPreloadMs)),
          ])
        : Promise.resolve(null);

      if (!reduced && !skipFadeIn) {
        const fadeIn = this.veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration, fill: 'both' });
        this.animation = fadeIn;
        await fadeIn.finished;
        fadeIn.cancel();
      }
      if (id !== this.runId) return false;
      const minHold = isChapter && !reduced ? new Promise(resolve => setTimeout(resolve, 1050)) : Promise.resolve();
      if (options.afterTitle) {
        await Promise.all([preloadPromise, minHold]);
        if (id !== this.runId) return false;
        loaderWrap?.classList.add('is-ready');
        const release = await options.afterTitle();
        if (id !== this.runId) return false;
        try {
          await changeScene();
        } finally {
          if (id === this.runId) this.veil.hidden = true;
          await release?.();
        }
        return id === this.runId;
      }
      await Promise.all([changeScene(), preloadPromise, minHold]);
      if (id !== this.runId) return false;
      if (loaderWrap) loaderWrap.classList.add('is-ready');
      if (!reduced) {
        this.animation = this.veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: duration + 150, fill: 'both' });
        await this.animation.finished;
      }
      return id === this.runId;
    } catch (error) {
      if (id === this.runId) throw error;
      return false;
    } finally {
      if (id === this.runId) {
        this.veil.style.opacity = '';
        this.cancel();
      }
    }
  }
}

window.SceneTransition = SceneTransition;
