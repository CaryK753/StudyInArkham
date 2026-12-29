// 核心脚本并行下载期间也接住首页操作，避免首次点击丢失。作者：wwj
(() => {
  if(typeof document==='undefined')return;
  let pending;
  document.addEventListener('click',event=>{
    if(window.vnEngine)return;
    const button=event.target.closest?.('#title-screen button');
    if(!button||button.disabled)return;
    pending=button;event.preventDefault();event.stopImmediatePropagation();
    const toast=document.getElementById('shelf-toast');
    if(toast){toast.textContent='正在准备书架，完成后会接着打开…';toast.hidden=false;}
  },true);
  window.addEventListener('vn:engine-ready',()=>{
    const target=pending;pending=null;
    const toast=document.getElementById('shelf-toast');if(toast)toast.hidden=true;
    if(target?.isConnected)target.click();
  },{once:true});
})();
