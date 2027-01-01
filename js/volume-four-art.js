// 单页插图在原文动作位置出现，后页由原有场景队列接续。
Object.assign(storyIllustrations,{
  fireGate:{src:'assets/cg/cg-4-fire-gate.webp',label:'草甸山 · 活火焰与时空门'},
  playfulTide:{src:'assets/cg/cg-4-playful-tide.webp',label:'风的游戏 · 海岸'},
  brokenPromise:{src:'assets/cg/cg-4-broken-promise.webp',label:'林中 · 未能履行的约定'},
  sealRebound:{src:'assets/cg/cg-4-seal-rebound.webp',label:'草甸山 · 赤印反噬'},
  gunBurst:{src:'assets/cg/cg-4-gun-burst.webp',label:'草甸山 · 空枪自爆'},
  pnakotusSunset:{src:'assets/cg/cg-4-pnakotus-sunset.webp',label:'纳克特 · 白垩纪落日'},
  prophecyPainting:{src:'assets/cg/cg-4-prophecy-painting.webp',label:'预言画 · 溪谷祭祀'},
  danToxicDust:{src:'assets/cg/cg-4-dan-toxic-dust.webp',label:'展览馆 · 蓝绿结晶'},
  australianRuins:{src:'assets/cg/cg-4-1935-ruins.webp',label:'澳大利亚 · 1935'},
  polypAmbush:{src:'assets/cg/cg-4-polyp-ambush.webp',label:'冈瓦纳湖畔 · 电击炮'},
  salemEscape:{src:'assets/cg/cg-4-salem-trial.webp',label:'塞勒姆 · 林间脱险'},
  cangshanPromise:{src:'assets/cg/cg-4-cangshan-promise.webp',label:'苍山 · 约定'},
});
function volumeFourArt(page) {
  if(page.chapterId==='4.16' && page.speaker==='keziah') {
    page.speaker='kasha';
    page.speakerLabel='卡莎';
  }
  const key=page.chapterId+':'+page.offset;
  const inserts={
    '4.27:2017':['cutaway','playfulTide'],
    '4.25:3214':['cutaway','brokenPromise'],
    '4.24:7122':['cutaway','sealRebound'],
    '4.24:6951':['cutaway','gunBurst'],
    '4.2:4451':['cutaway','prophecyPainting'],
    '4.4:2264':['cutaway','pnakotusSunset'],
    '4.8:321':['cutaway','polypAmbush'],
    '4.21:3529':['prop','silverBell'],
    '4.21:6022':['prop','silverBell'],
    '4.23:6820':['cutaway','danToxicDust'],
    '4.27:2654':['cutaway','australianRuins'],
    '4.23:496':['cutaway','salemEscape'],
    '4.28:5619':['cutaway','cangshanPromise'],
  };
  const insert=page.chapterId==='4.21' && page.text?.includes('蓝白色的光团')
    ? ['cutaway','fireGate'] : inserts[key];
  if(insert){
    page.prop=page.cutaway=page.cinema=null;
    page[insert[0]]=insert[1];
  }
  if(page.chapterId==='4.27' && page.offset<2654) {
    page.bg='pnakotus_citadel';
    page.location='白垩纪 · 纳克特';
  }
  if(page.chapterId==='4.27' && page.offset===133) {
    // assets/bg/bg-polyp-ruins.webp 属纯场景背景而非 CG，直接切背景避免重复登记
    page.bg='polyp_ruins';
    page.location='白垩纪 · 地下玄武岩裂隙';
  }
  // 4.1 出租车提及凯夏·梅森白石集会时的轻微预感
  if(page.chapterId==='4.1' && page.offset===457) {
    page.sfx='whisper_void';
    page.effect='omen';
  }
  // 4.1 溪谷白石幻觉：配额恢复前先以既有白石背景 meadow_hill + warp/mind_surge 过渡，待重绘专属 cg-4-white-stone-vision.webp
  if(page.chapterId==='4.1' && page.offset>=758 && page.offset<920) {
    page.bg='meadow_hill';
    page.location='幻觉 · 溪谷白石';
    page.effectSpan={ id:'v4_1_vision', effect:'warp' };
    page.actors=[];
    page.shot=null;
  }
  if(page.chapterId==='4.1' && page.offset>=920 && page.offset<1277) {
    page.effectSpan=null;
    if(page.offset>=940) { page.bg='road_town'; page.location='阿卡姆 · 巴士站'; }
    else { page.bg='road_spring'; page.location='草甸山旁 · 溪谷边'; }
  }
  // 4.1 与 4.3 简森均通过隔空心念交流（方括号），仅显示头像而非当场现身
  if((page.chapterId==='4.1' || page.chapterId==='4.3') && page.speaker==='jensen') {
    page.remote=true;
  }
  // 4.3 简森心念传视段：保持医院窗下/心念场景切换精准，并在 5582 提到查理时立刻切回宿舍
  if(page.chapterId==='4.3') {
    if(page.offset>=1109 && page.offset<1312) {
      page.bg='hospital';
      page.location='圣玛丽医院 · 病房窗下';
      page.effectSpan=null;
    } else if(page.offset>=1312 && page.offset<5553) {
      page.effectSpan=(page.offset>=3360 && page.offset<3558)
        ? { id:'v4_3_jensen_angle', effect:'warp' }
        : { id:'v4_3_jensen_vision', effect:'echo' };
      page.actors=[];
      page.shot=null;
      page.cutaway=null;
      if(page.offset>=3026 && page.offset<3243) page.prop='elderSign';
      else page.prop=null;
    } else if(page.offset>=5553 && page.offset<5582) {
      page.bg='hospital';
      page.location='圣玛丽医院 · 病房窗下';
      page.effectSpan=null;
      page.cutaway=null;
      page.prop=null;
    } else if(page.offset>=5582 && page.offset<6539) {
      page.bg='dorm';
      page.location='密大 · 男生宿舍';
      page.effectSpan=null;
      page.cutaway=null;
      page.prop=null;
    }
  }
  // 防止道具特写与单次 CG 长时间霸占舞台、遮挡角色立绘（仅保留动作节点前后短窗口）
  if(page.chapterId==='4.4' && page.cutaway==='yithConclave' && page.offset>620) page.cutaway=null;
  if(page.chapterId==='4.5' && page.prop==='pnakoticPage' && page.offset>900) page.prop=null;
  if(page.chapterId==='4.8' && page.prop==='stunGun' && page.offset>950) page.prop=null;
  if(page.chapterId==='4.8' && page.cutaway==='polypAmbush' && page.offset>950) page.cutaway=null;
  if(page.chapterId==='4.20' && page.prop==='modified1911' && page.offset>4850) page.prop=null;
  if(page.chapterId==='4.22' && page.prop==='elderSign' && page.offset>8950) page.prop=null;
  if(page.chapterId==='4.interlude58' && page.prop==='timeRecording' && page.offset>80) page.prop=null;
  if(page.chapterId==='4.bonus' && page.prop==='timeRecording' && page.offset>200) page.prop=null;
  // 第四卷远程通讯/通话场景统一规则：隐藏远方人物立绘，居中展示通讯设备道具，并在对话框显示远方人物头像
  const setRemote = (device) => {
    page.remote = true;
    page.phoneCall = device;
  };
  if (page.chapterId === '4.5' && ((page.speaker === 'tv_anchor' && page.offset >= 4350 && page.offset < 4800) || (page.speaker === 'future_shao' && page.offset >= 4880 && page.offset < 5400))) {
    setRemote('yithTablet');
  }
  if (page.chapterId === '4.9' && page.speaker === 'yith_admin' && page.offset >= 3880 && page.offset < 4620) {
    setRemote('yithTablet');
  }
  if (page.chapterId === '4.11' && page.speaker === 'yith_1219' && page.offset >= 4974) {
    setRemote('yithTablet');
  }
  if (page.chapterId === '4.12' && page.speaker === 'yith_1219' && page.offset >= 3032 && page.offset < 7285) {
    setRemote('yithTablet');
  }
  if (page.chapterId === '4.15' && page.speaker === 'yith_1219' && page.offset < 2755) {
    setRemote('yithTablet');
  }
  if (page.chapterId === '4.18' && page.speaker === 'yith_admin' && page.offset >= 5208 && page.offset < 5900) {
    setRemote('yithTablet');
  }
  if (page.chapterId === '4.18' && page.speaker === 'yith_shao' && page.offset >= 5900 && page.offset < 5960) {
    setRemote('phoneCall');
  }
  if(page.chapterId==='4.interlude51') {
    const off=page.offset;
    const raw=(page.text||'').trim();
    if(off<2920){
      const sender=/^T[：:]/.test(raw)?'T':/^R[：:]/.test(raw)?'R':null;
      let status='ok';
      let channel=off<320?'通信中 · 1219 与邵杨':'重连完成 · 同步记录';
      if((off>=260 && off<270) || raw.includes('ERROR！')){status='error';channel='禁制截断 · 信号中断';}
      else if((off>=270 && off<320) || raw.includes('重新连接中')){status='reconnecting';channel='回波重寻中';}
      page.transmission={mode:'yith',status,channel,sender,kicker:'纳克特 · 跨时铜版纪事',meta:off<320?'三月十三日 · 抄录':'同步誊录'};
    }else if(off<5066){
      page.transmission={mode:'diary',status:'ok',channel:'邵杨 · 纳克特手记',sender:null,kicker:'私人手札 · 阅后销毁',meta:'白垩纪 · 第三个月'};
    }else if(off<6351){
      page.transmission={mode:'paper',status:'ok',channel:'《试论伊斯视角下的精神观念》',sender:null,kicker:'纳克特馆藏 · 残卷',meta:'作者编号：（已划去）9（已划去）'};
    }else{
      page.transmission={mode:'monologue',status:'ok',channel:'禁闭室 · 编号 1925',sender:null,kicker:'幽禁独白 · 旧档',meta:'伊斯罪人录'};
    }
  }
  if(page.chapterId==='4.interlude58') {
    const off=page.offset;
    const raw=(page.text||'').trim();
    const romanMap={'01':'一','02':'二','03':'三','04':'四','05':'五','06':'六','07':'七','17':'十七'};
    let num='01';
    if(off>=4639) num='17';
    else if(off>=3710) num='07';
    else if(off>=3677) num='06';
    else if(off>=3283) num='05';
    else if(off>=3260) num='04';
    else if(off>=1898) num='03';
    else if(off>=1569) num='02';
    const track=`第${romanMap[num]}卷`;
    const corrupted=(off>=4629 && off<4639) || off>=4758 || raw.includes('文件损坏') || raw.includes('录音损坏');
    page.transmission={
      mode:'tape',
      status:corrupted?'corrupted':'playing',
      channel:corrupted?'档案残缺 · 音轨受损':`正在誊录 · ${track}`,
      track,
      kicker:'密大馆藏 · 简森·德雷克口述档案',
      meta:corrupted?'缺损印记':'旧式磁带誊抄本',
    };
  }
}

// 其他大卷间章的复古纸本/卷宗/剪报演出样式（与各自时代与剧情调性契合，保留顶部常驻 HUD）。
function volumeInterludeStyle(page) {
  if (page.chapterId === '2.interlude') {
    page.transmission = {
      mode: 'letter',
      status: 'ok',
      channel: '私人信札 · 整理归档',
      kicker: '丹·道格拉斯 · 往来日记',
      meta: '安·雅布提供',
    };
    return;
  }
  if (page.chapterId === '3.interlude40') {
    const off = page.offset;
    if (off < 1010) {
      page.transmission = {
        mode: 'letter',
        status: 'ok',
        channel: '往来函件摘录',
        kicker: '闫良 · 回收信件',
        meta: '江海存档',
      };
    } else {
      page.transmission = {
        mode: 'dossier',
        status: 'ok',
        channel: '专案卷宗 · 1230',
        kicker: '江海市警局 · 归档笔录',
        meta: '寒假案卷',
      };
    }
    return;
  }
  if (page.chapterId === '5.interlude86') {
    const off = page.offset;
    if (off < 154) {
      page.transmission = {
        mode: 'newsprint',
        status: 'ok',
        channel: '地方简讯',
        kicker: '苍洲日报 · 剪报',
        meta: '七月五日',
      };
    } else if (off < 831) {
      page.transmission = {
        mode: 'newsprint',
        status: 'ok',
        channel: '午间快报',
        kicker: '江海新闻 · 剪报',
        meta: '七月十二日',
      };
    } else if (off < 1886) {
      page.transmission = {
        mode: 'newsprint',
        status: 'ok',
        channel: '人物专访',
        kicker: '江海商刊 · 剪报',
        meta: '物种集团',
      };
    } else {
      page.transmission = {
        mode: 'diary',
        status: 'ok',
        channel: '李华 · 私人日志',
        kicker: '调查手札 · 内部留存',
        meta: '盛夏记录',
      };
    }
  }
}
window.volumeFourArt=volumeFourArt;
window.volumeInterludeStyle=volumeInterludeStyle;
// 4.1 巴士站重逢：约书亚在场无台词，在 arrangeCast 之后补齐三人固定站位，防止人物缺失或跳位
(() => {
  const prevFinish = window.finishBlocking;
  if (typeof prevFinish !== 'function') return;
  window.finishBlocking = (pages) => prevFinish(pages).map((page) => {
    if (page.chapterId !== '4.1') return page;
    if (page.offset >= 982 && page.offset < 1222 && !page.cutaway && !page.prop) {
      const sp = page.speaker;
      const showShao = page.offset >= 1034;
      const ids = showShao ? ['shao_yang', 'joshua', 'annie'] : ['joshua', 'annie'];
      const xs = showShao ? [-0.62, 0.08, 0.62] : [-0.36, 0.36];
      page.actors = ids.map((id, i) => ({
        id,
        x: xs[i],
        emotion: sp === id ? (page.emotion || 'neutral') : 'neutral',
        form: window.storyForm ? window.storyForm(id, page) : 'default',
        active: sp ? sp === id : true,
      }));
    }
    return page;
  });
})();
