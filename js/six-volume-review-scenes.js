// 原文不变；修复现场漏立绘，并补关键事件插图。作者：wwj
(() => {
  const chapters=[...STORY_CHAPTERS,...STORY_CHAPTERS_VOL2,...STORY_CHAPTERS_VOL3,...STORY_CHAPTERS_VOL4,...STORY_CHAPTERS_VOL5,...STORY_CHAPTERS_VOL6];
  const cues={
    '1.4':['办公桌，办公椅'],
    '1.10':['格蕾说着，突然踮起脚','“唉，女生啊…”'],
    '2.6':['邵杨缓缓地贴着墙根蹲了下去','查理看了格蕾的情况之后','离开病房后，邵杨脸上温和的表情一下子消失了'],
    '3.3':['宛如来到了另一个世界','和安交谈了一会儿','这节车厢里并没有什么异状','（让，他怎么会在这里？）'],
    '4.1':['画面中心是一大块细腻'],
    '5.3':['他笑着摸摸我的头发','接着他的神情严肃起来'],
    '5.8':['“但有次陪朋友去江海艺术馆','…我拿起水杯喝了一口','邵杨似乎有些动摇，我们吃饱喝足'],
    '6.4':['一双琥珀色色的眼睛。','邵杨心里没由头地突然一慌','“多少能做到一点了。”'],
  };
  for(const [key,anchors] of Object.entries(cues)) for(const anchor of anchors) chapters.find(c=>c.id===key).cues.push([anchor,{}]);
  const previous=window.expandedArtPage;
  window.expandedArtPage=p=>{
    previous?.(p);const key=p.chapterId,n=p.offset;
    const insert=(field,id)=>{p.cutaway=p.prop=p.cinema=p.shot=null;p[field]=id;};
    if(key==='1.4' && n>=1096) {p.bg='stewart_office';p.location='南部校区 · 史都华办公室';}
    if(key==='1.5' && n>=4627 && n<6363) {p.bg='hospital_consultation';p.location='圣玛丽 · 心理诊室';}
    if(key==='1.10' && n>=3176 && n<3248) insert('cutaway','graceHairRuffle');
    if(key==='2.6') {
      if(n>=220 && n<299) insert('cutaway','corridorRelief');
      if(n>=299 && n<2972) {p.bg='grace_ward_dawn';p.location='圣玛丽 · 黎明病房';}
      if(n>=2972 && n<4046) {p.bg='wardHall';p.location='圣玛丽 · 病房外走廊';p.reverb='hall';}
    }
    if(key==='3.3' && n<729) {p.bg='knyan_goyan_hills';p.location='昆扬 · 戈扬山脉';}
    if(key==='3.3' && n>=4596 && n<5699) {p.bg='knyan_private_room';p.location='昆扬列车 · 包厢与通道';}
    if(key==='3.3' && n>=5207 && n<5313) {p.bg='knyan_train_shrine';p.location='昆扬列车 · 神像车厢';insert('prop','tuluAgateIdol');}
    if(key==='4.1' && n>=819 && n<920) insert('cutaway','whiteStoneVision');
    if(key==='5.3' && n>=123 && n<147) insert('cutaway','shaoTangComfort');
    if(key==='5.8' && n<2909) {p.bg='jianghai_teahouse_day';p.location='江海 · 日间茶餐厅';}
    if(key==='5.8' && n>=1151 && n<1233) insert('prop','eyeTentacleSculpture');
    if(key==='6.4' && n>=579 && n<591) insert('cutaway','classroomMaskWindow');
    if(p.speaker) {
      const form=window.expandedArtForm(p.avatarSpeaker||p.speaker,key,n);
      if(form) {p.avatarForm=form;p.speakerForm=form;}
    }
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for(const p of pages) {
      const key=p.chapterId,n=p.offset;
      let cast=null;
      if(key==='1.4' && (n>=1165 && n<2633 || n>=3634)) cast=['shao_yang','dyer','stewart'];
      if(key==='1.5' && n>=4723 && n<6363) cast=['shao_yang','dyer','carter'];
      if(key==='1.5' && n>=6890 && n<7288) cast=['shao_yang','dyer','armitage'];
      if(key==='2.6' && n>=299 && n<2972) cast=['grace','shao_yang'];
      if(key==='4.3' && p.speaker==='oberon' && n>=3931 && n<5553) cast=['oberon'];
      if(p.cutaway || p.prop || p.cinema || p.remote || p.stageOnly) {
        if(cast || Object.keys(cues).includes(key)) {p.actors=[];p.shot=null;}
        continue;
      }
      if(cast) p.actors=cast.map(id=>({id}));
      if(!cast && !(key==='6.4' && n>=5493)) continue;
      p.actors.forEach((a,i)=>{
        a.form=window.expandedArtForm(a.id,key,n)||a.form||'default';
        a.x=(i+.5)*2/p.actors.length-1;
        a.active=!p.speaker||a.id===(p.avatarSpeaker||p.speaker);
        a.emotion=a.active?(p.emotion||'neutral'):'neutral';
      });
      p.shot=null;
    }
    return pages;
  };
})();
