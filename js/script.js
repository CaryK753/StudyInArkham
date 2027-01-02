/** 把原文切成可在对话框逐页阅读的连续区间，保留原始标点、字词与换行。
 *  断句原则：除极长无标点段落外，绝不截断单个句子——旁白统一延伸至句号/问号/感叹号处收尾。 */
function paginate(source, start, end) {
  const pages = [];
  const SOFT_LIMIT = 155;
  const HARD_LOOKAHEAD = 420;
  const SENTENCE_END_RE = /[。！？?!][”’）】]?|(?:……|…|——|—)[”’）】]?/g;
  while (start < end) {
    if (end - start <= SOFT_LIMIT) {
      pages.push({ offset: start, text: source.slice(start, end) });
      break;
    }
    const lookEnd = Math.min(end, start + HARD_LOOKAHEAD);
    const windowText = source.slice(start, lookEnd);
    const sentenceBreaks = [...windowText.matchAll(SENTENCE_END_RE)];
    let stop = 0;

    // 1. 优先在软上限内取最后一个完整句末标点
    const withinSoft = sentenceBreaks.filter(m => m.index + m[0].length <= SOFT_LIMIT);
    if (withinSoft.length) {
      const last = withinSoft.at(-1);
      stop = start + last.index + last[0].length;
    } else if (sentenceBreaks.length) {
      // 2. 若软上限内尚无句末标点，向后延伸至首个完整句末标点，绝不拦腰截断句子
      const first = sentenceBreaks[0];
      stop = start + first.index + first[0].length;
    } else if (lookEnd < end) {
      // 3. 极长无句末标点段落兜底：优先按换行或逗号切分
      const softText = source.slice(start, Math.min(end, start + SOFT_LIMIT + 40));
      const nl = [...softText.matchAll(/\n+/g)].at(-1);
      const comma = [...softText.matchAll(/[，；、…][”’）】]?/g)].at(-1);
      const pick = nl && nl.index >= 40 ? nl : comma && comma.index >= 40 ? comma : null;
      stop = pick ? start + pick.index + pick[0].length : Math.min(end, start + SOFT_LIMIT);
    } else {
      stop = end;
    }

    // 避免拆分连续的句末关闭引号/括号
    while (stop < end && /^[”’）】。！？]/.test(source[stop])) stop++;
    // UTF-16 中的代理对不能拆在两页。
    if (stop < end && /[\uD800-\uDBFF]/.test(source[stop - 1])) stop--;
    if (stop <= start) stop = Math.min(end, start + SOFT_LIMIT);
    pages.push({ offset: start, text: source.slice(start, stop) });
    start = stop;
  }
  return pages;
}

// 声音以原文动作位置为准，不因对白分段而提前到上一页。
const soundMarks = {
  '1.1': [[0, 'clock']],
  '1.2': [[642, 'plane'], [1767, 'storm'], [2844, 'horn'], [4131, 'wave']],
  '1.3': [[941, 'sip']],
  '1.4': [[123, 'bells'], [956, 'knock'], [995, 'hinge']],
  '1.5': [[0, 'birds']],
  '1.6': [[12, 'knock'], [2949, 'sip']],
  '1.7': [[0, 'birds'], [5576, 'night'], [6129, 'crow']],
  '1.8': [[676, 'birds']],
  '1.9': [[222, 'hinge'], [3585, 'clock']],
  '1.10': [[0, 'clock'], [5016, 'storm']],
  '1.11': [[1382, 'birds']],
  '1.12': [[4701, 'birds'], [5598, 'crow']],
  '1.13': [[0, 'night'], [4270, 'clock']],
};

function assembleChapter(chapter, source) {
  const initialStage = { cast: [], prop: null, cutaway: null, stageOnly: false, cinema: null, flashback: null, effectSpan: null, musicIntent: chapter.stage.bgm !== undefined ? 'plot' : 'scene', ...chapter.stage };
  const boundaries = new Map([[0, {}]]);
  for (const [anchor, patch] of chapter.cues) {
    const position = source.indexOf(anchor);
    if (position < 0) throw new Error(`${chapter.id} 缺少演出锚点 ${anchor}`);
    const lineStart = source.lastIndexOf('\n', position - 1) + 1;
    // 少数同段落连续换景按句内锚点切页；旧标记继续按整行定位。
    const { exact = false, ...stagePatch } = patch;
    const boundary = exact ? position : lineStart;
    boundaries.set(boundary, { ...boundaries.get(boundary), ...stagePatch });
  }
  for (const match of source.matchAll(/^————\n+/gm)) {
    const position = match.index + match[0].length;
    boundaries.set(position, { ...boundaries.get(position), transition: true });
  }
  const dialogue = window.innerSpeech(source, chapter.id, window.storyDialogue(source, chapter.id));
  for (const range of window.nonScenic[chapter.id] || []) {
    for (const at of range) {
      if (at < source.length && !boundaries.has(at)) boundaries.set(at, {});
    }
  }
  for (const { start, end } of dialogue) {
    if (!boundaries.has(start)) boundaries.set(start, {});
    if (end < source.length && !boundaries.has(end)) boundaries.set(end, {});
  }
  const offsets = [...boundaries.keys(), source.length].sort((a, b) => a - b);
  let stage = initialStage;
  const ONE_SHOT_CUE_EFFECTS = new Set(['quake', 'shake', 'shock', 'flash', 'rift', 'chant', 'arcane', 'omen', 'echo', 'fire']);
  const pages = offsets.slice(0, -1).flatMap((start, index) => {
    const { transition, sfx, effect: cueEffect, ...style } = boundaries.get(start);
    const keepEffect = cueEffect && !ONE_SHOT_CUE_EFFECTS.has(cueEffect) ? { effect: cueEffect } : {};
    const clearEffect = cueEffect === null ? { effect: null } : {};
    stage = { ...stage, ...window.sceneAudioPatch?.(stage,style), ...style, ...keepEffect, ...clearEffect };
    const line = dialogue.find(span => span.start <= start && start < span.end);
    const speaker = line?.speaker;
    const emotion = line?.emotion || stage.emotion || 'neutral';
    const end = offsets[index + 1];
    const fragments = line?.thought
      ? [{ offset: start, text: source.slice(start, end) }]
      : paginate(source, start, end);
    const effectiveCast = stage.cast;
    return fragments.map((page, pageIndex) => ({
      ...stage,
      ...page,
      id: `${chapter.id}:${page.offset}`,
      chapterId: chapter.id,
      chapterName: chapter.name || chapter.title,
      chapter: chapter.title,
      speaker,
      speakerLabel: speaker === 'dexter' && chapter.id === '1.1' &&
        page.offset < source.indexOf('我的名字是安布罗斯') ? '陌生男子' : undefined,
      dialogue: Boolean(line),
      thought: Boolean(line?.thought),
      effect: line?.effect || (pageIndex === 0 && cueEffect) || stage.effect || null,
      emotion,
      actors: effectiveCast.map((id, i) => ({
        id, x: (i + 0.5) * 2 / effectiveCast.length - 1,
        emotion: !speaker || speaker === id ? emotion : 'neutral',
        form: 'default',
        active: !speaker || speaker === id,
      })),
      transition: pageIndex === 0 && transition,
      sfx: pageIndex === 0 ? sfx : null,
    }));
  });
  for (const [at, sound] of soundMarks[chapter.id] || []) {
    const target = pages.find(page => page.offset <= at && at < page.offset + page.text.length);
    if (target && !target.sfx) target.sfx = sound;
  }
  const readable = [];
  let leadingText = '';
  for (const page of pages) {
    const clean = readingText(window.stripContinuationHeading
      ? window.stripContinuationHeading(page.text, chapter.id, page.offset)
      : page.text);
    // 跳过同人续写章节开头独立的“章节编号 章节名称”空页（保留原始文本与偏移）
    if (!clean && !readable.length) { leadingText += page.text; continue; }
    if (leadingText) {
      page.text = leadingText + page.text;
      page.offset = 0;
      page.id = `${chapter.id}:0`;
      leadingText = '';
    }
    // 跳过仅含分隔符或空白的无意义空页（避免出现空对话框）
    if (!clean && readable.length) {
      readable.at(-1).text += page.text;
      continue;
    }
    // 括注插话和句末引号外的句号不单独占一页。原始偏移仍可还原。
    if (readable.length && /^[。！？）]*$/.test(clean)) {
      readable.at(-1).text += page.text;
    } else {
      readable.push(page);
    }
  }
  for (const page of readable) {
    if (chapter.id === '1.2' && page.offset === 1738) page.cinema = {style:'dream', kicker:'云层之下'};
    if (chapter.id === '1.4' && page.offset === 3448) page.cinema = {style:'impact', kicker:'旧印'};
    if (chapter.id === '1.7' && page.offset === 5576) page.cinema = {style:'arcane', kicker:'午夜'};
    if (chapter.id.startsWith('2.')) volumeTwoDirection(page);
    if (/^[12]\./.test(chapter.id)) window.stagePerformance(page);
    else window.correctVoice?.(page);
    if (chapter.id.startsWith('3.')) window.volumeThreeDirection?.(page);
    if (chapter.id.startsWith('4.')) window.volumeFourArt(page);
    window.volumeInterludeStyle?.(page);
    window.expandedArtPage?.(page);
    page.speakerForm = storyForm(page.speaker, page);
    for (const actor of page.actors) actor.form = storyForm(actor.id, page);
  }
  if (chapter.id.startsWith('5.')) window.volumeFivePostProcess?.(readable);
  const directed = readable.map(window.directPage);
  if (!chapter.id.startsWith('1.')) {
    return window.finishBlocking(arrangeCast(directed, chapter.id));
  }
  return window.finishBlocking(directed);
}

/**
 * 第二卷按场景分段与局部发言窗口动态裁剪舞台立绘：
 * - 绝不让未出场的角色提前站场（如 2.13 安在开头无台词却久站）；
 * - 绝不让已退场或超过 16 页无台词的角色僵立在舞台上；
 * - 始终保证当前说话的有立绘角色在场并高亮，单镜最多 3 人均匀排布。
 */
function arrangeCast(pages, chapterId) {
  // 1) 按转场分隔线、背景或地点变化切分场景段
  const segments = [];
  let segStart = 0;
  for (let i = 1; i < pages.length; i++) {
    const prev = pages[i - 1];
    const cur = pages[i];
    if (cur.transition || cur.bg !== prev.bg || cur.location !== prev.location) {
      segments.push([segStart, i]);
      segStart = i;
    }
  }
  if (segStart < pages.length) segments.push([segStart, pages.length]);

  for (const [s, e] of segments) {
    // 统计本场景段内每个有立绘角色的首次发言页
    const firstSpoken = new Map();
    for (let i = s; i < e; i++) {
      const sp = pages[i].speaker;
      const isRemote = Boolean(pages[i].remote || pages[i].phoneCall);
      if (sp && !isRemote && window.CHARACTERS?.[sp] && !firstSpoken.has(sp)) {
        firstSpoken.set(sp, i);
      }
    }

    const lastSpoken = new Map();
    for (let i = s; i < e; i++) {
      const p = pages[i];
      const isRemote = Boolean(p.remote || p.phoneCall);
      if (!p.speaker && !p.actors.length) {
        if (p.text.trim().length > 65) lastSpoken.clear();
        continue;
      }
      if (p.speaker && !isRemote && window.CHARACTERS?.[p.speaker]) {
        lastSpoken.set(p.speaker, i);
      }
      if (p.cinema || p.stageOnly || p.cutaway || p.prop || p.remote || p.phoneCall) {
        p.actors = [];
        continue;
      }

      // 收集本页真正活跃的舞台角色：
      // - 当前说话人必在场（远程通话/通讯角色绝不以立绘上台）
      // - 本场景段内最近 4 页发过言的角色保留在场（最多 3 人，按最近发言排序）
      // - 未在本场景段发过言的角色，不提前入场（除旁白直接点名且 2 页内即将开口的过渡镜）
      const activeIds = [];
      if (p.speaker && !isRemote && window.CHARACTERS?.[p.speaker]) {
        activeIds.push(p.speaker);
      }
      const recent = [...lastSpoken.entries()]
        .filter(([id, at]) => id !== p.speaker && i - at <= 4 && (p.speaker || p.text.includes(window.CHARACTERS[id].name.split(/[.·]/)[0])))
        .sort((a, b) => b[1] - a[1])
        .map(([id]) => id);
      for (const id of recent) {
        if (activeIds.length >= 3) break;
        activeIds.push(id);
      }

      // 若本页无人最近发过言，且原文明确提到本场景即将开口（2 页内）的某位立绘角色，提前 1-2 页铺垫入场
      if (!activeIds.length) {
        for (const [id, firstAt] of firstSpoken.entries()) {
          if (firstAt >= i && firstAt - i <= 2) {
            const shortName = window.CHARACTERS[id].name.split(/[·.]/)[0];
            if (p.text.includes(shortName)) {
              activeIds.push(id);
              break;
            }
          }
        }
      }

      // 保持稳定左右站位顺序（主角邵杨偏左，其余按角色首次出场顺位），避免人物左右瞬移闪烁
      activeIds.sort((a, b) => {
        if (a === 'shao_yang') return -1;
        if (b === 'shao_yang') return 1;
        return (firstSpoken.get(a) ?? 99999) - (firstSpoken.get(b) ?? 99999);
      });

      p.shot = null;
      p.actors = activeIds.map((id, idx) => ({
        id,
        x: (idx + 0.5) * 2 / activeIds.length - 1,
        emotion: !p.speaker || p.speaker === id ? p.emotion : 'neutral',
        form: storyForm(id, p),
        active: !p.speaker || p.speaker === id,
      }));
    }
  }
  return pages;
}

window.loadOriginalStory = async () => {
  const volumes = (window.NOVEL_VOLUMES || []).filter((v) => v.status === 'playable');
  const allNodes = [];
  for (const vol of volumes) {
    const list = vol.chaptersSource();
    if (!list.length) continue;
    const chapters = await Promise.all(list.map(async (chapter, idx) => {
      const response = await fetch(`assets/story/${chapter.id}.txt?v=20270102v6`, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`无法载入原著 ${chapter.id}`);
      const pages = assembleChapter(chapter, await response.text()).map((p) => ({
        ...p,
        volumeId: vol.id,
      }));
      const nextChapter = list[idx + 1];
      if (nextChapter) {
        pages.push({
          id: `${chapter.id}:end`,
          volumeId: vol.id,
          chapterId: chapter.id,
          chapterName: chapter.name || chapter.title,
          chapterEnd: true,
          nextChapterId: nextChapter.id,
        });
      }
      return pages;
    }));
    const last = list.at(-1);
    allNodes.push(...chapters.flat(), {
      id: `${vol.id}:end-card`,
      volumeId: vol.id,
      chapterId: last?.id || vol.firstChapterId,
      chapterName: last?.name || '',
      volumeEnd: true,
      ending: vol.ending,
    });
  }
  return allNodes;
};
