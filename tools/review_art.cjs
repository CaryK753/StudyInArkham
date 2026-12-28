const fs=require('node:fs');
// Browser acceptance for the six-volume art review. Author: wwj
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const out=path.join(require('node:os').tmpdir(),'vivid-art-review');
fs.mkdirSync(out,{recursive:true});
async function open(){
 const b=await chromium.launch({channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const p=await b.newPage({viewport:{width:1366,height:846},reducedMotion:'reduce'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.on('response',r=>{if(r.status()>=400)errs.push(r.url())});
 await p.goto(process.argv[2]||'http://127.0.0.1:8174/',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.vnEngine?.script.length>100);
 return {p,b,errs};
}
const root=path.resolve(__dirname,'..');
const cases=[['office','1.4',1340],['consultation','1.5',4723],['books','1.5',7018],['hair','1.10',3176],['relief','2.6',220],['ward','2.6',584],['corridor','2.6',2972],['hills','3.3',0],['idol','3.3',5207],['trainReturn','3.3',5313],['stone','4.1',819],['memory','4.3',4105],['comfort','5.3',123],['sculpture','5.8',1151],['mask','6.4',579],['robe','6.4',5545]];
(async()=>{const {p,b,errs}=await open();let results=[];try{
 const report=JSON.parse(fs.readFileSync(root+'/assets/art-review-1-6.json'));
 const decoded=await p.evaluate(async refs=>{let bad=[];for(let i=0;i<refs.length;i+=8)await Promise.all(refs.slice(i,i+8).map(async src=>{const im=new Image();im.src=src;try{await im.decode();if(!im.naturalWidth)bad.push(src)}catch{bad.push(src)}}));return {count:refs.length,bad}},report.uniqueImageRefs);assert.deepEqual(decoded.bad,[]);console.log('decode',decoded.count);
 await p.evaluate(()=>{const e=vnEngine;e.voice.config.mode='off';e.voice.stop();e.$title.classList.add('hidden')});
 for(const [name,ch,offset] of cases){
  const row=await p.evaluate(async({ch,offset})=>{const e=vnEngine;let i=e.script.findIndex(n=>n.chapterId===ch&&n.text&&n.offset<=offset&&n.offset+n.text.length>offset);if(i<0)throw Error('missing '+ch+':'+offset);await e.renderNode(i,true);e.finishTypewriter();await Promise.all(e.$dialogueBox.getAnimations().map(a=>a.finished.catch(()=>{})));const n=e.script[i];return {id:n.id,offset:n.offset,bg:n.bg,cg:n.cutaway,prop:n.prop,speaker:n.speaker,actors:n.actors.map(a=>({id:a.id,form:a.form,active:a.active})),avatarForm:n.avatarForm}}, {ch,offset});
  if(['hair','relief','stone','comfort','mask'].includes(name)){assert(row.cg,name);assert.equal(row.actors.length,0,name)}
  if(['idol','sculpture'].includes(name)){assert(row.prop,name);assert.equal(row.actors.length,0,name)}
  if(name==='hills')assert.equal(row.bg,'knyan_goyan_hills');
  if(name==='trainReturn')assert.equal(row.bg,'knyan_private_room');
  if(name==='sculpture')assert.equal(row.bg,'jianghai_teahouse_day');
  if(name==='memory')assert.deepEqual(row.actors.map(a=>[a.id,a.form]),[['oberon','attic_memory']]);
  if(name==='ward')assert.equal(row.actors.find(a=>a.id==='grace').form,'ward_rest');
  if(['office','consultation','books'].includes(name))assert.equal(row.actors.length,3);
  if(row.actors.length)await p.waitForFunction(ids=>ids.every(id=>vnEngine.live2d.actors.get(id)?.currentAlpha>.995),row.actors.map(a=>a.id));
  await p.waitForTimeout(700);await p.screenshot({path:path.join(out,name+'.jpg')});results.push({name,...row});console.log(name,JSON.stringify(row));
 }
 for(const [id,label,ending]of [['grace','黎明病床','grace-ward-rest.webp'],['oberon','七年前阁楼','oberon-attic-memory.webp'],['shao_yang','记忆回返','shao-ritual-robe.webp']]){
  await p.evaluate(id=>gallery('chars',false,id,'default'),id);await p.locator('.tome-form-btn').filter({hasText:label}).click();await p.waitForFunction(ending=>Array.from(document.querySelectorAll('#archive img')).some(im=>im.getAttribute('src')?.endsWith(ending)&&im.complete&&im.naturalWidth>0),ending);await p.screenshot({path:path.join(out,'form-'+id+'.jpg')});await p.locator('#archive .tome-close').click();
 }
 await p.setViewportSize({width:390,height:844});
 for(const name of ['office','ward','memory','comfort','mask']){
  const [,ch,offset]=cases.find(c=>c[0]===name);await p.evaluate(async({ch,offset})=>{const e=vnEngine;const i=e.script.findIndex(n=>n.chapterId===ch&&n.text&&n.offset<=offset&&n.offset+n.text.length>offset);await e.renderNode(i,true);e.finishTypewriter()}, {ch,offset});await p.waitForTimeout(700);const box=await p.evaluate(()=>{const r=vnEngine.$dialogueBox.getBoundingClientRect();return {width:document.documentElement.scrollWidth,bottom:r.bottom,height:r.height}});assert(box.width<=390,name);assert(box.bottom<=844.5,name);await p.screenshot({path:path.join(out,'mobile-'+name+'.jpg')});console.log('mobile',name,box);
 }
 assert.deepEqual(errs,[]);fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({decoded,results,errors:errs},null,2));console.log('PASS six volume browser review');
}finally{await b.close()}})().catch(e=>{console.error(e.stack);process.exit(1)});
