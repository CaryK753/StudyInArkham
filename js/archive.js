const archive = document.createElement('dialog');
archive.id = 'archive';
document.body.append(archive);

function action(label, callback) {
  const button = document.createElement('button');
  button.type = 'button';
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

function formatSaveTime(ts) {
  if (!ts || !Number.isFinite(Number(ts))) return '';
  const d = new Date(Number(ts));
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function openArchive(engine, writing, fromRoute = false) {
  archive.dataset.view = 'save';
  archive._lightboxNav = null;
  archive._zoomKey = null;
  if (!writing && !fromRoute && !engine?.atlas?.isOpen) window.VNRouter?.sync('saves');
  heading(writing ? '保存阅读位置' : '读取存档', 'ARKHAM ARCHIVE · BOOKMARKS');
  if (writing) archive.append(action('切换到读取', () => openArchive(engine, false)));
  const slots = ['auto', 0, 1, 2, 3, 4, 5];
  for (const slot of slots) {
    const isAuto = slot === 'auto';
    const key = engine.getSaveStorageKey ? engine.getSaveStorageKey(slot) : (isAuto ? engine.AUTO_SAVE_KEY : (slot ? engine.SAVE_KEY + '.' + slot : engine.SAVE_KEY));
    const row = document.createElement('section');
    if (isAuto) row.classList.add('save-row-auto');
    const name = document.createElement('span');
    name.className = 'save-row-label';
    let data;
    let parsed;
    let legacyData;
    let node;
    try {
      data = localStorage.getItem(key);
      legacyData = slot === 0 ? localStorage.getItem(engine.LEGACY_SAVE_KEY) : null;
      if (data) {
        parsed = JSON.parse(data);
        node = engine.script[engine.findSavedPage(parsed.id)];
      }
    } catch {
      // 保留损坏的记录，用户仍可显式覆盖或删除。
    }
    const hasRecord = Boolean(data || legacyData);
    const slotLabel = isAuto ? '自动档' : (slot ? '书签 ' + slot : '快捷档');
    const tsText = formatSaveTime(parsed?.updatedAt);
    const snippet = node
      ? node.chapterId + ' · ' + (node.text?.trim().slice(0, 20) || node.chapterName || '已读完')
      : data ? '存档不可用' : legacyData ? '旧版存档' : '空';
    const prefix = document.createElement('strong');
    prefix.className = isAuto ? 'save-auto-badge' : 'save-slot-badge';
    prefix.textContent = slotLabel;
    name.append(prefix, document.createTextNode('　' + snippet));
    if (tsText) {
      const timeEl = document.createElement('span');
      timeEl.className = 'save-time';
      timeEl.textContent = ' · ' + tsText;
      name.append(timeEl);
    }
    row.append(name);
    if (data === undefined) {
      name.textContent = '此浏览器无法访问存档';
      archive.append(row);
      continue;
    }
    const actions = document.createElement('div');
    actions.className = 'save-row-actions';
    if (writing) {
      if (isAuto) {
        const tag = document.createElement('span');
        tag.className = 'save-auto-hint';
        tag.textContent = '离开时自动更新';
        actions.append(tag);
      } else {
        actions.append(action(data ? '覆盖' : '保存', () => {
          if (data && !confirm('覆盖这个位置的存档？')) return;
          if (!engine.saveProgress(slot)) {
            name.textContent = '保存失败，请检查本地存储空间。';
            return;
          }
          archive.close();
        }));
      }
    } else if (node || legacyData) {
      actions.append(action('读取', async () => {
        engine.audio.unlock();
        if (!await engine.loadSave(slot)) {
          name.textContent = '读取失败';
          return;
        }
        archive.close();
        engine.atlas?.close();
        engine.$title.classList.add('hidden');
        engine.closeAllModals();
      }));
    }
    if (hasRecord) {
      const delBtn = action('删除', () => {
        if (!confirm(`确定删除“${slotLabel}”？删除后无法恢复。`)) return;
        try {
          localStorage.removeItem(key);
          if (slot === 0) localStorage.removeItem(engine.LEGACY_SAVE_KEY);
          engine.updateSaveIndicator();
          openArchive(engine, writing, true);
        } catch {
          name.textContent = '删除失败，请检查浏览器存储权限。';
        }
      });
      delBtn.classList.add('save-delete-btn');
      actions.append(delBtn);
    }
    if (actions.childNodes.length) row.append(actions);
    archive.append(row);
  }
}

// 统一归类标签便于古书筛选栏使用
function inferVolumeTag(key, src, label) {
  const explicit=window.artResourceVolume?.(key,src,label); if(explicit) return explicit;
  const s = `${key} ${src} ${label}`;
  if (/cg-4-|v4-|pnakot|polyp|elder-city|gondwana|australia-1935|salem|meadow|exhibition|ancient-yan|yith|tzetza/i.test(s)) return '第四卷';
  if (/cg-3-|knyan|tsath|yoth|nkai|gallery|train-|jianghai-|pickman|surface-night|security-room|binger|nyarlathotep|talisman|knyan-/i.test(s)) return '第三卷';
  if (/cg-5-|cangshan/i.test(s)) return '第五卷';
  if (/cg-6-|necronomicon|abyss/i.test(s)) return '第六卷';
  if (/carter|quail|speakeasy|simpson|cramped|private-bar|ward-hall|consulting|red-hill|rowing|chalk|broken-lobby|alley|chandelier|winter-promise|empty-deck|garden-cafe|forest-test|bar-call|town-phone|time-break|geometry|hound|flat-key|wall-safe|silver-band|honey-mead/i.test(s)) return '第二卷';
  return '第一卷';
}

function collectBookData() {
  const chars = Object.values(window.CHARACTERS || {}).map((ch) => {
    const rawForms = Object.entries(ch.forms || {}).filter(([, fm]) => !fm?.hiddenInArchive);
    const forms = rawForms.length
      ? rawForms.map(([fk, fm]) => ({
          key: fk,
          label: fm.label || '常驻形态',
          src: fm.sprite || ch.sprite,
          tag: fm.tag || ch.tag || ch.title || '',
          bio: fm.bio || ch.bio || '',
          name: fm.name || ch.name,
        }))
      : [{ key: 'default', label: '常驻形态', src: ch.sprite, tag: ch.tag || ch.title || '', bio: ch.bio || '', name: ch.name }];
    return {
      id: ch.id,
      name: ch.name,
      sub: `${forms.length} 种形态 · ${ch.title || ''}`,
      tag: ch.tag || ch.title || '',
      bio: ch.bio || '',
      src: ch.sprite,
      volTag: ch.artVolume || (forms.some((f) => /yith|白垩纪|伊斯/.test(`${f.label}${f.tag}${ch.tag}`)) ? '第四卷'
        : /第三卷|昆扬|江海/.test(`${ch.tag}${ch.bio}`) ? '第三卷'
        : /第二卷|酒吧|私家侦探|道格拉斯/.test(`${ch.tag}${ch.bio}`) ? '第二卷' : '第一卷'),
      hasForms: forms.length > 1,
      forms,
      search: `${ch.name} ${ch.title || ''} ${ch.tag || ''} ${ch.bio || ''} ${forms.map((f) => f.label + ' ' + f.name).join(' ')}`.toLowerCase(),
    };
  });

  const props = Object.entries(window.storyProps || {}).map(([key, item]) => ({
    id: key,
    name: item.label || key,
    sub: inferVolumeTag(key, item.src, item.label),
    tag: '关键物品 · ARTIFACT',
    bio: `${item.label || key}\n\n（在左页使用鼠标滚轮缩放、拖拽移动细看纹理细节）`,
    src: item.src,
    volTag: inferVolumeTag(key, item.src, item.label),
    search: `${key} ${item.label || ''} ${item.src}`.toLowerCase(),
  }));

  const cgs = Object.entries(window.storyIllustrations || {}).map(([key, item]) => ({
    id: key,
    name: item.label || key,
    sub: inferVolumeTag(key, item.src, item.label),
    tag: '事件插画 · EVENT CG',
    bio: item.label || key,
    src: item.src,
    volTag: inferVolumeTag(key, item.src, item.label),
    search: `${key} ${item.label || ''} ${item.src}`.toLowerCase(),
  }));

  const bgs = [];
  const seenBg = new Set();
  for (const [key, item] of Object.entries(window.BACKGROUNDS || {})) {
    if (!item?.src || seenBg.has(item.src)) continue;
    seenBg.add(item.src);
    const vTag = inferVolumeTag(key, item.src, item.label);
    bgs.push({
      id: key,
      name: item.label || key,
      sub: vTag,
      tag: '场景背景 · BACKGROUND',
      bio: `${item.label || key}\n\n氛围粒子：${item.particle || 'dust'}`,
      src: item.src,
      volTag: vTag,
      search: `${key} ${item.label || ''} ${item.src}`.toLowerCase(),
    });
  }

  const videos = [
    {
      id: 'welcome-ink-v4',
      name: '欢迎来到密大',
      sub: '第一卷 · 1.2 过场动画',
      tag: '过场动画 · OPENING FILM',
      volTag: '第一卷',
      poster: 'assets/video/welcome-ink-poster.webp',
      src: 'assets/video/welcome-ink-v4.mp4?v=20261230starring',
      bio: '第一卷《1.2 欢迎来到密大》开场过场动画。客机在高空骤然解体，墨色卷云与人物剪影交错坠落，伴随《The Carol of the Old Ones》的合唱将读者带入阿卡姆与密斯卡托尼克大学的序幕。\n\n对应章节：1.2 欢迎来到密大\n配乐：The Carol of the Old Ones（HPLHS）',
      search: '欢迎来到密大 1.2 过场动画 开场 飞机 墨色 第一卷 welcome carol hplhs',
    },
    {
      id: 'vol02-investigator-op-v1',
      name: '调查员初体验',
      sub: '第二卷 · 2.2 过场动画',
      tag: '过场动画 · OPENING FILM',
      volTag: '第二卷',
      poster: 'assets/video/vol02-investigator-op-poster.webp',
      src: 'assets/video/vol02-investigator-op-v1.mp4?v=20261230starring',
      bio: '第二卷《2.2 辛普森公寓》开场过场动画。查理在密大校门挥手道别，邵杨与格蕾启程穿行暮色中的阿卡姆，途经街巷、地下酒吧、薄雾石桥与暗巷，最终抵达辛普森公寓门前，仰望高悬全城的满月与惊鸦。\n\n对应章节：2.2 辛普森公寓\n配乐：Crows Over The City（Carlos Viola）',
      search: '调查员初体验 2.2 第二卷 op 过场动画 像素 the last door 辛普森公寓 阿卡姆 乌鸦 圆月 carlos viola crows over the city',
    },
    {
      id: 'sacred-geometry-v04',
      name: '天圣几何',
      sub: '第二卷 · 2.12 片尾动画',
      tag: '过场动画 · ENDING FILM',
      volTag: '第二卷',
      poster: 'assets/cg/yog-all-in-one.webp',
      src: 'assets/video/sacred-geometry-v06.mp4',
      bio: '第二卷《2.12 天圣几何》片尾过场动画。邵杨用粉笔补完圆弧，意识坠入犹格的无穷泡影。猎犬的利爪逼近颈侧，邵杨猛然睁眼。卡特公馆在风压下崩塌，白光照亮半座阿卡姆。\n\n对应章节：2.12 天圣几何\n配乐：Dies irae（Giuseppe Verdi · Tullio Serafin 1939）',
      search: '天圣几何 2.12 过场动画 片尾 犹格 索托斯 第二卷 sacred geometry dies irae verdi',
    },
    window.bingerGallery.video,
    {
      id: 'vol04-hymn', name: '他来自白垩纪', sub: '第四卷 · 4.4 开场动画',
      tag: '过场动画 · OPENING FILM', volTag: '第四卷',
      poster: 'assets/video/vol04-hymn-poster.webp?v=5', src: 'assets/video/vol04-hymn.mp4?v=5',
      bio: '一束光离开密大，穿越一亿年的海陆变迁，落入纳克特城。邵杨睁开了三只眼睛。\n\n对应章节：4.4 初醒白垩纪\n配乐：Hymnus Ad Bacchum（Tyrtarion）',
      search: '第四卷 他来自白垩纪 4.4 op 伊斯 纳克特 酒神颂 tyrtarion hymnus ad bacchum the man from the cretaceous',
    },
    window.windmillsGallery.video, window.summerFilm, window.woodsFilm, window.goodbyeFilm, window.vol06EdFilm,
  ];

  const music = [
    {
      id: 'carol-distant',
      name: 'The Carol of the Old Ones',
      sub: '第一卷 · 1.2 背景音乐',
      tag: '背景音乐 · HPLHS',
      volTag: '第一卷',
      poster: 'assets/bgm/covers/cover-carol-of-the-old-ones.webp',
      src: 'assets/bgm/carol-distant.mp3',
      bio: '第一卷《1.2 欢迎来到密大》开场与过场动画使用的背景音乐，由 HPLHS 演绎。本版本取原曲前 39.65 秒，经低通滤波、混响与交叉淡化循环处理，营造隔云飘来的诡谲颂歌质感。\n\n演唱 / 来源：HPLHS\n对应章节：1.2 欢迎来到密大',
      search: 'the carol of the old ones hplhs 1.2 第一卷 背景音乐 配乐 欢迎来到密大',
    },
    {
      id: 'crows-over-the-city',
      name: 'Crows Over The City',
      sub: '第二卷 · 2.2 背景音乐',
      tag: '背景音乐 · Carlos Viola',
      volTag: '第二卷',
      poster: 'assets/bgm/covers/cover-crows-over-the-city.webp',
      src: 'assets/bgm/crows-over-the-city.mp3',
      bio: '第二卷《2.2 辛普森公寓》前奏与过场动画《调查员初体验》使用的背景音乐，由 Carlos Viola 创作。低沉弦乐随阿卡姆夜色层层推升，引出群鸦掠过满月全城的终章高潮。\n\n作曲：Carlos Viola\n对应章节：2.2 辛普森公寓',
      search: 'crows over the city carlos viola the last door 2.2 第二卷 背景音乐 配乐 调查员初体验 辛普森公寓',
    },
    {
      id: 'dies-irae-prelude',
      name: 'Dies irae',
      sub: '第二卷 · 2.12 背景音乐',
      tag: '背景音乐 · Giuseppe Verdi',
      volTag: '第二卷',
      poster: 'assets/bgm/covers/cover-dies-irae.webp',
      src: 'assets/bgm/dies-irae-prelude.mp3',
      bio: '第二卷《2.12 天圣几何》高潮颂词与片尾动画使用的背景音乐，节选自朱塞佩·威尔第《安魂曲》（Messa da Requiem）第一段《震怒之日》，由图利奥·塞拉芬于 1939 年指挥罗马皇家歌剧院合唱团与乐团录制（F. Reeder 修复转制，CC BY-NC-SA 3.0）。\n\n作曲：Giuseppe Verdi\n指挥 / 年份：Tullio Serafin · 1939\n对应章节：2.12 天圣几何',
      search: 'dies irae 震怒之日 安魂曲 威尔第 giuseppe verdi tullio serafin 1939 2.12 第二卷 背景音乐 配乐 天圣几何',
    },
    window.bingerGallery.music,
    {
      id: 'hymnus-ad-bacchum', name: 'Hymnus Ad Bacchum', sub: '第四卷 · 4.4 背景音乐',
      tag: '背景音乐 · Tyrtarion', volTag: '第四卷',
      poster: 'assets/bgm/covers/cover-hymnus-ad-bacchum.webp', src: 'assets/bgm/hymnus-ad-bacchum.mp3',
      bio: '《酒神颂》 · Tyrtarion\n第四卷《他来自白垩纪》开场动画选用本曲后段，此处收录完整录音。',
      search: '第四卷 他来自白垩纪 4.4 酒神颂 tyrtarion horatius hymnus ad bacchum',
    },
    window.windmillsGallery.music,
    {
      id: 'some-day-come-back-to-me',
      name: 'Some Day Come Back To Me',
      sub: '第五卷 · 5.1 背景音乐',
      tag: '背景音乐 · Low Roar',
      volTag: '第五卷',
      poster: 'assets/bgm/covers/cover-low-roar.webp',
      src: 'assets/bgm/some-day-come-back-to-me.mp3',
      bio: 'Low Roar 演唱。第五卷《清凉一夏》5.1 开场动画选用的完整配乐。',
      search: '第五卷 清凉一夏 5.1 op 开场曲 low roar some day come back to me 配乐',
    },
    {
      id: 'house-in-the-woods',
      name: 'House In The Woods',
      sub: '第五卷 · 5.12 背景音乐',
      tag: '背景音乐 · Low Roar',
      volTag: '第五卷',
      poster: 'assets/bgm/covers/cover-low-roar.webp',
      src: 'assets/bgm/house-in-the-woods.mp3',
      bio: 'Low Roar 演唱。第五卷《清凉一夏》片尾动画《林中小屋》选用的完整配乐。',
      search: '第五卷 清凉一夏 5.12 休幕 ed 片尾曲 林中小屋 low roar house in the woods 配乐',
    },
    {
      id: 'goodbye-vol6',
      name: 'Goodbye',
      sub: '第六卷 · 6.2 背景音乐',
      tag: '背景音乐 · Apparat feat. Soap&Skin',
      volTag: '第六卷',
      poster: 'assets/bgm/covers/cover-goodbye.webp',
      src: 'assets/bgm/goodbye.mp3',
      bio: 'Apparat feat. Soap&Skin 演唱。第六卷《猫与死灵之书》6.2 开场动画选用的完整配乐。',
      search: '第六卷 猫与死灵之书 6.2 op 开场曲 goodbye apparat soap skin 配乐',
    },
    {
      id: 'promise-vol6',
      name: 'Promise',
      sub: '第六卷 · 6.26 背景音乐',
      tag: '背景音乐 · 山岡晃',
      volTag: '第六卷',
      poster: 'assets/bgm/covers/cover-promise.webp?v=2',
      src: 'assets/bgm/promise.mp3',
      bio: '山岡晃作曲（《寂静岭2》）。第六卷《猫与死灵之书》6.26 片尾动画《直到群星归位》选用的完整配乐。',
      search: '第六卷 猫与死灵之书 6.26 南行 ed 片尾曲 直到群星归位 promise 山冈晃 山岡晃 akira yamaoka 配乐',
    },
  ];

  return { chars, props, cgs, bgs, videos, music };
}

function stopArchiveMedia() {
  archive.querySelectorAll('video, audio').forEach((el) => {
    try { el.pause(); } catch {}
    el.removeAttribute('src');
    try { el.load(); } catch {}
  });
  if (archive._pausedBgmKey) {
    const key = archive._pausedBgmKey;
    archive._pausedBgmKey = null;
    window.vnEngine?.audio?.playBGM?.(key);
  }
}

function duckBgmForArchiveMedia(el) {
  el.addEventListener('play', () => {
    const audio = window.vnEngine?.audio;
    if (audio?.currentKey && !archive._pausedBgmKey) {
      archive._pausedBgmKey = audio.currentKey;
      audio.playBGM(null);
    }
  });
}

// 为所有美术资源（含人物立绘）挂载滚轮缩放、拖拽平移与双击放大控制器
function bindPanZoom(box, target, readoutEl) {
  let scale = 1;
  let tx = 0;
  let ty = 0;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let baseTx = 0;
  let baseTy = 0;

  const clampPan = () => {
    const bw = box.clientWidth || 600;
    const bh = box.clientHeight || 400;
    const maxX = Math.max(0, (bw * (scale - 1)) / 2 + 120);
    const maxY = Math.max(0, (bh * (scale - 1)) / 2 + 120);
    tx = Math.max(-maxX, Math.min(maxX, tx));
    ty = Math.max(-maxY, Math.min(maxY, ty));
  };

  const apply = () => {
    clampPan();
    target.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    if (readoutEl) readoutEl.textContent = `${Math.round(scale * 100)}%`;
  };

  const setScale = (next) => {
    scale = Math.max(0.5, Math.min(4.5, next));
    if (scale <= 1.01) { tx = 0; ty = 0; }
    apply();
  };

  const reset = () => { scale = 1; tx = 0; ty = 0; apply(); };

  box.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.14 : 0.88;
    setScale(scale * factor);
  }, { passive: false });

  box.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    baseTx = tx;
    baseTy = ty;
    box.classList.add('dragging');
    box.setPointerCapture?.(e.pointerId);
  });

  box.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    tx = baseTx + (e.clientX - startX);
    ty = baseTy + (e.clientY - startY);
    apply();
  });

  const endDrag = () => {
    dragging = false;
    box.classList.remove('dragging');
  };
  box.addEventListener('pointerup', endDrag);
  box.addEventListener('pointercancel', endDrag);

  box.addEventListener('dblclick', () => {
    if (scale > 1.3) reset();
    else setScale(2.2);
  });

  apply();
  return { zoomIn: () => setScale(scale * 1.25), zoomOut: () => setScale(scale * 0.8), reset };
}

function gallery(kind = 'chars', fromRoute = false, focusId = null, focusForm = null) {
  const modeMap = {
    char: 'chars', chars: 'chars', characters: 'chars', inspector: 'chars',
    prop: 'props', props: 'props',
    cg: 'cgs', cgs: 'cgs',
    bg: 'bgs', bgs: 'bgs',
    video: 'videos', videos: 'videos',
    music: 'music', bgm: 'music', ost: 'music', audio: 'music',
  };
  const routeMap = {
    chars: 'gallery/chars', props: 'gallery/props', cgs: 'gallery/cg',
    bgs: 'gallery/bg', videos: 'gallery/videos', music: 'gallery/music',
  };
  const activeMode = modeMap[kind] || 'chars';
  const data = collectBookData();

  const state = {
    mode: activeMode,
    query: '',
    filter: '全部',
    selectedIdx: -1,
    formKey: focusForm || 'default',
  };

  if (!fromRoute) {
    window.VNRouter?.sync(routeMap[activeMode] || 'gallery/chars');
  }

  archive.dataset.view = 'book';
  archive._lightboxNav = null;
  archive._zoomKey = null;

  const shell = document.createElement('div');
  shell.className = 'tome-shell';

  // 右侧书签栏（移动端自动排在顶部）
  const bookmarks = document.createElement('nav');
  bookmarks.className = 'tome-bookmarks';
  bookmarks.setAttribute('aria-label', '资源书签');
  const bookmarkDefs = [
    ['chars', '人物', data.chars.length],
    ['props', '物品', data.props.length],
    ['cgs', 'CG', data.cgs.length],
    ['bgs', '背景', data.bgs.length],
    ['videos', '过场动画', data.videos.length],
    ['music', '配乐', data.music.length],
  ];

  const spread = document.createElement('div');
  spread.className = 'tome-spread';

  // 顶部标题与搜索框
  const topbar = document.createElement('header');
  topbar.className = 'tome-topbar';
  const titleWrap = document.createElement('div');
  titleWrap.className = 'tome-title-wrap';
  const titleEl = document.createElement('strong');
  titleEl.className = 'tome-title';
  titleEl.textContent = '资源';
  const kickerEl = document.createElement('span');
  kickerEl.className = 'tome-kicker';
  kickerEl.textContent = 'Arkham Illuminated Folio';
  titleWrap.append(titleEl, kickerEl);

  const tools = document.createElement('div');
  tools.className = 'tome-tools';
  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.className = 'tome-search';
  searchInput.placeholder = '检索名称、形态、卷别或关键词…';
  searchInput.oninput = () => {
    state.query = searchInput.value.trim().toLowerCase();
    state.selectedIdx = -1;
    renderBody();
  };
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'tome-close';
  closeBtn.setAttribute('aria-label', '关闭');
  closeBtn.textContent = '×';
  closeBtn.onclick = () => archive.close();
  tools.append(searchInput, closeBtn);
  topbar.append(titleWrap, tools);

  const filterBar = document.createElement('div');
  filterBar.className = 'tome-filters';

  const content = document.createElement('div');
  content.style.cssText = 'flex:1;min-height:0;display:flex;flex-direction:column;';

  const getFiltered = () => {
    const base = data[state.mode] || [];
    return base.filter((item) => {
      if (state.filter === '多形态' && !item.hasForms) return false;
      if (state.filter !== '全部' && state.filter !== '多形态' && item.volTag !== state.filter && !item.forms?.some(f=>f.label.includes(state.filter))) return false;
      if (state.query && !item.search.includes(state.query)) return false;
      return true;
    });
  };

  const renderBookmarks = () => {
    bookmarks.innerHTML = '';
    for (const [m, label, count] of bookmarkDefs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tome-ribbon ${state.mode === m ? 'active' : ''}`;
      btn.dataset.mode = m;
      btn.innerHTML = `<span>${label}</span><small>${count}</small>`;
      btn.onclick = () => {
        stopArchiveMedia();
        state.mode = m;
        state.filter = '全部';
        state.selectedIdx = -1;
        state.formKey = 'default';
        window.VNRouter?.sync(routeMap[m], true);
        renderBookmarks();
        renderFilters();
        renderBody();
      };
      bookmarks.append(btn);
    }
  };

  const renderFilters = () => {
    filterBar.innerHTML = '';
    const chips = state.mode === 'chars'
      ? ['全部', '多形态', '第一卷', '第二卷', '第三卷', '第四卷', '第五卷', '第六卷']
      : ['全部', '第一卷', '第二卷', '第三卷', '第四卷', '第五卷', '第六卷'];
    for (const label of chips) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `tome-chip ${state.filter === label ? 'active' : ''}`;
      b.textContent = label;
      b.onclick = () => {
        state.filter = label;
        state.selectedIdx = -1;
        renderFilters();
        renderBody();
      };
      filterBar.append(b);
    }
    const cnt = document.createElement('span');
    cnt.className = 'tome-count';
    cnt.textContent = `共 ${getFiltered().length} 项`;
    filterBar.append(cnt);
  };

  const renderReader = (list, idx) => {
    stopArchiveMedia();
    const item = list[idx];
    if (!item) { state.selectedIdx = -1; renderBody(); return; }
    content.innerHTML = '';
    const reader = document.createElement('div');
    reader.className = 'tome-reader';

    const isVideo = state.mode === 'videos';
    const isMusic = state.mode === 'music';
    const activeForm = state.mode === 'chars'
      ? (item.forms.find((f) => f.key === state.formKey) || item.forms[0])
      : null;

    // 左页：图片（支持滚轮缩放与拖拽）/ 视频播放器 / 黑胶音频播放器
    const viewerCol = document.createElement('div');
    viewerCol.className = 'tome-viewer-col';

    let pz = null;
    const zoomBar = document.createElement('div');
    zoomBar.className = 'tome-zoom-bar';

    const navGroup = document.createElement('div');
    navGroup.className = 'tome-zoom-group';
    const prevBtn = document.createElement('button'); prevBtn.type = 'button'; prevBtn.className = 'tome-btn'; prevBtn.textContent = '‹ 上一项';
    const backBtn = document.createElement('button'); backBtn.type = 'button'; backBtn.className = 'tome-btn'; backBtn.textContent = '目录';
    const nextBtn = document.createElement('button'); nextBtn.type = 'button'; nextBtn.className = 'tome-btn'; nextBtn.textContent = '下一项 ›';
    navGroup.append(prevBtn, backBtn, nextBtn);

    if (isVideo) {
      const box = document.createElement('div');
      box.className = 'tome-media-box is-video';
      const v = document.createElement('video');
      v.controls = true;
      v.playsInline = true;
      v.preload = 'none';
      if (item.poster) v.poster = item.poster;
      v.src = item.src;
      duckBgmForArchiveMedia(v);
      box.append(v);
      const hint = document.createElement('span');
      hint.className = 'tome-zoom-hint';
      hint.textContent = '点击播放按钮欣赏完整过场动画（可全屏）';
      zoomBar.append(hint, navGroup);
      viewerCol.append(box, zoomBar);
    } else if (isMusic) {
      const box = document.createElement('div');
      box.className = 'tome-media-box is-audio';
      const card = document.createElement('div');
      card.className = 'tome-audio-stage';
      const discWrap = document.createElement('div');
      discWrap.className = 'tome-vinyl-wrap';
      const coverImg = document.createElement('img');
      coverImg.className = 'tome-audio-cover';
      coverImg.src = item.poster;
      coverImg.alt = item.name;
      const vinyl = document.createElement('div');
      vinyl.className = 'tome-vinyl';
      vinyl.setAttribute('aria-hidden', 'true');
      discWrap.append(coverImg, vinyl);
      const a = document.createElement('audio');
      a.className = 'tome-audio-player';
      a.controls = true;
      a.preload = 'metadata';
      a.src = item.src;
      duckBgmForArchiveMedia(a);
      a.addEventListener('play', () => discWrap.classList.add('is-playing'));
      a.addEventListener('pause', () => discWrap.classList.remove('is-playing'));
      a.addEventListener('ended', () => discWrap.classList.remove('is-playing'));
      card.append(discWrap, a);
      box.append(card);
      const hint = document.createElement('span');
      hint.className = 'tome-zoom-hint';
      hint.textContent = '点击播放试听章节配乐';
      zoomBar.append(hint, navGroup);
      viewerCol.append(box, zoomBar);
    } else {
      const box = document.createElement('div');
      box.className = `tome-canvas-box ${state.mode === 'props' ? 'is-prop' : ''}`;
      const target = document.createElement('div');
      target.className = 'tome-pan-target';
      const img = new Image();
      img.src = activeForm?.src || item.src;
      img.alt = activeForm?.name || item.name;
      target.append(img);
      box.append(target);

      const zGroup = document.createElement('div');
      zGroup.className = 'tome-zoom-group';
      const zOut = document.createElement('button'); zOut.type = 'button'; zOut.className = 'tome-btn'; zOut.dataset.zoom = 'out'; zOut.textContent = '−';
      const zVal = document.createElement('span'); zVal.className = 'tome-zoom-val'; zVal.textContent = '100%';
      const zIn = document.createElement('button'); zIn.type = 'button'; zIn.className = 'tome-btn'; zIn.dataset.zoom = 'in'; zIn.textContent = '+';
      const zReset = document.createElement('button'); zReset.type = 'button'; zReset.className = 'tome-btn'; zReset.dataset.zoom = 'reset'; zReset.textContent = '重置';
      zGroup.append(zOut, zVal, zIn, zReset);

      const hint = document.createElement('span');
      hint.className = 'tome-zoom-hint';
      hint.textContent = '滚轮缩放 · 拖拽移动 · 双击放大';

      zoomBar.append(zGroup, hint, navGroup);
      viewerCol.append(box, zoomBar);

      pz = bindPanZoom(box, target, zVal);
      zIn.onclick = pz.zoomIn;
      zOut.onclick = pz.zoomOut;
      zReset.onclick = pz.reset;
    }

    const goStep = (dir) => {
      state.selectedIdx = (idx + dir + list.length) % list.length;
      state.formKey = 'default';
      renderReader(list, state.selectedIdx);
    };
    prevBtn.onclick = () => goStep(-1);
    nextBtn.onclick = () => goStep(1);
    backBtn.onclick = () => { stopArchiveMedia(); state.selectedIdx = -1; renderBody(); };
    archive._lightboxNav = goStep;
    archive._zoomKey = pz ? (k) => {
      if (k === '+' || k === '=') pz.zoomIn();
      else if (k === '-') pz.zoomOut();
      else if (k === '0') pz.reset();
    } : null;

    // 右页：典籍条目、简介与全部形态切换
    const infoCol = document.createElement('aside');
    infoCol.className = 'tome-info-col';
    const kicker = document.createElement('div');
    kicker.className = 'tome-info-kicker';
    kicker.textContent = `${item.volTag} · ${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    const nameEl = document.createElement('h2');
    nameEl.className = 'tome-info-name';
    nameEl.textContent = activeForm?.name || item.name;
    const tagEl = document.createElement('div');
    tagEl.className = 'tome-info-tag';
    tagEl.textContent = activeForm?.tag || item.tag;
    const bioEl = document.createElement('p');
    bioEl.className = 'tome-info-bio';
    bioEl.textContent = activeForm?.bio || item.bio;
    infoCol.append(kicker, nameEl, tagEl, bioEl);

    if (state.mode === 'chars' && item.forms.length) {
      const fLabel = document.createElement('div');
      fLabel.className = 'tome-forms-label';
      fLabel.textContent = `全部形态立绘 · ${item.forms.length} 种`;
      const fGrid = document.createElement('div');
      fGrid.className = 'tome-forms-grid';
      for (const fm of item.forms) {
        const fb = document.createElement('button');
        fb.type = 'button';
        fb.className = `tome-form-btn ${fm.key === activeForm.key ? 'active' : ''}`;
        const fImg = new Image();
        fImg.src = fm.src;
        fImg.alt = fm.label;
        const fTxt = document.createElement('span');
        fTxt.textContent = fm.label;
        fb.append(fImg, fTxt);
        fb.onclick = () => {
          state.formKey = fm.key;
          renderReader(list, idx);
        };
        fGrid.append(fb);
      }
      infoCol.append(fLabel, fGrid);
    }

    reader.append(viewerCol, infoCol);
    content.append(reader);
  };

  const renderBody = () => {
    const list = getFiltered();
    const cnt = filterBar.querySelector('.tome-count');
    if (cnt) cnt.textContent = `共 ${list.length} 项`;
    if (state.selectedIdx >= 0 && state.selectedIdx < list.length) {
      renderReader(list, state.selectedIdx);
      return;
    }
    archive._lightboxNav = null;
    archive._zoomKey = null;
    content.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'tome-grid-wrap';
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'tome-empty';
      empty.textContent = '未检索到匹配的资源，请尝试更换书签或关键词。';
      wrap.append(empty);
      content.append(wrap);
      return;
    }
    const isMediaTab = state.mode === 'videos' || state.mode === 'music';
    const grid = document.createElement('div');
    grid.className = `tome-grid ${state.mode === 'cgs' || state.mode === 'bgs' || isMediaTab ? 'is-wide' : ''}`;
    list.forEach((item, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'tome-card';
      card.onclick = () => {
        state.selectedIdx = idx;
        state.formKey = 'default';
        renderReader(list, idx);
      };
      const thumb = document.createElement('div');
      thumb.className = `tome-thumb ${state.mode === 'chars' ? 'is-char' : state.mode === 'props' ? 'is-prop' : state.mode === 'music' ? 'is-music' : ''}`;
      const im = new Image();
      im.loading = 'lazy';
      im.src = item.poster || item.src;
      im.alt = item.name;
      thumb.append(im);
      if (isMediaTab) {
        const badge = document.createElement('span');
        badge.className = 'tome-media-badge';
        const iconSvg = state.mode === 'videos'
          ? '<svg class="tome-media-icon" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 1.8a.5.5 0 0 1 .76-.43l7 4.2a.5.5 0 0 1 0 .86l-7 4.2a.5.5 0 0 1-.76-.43V1.8z" fill="currentColor"/></svg>'
          : '<svg class="tome-media-icon" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M9.5 1.5v6.2a1.8 1.8 0 1 1-1-1.62V3.6L4.5 4.4v4.3a1.8 1.8 0 1 1-1-1.62V3.1a.6.6 0 0 1 .48-.59l4.8-.96a.6.6 0 0 1 .72.59z" fill="currentColor"/></svg>';
        badge.innerHTML = `${iconSvg}<span>${state.mode === 'videos' ? '过场动画' : '配乐'}</span>`;
        thumb.append(badge);
      }
      const meta = document.createElement('div');
      meta.className = 'tome-card-meta';
      const n = document.createElement('div'); n.className = 'tome-card-name'; n.textContent = item.name;
      const s = document.createElement('div'); s.className = 'tome-card-sub'; s.textContent = item.sub;
      meta.append(n, s);
      card.append(thumb, meta);
      grid.append(card);
    });
    wrap.append(grid);
    content.append(wrap);
  };

  spread.append(topbar, filterBar, content);
  shell.append(spread, bookmarks);
  archive.replaceChildren(shell);
  if (!archive.open) archive.showModal();

  if (focusId) {
    const initialList = getFiltered();
    const found = initialList.findIndex((x) => x.id === focusId);
    if (found >= 0) {
      state.selectedIdx = found;
      state.formKey = focusForm || 'default';
    }
  }

  renderBookmarks();
  renderFilters();
  renderBody();
}

window.openArtGallery = (kind, fromRoute, focusId, focusForm) => gallery(kind, fromRoute, focusId, focusForm);
window.openSaveArchive = openArchive;
document.getElementById('archive-load').onclick = () => openArchive(window.vnEngine, false);
document.getElementById('btn-atlas-saves')?.addEventListener('click', () => openArchive(window.vnEngine, false));
document.getElementById('archive-art').onclick = () => gallery('chars');

archive.addEventListener('keydown', (event) => {
  if (document.activeElement?.tagName === 'INPUT') return;
  if (archive._lightboxNav && event.key === 'ArrowLeft') {
    event.preventDefault();
    archive._lightboxNav(-1);
  } else if (archive._lightboxNav && event.key === 'ArrowRight') {
    event.preventDefault();
    archive._lightboxNav(1);
  } else if (archive._zoomKey && ['+', '=', '-', '0'].includes(event.key)) {
    event.preventDefault();
    archive._zoomKey(event.key);
  }
  event.stopPropagation();
});

archive.addEventListener('close', () => {
  stopArchiveMedia();
  const engine = window.vnEngine;
  if (!archive._closingByRouter && engine && !engine.atlas?.isOpen && !engine.$title?.classList.contains('hidden')) {
    window.VNRouter?.sync('bookshelf');
  }
  if (engine?.autoPlay && !engine.typing && engine.currentNode) engine.scheduleAuto();
});
