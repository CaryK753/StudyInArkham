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
};
for (const [id, meta] of Object.entries(LATER_PORTRAITS)) {
  window.DIALOGUE_PORTRAITS[id] = { name: meta.name, src: meta.src, color: meta.color };
}

