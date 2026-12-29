// 全章美术审计回归：实际装配、正文守恒与失效落点。作者：wwj
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const s={console,location:{hostname:'audit.invalid'},fetch:async file=>({ok:true,text:async()=>read(file.split('?')[0])})};
s.window=s;vm.createContext(s);
for(const [,file]of read('index.html').matchAll(/<script src="(js\/[^"?]+\.js)/g)){
  if(/^js\/(archive|engine|voice|live2d|live2d-pose|scene-transition|scene-effects|volume-opening|deployment|onboarding)\.js$/.test(file))continue;
  vm.runInContext(read(file),s,{filename:file});
}
vm.runInContext(read('js/engine.js').split('\n/**')[0],s);
(async()=>{
  const pages=await s.loadOriginalStory();
  const containing=(chapter,phrase)=>{
    const offset=read(`assets/story/${chapter}.txt`).indexOf(phrase);
    assert(offset>=0,phrase);
    const p=pages.find(p=>p.chapterId===chapter&&p.sourceSpan!==false&&p.offset<=offset&&offset<p.offset+(p.text||'').length);
    assert(p,`${chapter} ${phrase}`);return p;
  };
  for(const [chapter,phrase,field,key]of [
    ['2.4','我把电击炮的功能转移到了手机上','prop','stunGun'],
    ['2.4','在丹的批注中，','prop','margin-notes'],
    ['2.9','[上楼，我在正厅等你。]','prop','alert'],
    ['3.8','安徒劳地为让绑好绷带','cutaway','jeanCare'],
  ]){
    const p=containing(chapter,phrase);assert.equal(p[field],key,p.id);
    assert(!p.actors.length&&!p.stageOnly,`特写未正常显示 ${p.id}`);
    const next=pages.find(n=>n.chapterId===chapter&&n.offset>p.offset);
    assert.notEqual(next[field],key,`特写未退出 ${p.id}`);
  }
  const first=pages.find(p=>p.chapterId==='6.24'&&p.text&&p.sourceSpan!==false);
  assert.equal(first.offset,0);assert(first.text.startsWith('6.24 空病房\n\n'));
  const visible=vm.runInContext('dialogueText',s)(first);
  assert(!visible.includes('6.24 空病房'));assert(visible.includes('大二第一学期'));
  let count=0;
  for(const v of s.NOVEL_VOLUMES.filter(v=>v.status==='playable'))for(const c of v.chaptersSource()){
    const ps=pages.filter(p=>p.chapterId===c.id&&p.text&&p.sourceSpan!==false);
    assert.equal(ps.map(p=>p.text).join(''),read(`assets/story/${c.id}.txt`),c.id);count++;
  }
  console.log(`PASS：${count}章全文、4处道具/CG显示与退出、标题隐藏且原文保全。`);
})().catch(error=>{console.error(error);process.exitCode=1;});
