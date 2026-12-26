/** 遮住镜头切换，等待新画面可用后再揭开。取消时旧切换不得盖回新舞台。 */
class SceneTransition {
  constructor(veil) {
    this.veil = veil;
    this.label = veil.firstElementChild;
    this.runId = 0;
    this.busy = false;
  }

  cancel() {
    this.runId++;
    this.animation?.cancel();
    this.veil.hidden = true;
    this.veil.classList.remove('has-chapter-bg');
    this.veil.style.removeProperty('--trans-bg');
    this.busy = false;
  }

  async fade(chapter, changeScene, tone, options = {}) {
    this.cancel();
    const id = this.runId;
    this.busy = true;
    const { skipFadeIn = false } = options;
    this.label.innerHTML = '';
    if (chapter && typeof chapter === 'object') {
      if (chapter.bgSrc) {
        const resolved = new URL(chapter.bgSrc, window.location.href).href;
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
    } else {
      this.label.textContent = chapter || '';
    }
    this.veil.dataset.tone = tone;
    this.veil.style.opacity = skipFadeIn ? '1' : '';
    this.veil.hidden = false;
    const duration = tone === 'flashback' ? 380 : tone === 'arcane' ? 350 : tone === 'illustration' ? 270 : 170;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      if (!reduced && !skipFadeIn) {
        const fadeIn = this.veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration, fill: 'both' });
        this.animation = fadeIn;
        await fadeIn.finished;
        fadeIn.cancel();
      }
      if (id !== this.runId) return false;
      await changeScene();
      if (id !== this.runId) return false;
      if (chapter && !reduced) await new Promise(resolve => setTimeout(resolve, 1050));
      if (id !== this.runId) return false;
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
