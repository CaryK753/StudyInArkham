// 第六卷续写精修层（6.17–6.26）：接入新增原著级立绘、背景、线索道具、CG 切镜与细腻音效特效。
// 独立于 Codex 维护的 volume-six-canon-art.js / volume-six-support-art.js，避免覆盖冲突。
(() => {
  const six = id => window.STORY_CHAPTERS_VOL6?.find(c => c.id === id);

  // 逐章补充高光动作节拍的音效、特效与道具分页锚点
  const extraCues = {
    '6.17': [
      ['街市上的欢笑与汽车轰鸣仿佛被人瞬间按下了静音键', { bgm: 'unseen_horrors', sfx: 'hall_dread_drone', effect: 'omen' }],
      ['是夜魇！！', {}],
      ['冲在最前方的三只夜魇撞在银弧上', { sfx: 'shimmer_swell', effect: 'flash' }],
      ['快下台阶，去中央喷泉！', {}],
      ['一团炽烈耀眼的克图格亚系活火焰轰然炸开', { sfx: 'burst', effect: 'flash' }],
    ],
    '6.18': [
      ['“咪呜”', { sfx: 'cat' }],
      ['“啪嗒、啪嗒”', { sfx: 'hall_steps' }],
      ['今天遇到了件奇怪的事……到了明天一切会恢复正常。', {}],
      ['三面顶天立地的书架开始发出细微的“咯吱”', { sfx: 'wooden_creak', effect: 'omen' }],
      ['窗外，厚重的落地玻璃骤然发出不堪重负的“咔嚓”龟裂声！', { sfx: 'glass', effect: 'shake' }],
      ['犹如决堤的洪水', { sfx: 'mind_surge', effect: 'flash' }],
    ],
    '6.19': [
      ['炽白耀眼的克图格亚系活火焰猛然脱手甩出！', { sfx: 'burst', effect: 'flash' }],
      ['“左边！打左！别踩死急刹', { sfx: 'horn', effect: 'shake' }],
      ['扶手箱里有急救包', {}],
      ['这东西是刚才从袭击我们的那具肉傀儡身上搜出来的。', {}],
    ],
    '6.20': [
      ['奈亚银小刀', {}],
      ['蓝墨水色稀释原初之水', {}],
      ['那把装了四发子弹的手枪塞进奥萝拉发凉的掌心', {}],
      ['咔哒。浴室门推开了。', { sfx: 'door', cast: ['shao_yang', 'aurora'] }],
      ['拿起茶几上那枚刻着阿斯平沃尔族徽的银质钥匙印章', {}],
      ['反手“啪”地一声按灭了床头台灯！', { sfx: 'tape_click', effect: 'omen', location: '204室 · 熄灯窥视' }],
      ['咔哒一声轻响，连通门从内侧反锁合拢。', { sfx: 'door' }],
    ],
    '6.21': [
      ['老旧的黄铜门锁像饼干一样', { sfx: 'door', effect: 'shake' }],
      ['团炽白耀眼的克图格亚系活火焰擦着 204 室门框', { sfx: 'burst', effect: 'flash' }],
      ['噼里啪啦——轰！！', { sfx: 'lightning_gun', effect: 'flash' }],
      ['奈亚银小刀无视一切常规防御', { sfx: 'wax_crack' }],
      ['最后三分之一瓶稀释原初之水一口全灌进了喉咙！', { sfx: 'pour' }],
      ['寻龙法民俗物神纸符精准甩了出去！', { sfx: 'burst', effect: 'shake' }],
      ['（就是现在！低头右倾三十度！', { sfx: 'yith_swap', effect: 'warp' }],
      ['伴随着刺耳的诡异枪响', { sfx: 'burst', effect: 'flash' }],
      ['手里的刻纹左轮“哐当”一声掉在地上。', { sfx: 'table_slam' }],
      ['205 室的房门小心翼翼地推开一条缝', { sfx: 'door' }],
      ['仅仅响了两声，听筒那头便立刻接通', { sfx: 'phone_ring_vintage' }],
    ],
    '6.22': [
      ['会议室那扇厚重得足有十厘米', { sfx: 'door', effect: 'shake' }],
      ['“哐当”一声狠狠砸在了长条橡木桌正中央！', { sfx: 'table_slam', effect: 'quake' }],
      ['白金校徽“啪”地拍在桌面咖啡渍上', { sfx: 'table_slam' }],
      ['韦恩斯科特“啪”地一声干脆利落地扣上听筒', { sfx: 'phone_hangup' }],
    ],
    '6.23': [
      ['厚重的双开防爆铁门伴随着机括轻响', { sfx: 'door' }],
      ['格蕾没有急着说话，她蹲下身', { sfx: 'page', effect: 'omen' }],
      ['评估室的磨砂玻璃门准时推开', { sfx: 'door' }],
    ],
    '6.24': [
      ['随手把不锈钢镊子“哐当”一声丢进银色托盘里', { sfx: 'table_slam' }],
      ['格蕾把那摞沉重的笔记本“咚”地一声', { sfx: 'table_slam' }],
      ['电梯门“叮”地一声合拢', { sfx: 'chimes' }],
      ['推开了那扇半掩着的特护病房门！', { sfx: 'door', effect: 'omen' }],
      ['邵杨飞快按下快门把床板背面的指甲刻痕清晰拍进手机', { sfx: 'camera_shutter_vintage' }],
    ],
    '6.25': [
      ['黑色便携录音笔按下开关摆在茶几中央', { sfx: 'tape_click' }],
      ['“他叫……唔！嘶……不行！', { sfx: 'mind_surge', effect: 'shake' }],
      ['一个燃烧着熊熊烈焰的扭曲五芒星', {}],
      ['我脑子里那层封存了两年的认知黑雾就像被重锤砸碎的玻璃', { sfx: 'glass', effect: 'flash' }],
      ['李华猛地合上沉重的加密笔记本电脑', { sfx: 'table_slam' }],
    ],
    '6.26': [
      ['三辆极地越野车引擎咆哮', { sfx: 'engine' }],
      ['安让我顺手转交给你的', {}],
      ['手里端着的热咖啡瓷杯“啪”地一声脱手跌碎', { sfx: 'porcelain_shatter', effect: 'shock' }],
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
      if (t.includes('The Star Seed……星之种')) show('prop', 'starSeedPlate');
      if (n >= 6860 && n < 7060 && !p.cutaway && !p.prop) show('cutaway', 'nightgauntRing');
    }

    // 6.18：无尽铁门血水走廊 + 书房背景 + SPECIES 病历与循环日记道具
    if (id === '6.18') {
      if (p.bg === 'wardHall') p.bg = 'iron_door_corridor';
      if (p.bg === 'library') p.bg = 'private_study_clear';
      if (t.includes('SPECIES 医疗中心 病历。')) show('prop', 'speciesRecord');
      if (t.includes('今天遇到了件奇怪的事……到了明天一切会恢复正常。')) show('prop', 'repeatedDiary');
    }

    // 6.19：破窗书房 / 铁门走廊 / 崩塌夕阳露台 + 急救包 + 阿斯平沃尔钥匙印章
    if (id === '6.19') {
      if (p.bg === 'library') p.bg = 'private_study_clear';
      if (p.bg === 'wardHall') p.bg = 'iron_door_corridor';
      if (p.bg === 'dreamlands_sky') p.bg = 'sunset_city_vista';
      if (t.includes('扶手箱里有急救包')) show('prop', 'medicalKit');
      if (t.includes('这东西是刚才从袭击我们的那具肉傀儡身上搜出来的。')) show('prop', 'aspinwallSeal');
    }

    // 6.20：旅馆盘点装备（奈亚银小刀）、阿斯平沃尔钥匙印章与交托手枪（四发子弹）
    if (id === '6.20') {
      if (t.includes('那把装了四发子弹的手枪塞进奥萝拉发凉的掌心')) show('prop', 'modified1911');
      else if (t.includes('拿起茶几上那枚刻着阿斯平沃尔族徽的银质钥匙印章')) show('prop', 'aspinwallSeal');
      else if (t.includes('奈亚银小刀')) show('prop', 'nyarlathotepKnife');
    }

    // 6.21：雨夜激战核心道具特写（银刀破魔、饮用原初之水、寻龙纸符绊倒火人）
    if (id === '6.21') {
      if (t.includes('奈亚银小刀无视一切常规防御')) show('prop', 'nyarlathotepKnife');
      else if (t.includes('最后三分之一瓶稀释原初之水一口全灌进了喉咙！')) show('prop', 'primalWater');
      else if (t.includes('寻龙法民俗物神纸符精准甩了出去！')) show('prop', 'talisman');
    }

    // 6.22–6.23 说话者署名与头像统一交由 volume-six-cast-art.js / volume-six-scene-art.js 管理

    // 6.25：高中 A 素描本上歪扭五芒星与燃烧竖瞳
    if (id === '6.25' && t.includes('一个燃烧着熊熊烈焰的扭曲五芒星')) {
      show('prop', 'schoolSignNotebook');
    }

    // 6.26：安转交的御寒物神符牌铁盒
    if (id === '6.26' && t.includes('安让我顺手转交给你的')) {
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
        if (n >= 2070 && n < 7420) {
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
