// 第六卷原著配角与线索：独立身份，避免借用其他人物头像。
(() => {
  const add=(id,name,file,color,scale,build,bio)=>{
    const sprite='assets/sprites/'+file+'.webp';
    const face={eyes:.070,mouth:.106},avatar={x:.50,span:.30};
    const form={sprite,label:'第六卷 · '+name,face,avatar};
    CHARACTERS[id]={id,name,title:name,color,sprite,scale,build,offsetY:.02,face,avatar,
      forms:{default:form},artVolume:'第六卷',tag:'原著配角',bio,
      live2d:{breathSpeed:1.1,breathAmp:.0015,trackStrength:3},voice:{providerVoiceId:''}};
    DIALOGUE_PORTRAITS[id]={name,color,src:sprite};
  };
  add('chaosium_agent','混沌元素调查员','chaosium-field-investigator','#74828c',1.34,.96,
    '幕间向密大学生及戴尔教授问询邵杨行踪的混沌元素调查员。年龄、族裔、五官与西装卷宗为改编设计。');
  add('dorm_guard','宿管大爷','beihuang-dorm-keeper','#7d8790',1.10,1.10,
    '北荒某大学宿舍的老年门卫，识破李华冒充学生。短壮体型、灰发、蓝色工作夹克为改编设计。');
  CHARACTERS.chaosium_agent.offsetY=.30;
  CHARACTERS.dorm_guard.offsetY=.18;
  BACKGROUNDS.chicago_car_window={src:'assets/bg/bg-chicago-car-side-window.webp',label:'芝加哥律所外 · 停车侧窗',particle:null,interior:'assets/bg/interior-chicago-side-window-alpha.webp',interiorTone:'day',interiorForeground:true,audio:{bgm:'noir_investigation',reverb:'vehicle'}};
  const visualShow=StoryVisuals.prototype.show;
  StoryVisuals.prototype.show=function(node={}) {
    const result=visualShow.call(this,node);
    document.getElementById('vehicle-interior').style.zIndex=BACKGROUNDS[node.bg]?.interiorForeground?'5':'2';
    return result;
  };
  const owners=window.volumeSpeakers['6.interlude104'];
  for(const [offset,id] of owners) {
    if(id==='clerk') owners.set(offset,'chaosium_agent');
    if(id==='mazurewicz') owners.set(offset,'dorm_guard');
  }
  storyProps.aspinwallSeal={src:'assets/props/prop-aspinwall-key-seal.webp',label:'阿斯平沃尔家族 · 钥匙印章'};
  storyProps.schoolSignNotebook={src:'assets/props/prop-school-oldsign-notebook.webp',label:'高中笔记本 · 燃烧眼睛与歪斜五角星'};
  storyIllustrations.nightgauntRing={src:'assets/cg/cg-6-nightgaunt-encirclement.webp',label:'夜魇 · 沉默的空中包围'};
  const six=id=>STORY_CHAPTERS_VOL6.find(c=>c.id===id);
  for(const [id,anchors] of Object.entries({
    '6.8':['一个歪歪扭扭的五角星，中间是个燃烧的眼睛。'],
    '6.9':['邵杨也同样迷惑不解，此时夜魇越来越多'],
    '6.interlude104':['“这个是…阿斯平沃尔家族的钥匙印章？”'],
  })) for(const anchor of anchors) six(id).cues.push([anchor,{}]);
  const previous=window.expandedArtPage;
  window.expandedArtPage=p=>{
    previous?.(p);
    const show=(field,key)=>{p.prop=p.cutaway=p.cinema=null;p[field]=key;p.shot=null;};
    if(p.chapterId==='6.8' && p.text.includes('一个歪歪扭扭的五角星，中间是个燃烧的眼睛。')) show('prop','schoolSignNotebook');
    if(p.chapterId==='6.9' && p.text.includes('邵杨也同样迷惑不解，此时夜魇越来越多')) show('cutaway','nightgauntRing');
    if(p.chapterId==='6.interlude104' && p.offset>=5628 && p.offset<5938) {p.bg='chicago_car_window';p.location='律所外 · 降下的车窗';}
    if(p.chapterId==='6.interlude104' && p.text.includes('“这个是…阿斯平沃尔家族的钥匙印章？”')) show('prop','aspinwallSeal');
  };
  const block=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    block?.(pages);
    for(const p of pages) {
      if(p.prop==='aspinwallSeal' || p.prop==='schoolSignNotebook' || p.cutaway==='nightgauntRing') {p.actors=[];p.shot=null;continue;}
      if(p.chapterId!=='6.interlude104') continue;
      if(['chaosium_agent','dorm_guard'].includes(p.speaker)) {
        p.speakerLabel=CHARACTERS[p.speaker].name;p.avatarSpeaker=p.speaker;p.avatarForm='default';
      }
      if(p.remote || p.prop || p.cutaway || p.cinema || p.stageOnly) continue;
      const n=p.offset;
      let cast=null;
      if(n>=5628 && n<5938) cast=['chaosium_agent'];
      if(n>=5938 && n<7985) cast=['dyer','chaosium_agent'];
      if(n>=7985 && n<8178) cast=['li_hua','dorm_guard'];
      if(!cast) continue;
      p.actors=cast.map((id,i)=>({id,form:(p.chapterId==='6.interlude104' && id==='li_hua')?'worn':'default',x:(i+.5)*2/cast.length-1,active:!p.speaker||id===(p.avatarSpeaker||p.speaker),emotion:'neutral'}));
      p.shot=null;
    }
    return pages;
  };
  const volume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>/chaosium-field-investigator|beihuang-dorm-keeper|aspinwall-key-seal|school-oldsign-notebook|nightgaunt-encirclement|chicago-car-side-window|interior-chicago-side-window/.test(src||'')?'第六卷':volume?.(key,src,label);
})();
