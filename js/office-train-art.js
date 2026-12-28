// 第一卷普通办公室连续CG；第三卷列车沿途分层景片。作者：wwj
(() => {
  BACKGROUNDS.stewart_office={...BACKGROUNDS.stewart_office,
    src:'assets/bg/bg-stewart-office-marble.webp',label:'史都华办公室 · 电脑、文件与大理石地面'};
  BACKGROUNDS.stewart_office_after={...BACKGROUNDS.stewart_office,
    src:'assets/bg/bg-stewart-office-after.webp',label:'史都华办公室 · 测试后的地面浅坑'};
  for(const [key,file,label] of [
    ['stewartMelt','cg-1-stewart-office-melt','普通办公室 · 史都华解除拟态'],
    ['shoggothWave','cg-1-stewart-office-body','普通办公室 · 黑色原生质真身'],
    ['archive-surge','cg-1-stewart-office-charge','普通办公室 · 旧印启动前的黑潮'],
    ['ward','cg-1-stewart-office-ward','普通办公室 · 旧印光束迎向黑潮'],
  ]) storyIllustrations[key]={src:'assets/cg/'+file+'.webp',label};
  const scenery=[
    ['letse','bg-train-letse-exterior','勒塞 · 荒废机械堡垒'],
    ['surface','bg-train-surface-exterior','地面 · 蔚蓝天空'],
    ['yoth','bg-train-yoth-exterior','幽嘶 · 红穹顶与蟾蜍石像'],
  ];
  for(const [key,file,label] of scenery) {
    const exterior='train_exterior_'+key;
    BACKGROUNDS[exterior]={src:'assets/bg/'+file+'.webp',label:'列车窗外 · '+label,
      particle:null,audio:{bgm:'echoes_of_time',reverb:'outdoor'}};
    BACKGROUNDS['train_view_'+key]={...BACKGROUNDS[exterior],label:'昆扬列车 · '+label,
      interior:VEHICLE_INTERIORS.train.src,interiorTone:'day',exterior,
      audio:{bgm:'echoes_of_time',reverb:'vehicle'}};
  }
  BACKGROUNDS.train_wreck={...BACKGROUNDS.train_wreck,
    src:'assets/bg/bg-train-wreck-upright.webp',label:'坠落列车 · 正面朝上与窗外黑暗'};
  const one=STORY_CHAPTERS.find(c=>c.id==='1.4');
  one.cues.push(
    ['这一切发生得很快',{exact:true}],
    ['说时迟那时快，邵杨脑中灵光一闪',{exact:true,effect:null,sfx:null}],
    ['在那一瞬间，一束光芒爆发了出来',{exact:true,effect:'arcane',sfx:'chimes'}],
  );
  const three=STORY_CHAPTERS_VOL3.find(c=>c.id==='3.3');
  three.cues.push(
    ['包厢内有一扇窗户可以看到外面的景色',{cast:[]}],
    ['列车首先短暂地停在了勒塞',{exact:true,bg:'train_view_letse',location:'昆扬列车 · 勒塞机械堡垒',transition:true}],
    ['接着，列车向上攀爬',{exact:true,bg:'train_view_surface',location:'昆扬列车 · 地面蓝天',transition:true}],
    ['而穿过一个山洞后',{exact:true,bg:'train_view_yoth',location:'昆扬列车 · 幽嘶红光世界',transition:true}],
    ['（啧，该说一点都不意外吗？）',{bg:'train_wreck',location:'坠落列车 · 窗外漆黑',cast:['shao_yang']}],
  );
  const previous=window.expandedArtPage;
  window.expandedArtPage=p=>{
    previous?.(p);const n=p.offset;
    if(p.chapterId==='1.4' && n>=3062) p.bg='stewart_office_after';
    if(p.chapterId==='1.4' && n>=2428 && n<3634) {
      p.prop=p.cutaway=p.cinema=p.shot=null;
      if(n<2649) p.cutaway='stewartMelt';
      else if(n<3062) p.cutaway='shoggothWave';
      else if(n<3402) p.cutaway='archive-surge';
      else if(n<3505) p.prop='elderSign';
      else p.cutaway='ward';
    }
    if(p.chapterId==='3.3' && n>=6301) {
      p.bg='train_wreck';p.location='坠落列车 · 窗外漆黑';
    }
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for(const p of pages) {
      if(p.chapterId==='1.4' && p.offset>=2428 && p.offset<3634 ||
        p.chapterId==='3.3' && p.offset>=5699 && p.offset<6301) {
        p.actors=[];p.shot=null;
      }
    }
    return pages;
  };
  const volume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>/stewart-office/.test(src||'')?'第一卷':
    /train-(letse|surface|yoth)-exterior|train-wreck-upright/.test(src||'')?'第三卷':volume?.(key,src,label);
})();
