// 以当前同人正文（第六版 V6）锚点建立连续场景，不改写文稿。作者：wwj
(() => {
  const chapter=id=>STORY_CHAPTERS_VOL6.find(c=>c.id===id);
  const cue=(id,anchor,patch)=>chapter(id).cues.push([anchor,{exact:true,...patch}]);
  const scene=(id,anchor,key,cast)=>cue(id,anchor,{bg:key,contScene:key,contCast:cast,transition:true});
  const prop=(id,start,end,key)=>{
    cue(id,start,{contProp:key});cue(id,end,{contProp:null});
  };
  // 6.17 稳定站位与场景衔接
  chapter('6.17').stage.contCast=['whistle','simon_doyle'];
  cue('6.17','在夕阳之城的喷泉旁边',{contCast:['shao_yang','charlie']});
  cue('6.17','“你再不吃我就吃了。”',{contCast:['shao_yang','ulthar_cat']});
  cue('6.17','“欢迎来到我的城市，远道而来的梦行者。”',{contCast:['shao_yang','ulthar_cat','randolph_carter']});
  scene('6.17','不过卡特本就有些透明的身影','cont_sunset_city_collapse',['shao_yang','ulthar_cat','randolph_carter']);
  cue('6.17','一团橘红的活火焰脱手飞出',{contCast:['shao_yang','ulthar_cat']});

  // 6.18 镜面夹层与私人图书室
  chapter('6.18').stage.contCast=['shao_yang','ulthar_cat'];
  cue('6.18','落脚的地方果然是厚厚的地毯。',{contCast:['shao_yang','simon_doyle']});
  cue('6.18','书房门口站着一个男人。',{contCast:['shao_yang','whistle','simon_doyle']});
  cue('6.18','门轻轻合上了。',{contCast:['shao_yang','simon_doyle']});
  scene('6.18','窗框裂开了一道口子。','cont_mirror_library_cracked',['shao_yang','simon_doyle']);
  cue('6.18','那一瞬间，左腹的疼痛毫无预兆地落到了邵杨自己身上。',{contCast:['shao_yang']});

  // 6.19 逃离兔子洞与现实公路
  chapter('6.19').stage.contScene='cont_mirror_library_broken';
  chapter('6.19').stage.contCast=['shao_yang','ulthar_cat'];
  scene('6.19','门外果然还是那条浸着暗红血水的铁门长廊','mirror_apartment_corridor',['shao_yang','ulthar_cat']);
  scene('6.19','重新踏回了夕阳之城的边缘。','cont_sunset_city_collapse',['shao_yang','ulthar_cat']);
  cue('6.19','脚尖刚触到裂隙外沿闪烁的星尘',{contCast:['shao_yang']});
  scene('6.19','滴答，滴答，哗啦啦…','sedan_night',['shao_yang','aurora']);

  // 6.20 老松树旅馆
  chapter('6.20').stage.contScene='pine_motel_rain';
  chapter('6.20').stage.contCast=['shao_yang','aurora'];
  scene('6.20','推开大厅那扇咯吱作响的玻璃门','cont_pine_motel_reception',['shao_yang','aurora']);
  scene('6.20','推开二楼的防盗铁门','pine_corridor_intact',['shao_yang']);
  scene('6.20','下楼搬最后一点东西时','pine_motel_rain',[]);
  cue('6.20','下楼搬最后一点东西时',{effectSpan:{id:'v6_20_rain2',effect:'rain'}});
  scene('6.20','回到 204 室，关严房门','pine_room_lit',['shao_yang','aurora']);
  cue('6.20','回到 204 室，关严房门',{effectSpan:null});
  cue('6.20','浴室的旧木门轻轻合上',{contCast:['shao_yang']});
  cue('6.20','咔哒。浴室门开了。',{contCast:['shao_yang','aurora']});
  scene('6.20','邵杨浑身一紧，想也没想，反手啪的一声按灭了床头台灯。','pine_room_dark',['shao_yang','aurora']);
  cue('6.20','咔哒一声轻响，室内连通门从 205 那侧反锁合拢。',{contCast:['shao_yang']});

  // 6.21 雨夜伏击（保留莫里斯战后对峙戏，消除闪现与离场错位）
  chapter('6.21').stage.contCast=['shao_yang'];
  cue('6.21','“开门。”',{contCast:['shao_yang','morris']});
  cue('6.21','奥萝拉坐在浴缸里，右耳朵里嗡嗡直响。',{contCast:['aurora']});
  cue('6.21','一大块石膏从二〇',{contCast:['shao_yang','morris']});
  cue('6.21','奥萝拉·阿斯平沃尔。',{contCast:['aurora']});
  cue('6.21','邵杨差点以为自己的胳膊也要给人扯下来了。',{contCast:['shao_yang','morris']});
  cue('6.21','他醒过来时，用了好一阵才认出',{contCast:['shao_yang']});
  cue('6.21','“这道能不能换一个？”',{contCast:['shao_yang','beth']});
  cue('6.21','奥萝拉出来以后，走的第一步就踩在了一片碎玻璃上。',{contCast:['shao_yang','aurora','beth']});
  cue('6.21','“嗨，阿斯平沃尔小姐。”',{contCast:['aurora','morris','beth']});
  cue('6.21','她转身往病床那头走。',{contCast:['aurora','beth']});
  cue('6.21','从莫里斯贴身的口袋里，贝丝找到一张撕去一半的羊皮纸。',{contCast:['shao_yang','beth']});

  // 6.22 不速之客（校门夜谈 → 行政楼会议室，稳定多人站位）
  chapter('6.22').stage.contScene='arkham_gate';
  chapter('6.22').stage.contCast=['dyer','reed','armitage'];
  scene('6.22','那天晚上，密斯卡托尼克大学行政楼三楼的小会议室里','secret_council_room',['dyer','reed','armitage','carter']);
  scene('6.22','阿卡姆时间晚上十一点二十分','arkham_gate',['charlie','grace']);
  cue('6.22','阿卡姆时间晚上十一点二十分',{location:'密斯卡托尼克大学 · 行政楼外'});
  scene('6.22','查理站在行政楼小会议室的门口','secret_council_room',['dyer','reed','charlie','grace']);
  cue('6.22','“你确定？你没告诉他出了事，他怎么知道你们可能受伤？”',{contCast:['chaos_investigator','reed','charlie','grace']});
  cue('6.22','瑟蕾娜·卡特回来的时候',{contCast:['dyer','reed','carter','charlie','grace']});
  cue('6.22','他左手拎着一只贴满各国海关封条',{contCast:['dyer','reed','wainscott']});
  cue('6.22','“谢谢您，史都华先生。”',{contCast:['dyer','reed','wainscott','stewart']});
  cue('6.22','叮铃铃铃—',{contCast:['dyer','reed','wainscott','charlie','grace']});

  // 6.23 旧配方（机舱 → 停机坪 → 地下听证 → 关押室 → 阅览室 → 走廊 → 证人休息室）
  chapter('6.23').stage.contScene='plane';
  chapter('6.23').stage.contCast=['shao_yang','beth','morris'];
  scene('6.23','飞机停稳的时候','cont_airport_apron',['shao_yang','charlie','grace']);
  cue('6.23','格蕾把塑料纸翻开一角',{contCast:['shao_yang','dyer','charlie','grace']});
  scene('6.23','下午一点，密斯卡托尼克大学行政楼地下。','secret_hearing_room',['shao_yang','aurora','reed','wainscott']);
  cue('6.23','莫里斯走进来的时候没戴帽子。',{contCast:['shao_yang','aurora','reed','morris']});
  cue('6.23','“不会有用的。”',{contCast:['shao_yang','aurora','reed','dyer']});
  scene('6.23','等邵杨他们赶到的时候','empty_steel_cell',['shao_yang','reed','dyer','armitage']);
  cue('6.23','“我也闻到了。”站在最外面的一个女人说',{contCast:['shao_yang','reed','cressida','armitage']});
  scene('6.23','他们把剩下的谈话挪到了楼上的阅览室。','library',['shao_yang','reed','cressida','armitage','dyer']);
  cue('6.23','“你们有没有想过，莫里斯记错了？”',{contCast:['shao_yang','charlie','grace','armitage','dyer']});
  scene('6.23','临走以前，里德叫住了奥萝拉和邵杨。','cont_admin_basement_corridor',['shao_yang','aurora','reed','armitage']);
  cue('6.23','“上面写了谁？”',{contCast:['shao_yang','charlie','grace','armitage']});
  cue('6.23','（忍耐…隐藏…不要…暴露…）',{contCast:['shao_yang']});
  scene('6.23','（我第一次在图书馆附近见到那个人','library_night',[]);
  cue('6.23','（我第一次在图书馆附近见到那个人',{flashback:{label:'回忆 · 图书馆外'},effect:'echo',transition:true});
  scene('6.23','证人休息室门外，有两名皮克曼基金会的特派员。','cont_witness_assessment',['carter','aurora']);
  cue('6.23','证人休息室门外，有两名皮克曼基金会的特派员。',{flashback:null,effect:null,transition:true});

  // 6.24 空病房
  chapter('6.24').stage.contScene='sedan_town';
  chapter('6.24').stage.contCast=['shao_yang','west'];
  cue('6.24','戴尔教授敲了敲车窗。',{contCast:['shao_yang','west','dyer']});
  scene('6.24','到圣玛丽医院拆开纱布一看','cont_recovery_room',['shao_yang','west']);
  cue('6.24','等医生走了，他才悄悄地问道',{contCast:['shao_yang']});
  cue('6.24','“是很疼吗？邵杨',{contCast:['shao_yang','charlie','grace']});
  cue('6.24','晚上，邵杨开始做作业。',{contCast:['shao_yang']});
  cue('6.24','邵杨正要追问，有人从他手里抽走了手机。',{contCast:['shao_yang','west']});
  scene('6.24','艾莉蹲在连廊里','wardHall',['shao_yang','ellie']);
  scene('6.24','那边是医院副楼。','derelict_ward',[]);
  cue('6.24','那边是医院副楼。',{flashback:{label:'记忆重叠 · 副楼空病房'},effect:'echo',transition:true});
  scene('6.24','隔着院子，一个穿着蓝色工作服的人','wardHall',['shao_yang']);
  cue('6.24','隔着院子，一个穿着蓝色工作服的人',{flashback:null,effect:null,transition:true});
  scene('6.24','走廊里横七竖八地躺着几十个苹果','cont_jensen_empty_room',['shao_yang']);
  cue('6.24','“同学，你怎么到这里来了？”',{contCast:['shao_yang','nurse']});
  cue('6.24','过了大半个钟头，邵杨才有工夫去看自己拍下来的那张照片。',{contCast:['shao_yang','nurse']});
  scene('6.24','“邵杨？”','wardHall',['shao_yang','joshua']);
  cue('6.24','安妮从拐角探出头来',{contCast:['shao_yang','joshua','annie']});
  scene('6.24','（这一口你先来？）','cont_recovery_room',['shao_yang']);

  // 6.25 第四十八人（补齐所有回忆段夏装人物站位，补回 8430 安全屋切景）
  chapter('6.25').stage.contScene='sedan_jianghai';
  chapter('6.25').stage.contCast=['li_hua','gu_xuanhan'];
  scene('6.25','北荒市这间安全屋里','cont_beihuang_safehouse',['li_hua','gu_xuanhan']);
  scene('6.25','两年前的七月十八号','memory_classroom',['shao_yang','yan_liang','gu_xuanhan']);
  cue('6.25','两年前的七月十八号',{flashback:{label:'回忆 · 2024.7.18 江海'},effect:'sepia'});
  scene('6.25','“他在哪里见过？”','cont_beihuang_safehouse',['li_hua','gu_xuanhan']);
  cue('6.25','“他在哪里见过？”',{flashback:null,effect:null});
  scene('6.25','三个高中生挤在四楼的缓步台上','fourth_landing',['shao_yang','yan_liang','gu_xuanhan']);
  cue('6.25','三个高中生挤在四楼的缓步台上',{flashback:{label:'回忆 · 居民楼四楼'},effect:'sepia'});
  scene('6.25','“后来才发现，那个女孩子的手机里','cont_beihuang_safehouse',['li_hua','gu_xuanhan']);
  cue('6.25','“后来才发现，那个女孩子的手机里',{flashback:null,effect:null});
  scene('6.25','七月十九号，江海市西郊','cont_whiteflower_basin',['yan_liang','gu_xuanhan']);
  cue('6.25','七月十九号，江海市西郊',{flashback:{label:'回忆 · 7.19 山脚招待所'},effect:'sepia'});
  scene('6.25','顾玄寒在北荒安全屋的茶几上摊开张报纸。','cont_beihuang_safehouse',['li_hua','gu_xuanhan']);
  cue('6.25','顾玄寒在北荒安全屋的茶几上摊开张报纸。',{flashback:null,effect:null});
  scene('6.25','闫良一脚踩着石头','cont_whiteflower_basin',['shao_yang','yan_liang','gu_xuanhan']);
  cue('6.25','闫良一脚踩着石头',{flashback:{label:'回忆 · 白花盆地'},effect:'sepia'});
  cue('6.25','有个人蹲在他们背后的石头上',{contCast:['shao_yang','gu_xuanhan','zhong_chen']});
  scene('6.25','李华搁下了笔。','cont_beihuang_safehouse',['li_hua','gu_xuanhan']);
  cue('6.25','李华搁下了笔。',{flashback:null,effect:null});
  scene('6.25','那条路又窄又陡','cont_silver_vein_cavern',['shao_yang','yan_liang','gu_xuanhan']);
  cue('6.25','那条路又窄又陡',{flashback:{label:'回忆 · 银黑矿脉溶洞'},effect:'sepia'});
  scene('6.25','“再醒过来，在医院里。','cont_beihuang_safehouse',['li_hua','gu_xuanhan']);
  cue('6.25','“再醒过来，在医院里。',{flashback:null,effect:null,effectSpan:null});

  // 6.26 南行
  chapter('6.26').stage.contScene='geology';
  chapter('6.26').stage.contCast=['shao_yang','dyer','charlie'];
  scene('6.26','当天晚上，邵杨拿一支铅笔','dorm',['shao_yang','charlie']);
  scene('6.26','第二天早上七点，邵杨骑着自行车去上课。','campus',['shao_yang','ellie']);
  scene('6.26','等他们上楼，格蕾已经把散在地上的东西分成了两堆','dorm',['shao_yang','charlie','grace']);
  scene('6.26','早上八点十分','dorm',['shao_yang','charlie','grace']);
  scene('6.26','八点半，戴尔教授问邵杨','cont_expedition_departure',['shao_yang','dyer']);
  cue('6.26','戴尔往旁边看了一眼',{contCast:['shao_yang','dyer','charlie','grace']});
  cue('6.26','“刚才那一位，是绿色三角洲的人吗？”',{contCast:['shao_yang','charlie','grace']});
  cue('6.26','人来得越来越多了，有来帮忙的',{contCast:['shao_yang']});
  cue('6.26','“邵杨，你看得清吗？”',{contCast:['shao_yang','armitage']});
  cue('6.26','邵杨走出好远又回头望去。',{contCast:['shao_yang']});
  scene('6.26','丹·道格拉斯比他们早到机场。','airport_lounge',['shao_yang','dan']);
  cue('6.26','查理临上飞机，照约定往家里打了个电话。',{contCast:['charlie']});
  scene('6.26','皮克曼家的那台老式留声机又空转了两圈。','cont_pickman_private_study',[]);
  scene('6.26','跑道旁的房子小了起来','cont_polar_cabin',['shao_yang','charlie','grace']);
  cue('6.26','五分钟以后，趴在书上睡着的是邵杨。',{contCast:['shao_yang']});
  // 匹配 V6 正文的关键道具（已移除 V6 不再出现的 speciesBadge / thirteenthClippings / headmasterBadge / familyEvidencePhone / hornedCross）
  prop('6.20','深蓝色外壳上还贴着几张可爱贴纸的掌上游戏机。','邵杨捂住额头','simonHandheld');
  prop('6.20','“是一枚巴掌大，刻满无法辨认的古老星图','邵杨心里重重一沉','silverHalfBase');
  prop('6.23','绒布上放着一枚小小的银钥匙','“调包。”','silverAncientKey');
  prop('6.24','她回来了。','“邵杨，别趴着','bedboardWarning');
  prop('6.25','那是他花了一节自习课的工夫偷偷描在蓝皮本子上的一个五角星。','“我只看见了背面','schoolSignNotebook');
  prop('6.25','李华写了四页信纸。','“老闫说少加了个蛋','warningLetter');
  prop('6.26','“给你备用的旧印。','邵杨把那片多了一笔的拣出来','spareCalmAmulet');
  prop('6.26','“给你的。”丹把铁盒递了过来','“那就好。”','polarGiftKit');
  // 匹配 V6 正文的关键 CG（已移除与候机厅内文冲突的户外铁丝网 CG）
  cue('6.26','他的手指在纸的折角上缺了一截。',{contCG:'contDanCrystalHand'});
  cue('6.26','丹把报纸展开，手指就又回来了。',{contCG:null});
  cue('6.26','皮克曼家的那台老式留声机又空转了两圈。',{contCG:'contPickmanReveal'});
  cue('6.26','跑道旁的房子小了起来',{contCG:null});
  cue('6.26','他笑了起来，在旁边把自己的也添上了。',{cinema:{style:'epilogue',kicker:'VOLUME VI · COMPLETE'},sfx:'chimes'});
})();
