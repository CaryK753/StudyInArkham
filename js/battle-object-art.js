// 原著 main：1925的战斗、星之种修复状态与第五卷调查物件。
(() => {
  const rev='?v=battle-objects-1';
  const reset=(id,file,eyes,x,scale,build,bio)=>Object.assign(CHARACTERS[id],{
    sprite:'assets/sprites/'+file+'.webp'+rev,face:{eyes,mouth:eyes+.06},
    avatar:{x,span:.34},scale,build,offsetY:.03,bio,
  });
  reset('ann','ann-profile',.165,.54,1,.96,
    '身材高挑、古铜肤色、黑色直发，面容沉静而强势的昆扬学姐。章鱼头铸币与精致披肩延续娅布家的身份；具体服装剪裁为改编设计。');
  for(const [key,file,eyes,x] of [
    ['winter','ann-winter',.15,.54],['knyan','ann-knyan',.16,.54],
    ['explorer','ann-explorer',.15,.49],
  ]) Object.assign(CHARACTERS.ann.forms[key],{
    sprite:'assets/sprites/'+file+'.webp'+rev,face:{eyes,mouth:eyes+.06},
    avatar:{x,span:.34},scale:1,build:.96,offsetY:.03,
  });
  CHARACTERS.ann.forms.knyan.bio='原著中的精致刺绣披肩、贝壳、宝石与流苏；细节纹样为改编设计。';
  reset('douglas','douglas-profile',.145,.56,1.02,1.04,
    '丹的外公，鹌鹑乡七十来岁的退休探长。须发皆白、身子骨硬朗、眼神锐利警惕，回忆旧案时难掩愧疚。');
  reset('annie','annie-profile',.16,.57,.95,.94,
    '安妮·毕夏普，来自敦威治，金色大波浪长发，活泼、话多、护短，始终照看容易迷路的约书亚。服装为改编设计。');
  CHARACTERS.annie.name='安妮·毕夏普';
  reset('oberon','oberon',.10,.47,1.02,1.03,
    '奥伯伦·詹金，擅长欺骗与逃脱的女巫教团反派。原著写明蓝眼睛，五朔节施法时脸庞与手臂布满黑色纹路。');
  CHARACTERS.oberon.name='奥伯伦·詹金';
  CHARACTERS.oberon.forms={default:{label:'劝诱 · 人类姿态'},casting:{
    sprite:'assets/sprites/oberon-casting.webp',label:'五朔节 · 黑纹与赤印',
    face:{eyes:.105,mouth:.165},avatar:{x:.59,span:.32},
    scale:1.02,build:1.03,offsetY:.03,
  }};
  for(const [key,file,label,eyes,x] of [
    ['yith_combat','shao-yith-combat','伊斯1925 · 脱去风衣的战斗',.17,.54],
    ['seed_repair','shao-seed-repair','星之种 · 银黑物质修补',.16,.48],
  ]) CHARACTERS.shao_yang.forms[key]={sprite:'assets/sprites/'+file+'.webp',label,
    face:{eyes,mouth:eyes+.06},avatar:{x,span:.35},scale:1,build:1,offsetY:.03};
  const serpent='assets/sprites/simon-serpent.webp';
  CHARACTERS.simon_doyle={id:'simon_doyle',name:'西蒙·道尔',title:'星之种 · 银黑蛇形龙',
    color:'#71868f',sprite:serpent,scale:.82,build:1,offsetY:-.10,
    creature:true,face:{eyes:.15,mouth:.19},avatar:{x:.63,span:.45},
    live2d:{breathSpeed:.7,breathAmp:.0005,trackStrength:0},voice:{providerVoiceId:''},
    artVolume:'第四卷',tag:'星之种 · 显形',
    bio:'寄宿于邵杨心口的幼年星之种。银黑物质在重伤后持续修补身体，最终交织成蛇形龙，与德克斯特交谈。',
    forms:{default:{sprite:serpent,label:'银黑蛇形龙',creature:true,
      face:{eyes:.15,mouth:.19},avatar:{x:.63,span:.45}}},
  };
  Object.assign(DIALOGUE_PORTRAITS.simon_doyle,{src:serpent});
  storyProps.elderSign={src:'assets/props/elder-sign.webp'+rev,
    label:'改良旧印 · 扭曲五角星与中央焰眼'};
  for(const [key,file,label] of [
    ['stasisCube','stasis-cube','灰底红字 · 伊斯停滞块'],
    ['ancientCameraCannon','ancient-cannon','陵墓电击炮 · 相机式炮身与水晶容量窗'],
    ['colourEmbryos','colour-embryos','星之彩胚芽 · 三枚条纹球体'],
    ['cyaeghaWax','cyaegha-wax','沈山蜡像 · 对塞埃格的袖珍模仿之作'],
    ['plasmaDrone','plasma-drone','伊斯1925 · 电浆无人机（结构为改编设计）'],
    ['cangshanFragment','cangshan-fragment','苍山雨后 · 黑色碑文碎片'],
  ]) storyProps[key]={src:'assets/props/prop-'+file+'.webp',label};
  for(const [key,file,label] of [
    ['yithJenkinDuel','cg-4-yith-jenkin-duel','1925与星之种 · 赤印封锁下的战斗'],
    ['nightHaunterArrival','cg-4-night-haunter-arrival','重伤之后 · 黑暗中的蝠翼与猩红眼睛'],
    ['coffinShelter','cg-5-coffin-shelter','苍山陵墓 · 将邵堂护入停滞块棺中'],
  ]) storyIllustrations[key]={src:'assets/cg/'+file+'.webp',label};
  storyIllustrations.dexterBargain.src='assets/cg/cg-4-dexter-bargain.webp'+rev;
  BACKGROUNDS.jianghai_infected_grass={src:'assets/bg/bg-jianghai-infected-grass.webp',
    label:'江海西区 · 异变的虎尾草',particle:null};
  const four=id=>STORY_CHAPTERS_VOL4.find(c=>c.id===id);
  four('4.24').cues.push(
    ['意识的十分之一，完全陷入疼痛',{cutaway:'yithJenkinDuel',prop:null}],
    ['弹幕般的电浆不是为了进攻',{cutaway:null}],
  );
  four('4.25').cues.push(['他停止了修复，大量银黑色的液体从心口涌出',
    {cutaway:'nightHaunterArrival',prop:null}]);
  four('4.25').cues.push(['无人机忠实而机械地持续放射电光',
    {location:'草甸山 · 银黑物质的修补'}]);
  const five=id=>STORY_CHAPTERS_VOL5.find(c=>c.id===id);
  five('5.6').cues.push(
    ['把他放进棺椁里',{cutaway:'coffinShelter',prop:null}],
    ['直接关上了棺椁',{cutaway:null}],
  );
  five('5.8').cues.push(['这不是什么令人愉快的',{bg:'jianghai_infected_grass',location:'江海西区 · 异变草丛'}]);
  five('5.11').cues.push(['星之彩的影响越来越严重了',{bg:'jianghai_infected_grass',location:'江海西区 · 异变草丛'}]);
})();
const battlePriorForm=window.expandedArtForm;
window.expandedArtForm=(id,key,n)=>{
  if(id==='oberon' && (key==='4.24' || key==='4.25' || key==='4.22' && n>=5000)) return 'casting';
  if(id==='shao_yang') {
    if(key==='4.22' && n>=8887 || key==='4.24' && n>=4170 || key==='4.25' && n<3278) return 'yith_combat';
    if(key==='4.25' && n>=3278) return 'seed_repair';
  }
  return battlePriorForm?.(id,key,n);
};
const battlePriorPage=window.expandedArtPage;
window.expandedArtPage=page=>{
  battlePriorPage?.(page);
  const {chapterId:key,offset:n,text}=page;
  const prop=id=>{page.prop=id;page.cutaway=page.cinema=null;};
  if(key==='4.22' && page.speaker==='star_seed') page.remote=true;
  if(key==='4.25' && n>=4022 && n<4170) {
    page.cutaway='nightHaunterArrival';page.prop=page.cinema=null;
  } else if(key==='4.25' && n>=4770 && page.cutaway==='nightHaunterArrival') {
    page.cutaway=null;
  }
  if(key==='4.21' && text.includes('浩浩荡荡的无人机')) prop('plasmaDrone');
  if(key==='5.2' && text.includes('这石头的边缘倒是方方正正的')) prop('cangshanFragment');
  if(key==='5.4' && text.includes('那是一个金属质感的立方体')) prop('stasisCube');
  if(key==='5.5' && text.includes('一处的地上散落着魔方大小的小方块')) prop('stasisCube');
  if(key==='5.6' && text.includes('为了验证电击炮的威力')) prop('ancientCameraCannon');
  if(key==='5.7' && text.includes('蜡像《对塞埃格的袖珍模仿之作》')) prop('cyaeghaWax');
  if(key==='5.10' && text.includes('三个比苹果略小的')) prop('colourEmbryos');
};
const battlePriorBlocking=window.expandedArtBlocking;
window.expandedArtBlocking=pages=>{
  battlePriorBlocking?.(pages);
  for(const p of pages) {
    const form=window.expandedArtForm('shao_yang',p.chapterId,p.offset);
    if(p.speaker==='shao_yang' && form) p.speakerForm=form;
    for(const a of p.actors) {
      const f=window.expandedArtForm(a.id,p.chapterId,p.offset);
      if(f) a.form=f;
      // 施法手势向外伸展，双人镜头稍向内站，保留完整手掌。
      if(a.id==='oberon' && a.form==='casting' && p.actors.length>1) {
        a.x=Math.max(-.42,Math.min(.42,a.x));
      }
    }
    if(p.chapterId==='4.25' && p.offset>=3278 && p.offset<4022 && !p.cutaway && !p.prop) {
      p.actors=[{id:'shao_yang',form:'seed_repair',x:0,active:p.speaker==='shao_yang',emotion:'neutral'}];
      p.shot=null;
    }
    if(p.chapterId==='4.25' && p.speaker==='simon_doyle' && !p.cutaway && !p.prop) {
      p.remote=false;p.speakerForm='default';
      p.actors=[{id:'simon_doyle',form:'default',x:0,active:true,emotion:'neutral'}];p.shot=null;
    }
  }
  return pages;
};
const battlePriorVolume=window.artResourceVolume;
window.artResourceVolume=(key,src,label)=>{
  if(/stasis-cube|ancient-cannon|colour-embryos|cyaegha-wax|cangshan-fragment|coffin-shelter|infected-grass/.test(src||'')) return '第五卷';
  if(/simon-serpent|oberon-casting|plasma-drone|yith-jenkin|night-haunter/.test(src||'')) return '第四卷';
  return battlePriorVolume?.(key,src,label);
};
