// node tools/export-story.cjs [输出目录]，不指定目录时仅核验。
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
// 正文或角色归属变动后用 --write-voice-index 更新沙盘对白索引。
const writeVoiceIndex = process.argv[2] === '--write-voice-index';
const output = !writeVoiceIndex && process.argv[2] && path.resolve(process.argv[2]);
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const sandbox = {console, location:{hostname:'export.invalid'}, fetch: async file => ({ok:true, text:async () => read(file.split('?')[0])})};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const [, file] of read('index.html').matchAll(/<script src="(js\/[^"?]+\.js)/g)) {
  if (/^js\/(chapter-film|archive|engine|voice|live2d|live2d-pose|scene-transition|scene-effects|volume-opening|deployment|onboarding)\.js$/.test(file)) continue;
  vm.runInContext(read(file), sandbox, {filename:file});
}

vm.runInContext(read("js/engine.js").split("\n/**")[0], sandbox);
async function exportStory() {
  const script = await sandbox.loadOriginalStory();
  const offsets = {};
  const ids = new Set();
  const {recordedCues, storyProps, storyIllustrations} = vm.runInContext(
    '({recordedCues,storyProps,storyIllustrations})', sandbox);
  const portraits = Object.values(sandbox.CHARACTERS).flatMap(actor =>
    [actor.sprite, ...Object.values(actor.forms || {}).map(form => form.sprite)]);
  for (const file of portraits.filter(Boolean)) assert(fs.existsSync(path.join(root,file.split('?')[0])), file);
  const assets = {recordedCues, bgm:sandbox.BGM_TRACKS, props:storyProps,
    illustrations:storyIllustrations, backgrounds:sandbox.BACKGROUNDS, portraits:sandbox.DIALOGUE_PORTRAITS};
  for (const item of Object.values(assets)) {
    for (const {src,interior} of Object.values(item)) {
      for (const file of [src,interior].filter(Boolean)) assert(fs.existsSync(path.join(root,file.split('?')[0])), file);
    }
  }
  for (const page of script) {
    assert(!ids.has(page.id),page.id);
    if (page.actors?.length || page.cutaway) assert(!page.shot, page.id);
    for (const actor of page.actors || []) {
      assert(sandbox.CHARACTERS[actor.id],page.id);
      if (actor.form && actor.form !== 'default') {
        assert(sandbox.CHARACTERS[actor.id].forms?.[actor.form]?.sprite,page.id);
      }
      const visibleSpeaker = page.avatarSpeaker || page.speaker;
      if (page.speaker && actor.id !== visibleSpeaker) assert.equal(actor.active,false,page.id);
    }
    ids.add(page.id);
    for (const [field, registry] of Object.entries({
      bg:sandbox.BACKGROUNDS, bgm:sandbox.BGM_TRACKS, sfx:recordedCues, prop:storyProps, cutaway:storyIllustrations,
    })) {
      if (page[field]) assert(registry[page[field]], page.id + ' ' + field + '=' + page[field]);
    }
    if (page.speaker) assert(sandbox.CHARACTERS[page.speaker] || sandbox.DIALOGUE_PORTRAITS[page.speaker],page.id);
  }
  if (output) {
    fs.mkdirSync(output,{recursive:true});
    fs.writeFileSync(path.join(output,'assets.json'), JSON.stringify({...assets, characters:sandbox.CHARACTERS},null,2));
  }
  for (const vol of sandbox.NOVEL_VOLUMES) {
    // 仅校验已开放且已登记章节源的卷；后续卷解锁后会自动纳入。
    if (vol.status !== 'playable' || !vol.chaptersSource) continue;
    const nodes = script.filter(p => p.volumeId === vol.id);
    for (const chapter of vol.chaptersSource()) {
      assert(ids.has(chapter.id + ':0'),chapter.id);
      // 独立演出页仍校验资源和唯一ID，但不加入原文区间拼接。
      const pages = nodes.filter(p => p.chapterId === chapter.id && p.text && p.sourceSpan !== false);
      offsets[chapter.id] = nodes.filter(p => p.chapterId === chapter.id && sandbox.isVoiceProgressLine(p))
        .map(p => p.offset);
      const original = read('assets/story/' + chapter.id + '.txt');
      let offset = 0;
      for (const page of pages) {
        assert.equal(page.offset,offset,page.id);
        offset += page.text.length;
      }
      assert.equal(pages.map(p => p.text).join(''),original,chapter.id);
    }
    assert(nodes.at(-1)?.volumeEnd,vol.title);
    if (output) fs.writeFileSync(path.join(output,vol.id+'.json'),JSON.stringify({
      version:1, offsetUnit:'UTF-16', volume:vol, chapters:vol.chaptersSource(), nodes,
    },null,2));
    console.log(vol.id,vol.chaptersSource().length,nodes.length,nodes.filter(p=>p.speaker==='unassigned').length);
  }
  const indexFile = path.join(root, 'assets/voice/dialogue-offsets.json');
  if (writeVoiceIndex) fs.writeFileSync(indexFile, JSON.stringify(offsets) + '\n');
  else assert(JSON.stringify(offsets) === read('assets/voice/dialogue-offsets.json').trim(),
    '对白索引已过期，请运行 node tools/export-story.cjs --write-voice-index');
}
exportStory().catch(error => { console.error(error.message.slice(0,200)); process.exitCode = 1; });
