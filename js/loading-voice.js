// 静态配音按当前台词绑定，首句不等待全章音频下载。作者：wwj
window.loadBoundVoice=async (voice,node)=>{
  const manifest=await voice.loadStaticManifest(node.chapterId);
  const entry=manifest?.get(String(node.offset));
  if(!entry?.files?.length)return null;
  const audio=window.vnEngine?.audio,urls=entry.files.map(src=>audio?.resolveSrc(src)||src);
  const bound={url:urls[0],fallbackUrl:entry.files[0],urls,fallbackUrls:entry.files,
    pauseMs:entry.pauseMs??90,gaps:entry.gaps||null,source:'static'};
  voice.chapterClipUrls.set(voice.nodeSlotKey(node.chapterId,node.offset),bound);
  return bound;
};

// 沙盘和导出工具共用口径。只统计有台词、需要人声的节点。
window.isVoiceProgressLine = node => node.dialogue === true && node.speaker
  && !node.thought && !['narrator_quote', 'ulthar_cat', 'unassigned'].includes(node.speaker)
  && !window.VOICE_CAST.resolveNonHumanSfx(node)
  && /[\p{L}\p{N}]/u.test(node.text || '');

(() => {
  let indexTask;
  async function dialogueOffsets(id) {
    const pages = window.vnEngine.script.filter(node => node.chapterId === id);
    if (pages.length && !pages.some(node => node.lazy)) {
      return pages.filter(window.isVoiceProgressLine).map(node => node.offset);
    }
    // 未进入演绎时不装配正文，也不改变当前阅读位置。
    indexTask ??= fetch('assets/voice/dialogue-offsets.json').then(response => {
      if (!response.ok) throw Error('对白索引不可用');
      return response.json();
    }).catch(error => { indexTask = null; throw error; });
    const offsets = (await indexTask)[id];
    if (!Array.isArray(offsets)) {
      indexTask = null;
      throw Error('缺少章节对白索引 ' + id);
    }
    return offsets;
  }

  window.chapterVoiceProgress = async id => {
    const offsets = await dialogueOffsets(id);
    const total = offsets.length;
    if (!total || !window.VOICE_MANIFEST_CHAPTERS.includes(id)) return { total, voiced: 0 };
    const clips = await window.vnEngine.voice.loadStaticManifest(id);
    if (!clips) throw Error('配音清单不可用 ' + id);
    return { total, voiced: offsets.filter(offset => clips.has(String(offset))).length };
  };
})();
