// Browser acceptance for office transformation and train exteriors. Author: wwj
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const out=path.join(require('node:os').tmpdir(),'vivid-office-train-review');
const farewell=JSON.parse(fs.readFileSync(path.join(root,'assets/vol6-fanfic-cg-sources.json'))).find(a=>a.key==='fanficAirportPromise');
const cases=[
 ['airport','6.26',farewell.fromOffset,'fanficAirportPromise'],
 ['airportBefore','6.26',farewell.fromOffset-1],['airportEnd','6.26',farewell.toOffset],
 ['office','1.4',1340,null,null,'stewart_office'],
 ['melt','1.4',2428,'stewartMelt'],['body','1.4',2649,'shoggothWave'],
 ['charge','1.4',3062,'archive-surge'],['call','1.4',3212,'archive-surge'],
 ['raise','1.4',3402,null,'elderSign'],['chant','1.4',3448,null,'elderSign'],
 ['beam','1.4',3505,'ward'],['return','1.4',3634,null,null,'stewart_office_after'],
 ['city','3.3',5699,null,null,'train_tsath'],
 ['letse','3.3',5747,null,null,'train_view_letse'],
 ['surface','3.3',5801,null,null,'train_view_surface'],
 ['yoth','3.3',5835,null,null,'train_view_yoth'],
 ['statue','3.3',6000,null,null,'train_view_yoth'],
 ['crash','3.3',6301,null,null,'train_wreck'],
 ['nextChapter','3.4',0,null,null,'train_wreck'],
];
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1366,height:846},reducedMotion:'reduce'});
 p.setDefaultTimeout(30000);const errors=[],results=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 try{
  await p.goto(process.argv[2]||'http://127.0.0.1:8174/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.vnEngine?.script.length>100);
  await p.evaluate(()=>{const e=vnEngine;e.voice.config.mode='off';e.voice.stop();e.paused=false;e.$title.classList.add('hidden')});
  const sources=JSON.parse(fs.readFileSync(path.join(root,'assets/office-train-art-sources.json')));
  const inventory=JSON.parse(fs.readFileSync(path.join(root,'assets/art-review-1-6.json')));
  const files=[...new Set([...sources.assets.map(a=>a.file),...inventory.uniqueImageRefs])];
  const decoded=await p.evaluate(async files=>{let bad=[];await Promise.all(files.map(async src=>{const im=new Image();im.src=src;try{await im.decode();if(!im.naturalWidth)bad.push(src)}catch{bad.push(src)}}));return {count:files.length,bad}},files);
  assert.deepEqual(decoded.bad,[]);console.log('decode',decoded.count);
  const anchors=await p.evaluate(()=>[5747,5801,5835].map(at=>{const n=vnEngine.script.find(n=>n.chapterId==='3.3'&&n.offset===at);if(!n)throw Error('missing exact anchor '+at);return n.text.slice(0,16)}));
  ['列车首先短暂地停在了勒塞','接着，列车向上攀爬','而穿过一个山洞后'].forEach((text,i)=>assert(anchors[i].startsWith(text)));
  assert.equal(await p.evaluate(()=>vnEngine.script.some(n=>'exact' in n)),false);
  async function render(c,mobile=false){
   const [name,ch,offset,cg=null,prop=null,bg]=c;
   const row=await p.evaluate(async({ch,offset})=>{const e=vnEngine;const i=e.script.findIndex(n=>n.chapterId===ch&&n.text&&n.offset<=offset&&n.offset+n.text.length>offset);if(i<0)throw Error(ch+':'+offset);await e.renderNode(i,true);e.finishTypewriter();await Promise.all(e.$dialogueBox.getAnimations().map(a=>a.finished.catch(()=>{})));const n=e.currentNode;return {id:n.id,cg:n.cutaway,prop:n.prop,bg:n.bg,actors:n.actors,shot:n.shot}}, {ch,offset});
   assert.equal(row.cg||null,cg,name);assert.equal(row.prop||null,prop,name);if(bg)assert.equal(row.bg,bg,name);
   assert(!row.shot,name);
   if(cg||prop||ch==='3.3'&&offset>=5699&&offset<6301)assert.equal(row.actors.length,0,name);
   if(row.actors.length)await p.waitForFunction(ids=>ids.every(id=>vnEngine.live2d.actors.get(id)?.currentAlpha>.995),row.actors.map(a=>a.id));
   const layer=await p.evaluate(async()=>{
    const e=vnEngine,n=e.currentNode,s=BACKGROUNDS[n.bg],cg=document.querySelector('#story-cg'),prop=document.querySelector('#story-prop');
    if(n.cutaway)await cg.decode();if(n.prop)await prop.decode();
    return {scene:s,front:!document.querySelector('#vehicle-interior').hidden,bg:e.$bg.style.backgroundImage,
     cgVisible:!cg.hidden,propVisible:!prop.hidden,width:document.documentElement.scrollWidth,bottom:e.$dialogueBox.getBoundingClientRect().bottom};
   });
   assert.equal(layer.cgVisible,!!cg,name);assert.equal(layer.propVisible,!!prop,name);
   assert.equal(layer.front,!!layer.scene.interior,name);
   if(layer.scene.interior){assert(layer.bg.includes(layer.scene.src),name);assert(layer.bg.includes(layer.scene.interior),name)}
   if(mobile){assert(layer.width<=390,name);assert(layer.bottom<=844.5,name)}
   await p.waitForTimeout(500);await p.screenshot({path:path.join(out,(mobile?'mobile-':'')+name+'.jpg')});
   results.push({mobile,name,...row});console.log(mobile?'mobile':'desktop',name,row.id,row.bg,row.cg||row.prop||'');
  }
  for(const c of cases)await render(c);
  for(const c of cases.filter(c=>['airport','melt','body','charge','beam','letse','surface','yoth'].includes(c[0]))){
   const src=await p.evaluate(([name,ch,offset,cg])=>{const key=cg||'train_exterior_'+name;gallery(cg?'cgs':'bg',false,key);return (cg?storyIllustrations:BACKGROUNDS)[key].src},c);
   await p.waitForFunction(src=>Array.from(document.querySelectorAll('#archive img')).some(im=>im.getAttribute('src')===src&&im.complete&&im.naturalWidth>0),src);
   await p.locator('#archive .tome-close').click();
  }
  await render(cases.find(c=>c[0]==='letse'));
  for(const id of ['3.3:5801','3.3:5835']){
   await p.evaluate(()=>document.activeElement?.blur?.());await p.keyboard.press('ArrowRight');await p.waitForFunction(id=>vnEngine.currentNode?.id===id&&!vnEngine.transition.busy,id);
   await p.evaluate(()=>vnEngine.finishTypewriter());console.log('next button',id);
  }
  await p.setViewportSize({width:390,height:844});
  for(const name of ['airport','melt','body','charge','beam','return','letse','surface','yoth','crash'])await render(cases.find(c=>c[0]===name),true);
  assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({decoded,anchors,results,errors},null,2));
  console.log('PASS office and train review',out);
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack);process.exit(1)});
