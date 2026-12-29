// 首页不下载角色图库，章节只等待当前画面，其余资源低并发补齐。作者：wwj
(() => {
  class LazyAssetImages extends Map {
    get(src) {
      if(src&&!super.has(src)){const image=new Image();image.decoding='async';image.src=src;super.set(src,image);}
      return super.get(src);
    }
  }
  class LazyCharacterImages extends Map {
    get(id) {
      if(!super.has(id)&&window.CHARACTERS?.[id]?.sprite) {
        const image=new Image();image.decoding='async';image.src=window.CHARACTERS[id].sprite;super.set(id,image);
      }
      return super.get(id);
    }
  }
  class ChapterAssetQueue {
    constructor(engine){this.engine=engine;this.ticket=0;this.prepared=new Map();}
    async prepare(id,onProgress) {
      const e=this.engine;
      if(this.prepared.has(id))return this.prepared.get(id);
      const nodes=e.script.filter(n=>n.chapterId===id&&!n.chapterEnd&&!n.volumeEnd&&!n.lazy);
      const focus=Math.max(0,nodes.findIndex(n=>n.id===e.currentNode?.id));
      const first=nodes.slice(focus,focus+4),urgent=e.collectChapterAssets(id,first).images;
      const ticket=++this.ticket;
      onProgress?.({loaded:0,total:urgent.length});
      let loaded=0,failed=0,cursor=0;
      await Promise.all(Array.from({length:Math.min(3,urgent.length)},async()=>{
        while(cursor<urgent.length){if(!await e.preloadImageAsset(urgent[cursor++],5000))failed++;onProgress?.({loaded:++loaded,total:urgent.length,failed});}
      }));
      const summary={total:urgent.length,loaded,failed};
      if(!failed)this.prepared.set(id,summary);
      // 不让全章音乐和所有配音阻塞第一句；绑定音频仍由原播放管线按句获取。
      this.warm(id,nodes,ticket).catch(error=>console.warn('[ChapterWarmup]',error));
      return summary;
    }
    async warm(id,nodes,ticket) {
      const e=this.engine,images=e.collectChapterAssets(id,nodes).images;
      let cursor=0;
      await Promise.all(Array.from({length:2},async()=>{
        while(cursor<images.length&&ticket===this.ticket&&!e.atlas?.isOpen&&e.$title.classList.contains('hidden')) {
          await e.preloadImageAsset(images[cursor++],5000);
        }
      }));
      if(ticket===this.ticket&&e.currentNode?.chapterId===id&&e.voice.config.mode!=='off'&&e.voice.config.mode!=='web-speech')
        await e.voice.preloadChapter?.(id,nodes.slice(0,12));
    }
  }
  window.LazyAssetImages=LazyAssetImages;window.LazyCharacterImages=LazyCharacterImages;window.ChapterAssetQueue=ChapterAssetQueue;
})();
