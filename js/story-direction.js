// 与第一卷存档共用原文偏移。这里仅列出没有括号的内心独白。
const innerCues = {
  '1.1': [[309, '，但他'], [972, '，于是'], [1512]],
  '1.2': [[3799], [4090], [4841, '，他'], [4981]],
  '1.3': [[7, '，于是'], [2222], [5981, '，于是']],
  '1.4': [[717], [4570]],
  '1.5': [[7466]],
  '1.6': [[1215], [1814], [2299]],
  '1.7': [[1175], [3639]],
  '1.11': [[551]],
  '1.13': [[395], [1423]],
};

function innerSpeech(source, id, dialogue) {
  const thoughts = [];
  const manualThoughts = window.volume3Thoughts?.[id] || window.volume4Thoughts?.[id] || window.volume6Thoughts?.[id];
  function add(start, end, override) {
    const night = id === '1.7' && start > 5570;
    const speaker = override || (night ? 'hunger' : 'shao_yang');
    const raw = source.slice(start, end);
    // 每个自然段保持完整。长段只在完整句末分屏，原文换行留在上一页。
    let cursor = start;
    for (const paragraph of raw.matchAll(/[^\n]+\n*/g)) {
      const stop = start + paragraph.index + paragraph[0].length;
      while (stop - cursor > 148) {
        const sample = source.slice(cursor, cursor + 148);
        const boundary = [...sample.matchAll(/[。！？]+(?![！？])/g)].at(-1);
        if (!boundary || boundary.index < 38) break;
        const split = cursor + boundary.index + boundary[0].length;
        if (/^[）\s]*$/.test(source.slice(split, stop))) break;
        thoughts.push({ start: cursor, end: split, speaker, thought: true });
        cursor = split;
      }
      thoughts.push({ start: cursor, end: stop, speaker, thought: true });
      cursor = stop;
    }
  }
  const annotations = {
    '1.3': [4249], // 推荐信的附注
    '1.5': [4679], // 戴尔的转述
    '1.9': [3741], // 给狗起的外号
  };
  if (manualThoughts) {
    let matched = 0;
    for (const match of source.matchAll(/（[^（）]+）/g)) {
      const start = match.index;
      const speaker = manualThoughts.get(start);
      if (!speaker) continue;
      matched++;
      if (speaker === 'narrator_note' || speaker === 'quoted_recall') continue;
      if (dialogue.some((d) => d.start < start + match[0].length && start < d.end)) continue;
      add(start, start + match[0].length, speaker);
    }
    if (matched !== manualThoughts.size) {
      throw new Error(id + ' 心理描写位置与原文不一致');
    }
  } else {
    for (const match of source.matchAll(/（[^（）]+）/g)) {
      const start = match.index;
      // 插话、鉴赏中的引文、推荐信的附注，以及落在引号内的括号注释（如“32连发（最大火力）”）不属于内心独白。
      if (match[0].includes('“') || annotations[id]?.includes(start)) continue;
      if (dialogue.some((d) => d.start <= start && start < d.end)) continue;
      add(start, start + match[0].length);
    }
  }
  for (const [offset, until] of innerCues[id] || []) {
    const start = offset + 2;
    const tail = source.slice(start);
    const length = until ? tail.indexOf(until) : tail.search(/[。？！]/) + 1;
    if (length <= 0 || !/^心[想说]$/.test(source.slice(offset, start))) {
      throw new Error(id + ' 心理独白位置已变动 ' + offset);
    }
    add(start, start + length);
  }
  if (id === '1.12') {
    const start = source.indexOf('“', 6292);
    if (start !== 6296 || source.indexOf('”', start) < 0) throw new Error('1.12 咒文位置已变动');
    add(start, source.indexOf('”', start) + 1);
  }

  const lines = [...dialogue, ...thoughts].sort((a, b) => a.start - b.start);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.end <= line.start || line.start < lines[i - 1]?.end) {
      throw new Error(id + ' 对白区间重叠 ' + line.start);
    }
    if (id === '1.2' && line.speaker === 'voice') line.speaker = 'cthulhu';
    if (id === '1.7' && line.speaker === 'voice') line.speaker = 'hunger';
  }
  return lines;
}

function stripContinuationHeading(text, chapterId, offset) {
  if (!/^6\.(?:1[7-9]|2[0-6])$/.test(chapterId) || offset !== 0) return text;
  return String(text || '').replace(/^\s*6\.(?:1[7-9]|2[0-6])\s+[^\r\n]+(?:\r?\n[ 　\t]*)+/, '');
}
window.stripContinuationHeading = stripContinuationHeading;

function dialogueText(node) {
  let text = readingText(stripContinuationHeading(node.text, node.chapterId, node.offset));
  if (node.chapterId === '6.26') {
    text = text.replace(/\r?\n?——第六卷《猫与死灵之书》\s*完——\s*$/g, '').trim();
  }
  if (!node.thought) {
    // 插话已拆为独立对白，旁白不留孤立的左右括号。
    if (!node.dialogue) return text.replace(/^）[，、]?|（$/g, '').trim();
    return text.replace(/”）$/, '”');
  }
  const body = text.replace(/^（|）[。！？]*$/g, '').trim();
  return '（' + body + '）';
}

// 只在指定的原文区间切到无地点的叙事空间，离开区间立即恢复本场。
const nonScenic = {
  '1.1': [[0, 175]],
  '1.2': [[0, 512]],
  '1.5': [[1134, 1313]],
  '1.6': [[4818, 5469]],
  '1.8': [[3532, 3751]],
  '1.9': [[3777, 3877]],
  '1.10': [[5016, Infinity]],
  '1.11': [[3878, 4052]],
  '1.12': [[0, 109]],
  '1.13': [[3135, 3483]],
};

function directPage(page) {
  const { offset, chapterId, speaker, text } = page;
  const abstract = nonScenic[chapterId]?.some(([from, to]) => offset >= from && offset < to);
  if (abstract) {
    page.stageOnly = true;
    page.cutaway = null;
    page.prop = null;
    page.bg = null;
    page.location = '';
  }
  // 环境远景和独立物件不沿用上一镜的演员。
  const mentionsCast = page.actors.some(actor => {
    return window.CHARACTERS[actor.id].name.split(/[.·]/).some(name => text.includes(name));
  });
  const continuingAction = /[他她]|两人|二人|室友|男子|教授/.test(text);
  const establishing = !speaker && !mentionsCast && !continuingAction;
  if (page.stageOnly || page.cutaway || page.prop || establishing) page.actors = [];

  page.shot = planShot(page);
  return page;
}

window.innerSpeech = innerSpeech;
window.dialogueText = dialogueText;
window.directPage = directPage;
window.nonScenic = nonScenic;

// 仅对无人空镜和极少量环境远景保留微弱构图，取消人物 CG 与舞台立绘的一切突然缩放聚焦。
const propFocus = {
  elderSign: [48, 47, 1.16], bestiary: [48, 43, 1.11], testSlate: [52, 48, 1.1],
  testMinerals: [58, 52, 1.14], brochure: [50, 35, 1.1], letter: [50, 29, 1.12],
  stunGun: [65, 40, 1.13], notice: [51, 35, 1.1], fortune: [48, 32, 1.1],
};

function planShot(page) {
  // 只推近没有立绘的景物；立绘、CG、头像和多人同框均不受影响。
  if (page.stageOnly || page.cutaway || page.cinema || page.actors.length) return null;
  if (page.chapterId === '2.12' && page.prop === 'chalk') return ['story-prop',28,62,1.12];
  if (page.chapterId === '2.12' && page.prop === 'ritual-book') return ['story-prop',70,32,1.14];
  if (page.chapterId === '2.15' && page.offset === 8079) return ['story-prop',56,47,1.11];
  if (page.prop) {
    const [x,y,scale] = propFocus[page.prop] || [50,45,1.08];
    return ['story-prop',x,y,scale];
  }
  return null;
}
