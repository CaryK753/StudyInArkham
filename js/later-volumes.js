window.registerSpeakers = function registerSpeakers(chapters) {
  for (const [id, roles] of Object.entries(chapters)) {
    const table = new Map();
    for (const [role, offsets] of Object.entries(roles)) {
      for (const offset of offsets) {
        if (table.has(offset)) throw new Error(id + ' 重复对白 ' + offset);
        table.set(offset, role);
      }
    }
    window.volumeSpeakers[id] = table;
  }
}

const LATER_PORTRAITS = {
  unassigned:     { name: '未署名',       color: '#b29468', src: 'assets/portraits/extra.svg' },
  leader_li:      { name: '李华（李组）', color: '#6e8f85', src: 'assets/sprites/li-hua-profile.webp' },
  gien_agen:      { name: '吉因阿耿',     color: '#7c5f78', src: 'assets/portraits/gien-agen.webp' },
  knyan_crowd:    { name: '昆扬人',       color: '#7ea8a4', src: 'assets/portraits/v3-jean.svg' },
  nelson_pickman: { name: '纳尔逊·皮克曼', color: '#967e62', src: 'assets/portraits/nelson-pickman.webp' },
  pickman_butler: { name: '皮克曼家管家', color: '#7c858c', src: 'assets/portraits/pickman-butler.webp' },
  benniu:         { name: '奔牛',         color: '#b07b5c', src: 'assets/portraits/benniu.webp' },
  serpent_man:    { name: '蛇人',         color: '#5f8a6e', src: 'assets/portraits/serpent-man.webp' },
  gu_xuanhan:     { name: '顾玄寒',       color: '#7b8fa8', src: 'assets/portraits/gu-xuanhan.webp' },
  system:         { name: '天选者系统',   color: '#6ee2f0', src: 'assets/portraits/system.webp' },
  // 第四卷新增人物铭牌
  taxi_driver:    { name: '马瑟先生',     color: '#8f7d63', src: 'assets/portraits/extra.svg' },
  yith_1096:      { name: '伊斯1096',     color: '#b89e64', src: 'assets/sprites/yith-cone.webp' },
  yith_1219:      { name: '“伊斯1219”',   color: '#d4b06a', src: 'assets/sprites/yith-cone.webp' },
  yith_1925:      { name: '伊斯1925',     color: '#c49d56', src: 'assets/sprites/yith-cone.webp' },
  yith_admin:     { name: '纳克特管理者', color: '#8ab4b8', src: 'assets/sprites/yith-cone.webp' },
  yith_soldier:   { name: '伊斯士兵',     color: '#8d9e90', src: 'assets/sprites/yith-cone.webp' },
  yith_broadcast: { name: '纳克特广播',   color: '#7da8b0', src: 'assets/portraits/extra.svg' },
  // 伪装身份加引号「“伊斯1219”」暗示存疑；自 4.19 @3725 格蕾揭穿后由 correctVoice 切为「伊斯1925」
  yith_shao:      { name: '“伊斯1219”',   color: '#a8b8be', src: 'assets/sprites/shao-academy.webp' },
  gu_daxia:       { name: '顾大侠（伊斯）', color: '#8fa698', src: 'assets/sprites/yith-cone.webp' },
  tv_anchor:      { name: '新闻播报员',   color: '#7d8a96', src: 'assets/portraits/extra.svg' },
  future_shao:    { name: '未来的邵杨',   color: '#e6b86a', src: 'assets/sprites/shao-academy.webp' },
  junior_voice:   { name: '科考后辈',     color: '#8c9aa4', src: 'assets/portraits/extra.svg' },
  cotton_mather:  { name: '小柯顿·马瑟', color: '#7a685b', src: 'assets/portraits/extra.svg' },
  salem_mather:   { name: '马瑟大人（1692）', color: '#5c4648', src: 'assets/portraits/extra.svg' },
  salem_guard:    { name: '塞勒姆警卫',   color: '#6b6a64', src: 'assets/portraits/extra.svg' },
  black_man:      { name: '黑皮肤的男人', color: '#473c5c', src: 'assets/portraits/extra.svg' },
  keziah:         { name: '凯夏·梅森',    color: '#7b5468', src: 'assets/portraits/extra.svg' },
  oberon:         { name: '奥伯伦·詹金', color: '#6b4248', src: 'assets/portraits/extra.svg' },
  elder_thing:    { name: '古老者',       color: '#5a8a88', src: 'assets/portraits/extra.svg' },
  shoggoth:       { name: '修格斯（修叽）', color: '#4c5e63', src: 'assets/portraits/extra.svg' },
  flying_polyp:   { name: '飞天水螅',     color: '#5c527a', src: 'assets/portraits/extra.svg' },
  jensen:         { name: '简森·德雷克', color: '#8f8468', src: 'assets/portraits/extra.svg' },
  xiaowei:        { name: '维莱娜（小维）', color: '#9a7888', src: 'assets/portraits/extra.svg' },
  mazurewicz:     { name: '马祖尔维奇',   color: '#8f7d6e', src: 'assets/portraits/extra.svg' },
  brown_jenkin:   { name: '布朗·詹金',   color: '#5c4b42', src: 'assets/portraits/extra.svg' },
  freeborn:       { name: '弗利伯恩教授', color: '#6d7c86', src: 'assets/portraits/extra.svg' },
  ellie:          { name: '艾莉·德斯罗切斯', color: '#c4a892', src: 'assets/portraits/extra.svg' },
  wilmarth:       { name: '威尔玛斯教授', color: '#7a8a8e', src: 'assets/portraits/extra.svg' },
  miskatonic_boy: { name: '后桌男生',     color: '#8f999e', src: 'assets/portraits/extra.svg' },
  dark_voice:     { name: '黑暗中的声音', color: '#584c70', src: 'assets/portraits/extra.svg' },
  outsider:       { name: '神秘男子',     color: '#5e5668', src: 'assets/portraits/extra.svg' },
  ancient_girl:   { name: '苍山女孩',     color: '#c8a898', src: 'assets/portraits/extra.svg' },
};
for (const [id, meta] of Object.entries(LATER_PORTRAITS)) {
  window.DIALOGUE_PORTRAITS[id] = { name: meta.name, src: meta.src, color: meta.color };
}

