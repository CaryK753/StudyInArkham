// 白人男大学生艾伦；西蒙的巨蛇、小蛇与人形互不覆盖。
(() => {
  const sprite=file=>'assets/sprites/'+file+'.webp';
  const human=(file,label,scale=1)=>({sprite:sprite(file),label,scale,build:1,offsetY:.03,creature:false,
    face:{eyes:.145,mouth:.205},avatar:{x:.50,span:.36}});
  const allen=human('allen-student','白人男大学生 · 恒定的笑容',1.03);
  Object.assign(CHARACTERS.allen,{...allen,forms:{default:allen},artVolume:'第一卷',
    title:'艾伦·埃克利 · 商学院二年级',tag:'原著配角',
    bio:'商学院与克苏鲁神话二年级学生，健谈、热情，笑容却像人偶般令人不适。白人男性依用户要求；浅棕发、灰榛眼、夹克与具体五官为改编设计。'});
  DIALOGUE_PORTRAITS.allen.src=allen.sprite;
  CHARACTERS.ulthar_cat.forms.default.alignBaseline=true;
  CHARACTERS.ulthar_cat.forms.default.offsetY=-.12;
  const simon=CHARACTERS.simon_doyle;
  Object.assign(simon.forms,{
    small: {sprite:sprite('simon-small-serpent'),label:'第六卷 · 无角小蛇',scale:.22,build:1,offsetY:0,creature:true,
      face:{eyes:.24,mouth:.28},avatar:{x:.65,span:.36}},
    buds: {sprite:sprite('simon-serpent-buds'),label:'第六卷 · 成长与角芽',scale:.38,build:1,offsetY:-.04,creature:true,
      face:{eyes:.24,mouth:.28},avatar:{x:.65,span:.36}},
    human:human('simon-human-amber','第六卷末 · 人形少年',.94),
    human_bound:{...human('simon-human-bound','第六卷末 · 餐椅受缚',1.03),offsetY:.21,face:{eyes:.11,mouth:.157}},
    human_sign:human('simon-human-amber-oldsign','第六卷末 · 戴旧印的少年',.94),
  });
  simon.bio+=' 第六卷初期化作约30厘米黑色小蛇，黑珠般的眼睛，随后长大并生角芽；6.15.alt后半篇与6.16.alt为穿人类衣服的十六七岁少年。少年浅琥珀色眼瞳来自6.15番外原文；具体五官、发色与便装为改编设计。';
  Object.assign(CHARACTERS.shao_yang.forms,{
    simon_wrist:human('shao-simon-wrist','第六卷 · 无角小蛇缠腕'),
    simon_buds:human('shao-simon-wrist-buds','第六卷 · 腕上的角芽小蛇'),
    simon_shoulder:human('shao-simon-shoulder','第六卷 · 小蛇移到肩头'),
    dream_robe:human('shao-simon-robe','第六卷 · 丝绸袍与腕上小蛇'),
  });
  storyIllustrations.simonTouch={src:'assets/cg/cg-6-simon-gentle-touch.webp',label:'避风神庙 · 指尖与小蛇'};
  BACKGROUNDS.shao_apartment_night={src:'assets/bg/bg-shao-apartment-night.webp',label:'江海公寓 · 夜灯与两碗面',particle:'dust',audio:{bgm:'night_prowl',reverb:'room'}};
  storyProps.simonSmall={src:sprite('simon-small-serpent'),label:'祭坛上救下的黑色小蛇 · 无角'};
  storyProps.simonBuds={src:sprite('simon-serpent-buds'),label:'小蛇额上的两枚角芽'};
  const six=id=>STORY_CHAPTERS_VOL6.find(c=>c.id===id);
  six('6.5').cues.push(['眼前的景物清晰之后',{}],['随手把虚弱得动弹不得的小蛇往手腕上一缠',{}]);
  six('6.6').cues.push(['小蛇的脑袋昂了昂',{}]);
  six('6.7').cues.push(['而且它头上还长了角',{}],['小蛇没有缠回他的手臂',{}]);
  // 第一句是邵杨欲言又止的疑问，不是西蒙自问。
  window.volumeSpeakers['6.16.alt'].set(0,'shao_yang');
  const form=window.expandedArtForm;
  window.expandedArtForm=(id,key,n)=>{
    if(id==='simon_doyle') {
      if(key==='6.17' || key==='6.18') return 'human_sign';
      if(key==='6.19' && n<4206) return 'human_sign';
      if(key==='6.26' && n>=12831 && n<12987) return 'human_sign';
      if(['6.19','6.20','6.21','6.22','6.23','6.24','6.25','6.26'].includes(key)) return 'default';
      if(key==='6.15.alt') return n<5725?'human_bound':'human_sign';
      if(key==='6.16.alt') return n<518 || n>=3752?'human_sign':'human';
      if(['6.5','6.6'].includes(key) || key==='6.7' && n<1905) return 'small';
      if(['6.7','6.8','6.9'].includes(key)) return 'buds';
    }
    if(id==='shao_yang') {
      if(key==='6.15.alt' && n>=3372) return 'memory_shirt';
      if(key==='6.17' || key==='6.18' || key==='6.16.alt') return 'memory_shirt';
      if(key==='6.19') return n<4206?'memory_shirt':'default';
      if(key==='6.5' && n>=4352 || key==='6.6' || key==='6.7' && n<1905) return 'simon_wrist';
      if(key==='6.7') return n>=10384?'simon_shoulder':'simon_buds';
      if(key==='6.8' && n<855) return 'simon_buds';
    }
    return form?.(id,key,n);
  };
  const inner=window.innerSpeech;
  window.innerSpeech=(source,id,dialogue)=>{
    const spans=inner(source,id,dialogue);
    if(id!=='6.16.alt') return spans;
    const thoughts=[
      ['是不是我？','shao_yang'],['见鬼，这小子不眨眼的么。','shao_yang'],
      ['只是同名而已，不要胡思乱想了。','shao_yang'],
      ['这不是单纯的心理安慰，而是逻辑上的事实','shao_yang'],
      ['自己怎么可能和那种人扯上关系嘛？','shao_yang'],['哪种人？','shao_yang'],
      ['戴着旧印，快宵禁了都不知道','shao_yang'],['克苏鲁神话？…不用想那么深入了','shao_yang'],
      ['对，这样就好。','shao_yang'],['他是生气了吗？','simon_doyle',7],
      ['但是为什么呢？','simon_doyle',7],['因为自己吃面条太磨蹭了吧','simon_doyle'],
      ['把哨子叫醒吧，家里都跑水了。','simon_doyle'],['厨房…有两个门么？','simon_doyle'],
      ['也没什么特别的嘛，下一个。','simon_doyle'],
    ];
    for(const [anchor,speaker,length] of thoughts) {
      const start=source.indexOf(anchor);
      if(start<0) throw Error(id+' 心理活动锚点缺失 '+anchor);
      const end=length?start+length:source.indexOf('\n',start);
      if(end<=start || spans.some(p=>p.start<end && start<p.end)) throw Error(id+' 心理活动区间冲突 '+start);
      spans.push({start,end,speaker,thought:true});
    }
    return spans.sort((a,b)=>a.start-b.start);
  };
  const pageArt=window.expandedArtPage;
  window.expandedArtPage=p=>{
    pageArt?.(p);
    const show=(field,id)=>{p.prop=p.cutaway=p.cinema=null;p[field]=id;p.shot=null;};
    if(p.chapterId==='6.5' && p.text.includes('眼前的景物清晰之后')) show('prop','simonSmall');
    if(p.chapterId==='6.6' && p.text.includes('小蛇的脑袋昂了昂')) show('cutaway','simonTouch');
    if(p.chapterId==='6.7' && p.text.includes('而且它头上还长了角')) show('prop','simonBuds');
    if(p.chapterId==='6.15.alt' && p.offset>=3372) {
      p.bg=p.offset>=5540?'shao_apartment_night':null;
      p.location='江海公寓 · 夜间餐厅';
      if(p.speaker==='simon_doyle' && p.offset<3968) p.speakerLabel='少年';
    }
    if(p.chapterId==='6.16.alt' && (p.offset<538 || p.offset>=918 && p.offset<1208)) p.bg='shao_apartment_night';
    if(p.chapterId==='6.16.alt' && p.offset>=1208 && p.offset<1884) p.bg=null;
    if(p.chapterId==='6.16.alt' && p.offset>=538 && p.offset<918) {p.bg=null;p.location='邵杨 · 入睡前';}
    if(p.chapterId==='6.15.alt' && p.speaker==='simon_doyle') p.speakerLabel=p.offset<4001?'少年':'西蒙';
    if(p.chapterId==='6.18' && p.speaker==='simon_doyle') p.speakerLabel=p.offset<5814?'少年':'西蒙·道尔';
    if(p.chapterId==='6.18' && p.speaker==='future_shao') {p.speakerLabel='哨子';p.avatarSpeaker='whistle';}
    if(['6.17','6.19'].includes(p.chapterId) && p.speaker==='future_shao') {p.speakerLabel='哨子';p.avatarSpeaker='whistle';}
    if(p.chapterId==='6.17' && p.speaker==='simon_doyle') p.speakerLabel='西蒙';
    if(['6.19','6.20','6.21','6.23','6.24','6.26'].includes(p.chapterId) && p.speaker==='simon_doyle') p.speakerLabel='西蒙·道尔';
    if(p.chapterId==='6.16.alt' && p.speaker==='simon_doyle') p.speakerLabel='西蒙';
  };
  const blocking=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    blocking?.(pages);
    for(const p of pages) {
      if(['simonSmall','simonBuds'].includes(p.prop) || p.cutaway==='simonTouch') {p.actors=[];p.shot=null;}
      if(!p.chapterId.startsWith('6.')) continue;
      for(const a of p.actors) a.form=window.expandedArtForm(a.id,p.chapterId,p.offset)||a.form;
      if(p.speaker) for(const a of p.actors) if(a.id!==(p.avatarSpeaker||p.speaker)) a.active=false;
      if(p.speaker==='shao_yang' || p.speaker==='simon_doyle') p.speakerForm=window.expandedArtForm(p.speaker,p.chapterId,p.offset)||p.speakerForm;
      if(['6.19','6.20','6.21','6.22','6.23','6.24','6.25','6.26'].includes(p.chapterId) || (p.chapterId==='6.18' && p.offset>=7801)) {
        const hadSimon=p.actors.some(a=>a.id==='simon_doyle');
        if(hadSimon) {
          p.actors=p.actors.filter(a=>a.id!=='simon_doyle');
          if(p.actors.length===1) p.actors[0].x=0;
        }
        if(p.speaker==='simon_doyle') {
          p.speakerLabel='西蒙·道尔';
          p.avatarSpeaker='simon_doyle';
          p.avatarForm=window.expandedArtForm('simon_doyle',p.chapterId,p.offset)||'default';
          p.dialogue=true;
        }
      }
      if(p.chapterId==='6.15.alt') {
        const n=p.offset;
        p.actors=p.actors.filter(a=>a.id!=='simon_doyle');
        if(n>=3777 && !p.cutaway && !p.prop && !p.cinema && !p.stageOnly) {
          // 倒椅期间使用冲击空镜与沙盘倒下状态，不让正坐立绘在摔倒后继续悬站。
          const ids=n>=4733 && n<5132?[]:n>=4672 && n<4733?['shao_yang']:
            p.dialogue || /西蒙|少年/.test(p.text)?['shao_yang','simon_doyle']:[];
          p.actors=ids.map((id,i)=>({id,x:ids.length===1?0:(i-.5)*1.1,
            form:window.expandedArtForm(id,p.chapterId,n)||'default',
            active:!p.speaker || p.speaker===id,emotion:p.speaker===id?p.emotion:'neutral'}));
          p.shot=null;
        }
      }
      if(p.chapterId!=='6.16.alt' || p.cutaway || p.prop || p.cinema || p.stageOnly) continue;
      // 生活场景、卧室的独处与西蒙自己的行动分别处理；旁白空镜不滞留人物。
      const n=p.offset;
      let ids=[];
      if(n<518 && (p.dialogue || /少年|西蒙|邵杨/.test(p.text))) ids=['shao_yang','simon_doyle'];
      else if(n<918 && p.dialogue) ids=['shao_yang'];
      else if(n>=918 && n<5086 && (p.speaker==='simon_doyle' || /西蒙|少年/.test(p.text))) ids=['simon_doyle'];
      else if(n>=5086) ids=['shao_yang','simon_doyle'];
      p.actors=ids.map((id,i)=>({id,x:ids.length===1?0:(i-.5)*1.1,
        form:window.expandedArtForm(id,p.chapterId,n)||'memory_shirt',
        active:!p.speaker || p.speaker===id,emotion:p.speaker===id?p.emotion:'neutral'}));
      p.shot=null;
    }
    return pages;
  };
  const artVolume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>/allen-student/.test(src||'')?'第一卷':/simon-(small|serpent-buds|human|wrist|robe|shoulder|gentle)|shao-apartment-night/.test(src||'')?'第六卷':artVolume?.(key,src,label);
})();
