// 第六卷同人补图：实际游戏、鉴赏与手机验收。作者：wwj
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const out='/tmp/vivid-continuation-review';
const sources=JSON.parse(fs.readFileSync(path.join(root,'assets/vol6-continuation-art-sources.json'))).filter(a=>!a.rejected);
const variants={
 'gu_xuanhan':['gu_xuanhan','default'],'ellie-profile':['ellie','default'],
 'shao-polar':['shao_yang','polar'],'shao-motel-after':['shao_yang','motel_after'],
 'shao-recovery-rest':['shao_yang','recovery_rest'],'shao-recovery-walk':['shao_yang','recovery_walk'],
 'grace-polar':['grace','polar'],'charlie-polar':['charlie','polar'],'dyer-polar':['dyer','polar'],
 'li-hua-safehouse':['li_hua','safehouse'],'randolph-carter-dark-coat':['randolph_carter','fanfic_coat'],
};
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1366,height:846},reducedMotion:'reduce'});
 p.setDefaultTimeout(30000);const errors=[],results=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 try {
  await p.addInitScript(()=>localStorage.setItem('vividnovel_onboarding_done_v1','1'));
  await p.goto(process.argv[2]||'http://127.0.0.1:8174/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.vnEngine?.script.length>100);
  await p.evaluate(()=>{const e=vnEngine;e.voice.config.mode='off';e.voice.stop();e.paused=false;e.$title.classList.add('hidden')});
  const decoded=await p.evaluate(async sources=>{
   const bad=[];await Promise.all(sources.map(async({file,kind})=>{
    const im=new Image();im.src=file;
    try{await im.decode();if(['bg','cg'].includes(kind)&&im.naturalWidth/im.naturalHeight!==16/9)bad.push(file)}catch{bad.push(file)}
   }));return {count:sources.length,bad};
  },sources);
  assert.deepEqual(decoded.bad,[]);console.log('decoded',decoded.count);
  const targets=await p.evaluate(({sources,variants})=>sources.map(a=>{
   let n;
   if(a.kind==='bg')n=vnEngine.script.find(n=>n.bg==='cont_'+a.key&&!n.cutaway&&!n.prop);
   else if(a.kind==='prop')n=vnEngine.script.find(n=>n.prop===a.key);
   else if(a.kind==='cg')n=vnEngine.script.find(n=>n.cutaway===a.key);
   else {const [id,form]=variants[a.key];n=vnEngine.script.find(n=>/^6\.(1[7-9]|2[0-6])$/.test(n.chapterId)&&n.actors?.some(ac=>ac.id===id&&ac.form===form))}
   return {...a,pageId:n?.id};
  }),{sources,variants});
  // 艾莉新立绘也应可从既有课堂台词进入，结尾空镜不强塞站场人物。
  for(const a of targets)if(!a.pageId&&a.key!=='ellie-profile')throw Error('unused '+a.key);
  async function render(a,mobile=false){
   if(!a.pageId)return;
   const row=await p.evaluate(async a=>{
    const e=vnEngine,i=e.script.findIndex(n=>n.id===a.pageId);await e.renderNode(i,true);e.finishTypewriter();
    await Promise.all(e.$dialogueBox.getAnimations().map(a=>a.finished.catch(()=>{})));
    const n=e.currentNode;return {id:n.id,bg:n.bg,cg:n.cutaway,prop:n.prop,actors:n.actors,shot:n.shot};
   },a);
   if(row.actors.length)await p.waitForFunction(ids=>ids.every(id=>vnEngine.live2d.actors.get(id)?.currentAlpha>.995),row.actors.map(a=>a.id));
   if(a.kind==='bg')assert.equal(row.bg,'cont_'+a.key);
   if(a.kind==='prop')assert.equal(row.prop,a.key);
   if(a.kind==='cg')assert.equal(row.cg,a.key);
   if(row.cg||row.prop)assert.equal(row.actors.length,0);
   assert(!row.shot);
   const visible=await p.evaluate(async()=>{
    const cg=document.querySelector('#story-cg'),prop=document.querySelector('#story-prop');
    if(!cg.hidden)await cg.decode();if(!prop.hidden)await prop.decode();
    return {cg:!cg.hidden,prop:!prop.hidden,width:document.documentElement.scrollWidth,bottom:vnEngine.$dialogueBox.getBoundingClientRect().bottom};
   });
   assert.equal(visible.cg,!!row.cg);assert.equal(visible.prop,!!row.prop);
   if(mobile){assert(visible.width<=390);assert(visible.bottom<=844.5)}
   await p.waitForTimeout(100);await p.screenshot({path:path.join(out,(mobile?'mobile-':'')+a.key+'.jpg')});
   results.push({mobile,key:a.key,...row});console.log(mobile?'mobile':'desktop',a.key,row.id);
  }
  for(const a of targets)await render(a);
  // 真正打开鉴赏并等待选中生产图解码，防止只登记却无法浏览。
  for(const a of targets){
   const type=a.kind==='sprite'?'chars':a.kind==='prop'?'props':a.kind==='cg'?'cgs':'bg';
   const [key,form]=a.kind==='sprite'?variants[a.key]:[a.kind==='bg'?'cont_'+a.key:a.key];
   await p.evaluate(({type,key,form})=>gallery(type,false,key,form),{type,key,form});
   await p.waitForFunction(src=>Array.from(document.querySelectorAll('#archive img')).some(im=>im.getAttribute('src')===src&&im.complete&&im.naturalWidth>0),a.file);
   await p.locator('#archive .tome-close').click();
  }
  // 连续翻页穿过机场换景与礼盒进入/退出，不只跳页截图。
  const airport=targets.find(a=>a.key==='airport_apron');await render(airport);
  for(let i=0;i<6;i++){
   await p.evaluate(()=>{vnEngine.finishTypewriter();document.activeElement?.blur?.()});await p.keyboard.press('ArrowRight');
   await p.waitForFunction(()=>!vnEngine.transition.busy);await p.evaluate(()=>vnEngine.finishTypewriter());
  }
  await p.setViewportSize({width:390,height:844});
  const mobileKeys=['airport_apron','airport_fence','polar_cabin','beihuang_safehouse','witness_assessment','jensen_empty_room','shao-recovery-rest','shao-recovery-walk','shao-polar','polarGiftKit','silverHalfBase','contDanCrystalHand','contPickmanReveal'];
  for(const key of mobileKeys)await render(targets.find(a=>a.key===key),true);
  assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({decoded,targets,results,errors},null,2));
  console.log('PASS',out,'screens',results.length,'gallery',targets.length);
 } finally {await b.close()}
})().catch(e=>{console.error(e.stack);process.exit(1)});
