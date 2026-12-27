// 季节校准与“透明内饰 + 独立窗外景片”。原始合成图保留，事故场景不替换。
(() => {
  const bg=(key,file,label,particle='dust')=>{
    BACKGROUNDS[key]={src:'assets/bg/'+file+'.webp',label,particle};
  };
  bg('campus_spring','bg-campus-early-spring','密大 · 初春新芽');
  bg('campus_summer','bg-campus-early-summer','密大 · 初夏绿荫');
  bg('jianghai_station_summer','bg-jianghai-station-summer','江海火车站 · 盛夏');
  bg('road_spring','bg-road-spring','塞勒姆至阿卡姆 · 初春公路',null);
  bg('road_winter','bg-road-winter','皮克曼庄园方向 · 冬日公路',null);
  bg('road_night','bg-road-night','阿卡姆 · 夜间公路',null);
  bg('road_fields','bg-road-golden-fields','新英格兰 · 青金原野',null);
  bg('road_town','bg-road-town','阿卡姆 · 镇内街道',null);
  window.VEHICLE_INTERIORS={
    sedan:{src:'assets/bg/interior-sedan-alpha.webp',label:'汽车内饰 · 透明窗'},
    bus:{src:'assets/bg/interior-bus-alpha.webp',label:'班车内饰 · 透明窗'},
    rail:{src:'assets/bg/interior-rail-alpha.webp',label:'客运列车内饰 · 透明窗'},
    train:{src:'assets/bg/interior-train-alpha.webp',label:'昆扬列车内饰 · 透明窗'},
  };
  const composite=(key,frame,outside,label,night=false)=>{
    const exterior=BACKGROUNDS[outside];
    BACKGROUNDS[key]={...exterior,label,particle:null,interior:VEHICLE_INTERIORS[frame].src,
      interiorTone:night ? 'night' : 'day', exterior:outside,
      audio:{bgm:'ny_transit',reverb:'vehicle'}};
  };
  composite('bus_fields','bus','road_fields','前往阿卡姆 · 班车');
  composite('sedan_town','sedan','road_town','阿卡姆 · 汽车内');
  composite('sedan_quail','sedan','quail','鹌鹑乡 · 汽车内');
  composite('sedan_winter','sedan','road_winter','前往皮克曼庄园 · 冬日汽车内');
  composite('rail_fields','rail','road_fields','鹌鹑乡至阿卡姆 · 快车');
  composite('sedan_spring','sedan','road_spring','塞勒姆至阿卡姆 · 汽车内');
  composite('sedan_night','sedan','road_night','阿卡姆 · 夜间车内',true);
  composite('train_tsath','train','knyan_tsath','昆扬 · 地下列车包厢');
  // 共享汽车内饰也服务第五卷都市路线，窗外不能仍是新英格兰乡野。
  composite('sedan_jianghai','sedan','jianghai_summer','江海 · 车内');
  for (const [key,frame] of Object.entries(VEHICLE_INTERIORS)) {
    BACKGROUNDS['interior_'+key]={...frame,particle:null,artVolume:'通用分层素材'};
  }
  const chapter=(volume,id)=>volume.find(ch=>ch.id===id);
  const four=window.STORY_CHAPTERS_VOL4 || [];
  for (const ch of four) {
    for (const patch of [ch.stage,...ch.cues.map(([,p])=>p)]) {
      if (patch.bg === 'miskatonic_winter') patch.bg='campus_spring';
      if (patch.location) patch.location=patch.location.replace('冬日校园','初春校园');
    }
  }
  chapter(four,'4.1')?.cues.push(['顺着学院街继续向前',{
    bg:'campus_spring',location:'密大 · 初春校园',bgm:'mystery_campus',sfx:'birds'}]);
  const five=window.STORY_CHAPTERS_VOL5 || [];
  for (const ch of five) for (const [,patch] of ch.cues) {
    if (patch.bg==='jianghai_station') patch.bg='jianghai_station_summer';
  }
  const one=window.STORY_CHAPTERS || [];
  chapter(one,'1.2')?.cues.push(['很快，车子开动了',{
    bg:'bus_fields',stageOnly:false,cutaway:null,bgm:'ny_transit',
    location:'普罗维登斯至阿卡姆 · 班车',sfx:'engine'}]);

  const finish=window.finishBlocking;
  window.finishBlocking=pages=>finish(pages).map(page=>{
    if (page.chapterId?.startsWith('4.') && page.bg==='campus') page.bg='campus_spring';
    if (page.bg==='car') {
      const id=page.chapterId;
      if (id==='1.2') page.bg='bus_fields';
      else if (id==='4.2' || /夜/.test(page.location || '')) page.bg='sedan_night';
      else if (id==='4.1' || id==='4.16') page.bg='sedan_spring';
      else if (id==='2.9') { page.bg='rail_fields'; page.location='鹌鹑乡至阿卡姆 · 快车'; }
      else if (id==='2.7' || /鹌鹑/.test(page.location || '')) page.bg='sedan_quail';
      else if (id==='3.1') page.bg='sedan_winter';
      else if (id?.startsWith('5.')) page.bg='sedan_jianghai';
      else page.bg='sedan_town';
    } else if (page.bg==='lateCar') page.bg='sedan_night';
    else if (page.bg==='knyan_train') page.bg='train_tsath';
    const driver=/^1\.[345]$/.test(page.chapterId) || page.chapterId==='4.2' ? 'dyer'
      : ['2.2','2.3'].includes(page.chapterId) ? 'grace' : ['2.5','2.8'].includes(page.chapterId) ? 'charlie' : null;
    if (page.bg?.startsWith('sedan_') && page.actors?.length===2 && page.actors.some(a=>a.id===driver)) {
      for (const actor of page.actors) actor.x=actor.id===driver ? -.5 : .5;
    }
    if (page.bg==='rail_fields' && page.offset===1606) page.sfx='train';
    return page;
  });

  const background=StoryVisuals.prototype.background;
  StoryVisuals.prototype.background=async function(scene) {
    const src=await background.call(this,scene);
    if (scene.interior) {
      let image=this.assets.get(scene.interior);
      if (!image) {
        image=new Image(); image.src=scene.interior;
        this.assets.set(scene.interior,image);
      }
      try { await image.decode(); }
      catch { console.warn('车内框架载入失败：',scene.interior); return null; }
    }
    return src;
  };
  const show=StoryVisuals.prototype.show;
  StoryVisuals.prototype.show=function(node={}) {
    let front=document.getElementById('vehicle-interior');
    if (!front) {
      front=document.createElement('div'); front.id='vehicle-interior';
      front.setAttribute('aria-hidden','true'); this.root.append(front);
    }
    const scene=BACKGROUNDS[node.bg];
    this.root.classList.toggle('vehicle-scene',Boolean(scene?.interior));
    front.hidden=!scene?.interior;
    front.style.backgroundImage=scene?.interior ? `url("${scene.interior}")` : '';
    front.style.setProperty('--vehicle-light',scene?.interiorTone==='night' ? '.5' : '1');
    return show.call(this,node);
  };
  // 两层同置于一个16:9容器，使用完全相同的cover裁切，防止窄屏窗框错位。
  window.sceneBackgroundStyle=(scene,src)=>{
    if (!src) return '';
    if (!scene.interior) return `url("${src}")`;
    const tint=scene.interiorTone==='night' ? 'linear-gradient(#07122580,#07122580),' : '';
    return `${tint}url("${scene.interior}"),url("${src}")`;
  };
  const tag=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>{
    if (/interior-|bg-road-/.test(src || '')) return '通用分层素材';
    if (/bg-campus-early/.test(src || '')) return '第四卷';
    if (/bg-jianghai-station-summer/.test(src || '')) return '第五卷';
    return tag?.(key,src,label);
  };
})();
