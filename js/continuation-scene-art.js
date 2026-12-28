// 同人场景状态最终校准层；对照锚点换景，保留既有高光CG。作者：wwj
(() => {
  const previous=window.expandedArtPage;
  window.expandedArtPage=p=>{
    previous?.(p);
    if(!/^6\.(1[7-9]|2[0-6])$/.test(p.chapterId)) return;
    if(p.contScene) {
      p.bg=p.contScene;
      p.location=BACKGROUNDS[p.bg]?.label.replace('同人续写 · ','')||p.location;
      p.reverb=BACKGROUNDS[p.bg]?.audio?.reverb||p.reverb;
      if(p.musicIntent==='scene') p.bgm=BACKGROUNDS[p.bg]?.audio?.bgm||p.bgm;
    }
    if(p.chapterId==='6.20' && p.prop==='modified1911') p.prop=null;
    if(p.chapterId==='6.25' && /燃烧之眼五芒星项链/.test(p.text||'')) p.prop='elderSign';
    if(p.chapterId==='6.26' && p.prop==='talisman') p.prop=null;
    if(p.contProp) {p.prop=p.contProp;p.cutaway=p.cinema=p.shot=null;}
    if(p.contCG) {p.cutaway=p.contCG;p.prop=p.cinema=p.shot=null;}
    if(p.chapterId==='6.26' && p.speaker==='nelson_pickman') p.inPerson=true;
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for(const p of pages) {
      if(!/^6\.(1[7-9]|2[0-6])$/.test(p.chapterId)) continue;
      const forms=window.continuationForms(p),sp=p.avatarSpeaker||p.speaker;
      if(p.contCast) p.actors=p.contCast.filter(id=>CHARACTERS[id]).map(id=>({id}));
      if(p.chapterId==='6.26' && p.contScene==='cont_expedition_departure' && p.speaker==='dyer') p.actors=[{id:'shao_yang'},{id:'dyer'}];
      if(p.chapterId==='6.26' && p.contScene==='cont_polar_cabin' && p.offset>=6445 && p.offset<6900) p.actors=[{id:'shao_yang'},{id:'grace'}];
      if(p.chapterId==='6.19' && p.feature!=='shantak') p.actors=p.actors.filter(a=>a.id!=='shantak');
      if(p.chapterId==='6.21' && p.offset>=5587) p.actors=p.actors.filter(a=>a.id!=='morris');
      if(p.cutaway||p.prop||p.cinema||p.remote||p.stageOnly) p.actors=[];
      p.actors.forEach((a,i)=>{
        a.form=forms[a.id]||a.form||'default';a.x=(i+.5)*2/p.actors.length-1;
        a.active=!p.speaker||a.id===sp;a.emotion=a.active?(p.emotion||'neutral'):'neutral';
      });
      if(forms[p.speaker]) p.speakerForm=forms[p.speaker];
      if(forms[sp]) p.avatarForm=forms[sp];
      p.shot=null;
    }
    return pages;
  };
})();
