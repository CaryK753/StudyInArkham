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

for (const [id, name] of Object.entries({
  unassigned: '未署名', shao_tang: '邵堂', shen_shan: '沈山', yan_liang: '闫良', leader_li: '李组',
})) {
  window.DIALOGUE_PORTRAITS[id] = {name, src: 'assets/portraits/extra.svg', color: '#b29468'};
}

