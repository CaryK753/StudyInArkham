// 丹的寒季户外长大衣；室内常服和猎犬真身保留。作者：wwj
(() => {
  CHARACTERS.dan.forms.winter={
    sprite:'assets/sprites/dan-winter.webp',label:'冬装 · 黑色羊毛长大衣',
    face:{eyes:.15,mouth:.215},avatar:{x:.5,span:.34},
    scale:CHARACTERS.dan.scale,build:CHARACTERS.dan.build,offsetY:.03,
    tag:'寒季户外 · 人形',
    bio:'延续黑发、蓝绿宝石感眼睛与高挑体型，在衬衫马甲外加深色长大衣。具体衣料与剪裁为改编设计，用于冬夜河畔及深秋机场。',
  };
  const winterScene=p=>p.chapterId==='2.15' && p.offset>=8396 ||
    p.chapterId==='2.16' && ['winterQuay','riverWalk','snowRiverBank'].includes(p.bg) ||
    p.chapterId==='3.1' && p.bg==='miskatonic_winter' ||
    p.chapterId==='6.26' && ['cont_airport_apron','airport_lounge'].includes(p.bg);
  const human=form=>!form||['default','offer','skeptic','guard','winter'].includes(form);
  const previous=window.expandedArtBlocking;
  window.expandedArtBlocking=pages=>{
    previous?.(pages);
    for(const p of pages) {
      if(!winterScene(p)) continue;
      for(const actor of p.actors||[]) if(actor.id==='dan' && human(actor.form)) actor.form='winter';
      if(p.speaker==='dan' && human(p.speakerForm)) p.speakerForm='winter';
      if((p.avatarSpeaker||p.speaker)==='dan' && human(p.avatarForm)) p.avatarForm='winter';
    }
    return pages;
  };
  const volume=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>/dan-winter\.webp/.test(src||'')?'第二卷':volume?.(key,src,label);
})();
