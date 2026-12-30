// 沙盘只在进入或明确悬停书封时下载，不占首屏带宽。作者：wwj
(() => {
  if(typeof document==='undefined')return;
  let task;
  window.loadAtlasModule=()=>{
    if(window.VolumeAtlas)return Promise.resolve();
    if(!task)task=import(new URL('js/atlas/atlas.js?v=20261230meadow1',document.baseURI).href).catch(error=>{task=null;throw error});
    return task;
  };
  window.prepareAtlas=async(engine,retry)=>{
    const ticket=engine.chapterLoader.generation;
    engine.chapterLoader.notice('正在展开沙盘…');
    try{await window.loadAtlasModule();if(ticket!==engine.chapterLoader.generation)return false;engine.chapterLoader.notice();return true;}
    catch(error){console.warn('[AtlasLoader]',error);engine.chapterLoader.notice('沙盘暂时无法载入，请重试。',retry);return false;}
  };
  document.addEventListener('pointerover',event=>{
    const card=event.target.closest?.('.book-card[data-volume]');
    if(!card||card.contains(event.relatedTarget)||navigator.connection?.saveData)return;
    window.loadAtlasModule().catch(()=>{});
  },{passive:true});
  document.addEventListener('focusin',event=>{if(event.target.matches?.('.book-card[data-volume]'))window.loadAtlasModule().catch(()=>{});});
})();
