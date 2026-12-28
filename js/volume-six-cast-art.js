// 第六卷同人配角独立身份与服装；不把同人细节写入原著角色说明。
(() => {
  const sprite=file=>'assets/sprites/'+file+'.webp';
  const form=(file,label,eyes,mouth,extra={})=>({sprite:sprite(file),label:'同人续写 · '+label,
    face:{eyes,mouth},avatar:{x:.51,span:.36},...extra});
  const add=(id,name,color,scale,build,bio,forms)=>{
    const old=CHARACTERS[id]||{},base=forms.default;
    CHARACTERS[id]={...old,id,name,title:name,color,sprite:base.sprite,scale,build,offsetY:.03,
      face:base.face,avatar:base.avatar,forms,artVolume:'第六卷',tag:'同人续写 · 独立配角',bio,
      live2d:old.live2d||{breathSpeed:1.1,breathAmp:.0015,trackStrength:3},voice:old.voice||{providerVoiceId:''}};
    DIALOGUE_PORTRAITS[id]={name,color,src:base.sprite};
  };
  add('reed','亚历山大·里德','#87909c',1.04,1.02,
    '同人6.22–6.23的混沌元素领队。四十余岁、山羊胡、深灰长风衣与银触手罗盘徽章依该文稿；具体五官为改编设计。',
    {default:form('reed-senior','资深领队与红色卷宗',.15,.22)});
  add('morris','莫里斯','#96917c',1.03,.96,
    '同人6.20–6.23的神秘学清道夫，金发绿眼、鸭舌帽与银怀表。摘帽焦损及花床单拘束分别调用，不将其名字套给原著匿名人物。',{
      default:form('morris-cap','雨夜鸭舌帽与怀表',.13,.195),
      bare:form('morris-bare','摘帽与焦损',.13,.195),
      detained:form('morris-detained','拘束中作证 · 口部无遮挡',.15,.23,{scale:.94,offsetY:.17}),
    });
  add('chaos_investigator','混沌元素女调查员','#80838c',1.01,.95,
    '同人6.22中里德身旁的女性调查员，金丝无框眼镜与尖锐的问询态度依文稿；发髻与具体五官为改编设计。',
    {default:form('chaos-female-investigator','问询笔录',.13,.20)});
  add('wainscott','韦恩斯科特','#a99572',1.07,1.06,
    '按同人6.22–6.23的年轻校长形象制作：三十出头、黑短发与胡茬，秘鲁归来穿泥污冲锋衣，次晨换深蓝毛衣。不是原著外貌考据。',{
      default:form('wainscott-expedition','秘鲁归来 · 青铜箱与冷三明治',.10,.17),
      hearing:form('wainscott-hearing','听证会 · 干净深蓝毛衣',.10,.17),
    });
  CHARACTERS.shao_yang.forms.motel_white=form('shao-motel-white','旅馆 · 白衬衫与腹部包扎',.145,.205,{scale:1,build:1,offsetY:.03});
  CHARACTERS.shao_yang.forms.dream_conscious=form('shao-dream-consciousness','梦中意识 · 无实物旧印与武器',.145,.205,{scale:1,build:1,offsetY:.03});
  CHARACTERS.shao_yang.forms.hearing_hoodie=form('shao-hearing-hoodie','听证会 · 灰色卫衣与包扎',.145,.205,{scale:1,build:1,offsetY:.03});
  for(const key of ['6.22','6.23']) {
    const table=window.volumeSpeakers[key];
    for(const [at,id] of table) if(id==='chaosium_agent') table.set(at,'reed');
  }
  const previous=window.expandedArtForm;
  window.expandedArtForm=(id,key,n)=>{
    if(id==='wainscott' && key==='6.23') return 'hearing';
    if(id==='morris') {
      if(key==='6.23') return 'detained';
      if(key==='6.21' && n>=3124) return 'bare';
    }
    if(id==='shao_yang') {
      if(key==='6.23') return 'hearing_hoodie';
      if(['6.17','6.18'].includes(key) || key==='6.19' && n<4320) return 'dream_conscious';
      if(['6.20','6.21'].includes(key) || key==='6.19' && n>=4320) return 'motel_white';
    }
    return previous?.(id,key,n);
  };
})();
