// 仅供第六卷同人续写6.17–6.26，不更改原著20篇或正文。
(() => {
  const shots=[
  {
    "chapter": "6.17",
    "key": "fanficBloodMirror",
    "src": "assets/cg/cg-6-fanfic-blood-mirror.webp",
    "label": "同人续写 · 喷泉化镜",
    "start": "原本喷涌着金红色清泉的中央水池停住了。",
    "end": "镜子里没有倒映出夕阳之城崩塌的尖塔",
    "fromOffset": 9032,
    "toOffset": 9126
  },
  {
    "chapter": "6.18",
    "key": "fanficHelloSimon",
    "src": "assets/cg/cg-6-fanfic-hello-simon.webp",
    "label": "同人续写 · 你好，西蒙",
    "start": "“你好，西蒙。”",
    "end": "很快有些不自然地别开视线",
    "fromOffset": 4094,
    "toOffset": 4177
  },
  {
    "chapter": "6.19",
    "key": "fanficCatLeap",
    "src": "assets/cg/cg-6-fanfic-cat-leap.webp",
    "label": "同人续写 · 黑猫跨越虚空",
    "start": "周遭百米漆黑虚空如同被猫爪轻轻折起的天鹅绒",
    "end": "脚尖刚触到裂隙外沿闪烁的星尘",
    "fromOffset": 3697,
    "toOffset": 3794
  },
  {
    "chapter": "6.21",
    "key": "fanficSharedSight",
    "src": "assets/cg/cg-6-fanfic-shared-sight.webp",
    "label": "同人续写 · 三秒的共视",
    "start": "眼前的浓烟与黑暗褪了一层，清冷如同流动水银般的奇异感知",
    "end": "在金发男人仓促扣动第二枪之前",
    "fromOffset": 4596,
    "toOffset": 4901
  },
  {
    "chapter": "6.24",
    "key": "fanficSoupNotes",
    "src": "assets/cg/cg-6-fanfic-soup-notes.webp",
    "label": "同人续写 · 热汤与笔记",
    "start": "查理熟练地支好病床前的折叠餐板",
    "end": "格蕾把那摞沉重的笔记本咚一声放上床头柜",
    "fromOffset": 1143,
    "toOffset": 1254
  },
  {
    "chapter": "6.26",
    "key": "fanficAirportPromise",
    "src": "assets/cg/cg-6-fanfic-airport-promise-v3.webp",
    "label": "同人续写 · 铁丝网前的约定",
    "start": "他抬起右手，隔着冰凉生锈的铁丝网",
    "end": "“少废话，赶紧滚去登机吧",
    "fromOffset": 5031,
    "toOffset": 5168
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
