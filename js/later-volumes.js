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
  unassigned:     { name: '未署名',       color: '#b29468' },
  leader_li:      { name: '李华（李组）', color: '#6e8f85' },
  li_hua:         { name: '李华',         color: '#6e8f85' },
  lin_xian:       { name: '林娴',         color: '#8f7aa8' },
  jean:           { name: '让·雅布',      color: '#a88ec2' },
  gien_agen:      { name: '吉因阿耿',     color: '#7c5f78' },
  nelson_pickman: { name: '纳尔逊·皮克曼', color: '#967e62' },
  pickman_butler: { name: '皮克曼家管家', color: '#7c858c' },
  benniu:         { name: '奔牛',         color: '#b07b5c' },
  serpent_man:    { name: '蛇人',         color: '#5f8a6e' },
  gu_xuanhan:     { name: '顾玄寒',       color: '#7b8fa8' },
  system:         { name: '天选者系统',   color: '#7c8798' },
};
for (const [id, meta] of Object.entries(LATER_PORTRAITS)) {
  window.DIALOGUE_PORTRAITS[id] = { name: meta.name, src: 'assets/portraits/extra.svg', color: meta.color };
}

