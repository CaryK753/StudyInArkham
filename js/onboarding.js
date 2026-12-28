/**
 * 首次访问新手向导（Spotlight Coach Marks）
 * 流程：书架点击书卷 → 沙盘下方时间轴 → 抽屉内切换地点 → 「开始演绎」
 * 默认仅显示一次，完成后持久化至 localStorage。
 */
(() => {
  const STORAGE_KEY = 'vividnovel_onboarding_done_v1';
  const STEPS = [
    {
      id: 'book',
      title: '选择一卷展开沙盘',
      desc: '点击任意书卷封面，即可打开该卷对应的 3D 立体章节沙盘。',
      selector: '#volume',
      pad: 8,
      prepare: () => {
        const title = document.getElementById('title-screen');
        if (title?.classList.contains('hidden')) window.vnEngine?.returnToBookshelf?.(true);
      },
      nextLabel: '下一步 · 看沙盘',
    },
    {
      id: 'timeline',
      title: '浏览底部时间轴',
      desc: '在沙盘页面点击下方导航栏，可按剧情顺序浏览并切换本卷各个小章节。',
      selector: '#atlas-chapters',
      pad: 6,
      prepare: () => {
        const e = window.vnEngine;
        if (!e) return;
        const atlas = e.atlas?.isOpen ? e.atlas : e.ensureAtlas?.();
        if (!atlas) return;
        if (!atlas.isOpen) {
          e.$title?.classList.add('hidden');
          atlas.open('1.2', 'vol1', false);
        }
      },
      nextLabel: '下一步 · 切地点',
    },
    {
      id: 'stops',
      title: '切换不同沙盘地点',
      desc: '点击抽屉组件里的不同地点按钮，可即时切换 3D 沙盘建筑、光影天气与人物站位。',
      selector: '#atlas-stops',
      fallbackSelector: '#atlas-drawer',
      pad: 8,
      prepare: () => {
        const e = window.vnEngine;
        const atlas = e?.atlas;
        if (!atlas) return;
        if (!atlas.isOpen) {
          e.$title?.classList.add('hidden');
          atlas.open('1.2', 'vol1', true);
        } else {
          const ch = atlas.volumeData?.chapters?.[atlas.chapterIdx];
          if (!ch || (ch.stops || []).length < 2) {
            const multiIdx = (atlas.volumeData?.chapters || []).findIndex(c => (c.stops || []).length >= 2);
            if (multiIdx >= 0) atlas.selectChapter(multiIdx, 0, true, true);
            else atlas.openDrawer?.();
          } else {
            atlas.openDrawer?.();
          }
        }
      },
      nextLabel: '下一步 · 进剧情',
    },
    {
      id: 'enter',
      title: '开始演绎剧情',
      desc: '点击「开始演绎」按钮，即可载入本章资源并进入视觉小说正式演出。',
      selector: '#btn-atlas-enter',
      pad: 6,
      prepare: () => {
        window.vnEngine?.atlas?.openDrawer?.();
      },
      nextLabel: '知道了，开始探索',
    },
  ];

  let root, spotlight, card, stepLabel, dotsWrap, titleEl, descEl, nextBtn, skipBtn;
  let blockers = [];
  let currentIdx = -1;
  let active = false;
  let repositionRaf = 0;
  let advanceTimer = 0;
  let stepClickCleanup = null;

  function ensureDom() {
    if (root) return;
    root = document.createElement('div');
    root.id = 'vn-onboarding';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', '新手引导');

    blockers = ['top', 'bottom', 'left', 'right'].map((side) => {
      const b = document.createElement('div');
      b.className = 'vn-guide-blocker';
      b.dataset.side = side;
      return b;
    });
    spotlight = document.createElement('div');
    spotlight.id = 'vn-guide-spotlight';

    card = document.createElement('div');
    card.id = 'vn-guide-card';

    const head = document.createElement('div');
    head.className = 'vn-guide-head';
    stepLabel = document.createElement('span');
    stepLabel.className = 'vn-guide-step';
    dotsWrap = document.createElement('div');
    dotsWrap.className = 'vn-guide-dots';
    STEPS.forEach(() => {
      const d = document.createElement('span');
      d.className = 'vn-guide-dot';
      dotsWrap.append(d);
    });
    head.append(stepLabel, dotsWrap);

    titleEl = document.createElement('h3');
    titleEl.className = 'vn-guide-title';
    descEl = document.createElement('p');
    descEl.className = 'vn-guide-desc';

    const actions = document.createElement('div');
    actions.className = 'vn-guide-actions';
    skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'vn-guide-skip';
    skipBtn.textContent = '跳过引导';
    skipBtn.addEventListener('click', () => finish(true));

    nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'vn-guide-next';
    nextBtn.addEventListener('click', () => {
      if (currentIdx + 1 >= STEPS.length) finish(true);
      else showStep(currentIdx + 1);
    });

    actions.append(skipBtn, nextBtn);
    card.append(head, titleEl, descEl, actions);
    root.append(...blockers, spotlight, card);
    document.body.append(root);

    window.addEventListener('resize', () => { if (active) schedulePosition(); });
    window.addEventListener('scroll', () => { if (active) schedulePosition(); }, true);
  }

  function getTarget(step) {
    let el = document.querySelector(step.selector);
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.width > 4 && r.height > 4) return el;
    }
    if (step.fallbackSelector) {
      el = document.querySelector(step.fallbackSelector);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 4 && r.height > 4) return el;
      }
    }
    return null;
  }

  function schedulePosition() {
    cancelAnimationFrame(repositionRaf);
    repositionRaf = requestAnimationFrame(positionCurrent);
  }

  function positionCurrent() {
    if (!active || currentIdx < 0) return;
    const step = STEPS[currentIdx];
    const target = getTarget(step);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;

    if (!target) {
      spotlight.style.left = `${vw / 2 - 4}px`;
      spotlight.style.top = `${vh / 2 - 4}px`;
      spotlight.style.width = '8px';
      spotlight.style.height = '8px';
      // 无目标时用 top 遮罩拦截外部误点
      const [bt, bb, bl, br] = blockers;
      if (bt) { bt.style.cssText = 'top:0;left:0;right:0;bottom:0;'; }
      if (bb) { bb.style.cssText = 'width:0;height:0;'; }
      if (bl) { bl.style.cssText = 'width:0;height:0;'; }
      if (br) { br.style.cssText = 'width:0;height:0;'; }
      card.style.left = `${Math.max(margin, (vw - card.offsetWidth) / 2)}px`;
      card.style.top = `${Math.max(margin, (vh - card.offsetHeight) / 2)}px`;
      return;
    }

    const rect = target.getBoundingClientRect();
    const pad = step.pad ?? 6;
    const sl = Math.max(4, rect.left - pad);
    const st = Math.max(4, rect.top - pad);
    const sw = Math.min(vw - sl - 4, rect.width + pad * 2);
    const sh = Math.min(vh - st - 4, rect.height + pad * 2);
    const sr = sl + sw;
    const sb = st + sh;

    spotlight.style.left = `${sl}px`;
    spotlight.style.top = `${st}px`;
    spotlight.style.width = `${Math.max(24, sw)}px`;
    spotlight.style.height = `${Math.max(24, sh)}px`;

    // 四片式挖空遮罩：外圈屏蔽误触，高亮孔洞内的真实元素完全可点击！
    const [bt, bb, bl, br] = blockers;
    if (bt) bt.style.cssText = `top:0;left:0;width:${vw}px;height:${Math.max(0, st)}px;`;
    if (bb) bb.style.cssText = `top:${Math.min(vh, sb)}px;left:0;width:${vw}px;height:${Math.max(0, vh - sb)}px;`;
    if (bl) bl.style.cssText = `top:${st}px;left:0;width:${Math.max(0, sl)}px;height:${Math.max(0, sh)}px;`;
    if (br) br.style.cssText = `top:${st}px;left:${Math.min(vw, sr)}px;width:${Math.max(0, vw - sr)}px;height:${Math.max(0, sh)}px;`;

    const cw = card.offsetWidth || 300;
    const ch = card.offsetHeight || 150;
    const spaceBelow = vh - (st + sh);
    const spaceAbove = st;
    const spaceLeft = sl;
    const spaceRight = vw - (sl + sw);

    let left = sl;
    let top = st + sh + 14;

    if (spaceBelow >= ch + 20) {
      top = st + sh + 14;
      left = Math.min(vw - cw - margin, Math.max(margin, sl + (sw - cw) / 2));
    } else if (spaceAbove >= ch + 20) {
      top = st - ch - 14;
      left = Math.min(vw - cw - margin, Math.max(margin, sl + (sw - cw) / 2));
    } else if (spaceLeft >= cw + 20) {
      left = sl - cw - 14;
      top = Math.min(vh - ch - margin, Math.max(margin, st + (sh - ch) / 2));
    } else if (spaceRight >= cw + 20) {
      left = sl + sw + 14;
      top = Math.min(vh - ch - margin, Math.max(margin, st + (sh - ch) / 2));
    } else {
      left = Math.max(margin, (vw - cw) / 2);
      top = Math.max(margin, Math.min(vh - ch - margin, vh - ch - 24));
    }

    card.style.left = `${Math.round(left)}px`;
    card.style.top = `${Math.round(top)}px`;
  }

  function bindStepClickThrough(idx, step) {
    stepClickCleanup?.();
    stepClickCleanup = null;
    clearTimeout(advanceTimer);
    const onDocClick = (e) => {
      if (!active || currentIdx !== idx) return;
      if (card.contains(e.target)) return;
      const hitTarget = e.target.closest?.(step.clickSelector || step.selector);
      if (!hitTarget) return;
      if (idx + 1 >= STEPS.length) {
        finish(true);
        return;
      }
      // 第一步点击书封面时，等沙盘真实打开后再切到第二步（避免线上加载慢时提前错位）
      if (step.id === 'book') {
        const startedAt = Date.now();
        const waitOpen = () => {
          if (!active || currentIdx !== idx) return;
          if (window.vnEngine?.atlas?.isOpen) {
            showStep(idx + 1);
          } else if (Date.now() - startedAt < 10000) {
            advanceTimer = setTimeout(waitOpen, 80);
          }
        };
        advanceTimer = setTimeout(waitOpen, 120);
        return;
      }
      advanceTimer = setTimeout(() => {
        if (active && currentIdx === idx) showStep(idx + 1);
      }, step.advanceDelay ?? 260);
    };
    document.addEventListener('click', onDocClick, false);
    stepClickCleanup = () => document.removeEventListener('click', onDocClick, false);
  }

  function showStep(idx) {
    ensureDom();
    const step = STEPS[idx];
    if (!step) { finish(true); return; }
    currentIdx = idx;
    active = true;
    step.prepare?.();

    stepLabel.textContent = `新手引导 · ${idx + 1} / ${STEPS.length}`;
    [...dotsWrap.children].forEach((d, i) => d.classList.toggle('active', i === idx));
    titleEl.textContent = step.title;
    descEl.textContent = step.desc;
    nextBtn.textContent = step.nextLabel || (idx === STEPS.length - 1 ? '知道了' : '下一步');
    root.hidden = false;
    bindStepClickThrough(idx, step);

    // 等抽屉动画/DOM 布局稳定后再精确定位聚光灯
    positionCurrent();
    setTimeout(schedulePosition, 160);
    setTimeout(schedulePosition, 380);
  }

  function finish(markDone = true) {
    stepClickCleanup?.();
    stepClickCleanup = null;
    clearTimeout(advanceTimer);
    active = false;
    currentIdx = -1;
    if (root) root.hidden = true;
    if (markDone) {
      try { localStorage.setItem(STORAGE_KEY, '1'); } catch { /* ignore */ }
    }
  }

  function shouldAutoStart() {
    try {
      if (localStorage.getItem(STORAGE_KEY) === '1') return false;
    } catch {
      return false;
    }
    const p = location.pathname || '/';
    if (p !== '/' && p !== '/index.html') return false;
    const title = document.getElementById('title-screen');
    return Boolean(title && !title.classList.contains('hidden'));
  }

  window.startOnboardingTour = () => showStep(0);
  window.resetOnboardingTour = () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  };
  window.ONBOARDING_STORAGE_KEY = STORAGE_KEY;

  function tryStartWhenReady() {
    if (!shouldAutoStart()) return;
    if (window.vnEngine) {
      setTimeout(() => {
        if (shouldAutoStart() && !active) showStep(0);
      }, 300);
      return;
    }
    const onReady = () => {
      window.removeEventListener('vn:engine-ready', onReady);
      setTimeout(() => {
        if (shouldAutoStart() && !active) showStep(0);
      }, 300);
    };
    window.addEventListener('vn:engine-ready', onReady);
  }

  window.addEventListener('DOMContentLoaded', tryStartWhenReady);
})();
