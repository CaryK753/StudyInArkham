// 原著 main：昆扬、机械化的让，以及第四卷历史身体/终章的美术校准。
(() => {
  const revision='?v=knyan-epilogue-1';
  const jean=CHARACTERS.jean;
  Object.assign(jean,{sprite:'assets/sprites/jean-profile.webp'+revision,
    face:{eyes:.14,mouth:.205},avatar:{x:.51,span:.34},scale:.88,build:.92,
    bio:'昆扬新生代，十六岁，肤色偏白、外貌融合白人特点。改造后仍是瘦弱人形，四肢换为机械，面孔保留而失去神采。'});
  jean.forms.default={label:'昆扬少年 · 戒备'};
  for(const [key,file,label,eyes,mouth,x,scale,offsetY] of [
    ['defensive','jean-defensive','宣战与防御',.14,.205,.48,.88,.04],
    ['confession','jean-confession','自责与坦白',.18,.245,.52,.88,.04],
    ['hopeful','jean-hopeful','向往密大',.14,.205,.51,.88,.04],
    ['resonance','jean-hopeful','祭坛前 · 惊愕与希望',.14,.205,.51,.88,.04],
    ['imobihuo','jean-imobihuo','伊莫比合 · 机械四肢',.13,.19,.69,1.18,.23],
    ['bandaged','jean-imobihuo-bandaged','机械四肢 · 安的包扎',.21,.28,.48,.99,.08],
  ]) jean.forms[key]={sprite:'assets/sprites/'+file+'.webp'+revision,label,
    face:{eyes,mouth},avatar:{x,span:.34},scale,offsetY,build:.92,creature:false};
  for(const [id,key,file,label,name,eyes,x,scale,build] of [
    ['yith_1925','ancient_yan','yith-1925-ancient','古代炎国 · 邵家公子的身体','伊斯1925',.165,.51,.97,.94],
    ['gu_daxia','human','gu-daxia-human','炎国武官 · 本人','顾大侠',.18,.52,1.03,1.06],
    ['yith_1096','human_envoy','yith-envoy-human','古代炎国 · 人类身体','伊斯来使',.18,.52,1.03,1.06],
  ]) {
    const c=CHARACTERS[id];c.forms ||= {default:{label:'圆锥本体'}};
    c.forms[key]={sprite:'assets/sprites/'+file+'.webp',label,name,
      face:{eyes,mouth:eyes+.065},avatar:{x,span:.34},scale,build,
      offsetY:.03,creature:false,bio:'历史章节的交换身体。具体服装、五官为改编设计。'};
  }
  for(const [id,label,particle] of [
    ['knyan_tsath','昆扬 · 撒托街道与光缆','mist'],
    ['tsath_council','撒托 · 最高议会会客房间','dust'],
    ['tsath_arena','撒托 · 罗马式圆形斗兽场','dust'],
    ['tsath_palace','撒托 · 邵杨的住处','dust'],
    ['knyan_train','昆扬 · 静音列车包厢','dust'],
    ['train_wreck','幽嘶 · 倾斜的脱轨车厢','dust'],
    ['train_washroom','昆扬列车 · 盥洗室',null],
    ['yoth_wasteland','幽嘶 · 红色岩地与列车','dust'],
    ['nkai_temple','恩凯 · 玄武岩祭坛','mist'],
    ['elder_city','白垩纪 · 古老者的河谷城市','mist'],
    ['meadow_hill','草甸山 · 黑土与白石',null],
  ]) Object.assign(BACKGROUNDS[id],{src:BACKGROUNDS[id].src.split('?')[0]+revision,label,particle});
  for(const [id,file,label] of [
    ['cretaceous_fieldcamp','cretaceous-fieldcamp','白垩纪 · 湖岸考察驻地'],
    ['meadow_june','meadow-june','六月 · 草甸山麓搜寻林径'],
    ['yith_yan_tomb','yith-yan-tomb','苍山 · 伊斯陵墓'],
    ['cangshan_trail','cangshan-trail','苍山 · 陡坡山路'],
    ['cangshan_farmhouse','cangshan-farmhouse','苍山 · 大伯家'],
  ]) BACKGROUNDS[id]={src:'assets/bg/bg-'+file+'.webp',label,particle:null};
  for(const [id,file,label] of [
    ['jeanWard','cg-4-jean-hospital','圣玛丽 · 让的特护病房'],
    ['fieldStudy','cg-4-field-study','白垩纪 · 三位考察者'],
    ['elderNegotiation','cg-4-elder-negotiation','古老者塔顶 · 例行协商'],
    ['wilmarthFire','cg-4-wilmarth-fire','草甸山 · 活火焰的护卫'],
    ['nakotusDeparture','cg-4-nakotus-departure','纳克特 · 文明离去之后'],
    ['australianRuins','cg-4-1935-underground','1935 · 地下遗迹与风墙'],
    ['yithBirth','cg-4-born-1925','新生伊斯 · 编号1925'],
    ['cangshanPromise','cg-4-cangshan-promise-v2','苍山 · 我会回来的'],
    ['cocoonReturn','cg-4-cocoon-return','六月 · 银黑茧中的归来'],
    ['recordedFarewell','cg-4-recorded-farewell','录音余音 · 再见，邵杨'],
    ['ancientCannon','cg-5-tomb-mechanism','伊斯陵墓 · 古代齿轮与电击炮'],
    ['mountainTomb','cg-5-yith-mountain-tomb','苍山 · 倒下的伊斯石像'],
  ]) storyIllustrations[id]={src:'assets/cg/'+file+'.webp',label};
  for(const [id,label] of [
    ['jeanUnmask','铁盔落地 · 盖艾幽嘶与机械化的让'],
    ['jeanCare','安为机械四肢缠上绷带'],
    ['nkaiRift','恩凯祭坛 · 让目睹心口白光'],
  ]) Object.assign(storyIllustrations[id],{src:storyIllustrations[id].src.split('?')[0]+revision,label});
  storyProps.luoyuJar={src:'assets/props/prop-luoyu-jar.webp',label:'沈山的创作 · 鲫鱼与鸽子的混合体'};
  storyProps.daxiaSeals={src:'assets/props/prop-daxia-seals.webp',label:'大夏龙印 · 异质金属（外观为改编设计）'};
  const four=id=>STORY_CHAPTERS_VOL4.find(c=>c.id===id);
  four('4.1').cues.push(
    ['病房不算大，让在中间的病床上躺着',{cutaway:'jeanWard'}],
    ['从病房出来后',{cutaway:null,bg:'wardHall',location:'圣玛丽 · 特护区走廊'}],
  );
  four('4.6').cues.push(['他们在一处宽广的湖泊旁驻扎',
    {bg:'cretaceous_fieldcamp',location:'白垩纪 · 湖岸驻地'}]);
  four('4.13').cues.find(c=>c[0]==='“欢迎你，伊斯。”')[1].cutaway='elderNegotiation';
  four('4.13').cues.push(['经过一番商谈后',{cutaway:null}]);
  four('4.27').cues.push(['浅底的水箱中',{cutaway:'yithBirth',prop:null,bg:'yith_medical'}]);
  four('4.28').cues.push(
    ['我半蹲了下来，替她把头发整理好',{cutaway:'cangshanPromise',prop:null}],
    ['—阿卡姆，六月—',{cutaway:null,bg:'meadow_june',location:'六月 · 草甸山麓',transition:true}],
    ['一个银黑色的茧挤出了地面',{cutaway:'cocoonReturn',prop:null}],
  );
  four('4.bonus').cues.push(['我啊，想要亲自去一趟苍山',{cutaway:'recordedFarewell',prop:null,bg:null}]);
  const five=id=>STORY_CHAPTERS_VOL5.find(c=>c.id===id);
  five('5.4').cues.push(
    ['把邵堂抱回了大伯家',{bg:'cangshan_farmhouse',location:'苍山 · 大伯家'}],
    ['然而，我看到了一尊石刻',{cutaway:'mountainTomb',location:'苍山 · 墓口石像'}],
    ['我随着大伯走下了山',{cutaway:null,bg:'cangshan_trail',location:'苍山 · 下山陡坡'}],
  );
  five('5.5').stage.bg='cangshan_trail';
  five('5.5').cues.push(['我滑到了墓室中',{bg:'yith_yan_tomb',location:'苍山 · 伊斯陵墓'}]);
  five('5.6').cues.push(
    ['我把大部分的时间花在了对伊斯陵墓的调查上',{bg:'yith_yan_tomb',location:'苍山 · 陵墓调查'}],
    ['根据壁画上的指示',{cutaway:'ancientCannon',prop:null}],
    ['为了验证电击炮的威力',{cutaway:null}],
  );
})();

const knyanPriorForm=window.expandedArtForm;
window.expandedArtForm=(id,key,n)=>{
  if(id==='jean') {
    if(key==='3.3' && n>=5750 || key==='3.4') return 'defensive';
    if(key==='3.6' && n>=1700 && n<4400) return 'confession';
    if(key==='3.6' && n>=4400 && n<5061 || key==='3.7' && n>=6792 && n<6809) return 'hopeful';
    if(key==='4.1') return 'bandaged';
  }
  if(key==='4.27' && id==='zhong_chen') return 'mystery_veil';
  if(key==='4.28' && n>=834 && n<5785) {
    if(id==='yith_1925') return 'ancient_yan';
    if(id==='gu_daxia') return 'human';
    if(id==='yith_1096') return 'human_envoy';
  }
  return knyanPriorForm?.(id,key,n);
};
const knyanPriorPage=window.expandedArtPage;
window.expandedArtPage=page=>{
  knyanPriorPage?.(page);
  const {chapterId:key,offset:n,text}=page;
  const show=id=>{page.prop=page.cinema=null;page.cutaway=id;};
  if(key==='4.6' && text.includes('考察的步骤可以说是简单而重复')) show('fieldStudy');
  if(key==='4.20' && text.includes('篮球大小的火团围绕着他的身侧')) show('wilmarthFire');
  if(key==='4.27') {
    if(n<2654) page.bg='pnakotus_citadel';
    if(n>=2654 && n<4685) page.bg='australia_1935';
    if(n===0 || n===133) show('nakotusDeparture');
    if(page.speaker==='zhong_chen') {
      page.speakerLabel='神秘男子';
      page.speakerForm='mystery_veil';
    }
    if(page.speaker==='shao_yang') {
      page.remote=true;
    }
    if(n>=4613 && n<4674) page.prop=null;
  }
  if(key==='4.28') {
    if(n>=834 && n<5785) {
      page.bg='ancient_yan_shao';page.location='古代炎国 · 苍州与苍山';
      if(page.speaker==='gu_daxia') page.speakerLabel='顾大侠';
      if(page.speaker==='yith_1096') page.speakerLabel='伊斯来使';
    }
    if(n>=5785 && n<6723 || n>=6767) {page.bg='meadow_june';page.location='六月 · 草甸山麓';}
    if(n>=6723 && n<6767) {page.bg='yith_exchange';page.location='白垩纪 · 纳克特';}
  }
  if(key==='4.28' && n>=6723 && page.cutaway==='cocoonReturn') page.cutaway=null;
  if(key==='4.bonus') {
    page.bg=null;page.location='';page.remote=true;page.actors=[];
    page.speaker='yith_1925';page.speakerLabel='伊斯1925 · 录音';page.dialogue=true;
    if(n>200) page.prop=null;
  }
  if(key==='5.6' && text.includes('大夏龙印') && n<600) {page.prop='daxiaSeals';page.cutaway=page.cinema=null;}
  if(key==='5.8' && page.prop==='luoyuJar' && n>6860) page.prop=null;
  if(key==='5.12' && text.includes('像是鲫鱼与鸽子的混合体')) {page.prop='luoyuJar';page.cutaway=page.cinema=null;}
};
const knyanPriorBlocking=window.expandedArtBlocking;
window.expandedArtBlocking=pages=>{
  knyanPriorBlocking?.(pages);
  for(const p of pages) {
    if(p.chapterId==='4.27' && p.offset<4685) {
      const mysteryStage=(p.offset>=3321 && p.offset<3942) || (p.offset>=4613 && p.offset<4674);
      if(mysteryStage && !p.cutaway && !p.prop && !p.cinema) {
        p.actors=[{
          id:'zhong_chen',
          form:'mystery_veil',
          x:0,
          active:!p.speaker || p.speaker==='zhong_chen',
          label:'神秘男子',
          emotion:'neutral',
        }];
        p.shot=null;
      } else {
        p.actors=[];
      }
    }
    if(p.chapterId==='4.bonus') p.actors=[];
    if(p.chapterId==='4.28' && p.offset>=834 && p.offset<5785) {
      for(const a of p.actors) {
        const f=window.expandedArtForm(a.id,p.chapterId,p.offset);
        if(f) a.form=f;
        if(a.id==='gu_daxia') a.label='顾大侠';
        if(a.id==='yith_1096') a.label='伊斯来使';
      }
    }
  }
  return pages;
};
const knyanPriorVolume=window.artResourceVolume;
window.artResourceVolume=(key,src,label)=>{
  const s=key+' '+src+' '+label;
  if(/yith-yan-tomb|cangshan-trail|cangshan-farmhouse|luoyu-jar|daxia-seals/.test(s)) return '第五卷';
  if(/meadow-june|cretaceous-fieldcamp/.test(s)) return '第四卷';
  return knyanPriorVolume?.(key,src,label);
};
