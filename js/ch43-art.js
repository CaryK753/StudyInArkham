// 4.3：简森的眼神传视；回忆中的人不与医院现场立绘混站。
(() => {
  const add=(id,file,label)=>storyIllustrations[id]={src:'assets/cg/'+file+'.webp',label};
  add('jensenWindow','cg-4-jensen-window','圣玛丽 · 玻璃窗上的目光');
  add('jensenCultTrio','cg-4-jensen-cult-trio','简森传视 · 女巫、人面鼠与黑色之人');
  add('pickmanPurple','cg-4-pickman-hotel-purple','皮克曼街东197号 · 顶层紫光');
  add('hotelHypergeometry','cg-4-hotel-hypergeometry','普通标间 · 天花板的超维夹角');
  add('jensenAtticOberon','cg-4-jensen-attic-oberon','七年前 · 摘下面罩的奥伯伦');
  add('vicenaPurpleEyes','cg-4-vicena-purple-eyes','紫雾中的维茜娜 · 蛇人真身');
  storyProps.witchBowl={src:'assets/props/prop-witch-ritual-bowl.webp',label:'阁楼祭祀碗 · 碗口干涸的痕迹'};
  storyProps.witchDagger={src:'assets/props/prop-witch-ritual-dagger.webp',label:'阁楼祭祀匕首 · 冷光中的钢刃'};
  BACKGROUNDS.st_mary_window={src:'assets/bg/bg-st-mary-window.webp',label:'圣玛丽 · 初春僻静的病房窗外',particle:'dust',audio:{bgm:'noir_investigation',reverb:'outdoor'}};
  BACKGROUNDS.witch_attic={src:'assets/bg/bg-witch-attic.webp',label:'七年前 · 木质夹层与三角深坑',particle:'dust',audio:{bgm:'tense_horror',reverb:'room'}};
  for(const [bg,id,label] of [['pickman_hotel_memory','pickmanPurple','七年前 · 皮克曼旅馆'],['hotel_room_memory','hotelHypergeometry','七年前 · 旅馆标间']]) {
    BACKGROUNDS[bg]={src:storyIllustrations[id].src,label,particle:'dust',audio:{bgm:'tense_horror',reverb:bg==='pickman_hotel_memory'?'outdoor':'room'}};
  }
  const ch=STORY_CHAPTERS_VOL4.find(c=>c.id==='4.3');
  for(const anchor of ['接着他稍微仰起头','昆扬交流术是通过眼神传递画面','视角切换，邵杨看见了一幢华丽的旅馆','打开门后，出现在视野里的是一间普通的旅馆标间','画面突然一黑，再次切换之后','在他眼前站着一个披着斗篷的人','邵杨看到“自己”急匆匆地感到一个人','下一刻，邵杨看见“自己”的手里握着一把匕首']) ch.cues.push([anchor,{}]);
  const previous=window.expandedArtPage;
  window.expandedArtPage=p=>{
    previous?.(p);
    if(p.chapterId!=='4.3') return;
    const n=p.offset,t=p.text;
    const show=(field,id)=>{p.prop=p.cutaway=p.cinema=null;p[field]=id;p.shot=null;};
    if(n>=1098 && n<5582) {
      p.actors=[];p.shot=null;
      if(p.speaker==='jensen') p.remote=true;
      if(n<1312 || n>=5553) {p.bg='st_mary_window';p.location='圣玛丽 · 病房窗外';}
      else if(n<2815) {p.bg='salem_1692';p.location='简森的传视 · 教团往事';}
      else if(n<3243) {p.bg='pickman_hotel_memory';p.location='七年前 · 皮克曼街东197号';}
      else if(n<3558) {p.bg='hotel_room_memory';p.location='七年前 · 顶层标间';}
      else {p.bg='witch_attic';p.location='七年前 · 木质夹层阁楼';}
    }
    if(t.includes('接着他稍微仰起头')) show('cutaway','jensenWindow');
    if(t.includes('昆扬交流术是通过眼神传递画面')) show('cutaway','jensenCultTrio');
    if(t.includes('视角切换，邵杨看见了一幢华丽的旅馆')) show('cutaway','pickmanPurple');
    if(t.includes('打开门后，出现在视野里的是一间普通的旅馆标间')) show('cutaway','hotelHypergeometry');
    if(t.includes('画面突然一黑，再次切换之后')) show('prop','witchBowl');
    if(t.includes('下一刻，邵杨看见“自己”的手里握着一把匕首')) show('prop','witchDagger');
    if(t.includes('在他眼前站着一个披着斗篷的人')) show('cutaway','jensenAtticOberon');
    if(t.includes('邵杨看到“自己”急匆匆地感到一个人')) show('cutaway','vicenaPurpleEyes');
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for(const p of pages) if(p.chapterId==='4.3' && p.offset>=1109 && p.offset<5582) {p.actors=[];p.shot=null;}
    return pages;
  };
  const volume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>/jensen-window|st-mary-window|jensen-cult-trio|pickman-hotel-purple|hotel-hypergeometry|jensen-attic-oberon|vicena-purple-eyes|witch-ritual|witch-attic/.test(src||'')?'第四卷':volume?.(key,src,label);
})();
