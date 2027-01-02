// 只作用于同人篇的服装、恢复期状态与独立配角。作者：wwj
(() => {
  const sprite=file=>'assets/sprites/'+file+'.webp';
  const form=(file,label,eyes=.145,mouth=.21,extra={})=>({sprite:sprite(file),
    label:label,face:{eyes,mouth},avatar:{x:.5,span:.36},offsetY:.03,...extra});
  const add=(id,name,file,scale,build,bio)=>{
    const base=form(file,name),old=CHARACTERS[id]||{};
    CHARACTERS[id]={...old,id,name,title:name,color:DIALOGUE_PORTRAITS[id]?.color||'#a6aeb4',
      sprite:base.sprite,face:base.face,avatar:base.avatar,scale,build,offsetY:.03,
      forms:{default:{...base,label:'日常装束'}},artVolume:'第六卷',bio,tag:'配角',
      live2d:old.live2d||{breathSpeed:1.1,breathAmp:.0015,trackStrength:3},voice:old.voice||{providerVoiceId:''}};
  };
  add('gu_xuanhan','顾玄寒','gu-xuanhan-profile',.96,1.00,
    '安全屋见证者。延续已有头像的黑发、细框眼镜与大衣，具体五官为改编设计。');
  add('ellie','艾莉·德斯罗切斯','ellie-profile',.94,1.00,
    '邵杨的同学，延续既有头像的金棕发辫、雀斑和朴素学生装束；在父亲家中发现暗盒。');
  const shao=CHARACTERS.shao_yang.forms;
  shao.polar=form('shao-polar','极地科考羽绒服',.145,.21,{scale:1,build:1});
  shao.motel_after=form('shao-motel-after','旅馆战后 · 肩部纱布',.145,.21,{scale:1,build:1});
  shao.recovery_rest=form('shao-recovery-rest','恢复期 · 条纹病号服与枕被',.19,.28,{scale:.82,build:1,offsetY:.03});
  shao.recovery_walk=form('shao-recovery-walk','恢复期 · 外套与输液架',.09,.127,{scale:1.5,build:1,offsetY:.40,avatar:{x:.56,span:.23}});
  CHARACTERS.grace.forms={...CHARACTERS.grace.forms,polar:form('grace-polar','极地科考装备清单',.20,.265)};
  CHARACTERS.charlie.forms={...CHARACTERS.charlie.forms,polar:form('charlie-polar','极地科考背包',.145,.20,{scale:.98,build:1})};
  CHARACTERS.dyer.forms={...CHARACTERS.dyer.forms,polar:form('dyer-polar','极地科考航图',.105,.15,{scale:1.45,offsetY:.40,avatar:{x:.5,span:.24}})};
  CHARACTERS.li_hua.forms.safehouse=form('li-hua-safehouse','安全屋 · 格纹衬衫',.20,.26);
  CHARACTERS.randolph_carter.forms={...CHARACTERS.randolph_carter.forms,
    fanfic_coat:form('randolph-carter-dark-coat','夕阳之城 · 黑大衣与乌木手杖',.10,.165)};
  window.continuationForms=p=>{
    const id=p.chapterId,n=p.offset;
    if(id==='6.17') return {randolph_carter:'fanfic_coat',shao_yang:'dream_conscious',simon_doyle:'human_sign'};
    if(id==='6.18') return {shao_yang:'dream_conscious',simon_doyle:'human_sign'};
    if(id==='6.19') return {shao_yang:n<4206?'dream_conscious':'motel_white',simon_doyle:n<4206?'human_sign':'default'};
    if(id==='6.20') return {shao_yang:'motel_white'};
    if(id==='6.21') return {shao_yang:n>=5921?'motel_after':'motel_white',morris:n>=2941?'bare':'default'};
    if(id==='6.23') return {shao_yang:'hearing_hoodie',wainscott:'hearing',morris:'detained'};
    if(id==='6.24') return {shao_yang:n<629?'hearing_hoodie':(p.contScene==='cont_recovery_room'?'recovery_rest':'recovery_walk')};
    if(id==='6.25') return {li_hua:n<369?'field_injury':'safehouse',shao_yang:'summer',yan_liang:'summer',zhong_chen:'casual'};
    if(id==='6.26') {
      const f=n>=5505?{shao_yang:'polar',grace:'polar',charlie:'polar',dyer:'polar'}:{};
      if(n>=12831 && n<12987) f.simon_doyle='human_sign';
      return f;
    }
    return {};
  };
})();
