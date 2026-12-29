// 第六卷番外：少年西蒙与三十岁职场邵杨。原著 main@36f1fbb；作者：wwj
(() => {
  const sprite = file => `assets/sprites/${file}.webp`;
  const simon = CHARACTERS.simon_doyle;
  for (const [key, file, label] of [
    ['human', 'simon-teen-v2', '人形少年 · 无旧印'],
    ['human_sign', 'simon-teen-oldsign-v2', '人形少年 · 银链旧印'],
    ['human_bound', 'simon-teen-bound-v2', '人形少年 · 餐椅受缚'],
  ]) {
    Object.assign(simon.forms[key], {
      sprite: sprite(file), label, scale: key === 'human_bound' ? 1.03 : .92,
      face: key === 'human_bound' ? {eyes: .118, mouth: .16} : {eyes: .15, mouth: .215},
      avatar: {x: .51, span: .36},
      bio: '十六七岁、高中生模样，浅琥珀色的透明眼瞳，动作与言语生涩。青灰衬衫、薄牛仔裤与运动鞋依原文；具体五官为改编设计。',
    });
  }
  CHARACTERS.shao_yang.forms.office_thirty = {
    sprite: sprite('shao-office-thirty'), label: '三十岁 · 职场衬衫',
    name: '邵杨', tag: '江海 · SPECIES运维主管',
    bio: '三十岁，长期锻炼，身材与头发保持良好，腿脚有旧伤。穿厚实衬衫遮住左胸伤疤，习惯克制情绪与维持平静生活。不佩戴旧印。具体衣服配色与五官年龄变化为改编设计。',
    scale: 1, build: 1, offsetY: .03, creature: false,
    face: {eyes: .132, mouth: .198}, avatar: {x: .51, span: .36},
  };

  // 回国复健回忆沿用青年形态，七年后的职场生活使用成年形态。
  const priorForm = window.expandedArtForm;
  window.expandedArtForm = (id, chapter, offset) => {
    if (id === 'shao_yang' && (
      chapter === '6.16.alt' || chapter === '6.15.alt' && (offset < 140 || offset >= 614)
    )) return 'office_thirty';
    return priorForm?.(id, chapter, offset);
  };
  const priorBlocking = window.expandedArtBlocking;
  window.expandedArtBlocking = pages => {
    priorBlocking?.(pages);
    for (const page of pages) {
      if (!['6.15.alt', '6.16.alt'].includes(page.chapterId)) continue;
      for (const actor of page.actors || []) {
        actor.form = window.expandedArtForm(actor.id, page.chapterId, page.offset) || actor.form;
      }
      if (page.speaker === 'shao_yang' || page.speaker === 'simon_doyle') {
        page.speakerForm = window.expandedArtForm(page.speaker, page.chapterId, page.offset) || page.speakerForm;
        if (page.avatarSpeaker === page.speaker) page.avatarForm = page.speakerForm;
      }
    }
    return pages;
  };
  const priorVolume = window.artResourceVolume;
  window.artResourceVolume = (key, src, label) => /simon-teen-|shao-office-thirty/.test(src || '')
    ? '第六卷' : priorVolume?.(key, src, label);
})();
