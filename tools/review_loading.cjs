// 真实浏览器：冷启动、按章获取、地图、网络重试、取消、书签与配音绑定。作者：wwj
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=process.argv[2]||'http://127.0.0.1:8175/';
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:1366,height:846},serviceWorkers:'block',reducedMotion:'reduce'});
p.setDefaultTimeout(45000);const requests=[],errors=[];
p.on('request',r=>requests.push(new URL(r.url()).pathname));p.on('pageerror',e=>{errors.push(e.stack||e.message);console.error('PAGE ERROR',e.stack)});
p.on('response',r=>{if(r.status()>=400&&!r.url().includes('/1.6.txt'))errors.push(r.status()+' '+r.url())});
await p.addInitScript(()=>localStorage.setItem('vividnovel_onboarding_done_v1','1'));
try {
await p.goto(base,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.vnEngine);
assert.equal(requests.filter(u=>/assets\/(story|sprites|cg)\//.test(u)).length,0);
assert(!requests.some(u=>u.includes('three.module')));assert(await p.locator('#volume').isEnabled());
console.log('PASS 首页无正文/立绘/CG/Three请求');
await p.locator('#volume-3').click();await p.waitForFunction(()=>vnEngine.atlas?.isOpen&&!vnEngine.bookMotion.busy);
assert.equal(await p.evaluate(()=>vnEngine.atlas.volumeId),'vol3');assert(!requests.some(u=>u.includes('/assets/story/')));
await p.locator('.atlas-chapter-btn[data-id="3.2"]').click();
await p.waitForFunction(()=>document.querySelector('#atlas-voice-count').textContent.includes(' / '));
const drawerProgress=await p.locator('#atlas-voice-count').innerText();
assert(!requests.some(u=>u.includes('/assets/story/')));
await p.locator('#btn-atlas-enter').click();
await p.waitForFunction(()=>vnEngine.currentNode?.chapterId==='3.2'&&!vnEngine.transition.busy);
const loaded=await p.evaluate(()=>window.chapterVoiceProgress('3.2'));
assert(loaded.total>0 && drawerProgress.startsWith(loaded.voiced+' / '+loaded.total+' · '));
assert.deepEqual([...new Set(requests.filter(u=>u.includes('/assets/story/')))].map(u=>u.split('/').at(-1)),['3.2.txt']);
await p.evaluate(()=>{vnEngine.voice.config.mode='off';vnEngine.finishTypewriter();vnEngine.advance()});
await p.waitForFunction(()=>vnEngine.currentNode?.offset>0&&!vnEngine.transition.busy);
const saved=await p.evaluate(()=>{vnEngine.finishTypewriter();vnEngine.saveProgress(1);return JSON.parse(localStorage.getItem(vnEngine.getSaveStorageKey(1)))});
assert(saved.id&&!saved.id.endsWith(':0'));
await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.vnEngine);assert(await p.evaluate(async()=>vnEngine.loadSave(1)));
await p.waitForFunction(id=>vnEngine.currentNode?.id===id&&!vnEngine.transition.busy,saved.id);
assert.equal(await p.evaluate(()=>vnEngine.script[vnEngine.state.idx].id),saved.id);
console.log('PASS 地图按需加载、单章请求、非零offset书签恢复');
await p.route('**/assets/story/1.6.txt?*',r=>r.fulfill({status:503,body:'offline'}));
await p.evaluate(()=>vnEngine.startNew(vnEngine.indexMap.get('1.6:0')));
await p.locator('#chapter-load-status button').filter({hasText:'重试'}).waitFor();
await p.unroute('**/assets/story/1.6.txt?*');await p.locator('#chapter-load-status button').filter({hasText:'重试'}).click();
await p.waitForFunction(()=>vnEngine.currentNode?.chapterId==='1.6'&&!vnEngine.transition.busy);
await p.route('**/assets/story/4.3.txt?*',async r=>{await new Promise(resolve=>setTimeout(resolve,900));await r.continue()});
await p.evaluate(()=>{void vnEngine.startNew(vnEngine.indexMap.get('4.3:0'))});await p.locator('#chapter-load-status button').filter({hasText:'返回书架'}).click();
await p.waitForTimeout(1200);assert(await p.locator('#title-screen').isVisible());
console.log('PASS 网络失败重试与载入中取消，不发生延迟跳回');
await p.setViewportSize({width:390,height:844});
for(const id of ['1.2','4.3','5.12','6.26']) {
await p.evaluate(async id=>{await vnEngine.startNew(vnEngine.indexMap.get(id+':0'));vnEngine.finishTypewriter()},id);
await p.waitForFunction(id=>vnEngine.currentNode?.chapterId===id&&!vnEngine.transition.busy,id);
assert(await p.evaluate(()=>!vnEngine.currentNode.lazy&&!!vnEngine.currentNode.text));
}
const bound=await p.evaluate(async()=>{await vnEngine.chapterLoader.ensure('1.1');const manifest=await vnEngine.voice.loadStaticManifest('1.1');const n=vnEngine.script.find(n=>n.chapterId==='1.1'&&n.dialogue&&n.speaker&&manifest.has(String(n.offset)));const entry=await loadBoundVoice(vnEngine.voice,n);return {id:n.id,static:entry?.source,urls:entry?.urls}});
assert.equal(bound.static,'static');assert(bound.urls[0].includes('assets/voice/'));
await p.screenshot({path:'/tmp/vivid-loading-mobile.jpg'});
assert.deepEqual(errors,[]);fs.writeFileSync('/tmp/loading-browser-review.json',JSON.stringify({savedId:saved.id,bound,storyFiles:[...new Set(requests.filter(u=>u.includes('/assets/story/')))],errors},null,2));
console.log('PASS 1/4/5/6卷、手机、静态配音按句绑定、0页面异常');
} finally {await b.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
