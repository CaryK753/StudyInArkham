/**
 * 全书分卷结构化注册表（Single Source of Truth）
 * 书架 UI、开场动画、地图切换、章节加载与结语卡片均从此处读取配置，便于后续扩充 3–6 卷。
 */
window.NOVEL_VOLUMES = [
  {
    id: 'vol1',
    number: 1,
    roman: 'I',
    prefix: '1',
    title: '欢迎来到密大',
    displayTitle: '第一卷 · 欢迎来到密大',
    cover: 'assets/volume-one.webp',
    status: 'playable',
    openingKey: 'vol1',
    mapBgm: 'field_notes',
    firstChapterId: '1.1',
    subtitle: '原著第一卷 · 1.1–1.13 全文演出',
    ending: {
      title: '第一卷 · 欢迎来到密大',
      subtitle: '《我在阿卡姆读大学[克苏鲁]》',
      note: '已读完原著第一卷第 1.1–1.13 章。',
    },
    chaptersSource: () => window.STORY_CHAPTERS || [],
  },
  {
    id: 'vol2',
    number: 2,
    roman: 'II',
    prefix: '2',
    title: '调查员初体验',
    displayTitle: '第二卷 · 调查员初体验',
    cover: 'assets/volume-two-v2.webp',
    status: 'playable',
    openingKey: 'vol2',
    mapBgm: 'noir_investigation',
    firstChapterId: '2.1',
    subtitle: '原著第二卷 · 2.1–2.16 与幕间全文演出',
    ending: {
      title: '第二卷 · 调查员初体验',
      subtitle: '《我在阿卡姆读大学[克苏鲁]》',
      note: '已读完原著第二卷（含幕间，共 17 篇）。',
    },
    chaptersSource: () => window.STORY_CHAPTERS_VOL2 || [],
  },
  {
    id: 'vol3',
    number: 3,
    roman: 'III',
    prefix: '3',
    title: '寒假生活',
    displayTitle: '第三卷 · 寒假生活',
    cover: 'assets/volume-three-v4.webp',
    status: 'playable',
    openingKey: 'vol3',
    mapBgm: 'winter_river',
    firstChapterId: '3.1',
    subtitle: '原著第三卷 · 3.1–3.14 与幕间全文演出',
    ending: {
      title: '第三卷 · 寒假生活',
      subtitle: '《我在阿卡姆读大学[克苏鲁]》',
      note: '已读完原著第三卷（含幕间，共 15 篇）。',
    },
    chaptersSource: () => window.STORY_CHAPTERS_VOL3 || [],
  },
  {
    id: 'vol4',
    number: 4,
    roman: 'IV',
    prefix: '4',
    title: '他来自白垩纪',
    displayTitle: '第四卷 · 他来自白垩纪',
    cover: 'assets/volume-four.webp',
    status: 'playable',
    openingKey: 'vol4',
    mapBgm: 'alchemy_class',
    firstChapterId: '4.1',
    subtitle: '原著第四卷 · 4.1–4.28、幕间与番外全文演出',
    ending: {
      title: '第四卷 · 他来自白垩纪',
      subtitle: '《我在阿卡姆读大学[克苏鲁]》',
      note: '已读完原著第四卷（含幕间与番外，共 31 篇）。',
    },
    chaptersSource: () => window.STORY_CHAPTERS_VOL4 || [],
  },
  {
    id: 'vol5',
    number: 5,
    roman: 'V',
    prefix: '5',
    title: '清凉一夏',
    displayTitle: '第五卷 · 清凉一夏',
    cover: 'assets/volume-five-v4.webp',
    openingKey: 'vol5',
    mapBgm: 'ishikari_lore',
    firstChapterId: '5.1',
    subtitle: '原著第五卷 · 5.1–5.12、幕间与休幕演出',
    status: 'playable',
    ending: {
      title: '第五卷 · 清凉一夏',
      subtitle: '《我在阿卡姆读大学[克苏鲁]》',
      note: '已读完原著第五卷（含幕间与休幕，共 14 篇）。',
    },
    chaptersSource: () => window.STORY_CHAPTERS_VOL5 || [],
  },
  {
    id: 'vol6',
    number: 6,
    roman: 'VI',
    prefix: '6',
    title: '猫与死灵之书',
    displayTitle: '第六卷 · 猫与死灵之书',
    cover: 'assets/volume-six.webp',
    status: 'playable',
    openingKey: 'vol6',
    mapBgm: 'floating_cities',
    firstChapterId: '6.1',
    subtitle: '第六卷 · 6.1–6.26（含幕间与番外）',
    ending: {
      title: '第六卷 · 猫与死灵之书',
      subtitle: '《我在阿卡姆读大学[克苏鲁]》',
      note: '已读完第六卷（含幕间与番外，共 30 篇）。',
    },
    chaptersSource: () => window.STORY_CHAPTERS_VOL6 || [],
  },
  {
    id: 'vol7',
    number: 7,
    roman: 'VII',
    prefix: '7',
    title: '南极行记',
    displayTitle: '第七卷 · 南极行记',
    cover: 'assets/volume-seven.webp',
    status: 'planned',
    fanfic: true,
    subtitle: '第七卷 · 极昼南极与长夜阿卡姆',
  },
];

window.getVolumeByChapterId = (chapterId) => {
  if (!chapterId) return window.NOVEL_VOLUMES[0];
  const prefix = String(chapterId).split('.')[0];
  return window.NOVEL_VOLUMES.find((v) => v.prefix === prefix) || window.NOVEL_VOLUMES[0];
};

window.FANFIC_NOTICE_KEY = 'vividnovel_fanfic_notice_ack_v1';

window.hasAcknowledgedFanficNotice = () => {
  try { return localStorage.getItem(window.FANFIC_NOTICE_KEY) === '1'; }
  catch { return false; }
};

window.acknowledgeFanficNotice = () => {
  try { localStorage.setItem(window.FANFIC_NOTICE_KEY, '1'); }
  catch { /* ignore storage errors */ }
};

/**
 * 判断某章节/分卷是否属于「同人续写内容」：
 * - 显式声明 fanfic: true/false 时以显式标记为准；
 * - 第七卷及后续分卷（number > 6 或 volume.fanfic === true）全部视为同人续写；
 * - 第六卷内位于 6.16.alt（含）之后的章节（如 6.17+）视为同人续写。
 */
window.isFanficChapter = (chapterOrId, volumeId = null, chapterList = null) => {
  const obj = typeof chapterOrId === 'object' && chapterOrId ? chapterOrId : null;
  if (typeof obj?.fanfic === 'boolean') return obj.fanfic;
  const id = String(obj?.id || chapterOrId || '');
  const vol = volumeId
    ? window.NOVEL_VOLUMES.find((v) => v.id === volumeId)
    : (id ? window.getVolumeByChapterId(id) : null);
  if (vol && (vol.fanfic === true || Number(vol.number) > 6)) return true;
  if (!id) return false;
  const volNum = Number(id.split('.')[0]);
  if (Number.isFinite(volNum) && volNum > 6) return true;
  if (volNum !== 6) return false;
  const list = Array.isArray(chapterList) && chapterList.length
    ? chapterList
    : (window.STORY_CHAPTERS_VOL6 || []);
  const anchorIdx = list.findIndex((c) => c.id === '6.16.alt');
  const curIdx = list.findIndex((c) => c.id === id);
  if (anchorIdx >= 0 && curIdx >= 0) return curIdx > anchorIdx;
  const m = /^6\.(\d+)/.exec(id);
  return Boolean(m && Number(m[1]) > 16);
};
