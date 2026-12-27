// 本批美术覆盖片段的人工对白归属；其余第六卷对白仍保留原来的未核定状态。
(() => {
  const checked={
    '6.6':{
      shao_yang:[0,83,267,301,425,668,830,1192,1259,1370,1875,1995,2038,2165,2217,2278,2326,2353,2927,3017,4975,5009,5089,5170,5247,5319],
      ulthar_cat:[37,160,291,356,1108,1212,1311,1349,1912,2023,2103,2195,2246,2300,2343,2406,2881,2934,3029,5021,5077,5131,5208],
    },
    '6.7':{ulthar_cat:[687,747,800,7976],shao_yang:[715,735,777,817]},
    '6.8':{ulthar_cat:[129,148,176],shao_yang:[191,507,913],narrator_quote:[143,171]},
    '6.9':{shao_yang:[185,234,267,403,453,498],ulthar_cat:[351,465]},
    '6.12':{
      joshua:[1815,1918,2045,2072,2228,2247,2354,2439,2516,2555,2622],
      shao_yang:[1858,1935,2066,2142,2185,2327,2395,2498,2603,2645,2672],
    },
    '6.13':{
      aurora:[660,691,760,940],star_seed:[482,711,724,862,960],
    },
  };
  for(const [chapter,roles] of Object.entries(checked)) {
    const table=window.volumeSpeakers[chapter];
    for(const [id,offsets] of Object.entries(roles)) {
      for(const at of offsets) {
        if(!table?.has(at)) throw new Error(chapter+' 美术对白缺少原有偏移 '+at);
        table.set(at,id);
      }
    }
  }
})();
