const archive = document.createElement('dialog');
archive.id = 'archive';
document.body.append(archive);

function action(label, callback) {
  const button = document.createElement('button');
  button.className = 'btn-ghost';
  button.textContent = label;
  button.onclick = callback;
  return button;
}

function heading(title, kicker = '') {
  const header = document.createElement('header');
  header.className = 'archive-head';
  const titleWrap = document.createElement('div');
  if (kicker) {
    const k = document.createElement('div');
    k.className = 'archive-kicker';
    k.textContent = kicker;
    titleWrap.append(k);
  }
  const label = document.createElement('strong');
  label.className = 'archive-title';
  label.textContent = title;
  titleWrap.append(label);
  const closeBtn = action('×', () => archive.close());
  closeBtn.className = 'archive-close';
  closeBtn.setAttribute('aria-label', '关闭');
  header.append(titleWrap, closeBtn);
  archive.replaceChildren(header);
  if (!archive.open) archive.showModal();
  archive.scrollTop = 0;
}

function openArchive(engine, writing, fromRoute = false) {
  archive.dataset.view = 'save';
  archive._lightboxNav = null;
  if (!writing && !fromRoute) window.VNRouter?.sync('saves');
  heading(writing ? '保存阅读位置' : '读取存档', 'ARKHAM ARCHIVE · BOOKMARKS');
  if (writing) archive.append(action('切换到读取', () => openArchive(engine, false)));
  for (let slot = 0; slot <= 5; slot++) {
    const key = slot ? engine.SAVE_KEY + '.' + slot : engine.SAVE_KEY;
    const row = document.createElement('section');
    const name = document.createElement('span');
    let data;
    let node;
    try {
      data = localStorage.getItem(key);
      if (data) node = engine.script[engine.findSavedPage(JSON.parse(data).id)];
    } catch {
      // 保留损坏的记录，用户仍可显式覆盖。
    }
    name.textContent = (slot ? '书签 ' + slot : '快捷档') + '　' +
      (node ? node.chapterId + ' · ' + (node.text?.trim().slice(0, 20) || '已读完') : data ? '存档不可用' : '空');
    row.append(name);
    if (data === undefined) {
      name.textContent = '此浏览器无法访问存档';
      archive.append(row);
      continue;
    }
    if (writing) {
      row.append(action(data ? '覆盖' : '保存', () => {
        if (data && !confirm('覆盖这个位置的存档？')) return;
        if (!engine.saveProgress(slot)) {
          name.textContent = '保存失败，请检查本地存储空间。';
          return;
        }
        archive.close();
      }));
    } else if (node) {
      row.append(action('读取', () => {
        engine.audio.unlock();
        if (!engine.loadSave(slot)) {
          name.textContent = '读取失败';
          return;
        }
        archive.close();
        engine.$title.classList.add('hidden');
        engine.closeAllModals();
      }));
    }
    archive.append(row);
  }
}

function gallery(kind = 'cg', fromRoute = false) {
  const mode = kind === 'props' ? 'props' : kind === 'bg' ? 'bg' : 'cg';
  const isProps = mode === 'props';
  const isBgs = mode === 'bg';

  // 从 window.BACKGROUNDS 汇总去重后的全部场景背景供鉴赏
  const bgEntries = [];
  const seenBgSrc = new Set();
  for (const [key, item] of Object.entries(window.BACKGROUNDS || {})) {
    if (!item?.src || seenBgSrc.has(item.src)) continue;
    seenBgSrc.add(item.src);
    bgEntries.push([key, { src: item.src, label: item.label || key }]);
  }

  const list = isProps
    ? Object.entries(storyProps)
    : isBgs
      ? bgEntries
      : Object.entries(storyIllustrations);
  const cgCount = Object.keys(storyIllustrations).length;
  const propCount = Object.keys(storyProps).length;
  const bgCount = bgEntries.length;

  if (!fromRoute) window.VNRouter?.sync(`gallery/${mode}`);
  heading('美术资源鉴赏馆', 'ARKHAM CURATED EXHIBITION');
  archive.dataset.view = 'gallery';

  const tabs = document.createElement('nav');
  tabs.className = 'gallery-tabs';
  const cgTab = action(`事件 CG · ${cgCount}`, () => gallery('cg'));
  const bgTab = action(`场景背景 · ${bgCount}`, () => gallery('bg'));
  const propTab = action(`关键物品 · ${propCount}`, () => gallery('props'));
  cgTab.className = `gallery-tab ${mode === 'cg' ? 'active' : ''}`;
  bgTab.className = `gallery-tab ${mode === 'bg' ? 'active' : ''}`;
  propTab.className = `gallery-tab ${mode === 'props' ? 'active' : ''}`;
  tabs.append(cgTab, bgTab, propTab);
  archive.append(tabs);

  const openLightbox = (index) => {
    const [, item] = list[index];
    const kindLabel = isProps ? 'ARTIFACT' : isBgs ? 'BACKGROUND' : 'EVENT CG';
    heading(item.label, `${kindLabel} · ${String(index + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`);
    archive.dataset.view = 'lightbox';

    const bar = document.createElement('div');
    bar.className = 'gallery-lightbox-bar';
    const prevBtn = action('‹ 上一张', () => openLightbox((index - 1 + list.length) % list.length));
    const backBtn = action('返回画廊', () => gallery(mode));
    const nextBtn = action('下一张 ›', () => openLightbox((index + 1) % list.length));
    prevBtn.className = backBtn.className = nextBtn.className = 'gallery-lb-btn';
    bar.append(prevBtn, backBtn, nextBtn);

    const stage = document.createElement('figure');
    stage.className = `gallery-lightbox-stage ${isProps ? 'is-prop' : 'is-cg'}`;
    const img = new Image();
    img.src = item.src;
    img.alt = item.label;
    const cap = document.createElement('figcaption');
    cap.textContent = item.label;
    stage.append(img, cap);

    archive.append(bar, stage);
    archive._lightboxNav = (dir) => openLightbox((index + dir + list.length) % list.length);
  };

  archive._lightboxNav = null;
  const grid = document.createElement('article');
  grid.className = `gallery-grid ${isProps ? 'is-props' : 'is-cgs'}`;
  list.forEach(([, { src, label }], idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'gallery-card';
    card.onclick = () => openLightbox(idx);
    const thumb = document.createElement('div');
    thumb.className = 'gallery-thumb';
    const image = new Image();
    image.loading = 'lazy';
    image.src = src;
    image.alt = label;
    thumb.append(image);
    const caption = document.createElement('span');
    caption.className = 'gallery-caption';
    caption.textContent = label;
    card.append(thumb, caption);
    grid.append(card);
  });
  archive.append(grid);
}
window.openArtGallery = gallery;
window.openSaveArchive = openArchive;
document.getElementById('archive-load').onclick = () => openArchive(window.vnEngine, false);
document.getElementById('archive-art').onclick = () => gallery('cg');
archive.addEventListener('keydown', event => {
  if (archive._lightboxNav && event.key === 'ArrowLeft') {
    event.preventDefault();
    archive._lightboxNav(-1);
  } else if (archive._lightboxNav && event.key === 'ArrowRight') {
    event.preventDefault();
    archive._lightboxNav(1);
  }
  event.stopPropagation();
});
archive.addEventListener('close', () => {
  const engine = window.vnEngine;
  if (!archive._closingByRouter && engine && !engine.$title?.classList.contains('hidden')) {
    window.VNRouter?.sync('bookshelf');
  }
  if (engine?.autoPlay && !engine.typing && engine.currentNode) engine.scheduleAuto();
});
