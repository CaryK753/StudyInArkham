// 按需装配与全量原文管线等价、并发去重、失败重试、书签索引迁移。作者：wwj
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const requests=[];let failId;
const env={console,AbortController,setTimeout,clearTimeout,location:{hostname:'export.invalid'},
  fetch:async file=>{const clean=file.split('?')[0];requests.push(clean);if(clean===failId)throw Error('offline');return {ok:true,text:async()=>read(clean)}}};
env.window=env;vm.createContext(env);
for(const [,file]of read('index.html').matchAll(/<script src="(js\/[^"?]+\.js)/g)) {
  if(/^js\/(chapter-film|archive|engine|voice|live2d|live2d-pose|scene-transition|scene-effects|volume-opening|deployment|onboarding)\.js$/.test(file))continue;
  vm.runInContext(read(file),env,{filename:file});
}
vm.runInContext(read("js/engine.js").split("\n/**")[0],env);
(async()=>{
const all=await env.loadOriginalStory();requests.length=0;
const catalog=env.StoryCatalog.create();
const e={script:catalog,state:{idx:0,backlog:[]},indexMap:new Map(catalog.map((p,i)=>[p.id,i])),chapterDominantBg:new Map()};
const loader=new env.ChapterLoader(e);
await Promise.all([loader.ensure('1.2'),loader.ensure('1.2'),loader.ensure('3.1')]);
assert.equal(requests.filter(r=>r.endsWith('/1.2.txt')).length,1);
for(const id of ['1.2','3.1','4.3','5.12','6.26']) {
  await loader.ensure(id);
  const expected=all.filter(p=>p.chapterId===id&&!p.chapterEnd&&!p.volumeEnd);
  const actual=e.script.filter(p=>p.chapterId===id&&!p.chapterEnd&&!p.volumeEnd);
  assert.equal(JSON.stringify(actual),JSON.stringify(expected),id);
}
const active=e.script.find(p=>p.chapterId==='3.1'&&p.offset>0);
e.currentNode=active;e.state.idx=e.indexMap.get(active.id);e.state.backlog=[{idx:e.state.idx,text:active.text}];
await loader.ensure('1.1');assert.equal(e.script[e.state.idx].id,active.id);assert.equal(e.script[e.state.backlog[0].idx].id,active.id);
assert.equal(e.state.backlog[0].nodeId,active.id);
failId='assets/story/2.1.txt';await assert.rejects(loader.ensure('2.1'));assert(e.script.some(n=>n.chapterId==='2.1'&&n.lazy));
failId=null;await loader.ensure('2.1');assert(!e.script.some(n=>n.chapterId==='2.1'&&n.lazy));
for(const n of all.filter(p=>p.chapterEnd||p.volumeEnd))assert(e.script.some(p=>p.id===n.id));
console.log('PASS: 5章完整节点等价、去重、索引/回顾保持、失败重试、全部章末/卷末索引');
})().catch(error=>{console.error(error);process.exitCode=1});
