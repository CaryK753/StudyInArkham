// 仅供第六卷同人续写6.17–6.26，不更改原著20篇或正文。
(() => {
  const shots=[
    {chapter:'6.25',key:'fanficEvidencePair',src:'assets/cg/cg-6-fanfic-evidence-pair.webp',
      label:'并排的物证照片',fromOffset:12974,toOffset:13102},
    {chapter:'6.26',key:'fanficAirportPaper',src:'assets/cg/cg-6-fanfic-airport-paper.webp',
      label:'候机室 · 两个洞',fromOffset:11537,toOffset:11583},
    {chapter:'6.26',key:'fanficTwoNames',src:'assets/cg/cg-6-fanfic-two-names.webp',
      label:'便签背面的两个名字',fromOffset:13845,toOffset:13864},
  {
    "chapter": "6.17",
    "key": "fanficBloodMirror",
    "src": "assets/cg/cg-6-fanfic-blood-mirror.webp",
    "label": "喷泉化镜",
    "start": "原本喷涌着金红色清泉的中央水池停住了。",
    "end": "怀里的小黑猫尖声叫了起来",
    "fromOffset": 8585,
    "toOffset": 8872
  },
  {
    "chapter": "6.18",
    "key": "fanficHelloSimon",
    "src": "assets/cg/cg-6-fanfic-hello-simon.webp",
    "label": "你好，西蒙",
    "start": "（你好，西蒙。）",
    "end": "手心一热，邵杨眼前忽然多了个小小的屏幕。",
    "fromOffset": 7291,
    "toOffset": 7456
  },
  {
    "chapter": "6.19",
    "key": "fanficCatLeap",
    "src": "assets/cg/cg-6-fanfic-cat-leap.webp",
    "label": "黑猫跨越虚空",
    "start": "周遭百米漆黑虚空如同被猫爪轻轻折起的天鹅绒",
    "end": "脚尖刚触到裂隙外沿闪烁的星尘",
    "fromOffset": 3264,
    "toOffset": 3361
  },
  {
    "chapter": "6.21",
    "key": "fanficSharedSight",
    "src": "assets/cg/cg-6-fanfic-shared-sight.webp",
    "label": "三秒的共视",
    "start": "（好。借你三秒，数到三我就要回来。）",
    "end": "他念的是极乐术。",
    "fromOffset": 5148,
    "toOffset": 5701
  },
  {
    "chapter": "6.24",
    "key": "fanficSoupNotes",
    "src": "assets/cg/cg-6-fanfic-soup-notes.webp",
    "label": "热汤与笔记",
    "start": "查理小心翼翼地从帘子外面探进半个头来",
    "end": "鸡汤里漂着一小片胡萝卜",
    "fromOffset": 1143,
    "toOffset": 1446
  }
];
  for(const shot of shots) {
    storyIllustrations[shot.key]={src:shot.src,label:shot.label,fanfic:true};
    const chapter=STORY_CHAPTERS_VOL6.find(c=>c.id===shot.chapter);
    if(!chapter?.fanfic) throw new Error('同人CG章节标记缺失：'+shot.chapter);
    for(const anchor of [shot.start,shot.end].filter(Boolean)) {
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
