// 同人场景状态最终校准层（第六版 V6）；对照锚点换景，保留匹配高光CG。作者：wwj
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
    if(p.chapterId==='6.25' && /五芒星挂坠翻了个身/.test(p.text||'')) p.prop='elderSign';
    if(p.chapterId==='6.26' && p.prop==='talisman') p.prop=null;
    if(p.contProp) {p.prop=p.contProp;p.cutaway=p.cinema=p.shot=null;}
    if(p.contCG) {p.cutaway=p.contCG;p.prop=p.cinema=p.shot=null;}
    if(p.chapterId==='6.26' && p.speaker==='nelson_pickman') p.remote=true;
    if(p.chapterId==='6.26' && p.speaker==='dyer' && p.offset===2196) p.remote=true;
    if(p.chapterId==='6.26' && p.speaker==='gu_xuanhan') p.remote=true;
    if(p.chapterId==='6.21' && p.speaker==='nelson_pickman') p.remote=true;
    if(p.chapterId==='6.22' && p.speaker==='nelson_pickman') p.remote=true;
    if(p.chapterId==='6.22' && p.speaker==='shao_yang') p.remote=true;
    if(p.chapterId==='6.22' && p.speaker==='remote') p.remote=true;
    if(p.chapterId==='6.22' && p.speaker==='xiaowei') p.remote=true;
    if(p.chapterId==='6.23' && p.speaker==='xiaowei') p.remote=true;
    if(p.chapterId==='6.24' && p.speaker==='ellie' && p.offset<7062) p.remote=true;
    if(p.chapterId==='6.25' && p.speaker==='girl' && p.offset>=3700 && p.offset<4128) p.remote=true;
    if(p.chapterId==='6.20' && p.speaker==='pickman_dispatch') p.remote=true;
    if(p.chapterId==='6.20' && p.speaker==='beth') p.remote=true;
    if(p.chapterId==='6.20' && p.speaker==='staff') p.remote=true;
    if(p.chapterId==='6.20' && p.speaker==='clerk' && p.offset>=8000) p.remote=true;
    if(p.chapterId==='6.21' && ['pine_corridor_breached','pine_corridor_burnt'].includes(p.bg)) p.reverb='hall';
    if(p.chapterId==='6.23' && p.bg==='empty_steel_cell') p.reverb='room';
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for(const p of pages) {
      if(!/^6\.(1[7-9]|2[0-6])$/.test(p.chapterId)) continue;
      const forms=window.continuationForms(p),sp=p.avatarSpeaker||p.speaker;
      if(p.contCast) p.actors=p.contCast.filter(id=>CHARACTERS[id]).map(id=>({id}));
      if(p.chapterId==='6.26' && p.contScene==='cont_polar_cabin' && p.offset>=12596 && p.offset<12750) p.actors=[{id:'shao_yang'},{id:'charlie'}];
      if(p.chapterId==='6.19' && p.feature==='shantak' && !p.cutaway && !p.prop && !p.cinema) p.actors=[{id:'shantak'}];
      else if(p.chapterId==='6.19' && p.feature!=='shantak') p.actors=p.actors.filter(a=>a.id!=='shantak');
      if(p.remote && p.speaker) p.actors=p.actors.filter(a=>a.id!==sp && a.id!==p.speaker);
      if(p.cutaway||p.prop||p.cinema||p.stageOnly||['station_clipping','last_window'].includes(p.bg)) p.actors=[];
      p.actors.forEach((a,i)=>{
        a.form=forms[a.id]||a.form||'default';a.x=(i+.5)*2/p.actors.length-1;
        a.active=!p.speaker||(!p.remote && a.id===sp);a.emotion=a.active?(p.emotion||'neutral'):'neutral';
      });
      if(forms[p.speaker]) p.speakerForm=forms[p.speaker];
      if(forms[sp]) p.avatarForm=forms[sp];
      p.shot=null;
    }
    return pages;
  };
})();
