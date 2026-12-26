// 形态是独立的完整立绘。脸部和头像取样点均以本图可见范围为准。
(() => {
  const sprite = file => 'assets/sprites/' + file + '.webp';
  function costume(id, key, label, file, eyes, x, scale, extra = {}) {
    const actor = CHARACTERS[id];
    actor.forms ||= {default:{label:'日常'}};
    const creature = extra.creature;
    actor.forms[key] = {
      ...actor.forms[key], label, sprite:sprite(file), scale, build:1,
      avatar:{x, span:creature ? .62 : .34},
      face:{eyes, mouth:eyes + (creature ? .17 : .075)}, ...extra,
    };
  }
  function beast(id, key, label, file, eyes, x, scale) {
    costume(id,key,label,file,eyes,x,scale,{creature:true, offsetY:-.14});
  }
  beast('dan','tindalos','猎犬 · 四足全貌','hound',.35,.67,1.05);
  beast('dan','pursuer','猎犬 · 异形扑袭','pursuer',.32,.46,1.02);
  beast('charlie','ghoul','食尸鬼 · 完全兽化','ghoul',.39,.24,.87);
  beast('stewart','shoggoth','修格斯 · 原生质潮','mass',.38,.49,1.13);
  beast('joe','shoggoth','修格斯 · 分裂体','colony',.34,.53,.88);
  beast('grace','yith','伊斯 · 非人本体示意','cone',.18,.5,1.0);
  beast('grace','yith_cone','伊斯 · 学者圆锥态','yith-cone',.42,.50,0.98);
  costume('dan','smirk','冷笑','dan-grin',.14,.47,1.04);
  costume('dan','crystal','面部结晶','dan-crystal',.128,.48,1.04);
  costume('dan','tindalos_human','廷达罗斯 · 人形异化','dan-tindalos',.16,.48,1.03);
  costume('grace','aim','电浆瞄准','grace-aim',.154,.461,.92);
  costume('grace','ward','病号服 · 愠怒','grace-ward',.14,.53,.93);
  costume('grace','yith_human','伊斯 · 精神共鸣','grace-yith',.165,.49,.92);
  costume('charlie','arm','单臂异化','charlie-arm',.126,.44,.98);
  costume('charlie','worn','负伤','charlie-worn',.132,.54,.98);
  costume('charlie','ghoul_human','食尸鬼 · 血脉半兽化','charlie-ghoul',.155,.49,1.02);
  costume('stewart','shoggoth_human','修格斯 · 人形崩解','stewart-shoggoth',.145,.50,1.04);
  costume('joe','shoggoth_human','修格斯 · 人形异化','joe-shoggoth',.155,.50,.96);
  costume('shao_yang','ward','住院观察','shao-ward',.134,.45,.98);
  costume('shao_yang','tired','疲惫','shao-tired',.145,.5,.98);
  costume('shao_yang','heart','银黑触须','shao-heart',.143,.45,.98);
  costume('shao_yang','yith_shao','“伊斯1219”','shao-yith',.145,.53,.98,{name:'“伊斯1219”',avatar:{x:.53,span:.38},bio:'暂居邵杨身体的伊斯来客，以冷静而审慎的目光观察阿卡姆。'});
  beast('shao_yang','yith','伊斯 · 白垩纪本体','yith-1219',.105,.70,.96);
  CHARACTERS.shao_yang.forms.yith.avatar = { x: .70, span: .38 };
  costume('joe','station','车站旅客','traveller',.18,.48,.96);
  costume('joe','lady','房东太太','landlady',.17,.515,.72);
  costume('hills','bar','酒保','bartender',.158,.49,1);
  const pictures = {"mona": "mona", "duraji": "landlady", "west": "west", "editor": "editor", "pottero": "pottero", "larry": "larry", "lucia": "lucia", "nurse": "nurse", "stalker": "traveller"};
  Object.assign(DIALOGUE_PORTRAITS,{
    jensen:{name:'简森·德雷克',color:'#71938b'},
    stranger:{name:'陌生人',color:'#a7a5a0'},
    duet:{name:'查理与格蕾',color:'#9a8463'},
    hound:{name:'廷达罗斯之猎犬',color:'#728d89'},
  });
  for (const [id,file] of Object.entries({...pictures,jensen:'patient',stranger:'shade',hound:'pursuer'})) {
    const role = DIALOGUE_PORTRAITS[id];
    role.src = 'assets/portraits/v2-'+file+'.webp';
    role.crop = 1;
  }
  DIALOGUE_PORTRAITS.remote = {name:'电话里的声音', src:'assets/sprites/traveller.webp',color:'#b8a989'};
  DIALOGUE_PORTRAITS.duet.src = 'assets/portraits/team.webp';
  DIALOGUE_PORTRAITS.jensen.src = 'assets/portraits/v4-jensen.webp';
  DIALOGUE_PORTRAITS.observer = {name:'犹格·索托斯', src:'assets/portraits/yog-sothoth.webp', color:'#b7a6d8'};

  for (const id of ['teacher','parent','clerk','students','classmate']) {
    DIALOGUE_PORTRAITS[id].src = 'assets/portraits/v1-'+id+'.webp';
  }
  DIALOGUE_PORTRAITS.remote.src = 'assets/portraits/v2-shade.webp';
  DIALOGUE_PORTRAITS.editor.src = 'assets/portraits/v1-editor.webp';
  DIALOGUE_PORTRAITS.thief = {name:'受诅咒的黑影', src:'assets/portraits/v1-shade.webp', color:'#658478'};
  if (typeof Image === "undefined") return;
  for (const [id, meta] of Object.entries(CHARACTERS)) {
    if (meta.forms) for (const form of Object.values(meta.forms)) {
      if (form.sprite) {
        const image = new Image();
        image.src = form.sprite;
        form.image = image;
        Object.defineProperty(form, 'image', {enumerable:false});
      }
    }
  }
})();
