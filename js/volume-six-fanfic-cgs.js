// 仅供第六卷同人续写6.17–6.26，不更改原著20篇或正文。
(() => {
  const shots=[
  {
    "chapter": "6.17",
    "key": "fanficBloodMirror",
    "src": "assets/cg/cg-6-fanfic-blood-mirror.webp",
    "label": "同人续写 · 喷泉化镜",
    "start": "原本喷涌着金红色清泉的巨大水池骤然凝固",
    "end": "镜子里没有倒映出夕阳之城崩塌的尖塔",
    "fromOffset": 7817,
    "toOffset": 7915
  },
  {
    "chapter": "6.18",
    "key": "fanficHelloSimon",
    "src": "assets/cg/cg-6-fanfic-hello-simon.webp",
    "label": "同人续写 · 你好，西蒙",
    "start": "“你好，西蒙。”",
    "end": "他迅速别开视线掩饰那半秒失神",
    "fromOffset": 3627,
    "toOffset": 3776
  },
  {
    "chapter": "6.19",
    "key": "fanficCatLeap",
    "src": "assets/cg/cg-6-fanfic-cat-leap.webp",
    "label": "同人续写 · 黑猫跨越虚空",
    "start": "刹那间，邵杨只觉周遭百米虚空",
    "end": "脚尖刚一触及裂隙外沿虚幻的星尘",
    "fromOffset": 3761,
    "toOffset": 3912
  },
  {
    "chapter": "6.21",
    "key": "fanficSharedSight",
    "src": "assets/cg/cg-6-fanfic-shared-sight.webp",
    "label": "同人续写 · 三秒的共视",
    "start": "同一瞬间，邵杨眼前的黑暗世界骤然褪去",
    "end": "邵杨压低重心，在莫里斯真正击发",
    "fromOffset": 4472,
    "toOffset": 4632
  },
  {
    "chapter": "6.24",
    "key": "fanficSoupNotes",
    "src": "assets/cg/cg-6-fanfic-soup-notes.webp",
    "label": "同人续写 · 热汤与笔记",
    "start": "查理把病床前的折叠餐板支好",
    "end": "邵杨手里端着汤勺，心里骤然升起",
    "fromOffset": 979,
    "toOffset": 1223
  },
  {
    "chapter": "6.26",
    "key": "fanficAirportPromise",
    "src": "assets/cg/cg-6-fanfic-airport-promise.webp",
    "label": "同人续写 · 铁丝网前的约定",
    "start": "邵杨眼眶微微发热",
    "end": "“少废话了，滚去登机吧",
    "fromOffset": 4686,
    "toOffset": 4798
  }
];
  for(const shot of shots) {
    storyIllustrations[shot.key]={src:shot.src,label:shot.label,fanfic:true};
    const chapter=STORY_CHAPTERS_VOL6.find(c=>c.id===shot.chapter);
    if(!chapter?.fanfic) throw new Error('同人CG章节标记缺失：'+shot.chapter);
    for(const anchor of [shot.start,shot.end]) {
      if(!chapter.cues.some(([text])=>text===anchor)) chapter.cues.push([anchor,{}]);
    }
  }
  const pageArt=window.expandedArtPage;
  window.expandedArtPage=p=>{
    pageArt?.(p);
    const shot=shots.find(s=>s.chapter===p.chapterId && p.offset>=s.fromOffset && p.offset<s.toOffset);
    if(!shot) return;
    p.cutaway=shot.key;p.prop=p.cinema=p.shot=null;
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    const keys=new Set(shots.map(s=>s.key));
    for(const p of pages) if(keys.has(p.cutaway)) {p.actors=[];p.shot=null;}
    return pages;
  };
  const artVolume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>/cg-6-fanfic-/.test(src||'')?'第六卷':artVolume?.(key,src,label);
})();
