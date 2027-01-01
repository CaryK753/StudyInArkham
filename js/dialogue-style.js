/**
 * 对话框视觉样式（新版暗幕 / 经典纸面）的读取、切换与持久化。
 * 默认使用新版（modern）；属性写在 <html data-dialogue-style="...">，CSS 以该属性开关新版版式。
 */
(() => {
  const KEY = 'vividnovel_dialogue_style_v1';
  const MODES = ['modern', 'classic'];
  const root = document.documentElement;
  const normalize = (mode) => (MODES.includes(mode) ? mode : 'modern');
  const get = () => {
    try { return normalize(localStorage.getItem(KEY)); } catch { return 'modern'; }
  };
  const apply = (mode) => {
    const next = normalize(mode);
    root.dataset.dialogueStyle = next;
    return next;
  };
  const set = (mode) => {
    const next = normalize(mode);
    const changed = root.dataset.dialogueStyle !== next;
    root.dataset.dialogueStyle = next;
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
    if (changed) {
      try {
        window.dispatchEvent(new CustomEvent('vn:dialogue-style', { detail: next }));
      } catch { /* ignore */ }
    }
    return next;
  };
  apply(get());
  window.DialogueStyle = { KEY, MODES, get, set, apply };
})();
