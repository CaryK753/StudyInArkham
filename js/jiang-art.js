// 第三卷后半 · 江海冬夜。沿用原文分页，保留存档与语音定位。
(() => {
  for (const [id,form,label,file,x] of [
    ['yan_liang','knit','江海 · 毛衣','yan-liang-knit',.415],
    ['yan_liang','bound','艺术馆 · 反绑','yan-liang-bound',.49],
    ['shao_yang','wax','蜡像馆 · 烫伤','shao-wax',.50],
  ]) CHARACTERS[id].forms[form] = {
    label, sprite: 'assets/sprites/'+file+'.webp', face:{eyes:.15,mouth:.202},
    avatar:{x,span:.38}, scale:1, build:1, offsetY:.03,
  };
  for (const [key,label] of Object.entries({
    booth:'车站茶餐厅 · 包厢', karaoke:'江海 · KTV', approach:'前往江海艺术馆',
    basement:'艺术馆 · 地下展厅', wax:'艺术馆 · 蜡像围拢', burning:'艺术馆 · 燃烧的蜡像',
    midnight:'时间展厅 · 午夜', twilight:'时间展厅 · 破晓', sunrise:'时间展厅 · 日出',
  })) BACKGROUNDS['jiang_'+key] = {label,particle:'none',src:'assets/bg/jiang-'+key+'.webp'};
  for (const [key,label] of Object.entries({
    grin:'应急灯下的笑容',seal:'封住的展厅门',unconscious:'昏迷的闫良',
    rooftop:'住院部天台 · 星夜',lighter:'打火机',watch:'午夜的腕表',gears:'座钟的齿轮',
  })) storyIllustrations['jiang_'+key] = {label,src:'assets/cg/jiang-'+key+'.webp'};

  const prior = window.expandedArtPage;
  window.expandedArtPage = page => {
    prior?.(page);
    const {chapterId:id,offset:n,speaker} = page;
    if (!id.startsWith('3.')) return;
    function scene(bg,location) {
      page.bg = bg;
      page.location = location || BACKGROUNDS[bg].label;
    }
    function voice(label) {
      page.remote = true;
      page.speakerLabel = label;
    }
    if (id === '3.9') {
      if (speaker === 'gu_xuanhan') voice('顾宣寒 · 回忆');
      if (n < 1336) return;
      page.flashback = n < 7387 ? {label:'回忆 · 两日前'} : null;
      if (n < 1772) scene('jianghai_station','江海火车站');
      else if (n < 7387) {
        scene('jiang_booth');
        if (n === 6353) page.transition = false;
      } else if (n < 7490) scene('li_office','调查组办公室');
      else if (n < 7591) scene('jiang_karaoke');
      else scene('jianghai_winter','江海老街');
    }
    if (id === '3.interlude40' && n >= 1626) {
      const underground = n >= 2597 && n < 3609;
      if (underground) scene('jiang_basement');
      if (page.transmission) Object.assign(page.transmission, n >= 3609
        ? {channel:'来源未知',kicker:'天选者',meta:'系统记录'}
        : {channel:'监控记录',kicker:'江海艺术馆',meta:underground?'地下展厅':'监控室'});
    }
    if (id === '3.10') {
      if (n >= 126 && n < 568) {
        page.flashback = {label:'回忆 · 前往艺术馆'};
        if (n < 251) scene('jianghai_winter','江海老街');
        else scene('jiang_approach');
      }
      if (n >= 1028 && n < 1366) {
        if (speaker === 'li_hua' || speaker === 'lin_xian') voice(CHARACTERS[speaker].name+' · 回忆');
        if (n < 1143) page.prop = 'primordialWater';
        else if (n < 1179) page.cutaway = 'jiang_lighter';
        else if (n < 1274) page.prop = 'talisman';
      }
      if (n === 4824) page.cutaway = 'jiang_grin';
    }
    if (id === '3.11') {
      if (n >= 227 && n < 2917) scene('jiang_wax','艺术馆正厅');
      if (n === 4533) page.prop = 'primordialWater';
      if (n === 5061) page.cutaway = 'jiang_seal';
      if (n === 5530) page.cutaway = 'jiang_unconscious';
    }
    if ((id === '3.11' && n >= 4995) || id === '3.12' || (id === '3.13' && n < 6760)) {
      scene('jiang_midnight','时间展厅');
      // 门内的闫良一直昏迷，答话的是门外的另一个人。
      if (speaker === 'yan_liang') voice('闫良 · 门外');
    }
    if (id === '3.12') {
      if (n === 282) page.cutaway = 'jiang_unconscious';
      if (n === 1129) page.cutaway = 'jiang_watch';
      if ((n >= 1784 && n < 2386) || (n >= 2968 && n < 3874)) {
        page.flashback = {label:'闫良的讲述'};
        if (n === 2968) scene('jiang_approach');
        else if (n >= 3050 && n < 3318) scene('gallery_dark','艺术馆正厅');
        else scene('jiang_basement');
      }
    }
    if (id === '3.13') {
      if (n === 1361) page.cutaway = 'jiang_seal';
      if (n >= 4737 && n < 4987) page.cutaway = 'jiang_gears';
      if (n >= 5803 && n < 6760) scene(n < 6403 ? 'jiang_twilight' : 'jiang_sunrise','时间展厅');
      if (n >= 6760) page.location = '艺术馆正厅';
      if (n >= 6899 && n < 7545) scene('jiang_burning','艺术馆正厅');
    }
    if (id === '3.14' && (n === 6294 || (n >= 6488 && n < 6692))) page.cutaway = 'jiang_rooftop';
  };
})();
