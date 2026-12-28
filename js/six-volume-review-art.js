// 六卷原著美术复盘：资源登记与特定状态。作者：wwj
(() => {
  const bg=(key,file,label,bgm,reverb)=>BACKGROUNDS[key]={src:'assets/bg/'+file+'.webp',label,particle:null,audio:{bgm,reverb}};
  bg('stewart_office','bg-stewart-ordinary-office','史都华办公室 · 电脑与文件架','reading_room','room');
  bg('grace_ward_dawn','bg-grace-ward-dawn','圣玛丽 · 黎明病房','hospital_quiet','room');
  bg('jianghai_teahouse_day','bg-jianghai-teahouse-day','江海 · 盛夏日间茶餐厅','cafe_autumn','room');
  bg('knyan_train_shrine','bg-knyan-train-shrine','昆扬列车 · 图鲁神像车厢','mystery_campus','room');
  bg('knyan_goyan_hills','bg-knyan-goyan-hills','昆扬 · 蓝光穹顶下的戈扬山脉','threshold','outdoor');
  // 独立静态包厢不经过旧的“knyan_train → 城市窗外合成”映射。
  BACKGROUNDS.knyan_private_room={...BACKGROUNDS.knyan_train,label:'昆扬列车 · 静音包厢与通道'};
  for(const [key,file,label] of [
    ['graceHairRuffle','cg-1-grace-ruffles-hair','校园 · 格蕾踮脚揉乱头发'],
    ['corridorRelief','cg-2-corridor-relief','圣玛丽 · 听见平安后的脱力'],
    ['whiteStoneVision','cg-4-white-stone-vision','草甸山 · 溪谷白石幻视'],
    ['shaoTangComfort','cg-5-shao-tang-comfort','苍山村 · 河边夜谈'],
    ['classroomMaskWindow','cg-6-classroom-mask-window','旧教室 · 小窗后的琥珀色眼睛'],
  ]) storyIllustrations[key]={src:'assets/cg/'+file+'.webp',label};
  storyProps.tuluAgateIdol={src:'assets/props/prop-tulu-agate-idol.webp',label:'昆扬列车 · 图鲁金属与绿玛瑙神像'};
  storyProps.eyeTentacleSculpture={src:'assets/props/prop-eye-tentacle-sculpture.webp',label:'沈山作品 · 对塞埃格的袖珍模仿之作'};
  const form=(file,label,eyes,mouth,extra={})=>({sprite:'assets/sprites/'+file+'.webp',label,
    face:{eyes,mouth},avatar:{x:.5,span:.38},...extra});
  CHARACTERS.grace.forms.ward_rest=form('grace-ward-rest','黎明病床 · 靠枕休息',.19,.265,{scale:.78,offsetY:.03});
  CHARACTERS.oberon.forms.attic_memory=form('oberon-attic-memory','七年前阁楼 · 颈部黑纹',.085,.14);
  CHARACTERS.shao_yang.forms.ritual_robe=form('shao-ritual-robe','记忆回返 · 合身黑袍',.145,.21);
  const previous=window.expandedArtForm;
  window.expandedArtForm=(id,key,n)=>{
    if(id==='grace' && key==='2.6' && n>=299 && n<2972) return 'ward_rest';
    if(id==='oberon' && key==='4.3' && n>=3931 && n<5553) return 'attic_memory';
    if(id==='shao_yang' && key==='6.4' && n>=5493) return 'ritual_robe';
    return previous?.(id,key,n);
  };
  const volume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>{
    const groups=[['第一卷',/stewart-ordinary-office|cg-1-grace-ruffles/],['第二卷',/grace-ward-dawn|grace-ward-rest|cg-2-corridor-relief/],
      ['第三卷',/knyan-train-shrine|knyan-goyan-hills|tulu-agate-idol/],['第四卷',/white-stone-vision|oberon-attic-memory/],
      ['第五卷',/shao-tang-comfort|eye-tentacle-sculpture|jianghai-teahouse-day/],['第六卷',/classroom-mask-window|shao-ritual-robe/]];
    return groups.find(([,re])=>re.test(src||''))?.[0]||volume?.(key,src,label);
  };
})();
