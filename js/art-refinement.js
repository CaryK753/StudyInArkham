// 丹的动作层次、原著关键物品与第三卷美术精修。后续卷仍保持筹备状态。
(() => {
  const version='?v=art-refine-1';
  const forms=[
    ['dan','offer','dan-offer','缠结储存条 · 递出',.15,.45],
    ['dan','guard','dan-guard','戒备 · 护住同伴',.155,.50],
    ['dan','skeptic','dan-skeptic','怀疑 · 思索',.15,.52],
    ['shao_yang','yith_coat','shao-yith-coat','伊斯1925 · 五朔节风衣',.145,.50],
    ['shao_yang','yith_laststand','shao-yith-laststand','伊斯1925 · 最后的对峙',.145,.47],
  ];
  for(const [id,key,file,label,eyes,x] of forms) {
    const c=CHARACTERS[id];
    c.forms[key]={sprite:'assets/sprites/'+file+'.webp',label,
      face:{eyes,mouth:eyes+.065},avatar:{x,span:.34},scale:c.scale,build:c.build};
  }
  Object.assign(CHARACTERS.dan,{
    sprite:'assets/sprites/dan-composed.webp',face:{eyes:.15,mouth:.215},
    avatar:{x:.50,span:.34},
  });
  CHARACTERS.dan.forms.default.label='人形 · 克制';
  CHARACTERS.dan.voice.hint='桀骜嘴贫、语速灵活；独白时收敛而疲惫的青年男声';
  CHARACTERS.zhong_chen={
    id:'zhong_chen',name:'钟辰',title:'SPECIES 董事长',color:'#875962',
    sprite:'assets/sprites/zhong-chen-formal.webp',scale:1.04,build:1,offsetY:.03,
    face:{eyes:.144,mouth:.223},avatar:{x:.464,span:.31},
    live2d:{breathSpeed:1.15,breathAmp:.0015,trackStrength:5},
    voice:{providerVoiceId:''},tag:'第五卷 · SPECIES',artVolume:'第五卷',
    bio:'SPECIES 集团的年轻董事长，待人温文尔雅。正式场合穿炭灰色西装，戴金丝圆眼镜。',
    forms:{default:{label:'正式西装'},casual:{label:'北荒 · 秋日便装',artVolume:'第六卷',sprite:'assets/sprites/zhong-chen-casual.webp'},reverence:{label:'自称眷属 · 跪拜',
      sprite:'assets/sprites/zhong-chen-devotion.webp',scale:.84,offsetY:.10,
      face:{eyes:.143,mouth:.207},avatar:{x:.414,span:.30}},
      mystery_veil:{label:'神秘男子',hiddenInArchive:true,upperShadow:[
        [0.00,'rgba(10, 12, 17, 0.95)'],
        [0.15,'rgba(10, 12, 17, 0.93)'],
        [0.23,'rgba(10, 12, 17, 0.86)'],
        [0.32,'rgba(11, 13, 19, 0.56)'],
        [0.44,'rgba(11, 13, 19, 0.24)'],
        [0.58,'rgba(11, 13, 19, 0)'],
      ]}},
  };
  DIALOGUE_PORTRAITS.zhong_chen={name:'钟辰',color:'#875962',src:CHARACTERS.zhong_chen.sprite};
  for(const [id,file,label] of [
    ['entanglementWafer','entanglement-wafer','密大制 · 含糖缠结储存条（外形为改编设计）'],
    ['modified1911','modified-1911','伊斯1925 · 改装 M1911'],
    ['trapezohedron','trapezohedron','闪耀的偏方三八面体 · 复制品'],
    ['salemGeometry','salem-geometry','地窖笔记 · 银色金属条与几何草稿'],
  ]) storyProps[id]={src:'assets/props/prop-'+file+'.webp',label};
  storyProps.studioMead={...storyProps.honeyMead,label:'沈山取出的黄金蜂蜜酒'};
  for(const [id,file,label] of [
    ['entanglementOffer','cg-2-entanglement-offer','河岸 · 这不是烟'],
    ['emptyGun','cg-4-empty-gun','五朔节 · 空枪与无言的笑容'],
    ['shenRescue','cg-5-shen-rescue','仓库火场 · 不肯放弃的救援'],
  ]) storyIllustrations[id]={src:'assets/cg/'+file+'.webp',label};
  const labels={
    tsathVista:'撒托城门 · 灰雾中的塔尖、光缆与齿轮',
    nkaiRift:'恩凯祭坛 · 自心口迸发的白光与虹色球光',
    langTergos:'私人展厅 · 象牙王座上的三眼兰·提戈斯',
    nyarlathotep:'火场救援 · 黑袍人带走闫良',
    galleryAnomaly:'邵杨的目击 · 银黑物质自黑袍人心口覆盖身体',
  };
  for(const [id,label] of Object.entries(labels)) {
    const c=storyIllustrations[id];c.label=label;c.src=c.src.split('?')[0]+version;
  }
  for(const [id,file,label] of [
    ['shen_living','shen-living-corner','沈山工作室 · 孤独的生活区'],
    ['jianghai_billiards','jianghai-billiards','江海 · 桌球馆重逢'],
    ['shen_fire','shen-warehouse-fire','沈山仓库 · 火光与枯萎'],
    ['colour_departure','colour-departure','星之彩 · 逆流而上的光彩'],
    ['shen_ashes_night','shen-ashes-night','仓库废墟 · 光彩离去之后'],
    ['gallery_fire_private','gallery-fire-private','江海私人展览馆 · 火场与破门'],
    ['art_gallery_night','art-gallery-night','江海私人展览馆 · 夜间展灯'],
  ]) BACKGROUNDS[id]={src:'assets/bg/bg-'+file+'.webp',label,particle:null};
  for(const id of ['art_gallery','gallery_dark','gallery_clock']) {
    BACKGROUNDS[id].src=BACKGROUNDS[id].src.split('?')[0]+version;
  }
  const four=id=>STORY_CHAPTERS_VOL4.find(c=>c.id===id);
  const gunCue=four('4.20').cues.find(c=>c[0].includes('M1911'));
  gunCue[1].prop='modified1911';
  four('4.24').cues.push(
    ['M1911飘到了詹金的手里',{cutaway:'emptyGun',prop:null}],
    ['没有任何征兆，詹金手中的M1911爆炸开来',{cutaway:null}],
  );
  const five=id=>STORY_CHAPTERS_VOL5.find(c=>c.id===id);
  five('5.11').cues.push(['如同冰块轻轻撞击玻璃杯',{bg:'jianghai_billiards',location:'江海 · 桌球馆'}]);
  five('5.12').stage.bg='car';five('5.12').stage.location='江海 · 车内';
  five('5.12').cues.push(
    ['在灯光找不到的地方',{bg:'shen_studio',location:'沈山工作室 · 雕塑之间'}],
    ['我很快来到了沈山生活的区域',{bg:'shen_living',location:'沈山工作室 · 生活区'}],
    ['但是，邵杨，一定要安全啊',{prop:'talisman'}],
    ['我用力地点头，李组朝我微笑',{prop:null}],
    ['从橘红到深红的，熊熊燃烧的',{bg:'shen_fire',location:'仓库外 · 火光'}],
    ['我把他背了起来',{cutaway:'shenRescue',prop:null,location:'仓库火场 · 背出沈山'}],
    ['我的后背，突然空了',{cutaway:null,bg:'colour_departure',location:'仓库废墟 · 灰烬'}],
    ['火焰完全熄灭，周身皆为黑暗',{bg:'shen_ashes_night',location:'仓库废墟 · 夜色'}],
  );
})();

const priorArtForm=window.expandedArtForm;
window.expandedArtForm=(id,key,n)=>{
  if(id==='dan' && key==='4.22' && n>=2750) return n<3550 ? 'skeptic' : 'crystal';
  const inherited=priorArtForm?.(id,key,n);
  if(inherited) return inherited;
  if(id==='shao_yang' && ['4.20','4.21','4.22','4.24','4.25'].includes(key)) {
    if(key==='4.22' && n<4117) return;
    if(key==='4.24' && n>=5900 || key==='4.25') return 'yith_laststand';
    return 'yith_coat';
  }
  if(id==='dan') {
    if(key==='2.16') return n>=4576 && n<4622 ? 'offer' : 'default';
    if(key==='2.9' && n>=7965 || key==='2.10' && n<2784) return 'guard';
  }
  if(key.startsWith('5.')) {
    if(id==='shao_yang') {
      if(key==='5.1') return n<1804 ? 'ward' : (n<2473 ? 'default' : 'summer');
      if(key==='5.3' && n>=4600) return 'heart';
      if(key==='5.10') return n<1706 ? 'ward' : 'summer';
      if(key==='5.11') return (n<2149 || n>=6090) ? 'tired' : 'summer';
      if(key==='5.12') return n>=2247 ? 'tired' : 'summer';
      return 'summer';
    }
    if(id==='shao_tang') {
      if(key==='5.2') return n<2368 ? 'default' : 'worried';
      return 'worried';
    }
    if(id==='shen_shan') {
      if(key==='5.7') return (n>=3268 && n<3990) ? 'default' : 'weary';
      if(key==='5.8') return ((n>=8257 && n<9305) || n>=10375) ? 'default' : 'weary';
      if(key==='5.9' || key==='5.10') return 'default';
      if(key==='5.12') return (n<2999 || (n>=4058 && n<5816)) ? 'default' : 'weary';
      return 'weary';
    }
    if(id==='yan_liang') return 'summer';
    if(id==='li_hua') {
      if(key==='5.12') return n>=12440 ? 'field_injury' : (n>=11315 ? 'worn' : 'default');
      return 'default';
    }
    if(id==='zhong_chen' && key==='5.12') {
      return ((n>=9796 && n<9874) || (n>=10446 && n<11008)) ? 'reverence' : 'default';
    }
  }
};
const priorArtPage=window.expandedArtPage;
window.expandedArtPage=page=>{
  priorArtPage?.(page);
  const {chapterId:key,offset:n,text}=page;
  const show=(field,id)=>{page.cutaway=page.prop=page.cinema=null;page[field]=id;};
  if(key==='2.16') {
    if(n>=4576 && n<4622) show('cutaway','entanglementOffer');
    if(n===4622 || n===4636) show('prop','entanglementWafer');
  }
  if(key.startsWith('3.') && page.bg==='art_gallery') {
    page.bg=key==='3.13' ? 'art_gallery' : 'art_gallery_night';
  }
  if(key==='3.13' && n>=7545) page.bg='gallery_fire_private';
  if(key==='4.20' && n>=4489 && page.prop==='modified1911') page.prop=null;
  if(key==='4.22' && text.includes('那个多面体的线条上')) show('prop','trapezohedron');
  if(key==='4.23' && [4710,4838].includes(n)) show('prop','salemGeometry');
  if(key==='5.12' && text.includes('从旁边的柜子里拿出了个酒瓶')) show('prop','studioMead');
};
const priorArtBlocking=window.expandedArtBlocking;
window.expandedArtBlocking=pages=>{
  priorArtBlocking?.(pages);
  for(const p of pages) {
    if(p.chapterId==='5.8' && p.offset>=11180) {
      p.actors=p.actors.filter(a=>a.id!=='shen_shan');
    }
    if(p.chapterId==='5.10' && p.offset>=980 && p.offset<1700) {
      p.actors=p.actors.filter(a=>a.id!=='li_hua');
    }
    if(p.chapterId==='5.12' && p.offset>=12390) {
      p.actors=p.actors.filter(a=>a.id!=='zhong_chen');
    }
    if(!['4.20','4.21','4.22','4.24','4.25'].includes(p.chapterId)) continue;
    const form=window.expandedArtForm('shao_yang',p.chapterId,p.offset);
    if(!form) continue;
    if(p.speaker==='shao_yang') p.speakerForm=form;
    for(const a of p.actors) if(a.id==='shao_yang') a.form=form;
  }
  return pages;
};
const priorArtVolume=window.artResourceVolume;
window.artResourceVolume=(key,src,label)=>{
  const s=key+' '+src+' '+label;
  if(/entanglement|缠结储存/.test(s)) return '第二卷';
  if(/modified-1911|trapezohedron|salem-geometry/.test(s)) return '第四卷';
  if(/shen-living|jianghai-billiards|shen-warehouse-fire|colour-departure|shen-ashes|studioMead/.test(s)) return '第五卷';
  if(/gallery-fire-private|art-gallery-night/.test(s)) return '第三卷';
  return priorArtVolume?.(key,src,label);
};
