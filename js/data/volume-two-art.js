/** 第二卷演员表。id 沿用对白偏移表中的固定键，姓名遵照原著，不改动旧存档。 */
(() => {
  const people = {
    walters: ['哈维·沃尔特斯', '私家侦探', '#b38449', 1.04, 1.07, .139, .193, .535,
      '曾是记者，现经营纽约私家侦探社。身材高大，面容英俊，略显虚弱。'],
    armitage: ['亨利·亚历克斯·阿米蒂奇', '奥恩图书馆馆长', '#b78c53', .87, 1.08, .121, .183, .513,
      '密大的魔法理论专家。热情健谈，喜欢和学生分享馆藏。'],
    joe: ['乔·史都华', '密大三年级学生', '#539a8b', .89, .98, .126, .18, .462,
      '身材娇小，健谈轻快，能改变外貌和声音。'],
    carter: ['瑟蕾娜·卡特', '圣玛丽医院 · 心理医生', '#805a73', .96, .99, .151, .211, .562,
      '负责精神检查、记忆修复与心理治疗，和戴尔教授相识多年。'],
  };
  for (const [id, [name, title, color, scale, build, eyes, mouth, x, bio]] of Object.entries(people)) {
    window.CHARACTERS[id] = {
      id, name, title, color, scale, build, bio, tag: title, offsetY: .035,
      sprite: 'assets/sprites/' + id + '-profile.webp',
      face: { eyes, mouth }, avatar: { x, span: .30 },
      live2d: { breathSpeed: 1.23, breathAmp: .002, trackStrength: 10 },
      voice: {
        providerVoiceId: '', hint: title, webSpeechLang: 'zh-CN',
        webSpeechRate: id === 'joe' ? 1.09 : .97,
        webSpeechPitch: id === 'joe' ? 1.17 : id === 'carter' ? 1 : .87,
      },
    };
  }
  window.CHARACTERS.joe.forms = {
    default: { label: '学生形态' },
    shoggoth: {
      label: '原生质态', aura: 'shoggoth', tag: '独立分裂体 · 原生质',
      bio: '脱离史都华的独立个体。原生质形态供角色预览，不替换正文中她对其他人物的模仿。',
    },
  };
  // 直接使用生成图原始比例，形态切换不再叠加一层全身染色。
  const variations = {
    dan: ['tindalos', .182, .227, .398],
    charlie: ['ghoul', .167, .216, .491],
    stewart: ['shoggoth', .16, .21, .401],
    grace: ['yith', .13, .179, .507],
    joe: ['shoggoth', .146, .19, .512],
  };
  for (const [id,[key,eyes,mouth,x]] of Object.entries(variations)) {
    const form = window.CHARACTERS[id].forms[key];
    Object.assign(form, {
      sprite: 'assets/sprites/' + id + '-' + key + '.webp',
      face: { eyes, mouth }, avatar: { x, span: .26 },
    });
    // 立绘本身已画好局部异化色彩。
    delete form.tint;
  }
})();
