// 所有区间为 UTF-16 原文坐标。先处理说话者，再做分镜、角色摆位和头像。
const innerVisitor = {
  '2.4': [1894,1955,2121,2161,2229,2267],
  '2.10': [9686,9723,9753],
  '2.11': [1471,1580,3610,3867,5321,5396,5439,5514,6285],
};

function vol4ShaoLabel(id, at) {
  if (!id || !id.startsWith('4.')) return null;
  if ((id === '4.19' && at >= 3658) || ['4.20', '4.21', '4.22', '4.24', '4.25'].includes(id)) {
    return '伊斯1925';
  }
  if (['4.15', '4.17', '4.19'].includes(id)
    || (id === '4.4' && at >= 2588)
    || (id === '4.18' && at >= 3900)) {
    return '“伊斯1219”';
  }
  return null;
}

function correctVoice(page) {
  const {chapterId:id, offset:at} = page;
  const within = (lo,hi) => at >= lo && at < hi;
  if (id.startsWith('4.') && Array.isArray(page.actors)) {
    const disguiseLabel = vol4ShaoLabel(id, at);
    if (disguiseLabel) {
      for (const actor of page.actors) {
        if (actor.id === 'shao_yang') actor.label = disguiseLabel;
      }
    }
  }
  if (id === '2.interlude') {
    // 整理说明、日期和缺文标记均属档案注释。
    if (page.thought) {
      page.speaker = undefined;
      page.dialogue = page.thought = false;
    }
    return;
  }
  if (id === '2.16' && at === 4539) {
    page.speaker = undefined;
    page.thought = page.dialogue = false;
  }
  if (!page.dialogue && !page.thought) return;
  if (id === '2.4' && page.speaker === 'stalker') page.speakerLabel = '跟踪者';
  if (id === '2.7' && at === 388) page.speakerLabel = '小报主编';
  if (id === '2.8' && at === 0) page.speakerLabel = '道格拉斯探长';

  if (id === '2.9' && at === 6949) page.speaker = 'grace';

  if (id === '2.2' && at === 0) page.speakerLabel = '任务书 · 杜拉吉夫人';
  if (innerVisitor[id]?.includes(at)) page.speaker = 'hunger';
  if (id === '2.8' && page.thought && within(2016,5029)) page.speaker = 'charlie';
  if (id === '2.9' && page.thought && within(6476,7965)) page.speaker = 'grace';
  if (id === '2.14' && page.thought && at >= 8717) page.speaker = 'jensen';
  if (id === '2.13' && [9874,9882].includes(at)) page.speakerLabel = '查理·皮克曼、格蕾·匹斯里';
  if (id === '2.5' && within(4681,5951) && page.speaker === 'hills') page.speakerLabel = '酒保';
  if (id === '2.13' && at === 371) page.speaker = 'observer';
  if (id === '2.13' && at === 2025) page.speakerLabel = '门外的女声';
  if (id === '2.13' && within(3068,3238)) {
    if (page.speaker === 'joe') page.speakerLabel = '乔·史都华 · 旅客装扮';
  }
  if (id === '2.12' && page.speaker === 'larry') page.speakerLabel = '拉里·弗里恩 · 留言';
  if (id === '2.9' && ((at < 1047 || at === 7938) && page.speaker === 'dan')) {
    if (at < 438) page.speaker = 'remote';
    else page.speakerLabel = '丹·道格拉斯 · 电话';
  }
  if (id === '2.9' && [1160, 1262, 1314, 1420, 1459, 3588, 3810].includes(at) && page.speaker === 'dan') {
    page.speakerLabel = '丹·道格拉斯 · 简讯';
  }
  // 第四卷身份反转：
  // 1) 除首尾邵杨本人外，躯体在 4.19 @3602 格蕾揭露前署名为「“伊斯1219”」，@3658 起立刻改为「伊斯1925」（不带引号）。
  // 2) 心脏深处声音在 4.21 署名为「“饥饿的意识”」，在 4.22 为「“星之种”」（4.25 起正式署名西蒙·道尔）。
  if (id.startsWith('4.')) {
    const disguiseLabel = vol4ShaoLabel(id, at);
    if (page.speaker === 'yith_shao' && disguiseLabel === '伊斯1925') page.speakerLabel = '伊斯1925';
    if (page.speaker === 'hunger' && id === '4.21') page.speakerLabel = '“饥饿的意识”';
    if (page.speaker === 'star_seed' && id === '4.22') page.speakerLabel = '“星之种”';
  }
}

// 正文只切换目击者在这一刻确实看见的形态。人形交谈时不预先暴露真相。
function storyForm(id, {chapterId:key,offset:n}) {
  const expanded=window.expandedArtForm?.(id,key,n);
  if(expanded) return expanded;
  const inRange = (lo,hi) => n >= lo && n < hi;
  if (key === '1.4' && id === 'stewart' && inRange(2633,3634)) return 'shoggoth';
  if (key.startsWith('3.')) {
    if (id === 'shao_yang') {
      // 3.3 在包厢甩下披肩；3.5 重新系上，直到斗兽场受伤。
      if ((key === '3.3' && n < 4735) || (key === '3.5' && n >= 2072) ||
          (key === '3.6' && n < 5073) || (key === '3.7' && !inRange(4073,5274)) ||
          (key === '3.8' && n < 2200)) return 'binger';
      if (key === '3.2') return n < 3742 ? 'winter' : 'binger';
      if (key === '3.1' || key === '3.9' || key === '3.10') return 'winter'; // 寒假：密大冬装 / 江海冬夜与艺术馆常态
      if (key === '3.5' || key === '3.6') return 'heart'; // 幽嘶/恩凯：银黑意识同化态
      if (key === '3.8') {
        if (n >= 2200 && n < 5409) return 'tired'; // 斗兽场激战至安学姐发现其伤口已自愈前
        if (n >= 8240) return 'winter'; // 回到冬雪江海火车站
        return 'default';
      }
      if (key === '3.11') return n >= 728 ? 'wax' : 'winter';
      if (key === '3.12') return 'wax';
      if (key === '3.13') return n >= 7822 ? 'heart' : 'wax';
      if (key === '3.14') return 'ward'; // 江海医院住院病号服
      return 'default';
    }
    if (key === '3.1' && (id === 'charlie' || id === 'grace')) return 'winter';
    if (id === 'ann') {
      if (key === '3.1') return 'winter';
      if (key === '3.2') return 'knyan';
      if (key === '3.3' || key === '3.7' || key === '3.8') return 'knyan';
    }
    if (id === 'li_hua' && key === '3.13' && n >= 7440) return 'worn';
    if (id === 'jean' && key === '3.6' && n >= 5061) return 'resonance';
    // 让·雅布伊莫比合改造形态：3.7 于 6749 起露脸立绘，6792 是改造前明亮眼神的回忆插叙（保留 default），6809 回到现实。
    if (id === 'jean' && key === '3.7' && ((n >= 6749 && n < 6792) || n >= 6809)) return 'imobihuo';
    // 3.8 救治前为带伤改造体；5409 起安已为他绑好绷带，7194 起邵杨离开昆扬、让留在安处救治。
    if (id === 'jean' && key === '3.8' && n >= 5409 && n < 7194) return 'bandaged';
    if (id === 'jean' && key === '3.8' && n < 5371) return 'imobihuo';
    if (id === 'yan_liang') {
      if ((key === '3.10' && n >= 3122) || (key === '3.11' && n < 5418)) return 'bound';
      if (['3.9','3.10','3.11','3.12','3.13'].includes(key)) return 'knit';
    }
    return 'default';
  }
  // 第四卷：白垩纪使用伊斯圆锥本体（yith）；伊斯邵使用冷静版邵杨（yith_shao）；2月末-3月中旬阿卡姆用冬装，3月27日后用常服。
  if (key.startsWith('4.')) {
    if (id === 'shao_yang') {
      if (key === '4.4') return n < 2588 ? 'yith' : 'yith_shao';
      if (['4.5', '4.6', '4.7', '4.8', '4.9', '4.10', '4.13', '4.15', '4.26', '4.27', '4.bonus', '4.interlude51'].includes(key)) {
        if (key === '4.5' && n >= 5355) return 'default'; // 结尾「纳克特，？」未来邵博士人类形态
        return 'yith';
      }
      if (['4.17', '4.19', '4.20', '4.21', '4.22', '4.24', '4.25'].includes(key)) return 'yith_shao';
      if (key === '4.18' && n >= 3900) return 'yith_shao';
    }
    const winterCast = id === 'shao_yang' || id === 'charlie' || id === 'grace' || id === 'ann';
    if (!winterCast) return 'default';
    if (key === '4.1' || key === '4.2' || key === '4.3' || key === '4.11' || key === '4.12' || key === '4.14' || key === '4.17') {
      return 'winter';
    }
    if (key === '4.18' && n < 2802) return 'winter';
    return 'default';
  }
  if (!key.startsWith('2.')) return 'default';
  const ch = key.slice(2);
  if (id === 'hills' && ch === '5') return 'bar';
  if (id === 'dan') {
    if (ch === '10' && inRange(2784,3493)) return 'crystal';
    if ((ch === '10' && n >= 10108) || ch === '11' || ch === '12') return 'tindalos';
    if ((ch === '10' && n < 7580) || (ch === '9' && n >= 7965)) return 'smirk';
  }
  if (id === 'charlie') {
    if (ch === '10' && inRange(2943,5053)) return 'ghoul';
    if (ch === '10' && inRange(6579,6663)) return 'arm';
    if ((ch === '10' && inRange(5053,8420)) || ch === '11' || (ch === '13' && n < 2025)) return 'worn';
  }
  if (id === 'grace') {
    if (ch === '6' && n < 2972 || ch === '7' && inRange(1976,6748) ||
        ch === '13' && n >= 741 || ch === '14' && n < 901) return 'ward';
    if (ch === '10' && n < 2383 || ch === '4' && inRange(426,1024)) return 'aim';
  }
  if (id === 'shao_yang') {
    if (ch === '4' && n >= 2569 || ch === '5' && n < 3317 ||
        ch === '13' && n >= 384 || ch === '14' || ch === '15' && n < 1052) return 'ward';
    if (ch === '12' && inRange(488,1864)) return 'heart';
    if (ch === '11' || (ch === '12' && n >= 1864)) return 'tired';
    if ((ch === '15' && n >= 1052) || ch === '16') return 'winter';
  }
  if ((id === 'charlie' || id === 'grace' || id === 'ann') && ((ch === '15' && n >= 1052) || ch === '16')) {
    return 'winter';
  }
  if (id === 'joe' && ch === '13') {
    if (inRange(3068,3188)) return 'station';
    if (inRange(3188,3238)) return 'lady';
  }
  return 'default';
}

function finishBlocking(pages) {
  for (const p of pages) {
    const {chapterId:key,offset:n} = p;
    if (key.startsWith('3.')) {
      if (p.remote || p.stageOnly) p.actors = [];
      else if (!p.cutaway && !p.prop && !p.cinema) {
        // 饥饿的意识借邵杨的身体说话，保留原说话人与配音。
        if (((key === '3.5' && n >= 2072) || (key === '3.6' && n < 5073)) &&
            (p.speaker === 'hunger' || p.speaker === 'jean' || (key === '3.5' && n === 2072))) {
          if (p.speaker === 'hunger') p.stageBody = 'shao_yang';
          p.actors.unshift({ id: 'shao_yang', form: storyForm('shao_yang', p), active: p.speaker !== 'jean', emotion: 'neutral' });
          p.actors.forEach((a,i) => { a.x = (i+.5)*2/p.actors.length-1; });
          p.shot = null;
        }
        const jeanImobihuoActor = { id: 'jean', form: 'imobihuo', x: 0, active: true, emotion: 'neutral' };
        // 3.7 摘盔 CG 后：现实中空茫的让 → 记忆中明亮的让（6792）→ 现实中伊莫比合的让
        if (key === '3.7' && (n === 6749 || n === 6809)) {
          p.actors = [jeanImobihuoActor];
          p.shot = null;
        }
        // 3.8 斗兽场近距观察 / 扶起让的关键旁白页让站上舞台；邵杨独白页与让同框（让不抢说话高光）
        if (key === '3.8' && p.bg === 'tsath_arena') {
          if ([397, 603, 644, 720, 829, 2930].includes(n) && !p.speaker) {
            p.actors = [jeanImobihuoActor];
            p.shot = null;
          } else if ([875, 2892].includes(n) && p.speaker === 'shao_yang') {
            p.actors = [
              { id: 'shao_yang', form: storyForm('shao_yang', p), x: -0.5, active: true, emotion: p.emotion || 'neutral' },
              { id: 'jean', form: 'imobihuo', x: 0.5, active: false, emotion: 'neutral' },
            ];
            p.shot = null;
          }
        }
        // 3.8 邵杨住处救治段落：包扎前 4984–5408 用 imobihuo，包扎后（5627 起）用 bandaged；不占用议会厅与归途页面
        if (key === '3.8' && p.bg === 'tsath_palace' && n >= 4984 && n < 7194 && !p.speaker) {
          const carePages = [4984, 5109, 5207, 5338, 5627, 5720, 5834, 6312];
          if (carePages.includes(n)) {
            p.actors = [{ id: 'jean', form: n >= 5409 ? 'bandaged' : 'imobihuo', x: 0, active: true, emotion: 'neutral' }];
            p.shot = null;
          }
        }
      }
      continue;
    }
    if (key.startsWith('4.')) {
      if (p.speaker === 'yith_shao') {
        p.speaker = 'shao_yang';
        p.speakerForm = 'yith_shao';
        p.speakerLabel = vol4ShaoLabel(key,n) || p.speakerLabel;
        if (!p.remote && !p.cutaway && !p.prop && !p.cinema && !p.stageOnly
            && !p.actors.some(actor=>actor.id==='shao_yang')) {
          p.actors.push({id:'shao_yang',form:'yith_shao',x:0,active:true,emotion:p.emotion || 'neutral'});
        }
        p.actors.forEach((actor,i)=>{
          actor.active = actor.id === p.speaker;
          if (actor.id === 'shao_yang') actor.form = 'yith_shao';
          actor.x = (i+.5)*2/p.actors.length-1;
        });
        if (p.actors.length) p.shot = null;
      }
      const disguiseLabel = vol4ShaoLabel(key, n);
      if (disguiseLabel && Array.isArray(p.actors)) {
        for (const actor of p.actors) {
          if (actor.id === 'shao_yang') actor.label = disguiseLabel;
        }
      }
      continue;
    }
    if (window.localCast[p.speaker] && p.dialogue && !p.remote && !p.stageOnly && !p.prop && !p.cinema && !p.cutaway) {
      p.actors = [{id:p.speaker,form:'default',x:0,active:true,emotion:'neutral'}];
      p.shot = null;
    }
    if (key[0] !== '2' && key !== '1.4') continue;
    if (p.stageOnly || p.prop || p.cutaway || p.cinema || p.remote) {
      p.actors = [];
      continue;
    }
    if (p.feature && !p.speaker) {
      // 独立展示异变，不和下一镜的正常人像叠画。
      p.actors = [{id:p.feature,form:storyForm(p.feature,p),x:0,active:true,emotion:'neutral'}];
      p.shot = null;
    }
    if (key === '2.13' && [3068,3188,3238].includes(n)) {
      p.actors = [{id:'joe',form:storyForm('joe',p),x:0,active:true,emotion:'happy'}];
      p.shot = null;
    }
    if (key === '2.10' && n >= 3491 && n < 4723) p.actors = p.actors.filter(a=>a.id !== 'charlie');
    if ((key === '2.11' && n >= 1015) || (key === '2.10' && n >= 4723 && n < 8420)) {
      p.actors = p.actors.filter(a=>a.id !== 'grace' || p.speaker === a.id);
    }
    if (p.speaker && !CHARACTERS[p.speaker]) p.actors = [];
    if (p.speaker && p.actors.length && !p.actors.some(actor=>actor.id===p.speaker)) {
      p.actors = [];
    }
    if (key === '2.11' && n >= 5043 || key === '2.12') {
      p.actors = p.actors.filter(a=>a.id === 'shao_yang' || a.id === 'dan');
    }
    if (key === '2.9' && n >= 6476 && n < 7938) p.actors = p.actors.filter(a=>a.id!=='dan');
    if (key === '2.16' && n >= 12643) p.actors = p.actors.filter(a=>a.id !== 'dan');
    if (p.actors.length) {
      p.shot = null;
      p.actors.forEach((a,i)=>{
        a.x=(i+.5)*2/p.actors.length-1;
        a.active = !p.speaker || p.speaker === a.id;
      });
    }
  }
  return window.expandedArtBlocking?.(pages) || pages;
}
window.storyForm = storyForm;
window.correctVoice = correctVoice;
window.finishBlocking = finishBlocking;
