// 新美术资源剧情落点验收：按真实脚本顺序装配，不启动音频。作者：wwj
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const sandbox = {console, location: {hostname: 'test.invalid'}};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const [, file] of read('index.html').matchAll(/<script src="(js\/[^"?]+\.js)/g)) {
  if (/^js\/(archive|engine|voice|live2d|live2d-pose|scene-transition|scene-effects|volume-opening|deployment|onboarding)\.js$/.test(file)) continue;
  vm.runInContext(read(file), sandbox, {filename: file});
}
vm.runInContext(read('js/engine.js').split('\n/**')[0], sandbox);
const chapter = id => sandbox.NOVEL_VOLUMES.filter(v => v.chaptersSource).flatMap(v => v.chaptersSource()).find(c => c.id === id);
const assemble = id => vm.runInContext('assembleChapter', sandbox)(chapter(id), read(`assets/story/${id}.txt`));
const chapters = Object.fromEntries(['1.2', '1.6', '6.15.alt', '6.16.alt'].map(id => [id, assemble(id)]));
for (const [id, pages] of Object.entries(chapters)) {
  assert.equal(pages.filter(p => p.sourceSpan !== false).map(p => p.text).join(''), read(`assets/story/${id}.txt`), id);
}
const pages = chapters['6.16.alt'];
const at = phrase => {
  const offset = read('assets/story/6.16.alt.txt').indexOf(phrase);
  assert(offset >= 0, phrase);
  const page = pages.find(p => p.offset <= offset && offset < p.offset + p.text.length);
  assert(page, phrase);
  return page;
};
for (const [phrase, bg] of [
  ['这是一间明亮的盥洗室', 'uncanny_washroom'],
  ['他关掉了水龙头', 'uncanny_washroom_quiet'],
  ['不仅是镜子，同时碎裂的还有其他东西', 'uncanny_washroom_quiet'],
  ['他站在门外，后退了几步', 'iron_door_corridor'],
]) {
  const p = at(phrase);
  assert.equal(p.bg, bg, phrase);
  assert(!p.cutaway && !p.prop && !p.stageOnly, `背景被遮蔽：${phrase}`);
  assert.equal(p.reverb, bg.startsWith('uncanny') ? 'room' : 'hall');
}
assert.equal(at('“看够了吗？”').cutaway, 'doorwayBloodMoon');
assert.equal(sandbox.storyIllustrations.doorwayBloodMoon.src, 'assets/cg/cg-6-doorway-fireball-v3.webp');
for (const [id, key] of [['1.2', 'planeBreakup'], ['1.6', 'starSeedEntry']]) {
  assert(chapters[id].some(p => p.cutaway === key), key);
  assert(chapters[id].some(p => p.offset > chapters[id].find(n => n.cutaway === key).offset && !p.cutaway), `CG未退出：${key}`);
}
const used = new Set();
for (const ps of Object.values(chapters)) for (const p of ps) {
  if (p.bg) used.add(sandbox.BACKGROUNDS[p.bg]?.src);
  if (p.cutaway) used.add(sandbox.storyIllustrations[p.cutaway]?.src);
  for (const actor of p.actors || []) used.add(sandbox.CHARACTERS[actor.id].forms?.[actor.form]?.sprite);
}
const files = [
  'bg/bg-6-uncanny-washroom.webp', 'bg/bg-6-uncanny-washroom-quiet.webp',
  'cg/cg-1-plane-breakup.webp', 'cg/cg-1-star-seed-entry.webp', 'cg/cg-6-doorway-fireball-v3.webp',
  'sprites/shao-office-thirty.webp', 'sprites/simon-teen-v2.webp',
  'sprites/simon-teen-oldsign-v2.webp', 'sprites/simon-teen-bound-v2.webp',
];
for (const file of files) {
  assert(fs.existsSync(path.join(root, 'assets', file)), file);
  assert(used.has(`assets/${file}`), `资源未实际调用：${file}`);
}
const archive = read('js/archive.js');
vm.runInContext(archive.slice(archive.indexOf('function inferVolumeTag('), archive.indexOf('// 为所有美术资源')), sandbox);
const gallery = vm.runInContext('collectBookData()', sandbox);
const galleryFiles = new Set(Object.values(gallery).flatMap(items => items.flatMap(i => [i.src, ...(i.forms || []).map(f => f.src)])));
for (const file of files) assert(galleryFiles.has(`assets/${file}`), `鉴赏未登记：${file}`);
console.log(`PASS：${files.length}项新美术实际剧情调用、鉴赏登记、4章全文回拼及盥洗室切换。`);
