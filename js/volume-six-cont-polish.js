// 第六卷续写精修层（第六版 V6 · 6.17–6.26）：接入新增原著级立绘、背景、线索道具、CG 切镜与细腻音效特效。
// 独立于 Codex 维护的 volume-six-canon-art.js / volume-six-support-art.js，避免覆盖冲突。
(() => {
  const six = id => window.STORY_CHAPTERS_VOL6?.find(c => c.id === id);

  // 逐章补充高光动作节拍的音效、特效与道具分页锚点（全部基于 V6 正文）
  const extraCues = {
    '6.17': [
      ['温和的鲁特琴弦歌停了。', { bgm: 'unseen_horrors', sfx: 'hall_dread_drone', effect: 'omen' }],
      ['冲在最前面的三只夜魇狠狠撞在银弧上', { sfx: 'shimmer_swell', effect: 'flash' }],
      ['“快下台阶，去中央喷泉。”', {}],
      ['邵杨一把捞起脚边的小黑猫夹在腋下，左手飞快掐诀。', { sfx: 'burst', effect: 'flash' }],
    ],
    '6.18': [
      ['越往走廊深处走，脚下的暗红血水反而浅了下去', { sfx: 'hall_steps' }],
      ['抬头那一行大字也是 SPECIES。', { sfx: 'page', effect: 'omen' }],
      ['6月30日。今天遇到了件奇怪的事情', {}],
      ['墙上那几排画出来的书柜微微晃了晃', { sfx: 'wooden_creak', effect: 'omen' }],
      ['窗框裂开了一道口子。', { sfx: 'glass', effect: 'quake' }],
      ['手心一热，邵杨眼前忽然多了个小小的屏幕。', { sfx: 'mind_surge', effect: 'flash' }],
    ],
    '6.19': [
      ['一团橘红的活火焰脱手甩出。', { sfx: 'burst', effect: 'flash' }],
      ['“往左打，别踩死刹车，松油门轻点。”', { sfx: 'horn', effect: 'shock' }],
      ['奥萝拉拉开扶手箱，取出一个红布包。', {}],
      ['口袋里果然有那么个小东西', {}],
    ],
    '6.20': [
      ['那把顺手的奈亚银小刀也在。', {}],
      ['瓶底只剩勉强够咽最后一口的稀释原初之水', {}],
      ['深蓝色外壳上还贴着几张可爱贴纸的掌上游戏机。', {}],
      ['咔哒。浴室门开了。', { sfx: 'door', cast: ['shao_yang', 'aurora'] }],
      ['目光落在台灯光下那枚纯银钥匙印章上。', {}],
      ['邵杨浑身一紧，想也没想，反手啪的一声按灭了床头台灯。', { sfx: 'tape_click', effect: 'omen', location: '204室 · 熄灯窥视' }],
      ['咔哒一声轻响，室内连通门从 205 那侧反锁合拢。', { sfx: 'door' }],
    ],
    '6.21': [
      ['砰的一声闷响。', { sfx: 'door', effect: 'shock' }],
      ['淡蓝色的火苗呼地蹿了起来', { sfx: 'burst', effect: 'flash' }],
      ['砰。砰。', { sfx: 'lightning_gun', effect: 'flash' }],
      ['他把小刀横过来，擦着怪物的脸削了下去。', { sfx: 'wax_crack' }],
      ['把瓶底最后那一口稀释原初之水一口全灌进了喉咙里。', { sfx: 'pour' }],
      ['邵杨一刀扎进那条断线上，把它钉进了湿透的地毯。', { sfx: 'yith_swap', effect: 'warp' }],
      ['金发男人绿眼睛里的凶光很快散了', { sfx: 'table_slam' }],
      ['奥萝拉出来以后，走的第一步就踩在了一片碎玻璃上。', { sfx: 'door' }],
      ['“接通了。你要找的那位先生，在等你亲口告诉他。”', { sfx: 'phone_ring_vintage' }],
    ],
    '6.22': [
      ['厚厚的橡木门连同那只给踩扁了的黄铜门吸一齐拍到了墙上', { sfx: 'door', effect: 'quake' }],
      ['“现在可以谈了。”韦恩斯科特拖了张椅子过来', { sfx: 'table_slam' }],
      ['“查理，你呢？”', { sfx: 'page', effect: 'omen' }],
      ['电话那头有个人很轻地吸了一下鼻子。', { sfx: 'phone_hangup' }],
    ],
    '6.23': [
      ['“别看它！”', { sfx: 'door' }],
      ['他手上托着一小片紫色的蜡。', { sfx: 'page', effect: 'omen' }],
      ['证人休息室门外，有两名皮克曼基金会的特派员。', { sfx: 'door' }],
    ],
    '6.24': [
      ['“这是你缺的地质学笔记，邵杨。', { sfx: 'table_slam' }],
      ['那边是医院副楼。', { sfx: 'chimes' }],
      ['邵杨打开手机上的手电，趴在地上往上一照', { sfx: 'camera_shutter_vintage' }],
    ],
    '6.25': [
      ['五芒星挂坠翻了个身，背面有几道弯弯曲曲的细纹。', { sfx: 'tape_click' }],
      ['“点到她的时候没人应，老师又念了一遍。', { sfx: 'mind_surge', effect: 'shock' }],
      ['那是他花了一节自习课的工夫偷偷描在蓝皮本子上的一个五角星。', {}],
      ['李华点了点鼠标，俯下身子，把屏幕上的两张图挪到了一起。', { sfx: 'glass', effect: 'flash' }],
      ['李华写了四页信纸。', { sfx: 'table_slam' }],
    ],
    '6.26': [
      ['“给你的。”丹把铁盒递了过来', {}],
      ['皮克曼家的那台老式留声机又空转了两圈。', { bgm: 'moonlight_hall', sfx: 'clock' }],
    ],
  };

  for (const [id, list] of Object.entries(extraCues)) {
    const ch = six(id);
    if (!ch) continue;
    for (const [anchor, patch] of list) {
      if (!ch.cues.some(([x]) => x === anchor)) ch.cues.push([anchor, patch]);
    }
  }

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

    // 6.17：星之种图鉴 + 夜魇合围 CG
    if (id === '6.17') {
      if (t.includes('The Star Seed…星之种')) show('prop', 'starSeedPlate');
      if (n >= 7627 && n < 8017 && !p.cutaway && !p.prop) show('cutaway', 'nightgauntRing');
    }

    // 6.18：无尽铁门血水走廊 + 书房背景 + SPECIES 病历与循环日记道具
    if (id === '6.18') {
      if (p.bg === 'wardHall') p.bg = 'iron_door_corridor';
      if (p.bg === 'library') p.bg = 'private_study_clear';
      if (t.includes('抬头那一行大字也是 SPECIES')) show('prop', 'speciesRecord');
      if (t.includes('6月30日。今天遇到了件奇怪的事情')) show('prop', 'repeatedDiary');
    }

    // 6.19：破窗书房 / 铁门走廊 / 崩塌夕阳露台 + 急救包 + 阿斯平沃尔钥匙印章 + 原初之水
    if (id === '6.19') {
      if (p.bg === 'library') p.bg = 'private_study_clear';
      if (p.bg === 'wardHall') p.bg = 'iron_door_corridor';
      if (p.bg === 'dreamlands_sky') p.bg = 'sunset_city_vista';
      if (t.includes('奥萝拉拉开扶手箱，取出一个红布包')) show('prop', 'medicalKit');
      if (t.includes('原初之水只剩下瓶底浅浅一口')) show('prop', 'primalWater');
      if (t.includes('口袋里果然有那么个小东西')) show('prop', 'aspinwallSeal');
    }

    // 6.20：旅馆盘点装备（奈亚银小刀、原初之水）与阿斯平沃尔钥匙印章
    if (id === '6.20') {
      if (t.includes('目光落在台灯光下那枚纯银钥匙印章上')) show('prop', 'aspinwallSeal');
      else if (t.includes('那把顺手的奈亚银小刀也在')) show('prop', 'nyarlathotepKnife');
      else if (t.includes('瓶底只剩勉强够咽最后一口的稀释原初之水')) show('prop', 'primalWater');
    }

    // 6.21：雨夜激战核心道具特写（银刀、饮用瓶底最后一口原初之水）
    if (id === '6.21') {
      if (t.includes('指尖抵住奈亚银小刀的刀柄')) show('prop', 'nyarlathotepKnife');
      else if (t.includes('把瓶底最后那一口稀释原初之水一口全灌进了喉咙里')) show('prop', 'primalWater');
    }

    // 6.25：蓝皮本子上的歪扭五芒星与燃烧竖瞳
    if (id === '6.25' && t.includes('偷偷描在蓝皮本子上的一个五角星')) {
      show('prop', 'schoolSignNotebook');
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
        if (n >= 2920 && n < 8017) {
          const withCat = p.speaker === 'ulthar_cat' || /黑猫|小家伙|乌撒/.test(p.text || '');
          const ids = withCat ? ['shao_yang', 'ulthar_cat', 'randolph_carter'] : ['shao_yang', 'randolph_carter'];
          p.actors = ids.map((id, i) => ({
            id,
            x: ids.length === 2 ? (i === 0 ? -0.52 : 0.52) : (i - 1) * 0.68,
            form: id === 'shao_yang' ? 'dream_conscious' : 'default',
            emotion: p.speaker === id ? (p.emotion || 'neutral') : 'neutral',
            active: !p.speaker || p.speaker === id,
          }));
          p.shot = null;
        }
      }
    }
    return pages;
  };
})();
