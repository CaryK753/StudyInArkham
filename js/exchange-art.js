// 第四卷开篇：只调整原有分页的舞台指令，保留剧情、语音 ID 与存档。
(() => {
  for (const [key,label] of Object.entries({
    night:'档案馆外 · 夜', sunset:'圣玛丽医院 · 黄昏', corner:'密大街角 · 日暮',
    basalt:'纳克特 · 玄武岩长廊', ruby:'纳克特 · 禁闭室门外',
    capsule:'密大 · 精神交换实验室', shower:'密大 · 宿舍淋浴间',
  })) BACKGROUNDS['exchange_'+key] = {label,particle:'none',src:'assets/bg/exchange-'+key+'.webp'};
  for (const [key,label] of Object.entries({
    reunion:'哈尔西广场 · 重逢', jensen:'门缝里的简森', usb:'邵杨的委托',
    cards:'留给交换生的卡片', awake:'第一次看见双钳', welcome:'格蕾伸出的手',
  })) storyIllustrations['exchange_'+key] = {label,src:'assets/cg/exchange-'+key+'.webp'};

  // “1219”的对白与邵杨身体里的独白共用人形，纳克特一侧仍用伊斯躯体。
  CHARACTERS.yith_1219.forms.human = CHARACTERS.shao_yang.forms.yith_shao;
  const form = window.expandedArtForm;
  window.expandedArtForm = (id,key,n) => {
    if (key==='4.4' && n>=2572) {
      if (id==='yith_1219') return 'human';
      if (id==='grace') return 'unarmed';
    }
    if (key==='4.3' && n>=5582) {
      if (id==='grace') return 'unarmed';
      if (id==='charlie'||id==='shao_yang') return 'default';
    }
    return form?.(id,key,n);
  };

  const prior = window.expandedArtPage;
  window.expandedArtPage = p => {
    prior?.(p);
    const n=p.offset;
    const scene=(bg,location)=>{p.bg=bg;p.location=location||BACKGROUNDS[bg].label;};
    const shot=key=>{p.cutaway='exchange_'+key;};
    switch(p.chapterId){
      case '4.1':
        if(n>=982 && n<1222) scene('arkham_bus_day','阿卡姆巴士站');
        if(n===1648 || n===1702) shot('reunion');
        if(n>=1503 && n<4098) p.location='哈尔西广场';
        if(n>=5881 && n<6193) shot('jensen');
        if(n>=6329 && n<6613) scene('exchange_sunset');
        if(n===6420){
          p.remote=true;p.prop='notice';p.speakerLabel='戴尔教授 · 简讯';
        }
        if(n>=6613 && n<6740) scene('archive','密大档案馆');
        if(n>=6740) scene('stewart_office','史都华办公室');
        break;
      case '4.2':
        if(n<115) scene('exchange_night');
        if(n>=4025) scene('exchange_corner');
        if(n>=4451 && n<4600) p.cutaway='prophecyPainting';
        break;
      case '4.3':
        if(n<794) scene('exchange_corner');
        if(n>=794 && n<1098) scene('exchange_sunset','前往圣玛丽医院');
        if(n>=2531 && n<2815) scene('road_town','七年前 · 皮克曼街');
        if(n>=5015 && n<5421) scene('hospital','简森的回忆 · 苏醒');
        if(n>=5421 && n<5553) scene('st_mary_window','圣玛丽医院 · 病房窗下');
        if(n>=5671 && n<5804){
          p.flashback={label:'查理的回忆 · 记忆加密'};
          scene('science_class','密大 · 记忆加密');
        }
        if(n===5804 || n===5865) shot('cards');
        if(n>=6094) scene('library','密大 · 自习室');
        if(n===6647) shot('usb');
        break;
      case '4.4':
        if(n>=124 && n<623) shot('awake');
        if(n>=124 && n<1631) p.location='纳克特 · 精神交换仪室';
        if(n>=1631 && n<1918) scene('exchange_basalt');
        if(n>=1918 && n<2116) scene('exchange_ruby');
        if(n===2116) scene('exchange_basalt');
        if(n>=2572 && n<3114) scene('exchange_capsule');
        if(n===2691 || n===2840 || n===3018) shot('welcome');
        if(n>=3114 && n<3729) scene('dorm','密大 · 男生宿舍');
        if((n>=3353 && n<3438) || n===3463) shot('cards');
        if(n>=3729){
          scene('exchange_shower');
          p.remote=Boolean(p.speaker);
        }
        break;
    }
  };
})();
