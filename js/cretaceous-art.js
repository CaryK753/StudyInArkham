// 精神交换改变在场的身体，保留原对白的角色 ID、署名与语音索引。
(() => {
  for (const [key,label] of Object.entries({
    sand_ruins:'纳克特 · 风沙中的遗迹', fern_path:'冈瓦纳 · 林间',
    sun_bridge:'飞船 · 舷窗', salem_woods:'塞勒姆 · 夜林',
    ruby_office:'密大 · 通讯处', ruby_study:'纳克特 · 私室',
    gondwana_bridge:'冈瓦纳 · 飞船控制台', gondwana_dusk:'冈瓦纳 · 风暴之后',
    drone_path:'草甸山 · 林间小径', forest_altar:'草甸山 · 林中空地',
    salem_estate:'塞勒姆 · 马瑟庄园', silver_sea:'梦境 · 银黑之海',
  })) BACKGROUNDS[key]={label,particle:'none',src:'assets/bg/'+key.replace('_','-')+'.webp'};
  for (const [key,label] of Object.entries({
    ruby_contact:'时间通讯器 · 投影', ruby_door:'通讯处 · 门边的身影',
    dusty_study:'亿年之后 · 重访', june_sky:'六月 · 流星的轨迹',
  })) storyIllustrations[key]={label,src:'assets/cg/'+key.replace('_','-')+'.webp'};

  BACKGROUNDS.sensory_void={label:'感官剥离',particle:'none',src:'assets/bg/sensory-void.svg'};

  const form=window.expandedArtForm;
  window.expandedArtForm=(id,key,n)=>{
    if(key==='4.7' && n>=3692 && id==='yith_1096') return 'injured';
    if(['4.11','4.12','4.14','4.15','4.17','4.18'].includes(key)){
      if(id==='charlie') return 'default';
      if(id==='grace') return 'unarmed';
      if(id==='shao_yang' && (key==='4.11'||key==='4.14')) return 'default';
    }
    return form?.(id,key,n);
  };

  const prior=window.expandedArtPage;
  window.expandedArtPage=p=>{
    prior?.(p);
    const n=p.offset;
    const scene=(key,label)=>{p.bg=key;p.location=label||BACKGROUNDS[key].label;};
    const contact=close=>{
      scene('ruby_office');
      if(p.speaker==='yith_1219'){
        p.remote=true;
        delete p.phoneCall;
      }
      if(close) p.cutaway='ruby_contact';
    };
    switch(p.chapterId){
      case '4.5':
        if(n<371){
          scene('pnakotus_citadel','纳克特 · 黄昏');
          p.cutaway='pnakotusSunset';
        }
        if(n>=3302) scene('ruby_study');
        if(n>=5357){
          p.location='纳克特 · 亿年之后';
          delete p.phoneCall;
          delete p.remote;
          p.cutaway='dusty_study';
        }
        break;
      case '4.interlude51':
        scene(n>=6351?'exchange_ruby':n>=5066?'yith_library_interior':'ruby_study');
        break;
      case '4.6':
        if(n>=1816 && n<2213 || n>=4107) scene('fern_path');
        if(n>=2213 && n<4107) scene('gondwana_lake');
        break;
      case '4.7':
        if(n>=3552) scene('cretaceous_storm');
        break;
      case '4.8':
        if(n<4548) scene(n>=3720?'gondwana_dusk':n>=2060&&n<2480?'gondwana_bridge':'cretaceous_storm');
        break;
      case '4.9':
        if(n===648) p.cutaway='pterosaurFlight';
        break;
      case '4.11':
        if(n>=4974) contact(n>=5212);
        else scene('library','3月7日 · 密大自习室');
        break;
      case '4.12':
        if(n>=7285) scene('ruby_study');
        else if(n>=3032) contact(n>=3175&&n<3371 || n>=6919&&n<7027);
        break;
      case '4.13':
        if(n>=257 && n<688) scene('sun_bridge','前往古老者之城');
        if(n>=2385 && n<3403 || n>=3935 && n<4809 || n>=4891 && n<5172) p.cutaway='elderNegotiation';
        if(n>=5172) scene(n>=5345?'yith_exchange':'ruby_study');
        break;
      case '4.14':
        scene('library','交换前 · 密大自习室');
        break;
      case '4.15':
        if(n<2731) contact(n<131 || n>=2500);
        if(n>=3657 && n<3758) scene('dorm');
        break;
      case '4.16':
        if(n>=1481 && n<2050 || n>=6380) scene('salem_woods');
        if(n>=2050 && n<2131) scene('salem_dungeon');
        break;
      case '4.17':
        if(n>=1273 && n<2688) scene(n>=2183&&n<2350?'pnakotus_siege':'silver_sea');
        if(n>=5257) scene('dorm','密大宿舍 · 自制通讯器');
        if(n>=5368){
          p.cutaway='ruby_contact';
          if(p.speaker) p.remote=true;
        }
        break;
      case '4.18':
        if(n>=5208) scene('ruby_office');
        if(n>=6007) p.cutaway='ruby_door';
        break;
      case '4.19':
        scene('ruby_office');
        if(n<130) p.cutaway='ruby_door';
        break;
      case '4.21':
        if(n>=4068) scene(n<5500?'drone_path':'forest_altar');
        break;
      case '4.22':
        if(n>=4117) scene('forest_altar');
        break;
      case '4.23':
        if(n<1810) scene('salem_woods');
        else if(n<3726) scene('salem_estate');
        else if(n<4710) scene('salem_cellar');
        break;
      case '4.24':
        if(n>=4170) scene('forest_altar');
        break;
      case '4.25':
        if(n>=1006 && n<5312) scene('forest_altar');
        break;
      case '4.26':
        if(n<308) scene('yith_medical_ruined');
        if(n>=2188 && n<4213){
          scene('pnakotus_siege','纳克特 · 战况');
          if(p.speaker==='yith_admin') p.remote=true;
        }
        if(n>=4213 && n<5399) scene('sensory_void');
        break;
      case '4.27':
        if(n===133){
          delete p.cutaway;
          scene('polyp_ruins','地下 · 玄武岩裂隙');
        }
        if(n>=349 && n<1058) scene('pnakotus_siege');
        if(n>=1058 && n<2654) scene('sand_ruins');
        if(n===2017) scene('fern_path','林间 · 漫长岁月');
        break;
      case '4.28':
        if(n>=6723 && n<6767) scene('yith_chamber','记忆残片 · 裁决');
        if(n>=6767) p.cutaway=n>=6905?'june_sky':'cocoonReturn';
        break;
    }
  };
})();
