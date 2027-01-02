// 只在阅读/恢复存档时装配目标章节；页ID和原文offset保持不变。作者：wwj
(() => {
  const pending=new Map();
  function catalog() {
    return (window.NOVEL_VOLUMES||[]).filter(v=>v.status==='playable').flatMap(v=>{
      const chapters=v.chaptersSource();
      return chapters.flatMap((c,i)=>[
        {id:`${c.id}:0`,chapterId:c.id,chapterName:c.name||c.title,volumeId:v.id,offset:0,text:'',lazy:true,...c.stage},
        ...(i<chapters.length-1?[{id:`${c.id}:end`,chapterId:c.id,chapterName:c.name,volumeId:v.id,chapterEnd:true,nextChapterId:chapters[i+1].id}]:[]),
        ...(i===chapters.length-1?[{id:`${v.id}:end-card`,chapterId:c.id,chapterName:c.name,volumeId:v.id,volumeEnd:true,ending:v.ending}]:[])
      ]);
    });
  }
  window.loadChapterPages=id=>{
    if(pending.has(id))return pending.get(id);
    const volume=window.getVolumeByChapterId(id),chapter=volume?.chaptersSource().find(c=>c.id===id);
    if(!chapter)return Promise.reject(new Error(`未找到章节 ${id}`));
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
    const task=fetch(`assets/story/${id}.txt?v=20270102v6`,{cache:'no-cache',signal:controller.signal})
      .then(r=>{if(!r.ok)throw Error(`无法载入章节 ${id} (${r.status})`);return r.text()})
      .then(text=>assembleChapter(chapter,text).map(p=>({...p,volumeId:volume.id})))
      .catch(error=>{pending.delete(id);throw error}).finally(()=>clearTimeout(timer));
    pending.set(id,task);return task;
  };
  class ChapterLoader {
    constructor(engine){this.engine=engine;this.inflight=new Map();this.generation=0;}
    cancel(){this.generation++;this.notice();}
    reindex() {
      const e=this.engine,current=e.currentNode?.id||e.script[e.state?.idx]?.id;
      const history=(e.state?.backlog||[]).map(b=>({...b,nodeId:b.nodeId||e.script[b.idx]?.id}));
      return pages=>{
        e.script=pages;e.indexMap=new Map(pages.map((n,i)=>[n.id,i]));
        for(const [i,n] of pages.entries())if(!e.indexMap.has(`${n.chapterId}:0`))e.indexMap.set(`${n.chapterId}:0`,i);
        if(e.state){e.state.idx=e.indexMap.get(current)??0;e.state.backlog=history.map(b=>({...b,idx:e.indexMap.get(b.nodeId)}));}
      };
    }
    ensure(id) {
      const e=this.engine;
      if(!e.script.some(n=>n.chapterId===id&&n.lazy))return Promise.resolve();
      if(this.inflight.has(id))return this.inflight.get(id);
      const task=window.loadChapterPages(id).then(pages=>{
        const install=this.reindex();
        install(e.script.flatMap(n=>n.lazy&&n.chapterId===id?pages:[n]));
        const counts=new Map();
        pages.forEach(n=>{if(n.bg)counts.set(n.bg,(counts.get(n.bg)||0)+1)});
        const bg=[...counts].sort((a,b)=>b[1]-a[1])[0]?.[0];
        if(bg)e.chapterDominantBg.set(id,window.BACKGROUNDS[bg]?.src||'');
      }).finally(()=>this.inflight.delete(id));
      this.inflight.set(id,task);return task;
    }
    async resolve(index) {
      const e=this.engine,node=e.script[index];if(!node)return null;
      if(!node.lazy)return node.id;
      const ticket=++this.generation;
      this.notice('正在打开本节…');
      try{await this.ensure(node.chapterId);if(ticket!==this.generation)return null;this.notice();return node.id;}
      catch(error){console.warn('[ChapterLoader]',error);this.notice('本节暂时无法载入，请检查网络后重试。',()=>e.renderNode(e.indexMap.get(node.id)));return null;}
    }
    async restore(saved) {
      // 旧存档的回顾只存全书索引，首次迁移保留完整索引语义。
      if(saved.backlog?.some(b=>Number.isInteger(b.idx)&&!b.nodeId)) {
        const install=this.reindex();install(await window.loadOriginalStory());
      } else {
        const id=saved.chapterId||String(saved.id).split(':')[0];
        if(id&&id!=='end-card')await this.ensure(id);
        for(const chapter of new Set((saved.backlog||[]).map(b=>b.nodeId?.split(':')[0]).filter(Boolean)))await this.ensure(chapter);
      }
      if(saved.backlog)saved.backlog=saved.backlog.map(b=>{const nodeId=b.nodeId||this.engine.script[b.idx]?.id;return {...b,nodeId,idx:nodeId?this.engine.indexMap.get(nodeId):undefined};});
    }
    notice(text,retry) {
      let box=document.getElementById('chapter-load-status');
      if(!box){box=document.createElement('div');box.id='chapter-load-status';box.setAttribute('role','status');document.body.append(box)}
      box.replaceChildren();box.hidden=!text;if(!text)return;
      const label=document.createElement('span');label.textContent=text;box.append(label);
      if(retry){const button=document.createElement('button');button.textContent='重试';button.onclick=retry;box.append(button);}
      {const back=document.createElement('button');back.textContent='返回书架';back.onclick=()=>{this.generation++;this.notice();this.engine.returnToBookshelf()};box.append(back);}
    }
  }
  window.StoryCatalog={create:catalog};window.ChapterLoader=ChapterLoader;
})();
