// 书架「设置」弹窗定制组件（替代浏览器原生 select / checkbox / number input），保持原 ID 与数据契约不变。
(() => {
  let openMenu = null;
  let openWrap = null;
  const syncFns = [];

  function closeOpenMenu() {
    if (openMenu) {
      openMenu.hidden = true;
      openMenu = null;
    }
    if (openWrap) {
      openWrap.classList.remove('is-open');
      openWrap = null;
    }
  }

  function enhanceSwitch(input) {
    if (input.dataset.vnEnhanced) return;
    input.dataset.vnEnhanced = '1';
    input.classList.add('vn-native-hidden');
    const visual = input.closest('.vn-switch-row')?.querySelector('.vn-switch');
    if (!visual) return;
    const sync = () => visual.classList.toggle('is-on', input.checked);
    input.addEventListener('change', sync);
    syncFns.push(sync);
    sync();
  }

  function enhanceSelect(select) {
    if (select.dataset.vnEnhanced) return;
    select.dataset.vnEnhanced = '1';
    select.classList.add('vn-native-hidden');

    const wrap = document.createElement('div');
    wrap.className = 'vn-select';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'vn-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    const valSpan = document.createElement('span');
    valSpan.className = 'vn-select-value';
    const caret = document.createElement('span');
    caret.className = 'vn-select-caret';
    caret.setAttribute('aria-hidden', 'true');
    caret.textContent = '▾';
    trigger.append(valSpan, caret);

    const menu = document.createElement('div');
    menu.className = 'vn-select-menu';
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;

    wrap.append(trigger);
    select.after(wrap);
    document.body.append(menu);

    const rebuildOptions = () => {
      menu.innerHTML = '';
      const opts = Array.from(select.options);
      let activeText = '';
      for (const opt of opts) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vn-select-option' + (opt.value === select.value ? ' is-selected' : '');
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', String(opt.value === select.value));
        btn.textContent = opt.textContent;
        if (opt.value === select.value) activeText = opt.textContent;
        btn.onclick = (e) => {
          e.stopPropagation();
          select.value = opt.value;
          select.dispatchEvent(new Event('change', { bubbles: true }));
          rebuildOptions();
          closeOpenMenu();
          trigger.setAttribute('aria-expanded', 'false');
        };
        menu.append(btn);
      }
      valSpan.textContent = activeText || opts[0]?.textContent || '—';
    };

    const positionMenu = () => {
      const r = trigger.getBoundingClientRect();
      menu.style.minWidth = `${Math.max(160, Math.round(r.width))}px`;
      menu.style.left = `${Math.min(window.innerWidth - Math.max(160, r.width) - 12, Math.max(8, Math.round(r.left)))}px`;
      const spaceBelow = window.innerHeight - r.bottom - 12;
      if (spaceBelow < 180 && r.top > 200) {
        menu.style.top = 'auto';
        menu.style.bottom = `${Math.round(window.innerHeight - r.top + 4)}px`;
      } else {
        menu.style.bottom = 'auto';
        menu.style.top = `${Math.round(r.bottom + 4)}px`;
      }
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      closeOpenMenu();
      if (willOpen) {
        rebuildOptions();
        positionMenu();
        menu.hidden = false;
        wrap.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        openMenu = menu;
        openWrap = wrap;
      } else {
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    select.addEventListener('change', rebuildOptions);
    syncFns.push(rebuildOptions);
    rebuildOptions();
  }

  function enhanceStepper(input) {
    if (input.dataset.vnEnhanced) return;
    input.dataset.vnEnhanced = '1';
    const min = input.min !== '' ? Number(input.min) : -Infinity;
    const max = input.max !== '' ? Number(input.max) : Infinity;
    const step = input.step !== '' ? Number(input.step) : 0.1;
    const decimals = String(step).includes('.') ? String(step).split('.')[1].length : 0;

    const wrap = document.createElement('div');
    wrap.className = 'vn-stepper';
    const dec = document.createElement('button');
    dec.type = 'button';
    dec.className = 'vn-stepper-btn';
    dec.setAttribute('aria-label', '减少');
    dec.textContent = '−';
    const inc = document.createElement('button');
    inc.type = 'button';
    inc.className = 'vn-stepper-btn';
    inc.setAttribute('aria-label', '增加');
    inc.textContent = '+';

    input.classList.remove('field-input');
    input.classList.add('vn-stepper-val');
    input.after(wrap);
    wrap.append(dec, input, inc);

    const bump = (dir) => {
      const cur = Number(input.value || 0);
      const next = Math.max(min, Math.min(max, Number((cur + dir * step).toFixed(decimals))));
      input.value = String(next);
      input.dispatchEvent(new Event('change', { bubbles: true }));
    };
    dec.onclick = () => bump(-1);
    inc.onclick = () => bump(1);
  }

  function initTabs(modal) {
    const tabs = modal.querySelectorAll('.vn-stab');
    const panes = modal.querySelectorAll('.vn-settings-pane');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        closeOpenMenu();
        const target = tab.dataset.stab;
        tabs.forEach((t) => {
          const on = t === tab;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', String(on));
        });
        panes.forEach((p) => {
          p.hidden = p.dataset.pane !== target;
        });
      });
    });
  }

  function initPasswordToggles(modal) {
    modal.querySelectorAll('.vn-eye-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = btn.parentElement?.querySelector('input');
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.textContent = show ? '◐' : '◉';
        btn.title = show ? '隐藏密钥' : '显示密钥';
      });
    });
  }

  function init() {
    const modal = document.getElementById('modal-voice');
    if (!modal || modal.dataset.vnInit) return;
    modal.dataset.vnInit = '1';

    initTabs(modal);
    initPasswordToggles(modal);
    modal.querySelectorAll('input[type="checkbox"]').forEach(enhanceSwitch);
    modal.querySelectorAll('select').forEach(enhanceSelect);
    modal.querySelectorAll('input[type="number"]').forEach(enhanceStepper);

    document.addEventListener('click', (e) => {
      if (openMenu && !openMenu.contains(e.target) && !openWrap?.contains(e.target)) {
        closeOpenMenu();
      }
    });
    modal.querySelector('.vn-settings-body')?.addEventListener('scroll', closeOpenMenu, { passive: true });
    window.addEventListener('resize', closeOpenMenu);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && openMenu) {
        e.stopPropagation();
        closeOpenMenu();
      }
    }, true);
  }

  function syncAll() {
    closeOpenMenu();
    syncFns.forEach((fn) => fn());
  }

  window.SettingsUI = { init, syncAll, closeOpenMenu };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
