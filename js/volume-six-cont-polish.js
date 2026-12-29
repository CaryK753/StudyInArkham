// 第六卷续写精修层（6.17–6.26）：接入新增原著级立绘、背景、线索道具、CG 切镜与细腻音效特效。
// 独立于 Codex 维护的 volume-six-canon-art.js / volume-six-support-art.js，避免覆盖冲突。
(() => {
  const six = id => window.STORY_CHAPTERS_VOL6?.find(c => c.id === id);

  // 逐章补充高光动作节拍的音效、特效与道具分页锚点
  const extraCues = {
    '6.17': [
      ['像是同时被人按下了静音键，整', { bgm: 'unseen_horrors', sfx: 'hall_dread_drone', effect: 'omen' }],
      ['“是夜魇！”', {}],
      ['面的三只夜魇狠狠撞在银弧上', { sfx: 'shimmer_swell', effect: 'flash' }],
      ['“快下台阶，去中央喷泉。”', {}],
      ['邵杨一把捞起脚边的小黑猫夹在腋下，左手飞快掐诀。', { sfx: 'burst', effect: 'flash' }],
    ],
    '6.18': [
      ['“咪呜”', { sfx: 'cat' }],
      ['“啪嗒，啪嗒”', { sfx: 'hall_steps' }],
      ['今天遇到了件奇怪的事…到了明天一切会恢复正常。', {}],
      ['三面顶天立地的书架发出细微的“咯吱”', { sfx: 'wooden_creak', effect: 'omen' }],
      ['窗外，厚重的落地玻璃发出不堪重负的“咔嚓”龟裂声', { sfx: 'glass', effect: 'quake' }],
      ['像开闸的洪水一样涌进了邵杨的脑海', { sfx: 'mind_surge', effect: 'flash' }],
    ],
    '6.19': [
      ['炽白的克图格亚系活火焰脱手甩出。', { sfx: 'burst', effect: 'flash' }],
      ['“往左打，别踩死刹车，松', { sfx: 'horn', effect: 'shock' }],
      ['扶手箱里有急救包', {}],
      ['“这东西是刚才在西班牙餐厅男洗手间那个大块头身上搜', {}],
    ],
    '6.20': [
      ['奈亚银小刀', {}],
      ['蓝墨水色稀释原初之水', {}],
      ['四发子弹的半自动手枪放进奥萝拉发凉的掌心。', {}],
      ['咔哒。浴室门开了。', { sfx: 'door', cast: ['shao_yang', 'aurora'] }],
      ['拿起茶几上那枚刻着阿斯平沃尔族徽的银质钥匙印章', {}],
      ['邵杨浑身一紧，想也没想，反手啪的', { sfx: 'tape_click', effect: 'omen', location: '204室 · 熄灯窥视' }],
      ['咔哒一声轻响，室内连通门从 205 那侧', { sfx: 'door' }],
    ],
    '6.21': [
      ['老旧的黄铜门锁像酥脆饼干一样崩碎', { sfx: 'door', effect: 'shock' }],
      ['哗啦两声脆响。', { sfx: 'burst', effect: 'flash' }],
      ['噼里啪啦一串震耳爆响。', { sfx: 'lightning_gun', effect: 'flash' }],
      ['奈亚银小刀专破法术造物与异常躯', { sfx: 'wax_crack' }],
      ['把最后三分之一瓶稀释原初之水一口全灌进了喉咙里。', { sfx: 'pour' }],
      ['邵杨脚步没顿，奔跑中左手屈指一弹', { sfx: 'burst', effect: 'shock' }],
      ['（现在，低头右倾三十度，别停', { sfx: 'yith_swap', effect: 'warp' }],
      ['砰的一声闷响。', { sfx: 'burst', effect: 'flash' }],
      ['金发男人绿眼睛里的凶光很快散了', { sfx: 'table_slam' }],
      ['205 室的房门小心推开了一条缝', { sfx: 'door' }],
      ['只响了两声，听筒里便接通了，传', { sfx: 'phone_ring_vintage' }],
    ],
    '6.22': [
      ['那扇厚重得足有十厘米，刻着', { sfx: 'door', effect: 'quake' }],
      ['年轻男人嗤笑了一声，大步跨进屋，胳膊一抡', { sfx: 'table_slam', effect: 'quake' }],
      ['他单手摸进脏兮兮的冲锋衣内袋，掏', { sfx: 'table_slam' }],
      ['啪地一声扣上听筒，韦恩斯科特站起身，拍掉', { sfx: 'phone_hangup' }],
    ],
    '6.23': [
      ['沉重的双开防爆铁门伴着机括轻响向', { sfx: 'door' }],
      ['格蕾没有急着开口，蹲下身，', { sfx: 'page', effect: 'omen' }],
      ['评估室的磨砂玻璃门准时打开。瑟蕾娜微笑', { sfx: 'door' }],
    ],
    '6.24': [
      ['圣玛丽医院住院部三楼的单人特护病房里，碘伏', { sfx: 'table_slam' }],
      ['格蕾把那摞沉重的笔记本咚一声放上床头柜，叠腿坐', { sfx: 'table_slam' }],
      ['听着两人的脚步声拐进电梯厅', { sfx: 'chimes' }],
      ['邵杨顾不上小腹的缝合线，松开输', { sfx: 'door', effect: 'omen' }],
      ['邵杨飞快按下快门把床板背面的指甲刻痕拍进手机', { sfx: 'camera_shutter_vintage' }],
    ],
    '6.25': [
      ['立刻从风衣内袋摸出一支黑色便携录音笔', { sfx: 'tape_click' }],
      ['“她叫…唔，嘶…不行。', { sfx: 'mind_surge', effect: 'shock' }],
      ['那枚燃烧之眼五芒星项链', {}],
      ['“千真万确，就是他。”', { sfx: 'glass', effect: 'flash' }],
      ['啪的一声，李华合上沉重的加密笔记', { sfx: 'table_slam' }],
    ],
    '6.26': [
      ['重型越野车正低声轰鸣着预热', { sfx: 'engine' }],
      ['“安让我顺手捎给你的。', {}],
      ['一个身披深褐羊绒大衣', { bgm: 'ossuary_rest', sfx: 'clock' }],
    ],
  };

  for (const [id, list] of Object.entries(extraCues)) {
    const ch = six(id);
    if (!ch) continue;
    for (const [anchor, patch] of list) {
      if (!ch.cues.some(([x]) => x === anchor)) ch.cues.push([anchor, patch]);
    }
  }

  // 独立配角立绘（reed / morris / chaos_investigator / wainscott）已由 volume-six-cast-art.js 接管，此处不再覆写

  const CLOSEUP_PROPS = new Set([
    'starSeedPlate', 'speciesRecord', 'repeatedDiary', 'aspinwallSeal',
    'schoolSignNotebook', 'medicalKit', 'nyarlathotepKnife', 'primalWater',
    'modified1911', 'talisman',
  ]);

  const prevPage = window.expandedArtPage;
  window.expandedArtPage = p => {
    prevPage?.(p);
    const { chapterId: id, offset: n, text: t = '' } = p;
    const show = (field, key) => {
      p.prop = p.cutaway = p.cinema = null;
      p[field] = key;
      p.shot = null;
    };

    // 6.17：夕阳之城专属露台背景 + 星之种图鉴 + 夜魇合围 CG
    if (id === '6.17') {
      if (p.bg === 'dreamlands_sky' || p.bg === 'dream_marble_steps') {
        p.bg = 'sunset_city_vista';
      }
      if (t.includes('The Star Seed…星之种')) show('prop', 'starSeedPlate');
      if (n >= 8009 && n < 8295 && !p.cutaway && !p.prop) show('cutaway', 'nightgauntRing');
    }

    // 6.18：无尽铁门血水走廊 + 书房背景 + SPECIES 病历与循环日记道具
    if (id === '6.18') {
      if (p.bg === 'wardHall') p.bg = 'iron_door_corridor';
      if (p.bg === 'library') p.bg = 'private_study_clear';
      if (t.includes('SPECIES 医疗中心 病历。')) show('prop', 'speciesRecord');
      if (t.includes('今天遇到了件奇怪的事…到了明天一切会恢复正常。')) show('prop', 'repeatedDiary');
    }

    // 6.19：破窗书房 / 铁门走廊 / 崩塌夕阳露台 + 急救包 + 阿斯平沃尔钥匙印章
    if (id === '6.19') {
      if (p.bg === 'library') p.bg = 'private_study_clear';
      if (p.bg === 'wardHall') p.bg = 'iron_door_corridor';
      if (p.bg === 'dreamlands_sky') p.bg = 'sunset_city_vista';
      if (t.includes('先处理伤口吧，扶手箱里有急救包')) show('prop', 'medicalKit');
      if (t.includes('这东西是刚才在西班牙餐厅男洗手间那个大块头身上搜出来的。')) show('prop', 'aspinwallSeal');
    }

    // 6.20：旅馆盘点装备（奈亚银小刀）、阿斯平沃尔钥匙印章与交托手枪（四发子弹）
    if (id === '6.20') {
      if (t.includes('四发子弹的半自动手枪放进奥萝拉发凉的掌心')) show('prop', 'modified1911');
      else if (t.includes('拿起茶几上那枚刻着阿斯平沃尔族徽的银质钥匙印章')) show('prop', 'aspinwallSeal');
      else if (t.includes('那把几乎无视常规物理防御的奈亚银小刀') || t.includes('他把奈亚银小刀藏进右袖')) show('prop', 'nyarlathotepKnife');
    }

    // 6.21：雨夜激战核心道具特写（银刀破魔、饮用原初之水、寻龙纸符绊倒火人）
    if (id === '6.21') {
      if (t.includes('奈亚银小刀专破法术')) show('prop', 'nyarlathotepKnife');
      else if (t.includes('最后三分之一瓶稀释原初之水一口全灌进了喉咙里')) show('prop', 'primalWater');
      else if (t.includes('寻龙法物神纸符甩了出去')) show('prop', 'talisman');
    }

    // 6.22–6.23 说话者署名与头像统一交由 volume-six-cast-art.js / volume-six-scene-art.js 管理

    // 6.25：高中 A 素描本上歪扭五芒星与燃烧竖瞳
    if (id === '6.25' && t.includes('燃烧之眼五芒星项链')) {
      show('prop', 'schoolSignNotebook');
    }

    // 6.26：安转交的御寒物神符牌铁盒
    if (id === '6.26' && t.includes('给你新刻的备用护符')) {
      show('prop', 'talisman');
    }
  };

  const prevBlocking = window.expandedArtBlocking;
  window.expandedArtBlocking = pages => {
    prevBlocking?.(pages);
    for (const p of pages) {
      if (CLOSEUP_PROPS.has(p.prop) || p.cutaway === 'nightgauntRing') {
        p.actors = [];
        p.shot = null;
        continue;
      }

      // 6.17：伦道夫·卡特正式登场至冲下喷泉前，同台展示卡特与邵杨（需要时含乌撒黑猫）
      if (p.chapterId === '6.17' && !p.cutaway && !p.prop && !p.cinema) {
        const n = p.offset;
        if (n >= 3014 && n < 8443) {
          const withCat = p.speaker === 'ulthar_cat' || /黑猫|小家伙|乌撒/.test(p.text || '');
          const ids = withCat ? ['shao_yang', 'ulthar_cat', 'randolph_carter'] : ['shao_yang', 'randolph_carter'];
          p.actors = ids.map((id, i) => ({
            id,
            x: ids.length === 2 ? (i === 0 ? -0.52 : 0.52) : (i - 1) * 0.68,
            form: id === 'shao_yang' ? 'memory_shirt' : 'default',
            emotion: p.speaker === id ? (p.emotion || 'neutral') : 'neutral',
            active: !p.speaker || p.speaker === id,
          }));
          p.shot = null;
        }
      }

      // 6.22 同台站位由 volume-six-scene-art.js 接管（使用专属 reed / chaos_investigator / wainscott 立绘）
    }
    return pages;
  };
})();
