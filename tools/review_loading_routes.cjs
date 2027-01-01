// History深链、Pages子路径、PWA复访与已读章节离线。作者：wwj
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const context=await browser.newContext({reducedMotion:'reduce'});const p=await context.newPage();p.setDefaultTimeout(45000);
const errors=[];p.on('pageerror',e=>{errors.push(e.stack||e.message);console.error('PAGE ERROR',e.stack)});
await context.addInitScript(()=>localStorage.setItem('vividnovel_onboarding_done_v1','1'));
try {
await p.goto('http://127.0.0.1:8175/play/vol6/6.26',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>vnEngine.currentNode?.chapterId==='6.26'&&!vnEngine.transition.busy);
await p.evaluate(()=>{vnEngine.voice.config.mode='off';vnEngine.voice.stop()});
await p.evaluate(()=>navigator.serviceWorker.ready);
await p.goto('http://127.0.0.1:8175/',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.vnEngine);
await p.waitForFunction(()=>navigator.serviceWorker.controller);await p.waitForLoadState('networkidle');
await p.evaluate(async()=>{vnEngine.voice.config.mode='off';await vnEngine.startNew(vnEngine.indexMap.get('2.1:0'));vnEngine.finishTypewriter()});
await p.waitForLoadState('networkidle');
await p.evaluate(()=>vnEngine.returnToBookshelf());await context.setOffline(true);
await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.vnEngine);
await p.evaluate(async()=>{vnEngine.voice.config.mode='off';await vnEngine.startNew(vnEngine.indexMap.get('2.1:0'))});
await p.waitForFunction(()=>vnEngine.currentNode?.chapterId==='2.1'&&!vnEngine.transition.busy);
console.log('PASS History深链、Service Worker复访、首页和已读正文离线可用');
await context.setOffline(false);
const pages=await browser.newContext({reducedMotion:'reduce',serviceWorkers:'block'});const tab=await pages.newPage();tab.setDefaultTimeout(45000);
const bad=[];tab.on('pageerror',e=>{errors.push(e.stack||e.message);console.error('PAGE ERROR',e.stack)});tab.on('request',r=>{if(new URL(r.url()).origin==='http://127.0.0.1:8176'&&!new URL(r.url()).pathname.startsWith('/StudyInArkham/'))bad.push(r.url())});
await tab.goto('http://127.0.0.1:8176/StudyInArkham/#/play/vol4/4.3',{waitUntil:'domcontentloaded'});
await tab.waitForFunction(()=>window.vnEngine?.currentNode?.chapterId==='4.3'&&!vnEngine.transition.busy);
await tab.evaluate(()=>{vnEngine.voice.config.mode='off';vnEngine.voice.stop()});
await tab.locator('#btn-exit').click();await tab.locator('#btn-pause-settings').click();await tab.locator('#btn-atlas').click();await tab.waitForFunction(()=>vnEngine.atlas?.isOpen);
assert.equal(await tab.evaluate(()=>vnEngine.atlas.volumeId),'vol4');assert.deepEqual(bad,[]);await pages.close();
assert.deepEqual(errors,[]);console.log('PASS Pages子路径Hash深链、动态沙盘模块及资源路径，0页面异常');
} finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
