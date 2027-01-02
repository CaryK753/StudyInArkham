// 同人6.17–6.26专属补图登记。作者：wwj
(() => {
  BACKGROUNDS.cont_airport_apron={src:'assets/bg/bg-arkham-airport-apron-v2.webp',label:'阿卡姆军民机场 · 停机坪',fanfic:true,particle:null,audio:{bgm:'noir_investigation',reverb:'outdoor'}};
  // 已停用（第六版 V6 不再出现 / 与候机室场景冲突，磁盘文件保留不删）：
  // cont_airport_fence (bg-arkham-airport-fence.webp)
  // cont_desrochers_study (bg-desrochers-study.webp)
  // cont_hospital_autumn_garden (bg-hospital-autumn-garden.webp)
  // cont_pine_motel_dawn (bg-pine-motel-dawn.webp)
  // speciesBadge / thirteenthClippings / hornedCross / headmasterBadge / familyEvidencePhone
  BACKGROUNDS.cont_polar_cabin={src:'assets/bg/bg-polar-transport-cabin.webp',label:'极地包机 · 云上机舱',fanfic:true,particle:null,audio:{bgm:'reading_room',reverb:'vehicle'}};
  BACKGROUNDS.cont_expedition_departure={src:'assets/bg/bg-expedition-departure.webp',label:'地质系广场 · 科考启程',fanfic:true,particle:null,audio:{bgm:'noir_investigation',reverb:'outdoor'}};
  BACKGROUNDS.cont_beihuang_safehouse={src:'assets/bg/bg-beihuang-safehouse.webp',label:'北荒安全屋 · 茶与笔录',fanfic:true,particle:null,audio:{bgm:'noir_investigation',reverb:'room'}};
  BACKGROUNDS.cont_whiteflower_basin={src:'assets/bg/bg-whiteflower-basin-v2.webp',label:'白花盆地 · 深绿水潭',fanfic:true,particle:null,audio:{bgm:'noir_investigation',reverb:'outdoor'}};
  BACKGROUNDS.cont_silver_vein_cavern={src:'assets/bg/bg-silver-vein-cavern.webp',label:'银黑矿脉溶洞 · 十二石柱',fanfic:true,particle:null,audio:{bgm:'tense_horror',reverb:'cave'}};
  BACKGROUNDS.cont_mirror_library_cracked={src:'assets/bg/bg-mirror-library-cracked.webp',label:'私人图书室 · 窗外龟裂',fanfic:true,particle:null,audio:{bgm:'tense_horror',reverb:'room'}};
  BACKGROUNDS.cont_mirror_library_broken={src:'assets/bg/bg-mirror-library-broken.webp',label:'私人图书室 · 破窗与倒塌书架',fanfic:true,particle:null,audio:{bgm:'tense_horror',reverb:'room'}};
  BACKGROUNDS.cont_sunset_city_collapse={src:'assets/bg/bg-sunset-city-collapse.webp',label:'夕阳之城 · 崩塌露台',fanfic:true,particle:null,audio:{bgm:'tense_horror',reverb:'outdoor'}};
  BACKGROUNDS.cont_recovery_room={src:'assets/bg/bg-st-mary-recovery-room.webp',label:'圣玛丽医院 · 恢复期病房',fanfic:true,particle:null,audio:{bgm:'reading_room',reverb:'room'}};
  BACKGROUNDS.cont_jensen_empty_room={src:'assets/bg/bg-jensen-empty-room-v2.webp',label:'詹金的空病房 · 铁栏与腐苹果',fanfic:true,particle:null,audio:{bgm:'tense_horror',reverb:'room'}};
  BACKGROUNDS.cont_pickman_private_study={src:'assets/bg/bg-pickman-private-study.webp',label:'皮克曼庄园 · 停转留声机',fanfic:true,particle:null,audio:{bgm:'noir_investigation',reverb:'room'}};
  BACKGROUNDS.cont_admin_basement_corridor={src:'assets/bg/bg-admin-basement-corridor.webp',label:'行政楼地下 · 听证室外走廊',fanfic:true,particle:null,audio:{bgm:'noir_investigation',reverb:'room'}};
  BACKGROUNDS.cont_witness_assessment={src:'assets/bg/bg-witness-assessment-room.webp',label:'证人心理评估室 · 磨砂玻璃门',fanfic:true,particle:null,audio:{bgm:'reading_room',reverb:'room'}};
  BACKGROUNDS.cont_pine_motel_reception={src:'assets/bg/bg-pine-motel-reception.webp',label:'老松树旅馆 · 前台',fanfic:true,particle:null,audio:{bgm:'noir_investigation',reverb:'room'}};
  storyProps.simonHandheld={src:'assets/props/prop-simon-handheld.webp',label:'西蒙的贴纸掌机',fanfic:true};
  storyProps.bedboardWarning={src:'assets/props/prop-bedboard-warning.webp',label:'床板背面的万圣节警告',fanfic:true};
  storyProps.polarGiftKit={src:'assets/props/prop-polar-gift-kit.webp',label:'安转交的极地应急铁盒',fanfic:true};
  storyProps.spareCalmAmulet={src:'assets/props/prop-spare-calm-amulet.webp',label:'图鲁金属备用护符',fanfic:true};
  storyProps.warningLetter={src:'assets/props/prop-sealed-warning-letter.webp',label:'写给密大的警告信',fanfic:true};
  storyProps.silverHalfBase={src:'assets/props/prop-silver-halfbase.webp',label:'星图银质底座残片（半钥）',fanfic:true};
  storyProps.silverAncientKey={src:'assets/props/prop-ancient-silver-key.webp',label:'卡特家族的古老银钥匙',fanfic:true};
  storyIllustrations.contDanCrystalHand={src:'assets/cg/cg-6-dan-crystal-hand.webp',label:'丹左手下的晶光',fanfic:true};
  storyIllustrations.contPickmanReveal={src:'assets/cg/cg-6-pickman-window.webp',label:'皮克曼家主的窗前背影',fanfic:true};
  const previous=window.artResourceVolume;
  window.artResourceVolume=(key,src,label)=>src && window.continuationArtPaths.has(src)?'第六卷':previous?.(key,src,label);
  window.continuationArtPaths=new Set(["assets/bg/bg-arkham-airport-apron-v2.webp", "assets/bg/bg-polar-transport-cabin.webp", "assets/bg/bg-expedition-departure.webp", "assets/bg/bg-beihuang-safehouse.webp", "assets/bg/bg-whiteflower-basin-v2.webp", "assets/bg/bg-silver-vein-cavern.webp", "assets/bg/bg-mirror-library-cracked.webp", "assets/bg/bg-mirror-library-broken.webp", "assets/bg/bg-sunset-city-collapse.webp", "assets/bg/bg-st-mary-recovery-room.webp", "assets/bg/bg-pickman-private-study.webp", "assets/bg/bg-admin-basement-corridor.webp", "assets/bg/bg-witness-assessment-room.webp", "assets/bg/bg-pine-motel-reception.webp", "assets/bg/bg-station-clipping.webp", "assets/bg/bg-last-window.webp", "assets/bg/bg-fourth-landing.webp", "assets/bg/bg-airport-lounge.webp", "assets/props/prop-simon-handheld.webp", "assets/props/prop-bedboard-warning.webp", "assets/props/prop-polar-gift-kit.webp", "assets/props/prop-spare-calm-amulet.webp", "assets/props/prop-sealed-warning-letter.webp", "assets/sprites/gu-xuanhan-profile.webp", "assets/sprites/shao-polar.webp", "assets/sprites/shao-recovery-rest.webp", "assets/sprites/grace-polar.webp", "assets/sprites/li-hua-safehouse.webp", "assets/sprites/charlie-polar.webp", "assets/sprites/dyer-polar.webp", "assets/sprites/ellie-profile.webp", "assets/sprites/randolph-carter-dark-coat.webp", "assets/sprites/shao-recovery-walk.webp", "assets/sprites/shao-motel-after.webp", "assets/sprites/beth.webp", "assets/sprites/cressida.webp", "assets/sprites/shao-whistle.webp", "assets/portraits/chaos-deputy.webp", "assets/cg/cg-6-dan-crystal-hand.webp", "assets/cg/cg-6-pickman-window.webp", "assets/cg/cg-6-fanfic-airport-paper.webp", "assets/cg/cg-6-fanfic-evidence-pair.webp", "assets/cg/cg-6-fanfic-two-names.webp", "assets/props/prop-silver-halfbase.webp", "assets/props/prop-ancient-silver-key.webp", "assets/bg/bg-jensen-empty-room-v2.webp"]);
})();
