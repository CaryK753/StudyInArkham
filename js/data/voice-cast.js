/**
 * ElevenLabs 实时核实音色绑定与「native」剧情原生语种解析表
 *
 * 欧美角色绑定实时核实的 active premade 音色；炎国/华人核心角色绑定已加入账号的
 * 原生普通话/京腔共享音色（Muye / Jade / Don / Ming / Mei），彻底消除美式口音。
 *
 * 英文配音译名约定：原文中的“炎国”在英文 spokenText 中默认译为 China。
 *
 * 注意：绝不在此文件写入任何 API Key。
 */
window.VOICE_MANIFEST_CHAPTERS = ['1.1', '1.10', '1.11', '1.12', '1.13', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '2.1', '2.10', '2.11', '2.12', '2.13', '2.14', '2.15', '2.16', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '2.9', '2.interlude', '3.1', '3.10', '3.11', '3.12', '3.13', '3.14', '3.interlude40', '3.2', '3.3', '3.4', '3.5', '3.6', '3.7', '3.8', '3.9', '4.1', '4.10', '4.11', '4.12', '4.13', '4.14', '4.15', '4.16', '4.17', '4.18', '4.19', '4.2', '4.20', '4.21', '4.22', '4.23', '4.24', '4.25', '4.26', '4.27', '4.28', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8', '4.9', '4.interlude58', '5.1', '5.10', '5.11', '5.12', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7', '5.8', '5.9', '5.break', '5.interlude86', '6.1', '6.10', '6.11', '6.12', '6.13', '6.14', '6.15', '6.15.alt', '6.16.alt', '6.17', '6.18', '6.19', '6.2', '6.20', '6.21', '6.22', '6.23', '6.24', '6.25', '6.26', '6.3', '6.4', '6.5', '6.6', '6.7', '6.8', '6.9', '6.interlude104'];

window.VOICE_CAST = {
  // 当前账号可用并核实的默认绑定音色（按年龄/性别/口音/人物气质匹配）
  defaultVoices: {
    // ── 核心主角团 ──
    shao_yang:     'NQeNmZaYigdXrzsGNA9w', // VN_ShaoYang_Muye（京腔青年男声，中英双语切换自然）
    charlie:       'IKne3meq5aSn9XLyUdCD', // Charlie - Deep, Confident, Energetic（浑厚仗义的室友）
    grace:         'EXAVITQu4vr4xnSDxMaL', // Sarah - Mature, Reassuring, Confident（冷静笃定的学霸）
    joshua:        'NyrRLaUa44ITSnjwDo9k', // VN_Joshua_Theo（沉静温和、年轻清朗美式男声，契合阿卡姆先知约书亚）
    dan:           'nPczCjzI2devNBz1zQrb', // Brian - Deep, Resonant and Comforting（成熟稳重磁性低音，契合丹学长）
    ann:           'pFZP5JQG7iQjIQuC4Bku', // Lily - Velvety Actress（丝绒般冷艳克制的昆扬女性）
    jean:          'TX3LPaxmHKxFdv7VOQHJ', // Liam - Energetic, Young（年轻清朗、敏感倔强）
    annie:         'cgSgspJ2msm6clMCkdW9', // Jessica - Playful, Bright, Warm（明快青春的同窗少女）

    // ── 阿卡姆 / 密大 / 欧美人物 ──
    randolph_carter:'onwK4e9ZLuTAKqWW03F9', // Daniel（温润考究英式绅士，夕阳之城的梦行者伦道夫·卡特）
    aurora:        'EXAVITQu4vr4xnSDxMaL', // Sarah（年轻优雅、略带敏感的奥萝拉·阿斯平沃尔）
    beth:          'omnivoice_design_beth_en', // OmniVoice 独立设计音色（年轻干练女调查员，区分于现有女声）
    cressida:      'omnivoice_design_cressida_en', // OmniVoice 独立设计音色（沉稳中年英式修复专家，区分于卡特与威尔）
    chaos_deputy:  'omnivoice_design_chaos_deputy_en', // OmniVoice 独立设计音色（清亮年轻男调查员，区分于里德与邵杨）
    reed:          'pNInz6obpgDQGcFmaJgB', // Adam（四十余岁冷硬沉稳的混沌元素领队亚历山大·里德）
    morris:        'N2lVS1w4EtoT3dr4eOWO', // Callum（冷冽带神经质兴味的清道夫莫里斯）
    wainscott:     'IKne3meq5aSn9XLyUdCD', // Charlie（三十出头爽利强势年轻校长韦恩斯科特）
    chaos_investigator:'Xb7hH8MSUJpSbSDYk0k2', // Alice（尖锐冷峻问询女调查员）
    pickman_dispatch:'cjVigY5qzO86Huf0OWal', // Eric（克制干练远程专线，运行时叠加 comms 失真）
    chaosium_agent:'cjVigY5qzO86Huf0OWal', // Eric（混沌元素男调查员，问询密大学生与戴尔）
    juno:          'EXAVITQu4vr4xnSDxMaL', // Sarah（哈佛书籍修复员朱诺，女声）
    dorm_guard:    'bCzyrf4Q5wSnHrOa6I3u', // VN_Uncle_Don（北荒大学宿管大爷，年长男声）
    dexter:        'oaGwHLz3csUaSnc2NBD4', // VN_Dexter_Benedict（温润低沉、优雅考究英式绅士，契合德克斯特/奈亚化身）
    dyer:          'JBFqnCBsd6RMkjVDRZzb', // George - Warm, Captivating Storyteller（温厚绅士学者）
    stewart:       'onwK4e9ZLuTAKqWW03F9', // Daniel - Steady Broadcaster（严谨冷峻的学院派）
    hills:         'pNInz6obpgDQGcFmaJgB', // Adam - Dominant, Firm（沉重压迫）
    douglas:       'pqHfZKP75CvOlQylNhV4', // Bill - Wise, Mature, Balanced（苍老沉稳老探长）
    jensen:        'cjVigY5qzO86Huf0OWal', // Eric - Smooth, Trustworthy（温和带沧桑感）
    larry:         'CwhRBWXzGAHq8TQ4Fs17', // Roger - Laid-Back, Casual, Resonant（随性幽默）
    west:          'XrExE9yKIg1WjnnlVkGX', // Matilda - Knowledgable, Professional（女声，原文 2.4.txt:383 明确为“她”，温柔而坚定）
    nurse:         'XrExE9yKIg1WjnnlVkGX', // Matilda - Knowledgable, Professional（利落护士）
    editor:        'Xb7hH8MSUJpSbSDYk0k2', // Alice（《鹌鹑乡小报》女总编，原文 2.7.txt:1 明确为“她”）
    pottero:       'pNInz6obpgDQGcFmaJgB', // Adam（粗犷冷硬）

    // ── 炎国 / 江海 / 苍山人物（原生普通话/京腔共享音色） ──
    li_hua:        'wRGvBzuCaQQE2Z3xUMlm', // VN_LiHua_Ming（沉稳克制、标准普通话中年男声）
    lin_xian:      'upsDIwcLEC8zo0iyX5kE', // VN_Aunt_Mei（清雅沉静、标准普通话女声）
    shen_shan:     'bCzyrf4Q5wSnHrOa6I3u', // VN_Uncle_Don（松弛磁性京腔男声，暂代）
    yan_liang:     'XAV9ErNepIMDFPmlJ3pQ', // VN_ShaoTang_Anzhao（爽朗自然京腔青年）
    shao_tang:     'HwCQhUOzGkrJRc3JVghq', // VN_ShaoTang_Sunny（清亮偏高少年感标准普通话，贴合孩童声线）
    mother:        'sWFjfLoPg7p07sMt2Cfl', // VN_Mother_Jade（温暖自然、标准普通话母亲）
    shao_father:   'wRGvBzuCaQQE2Z3xUMlm', // VN_LiHua_Ming（敦厚沉稳父亲）
    qi_yan:        'ROYU5z7ZV4pLveqTU0Do', // VN_QiYan_Xiaoyu（甜美柔和标准普通话年轻女声）
    uncle:         'bCzyrf4Q5wSnHrOa6I3u', // VN_Uncle_Don（朴实醇厚京腔大伯）
    aunt:          'upsDIwcLEC8zo0iyX5kE', // VN_Aunt_Mei（温和端庄伯母）
    village_chief: 'wRGvBzuCaQQE2Z3xUMlm', // VN_LiHua_Ming（待扩充老村长 Lianyue）
    zhong_chen:    'wRGvBzuCaQQE2Z3xUMlm', // VN_LiHua_Ming（克制神秘董事长）
    kp:            'onwK4e9ZLuTAKqWW03F9', // Daniel（低沉波澜不惊的守秘人）

    // ── 其余登记角色（确保全 49 位角色 100% 绑定实时核实音色） ──
    walters:       'onwK4e9ZLuTAKqWW03F9', // Daniel（冷峻威严的事务办公室主任）
    armitage:      'pqHfZKP75CvOlQylNhV4', // Bill（苍老渊博的密大图书馆馆长）
    piloson:       'JBFqnCBsd6RMkjVDRZzb', // George（温雅博学的生物教授）
    will:          'Xb7hH8MSUJpSbSDYk0k2', // Alice（严厉干练的威尔女士）
    carter:        'pFZP5JQG7iQjIQuC4Bku', // Lily（冷艳典雅的瑟蕾娜·卡特医生，女；伦道夫·卡特见 randolph_carter）
    joe:           'FGY2WhTYpPnrIDTdsKH5', // Laura（爽朗俏皮、年轻美式女声，契合人类少女形态乔·史杜华）
    allen:         'iP95p4xoKVk53GoZ742B', // Chris（朴实沉稳的艾伦）
    gilman:        'TX3LPaxmHKxFdv7VOQHJ', // Liam（年轻神经质的吉尔曼）
    duraji:        'XrExE9yKIg1WjnnlVkGX', // Matilda（端庄沉静的杜拉吉夫人）
    mona:          'cgSgspJ2msm6clMCkdW9', // Jessica（灵动年轻的莫娜）
    lucia:         'FGY2WhTYpPnrIDTdsKH5', // Laura（天真活泼的小女孩声线，与格蕾 Sarah 区分）
    gu_daxia:      'nPczCjzI2devNBz1zQrb', // Brian（豪迈沉厚的古代炎国大侠）
    yith_1096:     'SAz9YHcvj6GT2YYXdXww', // River（理性抽离的伊斯学者）
    yith_1219:     'cjVigY5qzO86Huf0OWal', // Eric（冷静伪装的伊斯1219）
    yith_1925:     'NQeNmZaYigdXrzsGNA9w', // VN_ShaoYang_Muye（同体异魂的伊斯1925，与邵杨同声线）
    yith_admin:    'onwK4e9ZLuTAKqWW03F9', // Daniel（庄严古奥的管理者）
    yith_soldier:  'pNInz6obpgDQGcFmaJgB', // Adam（低沉刚硬的伊斯士兵）
    cotton_mather: 'pqHfZKP75CvOlQylNhV4', // Bill（1692 塞勒姆冷肃牧师/法官）
    kasha:         'FGY2WhTYpPnrIDTdsKH5', // Laura（诡秘敏感的凯夏·梅森）
    keziah:        'pFZP5JQG7iQjIQuC4Bku', // Lily（幽暗诡谲的古老女巫）
    oberon:        'N2lVS1w4EtoT3dr4eOWO', // Callum（狂妄诡诈的奥伯伦·詹金）
    simon_doyle:   'SOYHLrjzK2X1ezoPC6cr', // Harry（饥饿阴鸷的星之种）

    // ── 头像绑定类人角色（DIALOGUE_PORTRAITS，确保仅显示头像的类人对话同样可生成语音） ──
    villager:        'bCzyrf4Q5wSnHrOa6I3u', // VN_Uncle_Don（苍山热心村民）
    doctor:          'iP95p4xoKVk53GoZ742B', // Chris（阿卡姆/现代医生，按地点自动切 EN/ZH）
    reporter:        'XAV9ErNepIMDFPmlJ3pQ', // VN_ShaoTang_Anzhao（记者）
    staff:           'CwhRBWXzGAHq8TQ4Fs17', // Roger（工作人员）
    girl:            'ROYU5z7ZV4pLveqTU0Do', // VN_QiYan_Xiaoyu（女孩）
    ancient_girl:    'ROYU5z7ZV4pLveqTU0Do', // VN_QiYan_Xiaoyu（苍山女孩）
    leader_li:       'wRGvBzuCaQQE2Z3xUMlm', // VN_LiHua_Ming（李华/李组别名）
    gu_xuanhan:      'wRGvBzuCaQQE2Z3xUMlm', // VN_LiHua_Ming（顾玄寒）
    gien_agen:       'cjVigY5qzO86Huf0OWal', // Eric（吉因阿耿）
    knyan_crowd:     'TX3LPaxmHKxFdv7VOQHJ', // Liam（昆扬人）
    nelson_pickman:  'pqHfZKP75CvOlQylNhV4', // Bill（纳尔逊·皮克曼，留声机老者）
    pickman_butler:  'onwK4e9ZLuTAKqWW03F9', // Daniel（皮克曼家管家）
    benniu:          'pNInz6obpgDQGcFmaJgB', // Adam（奔牛）
    younger:         'TX3LPaxmHKxFdv7VOQHJ', // Liam（小皮洛森教授）
    students:        'TX3LPaxmHKxFdv7VOQHJ', // Liam（密大同学群声）
    classmate:       'IKne3meq5aSn9XLyUdCD', // Charlie（同学）
    clerk:           'CwhRBWXzGAHq8TQ4Fs17', // Roger（店员）
    parent:          'sWFjfLoPg7p07sMt2Cfl', // VN_Mother_Jade（家长）
    teacher:         'upsDIwcLEC8zo0iyX5kE', // VN_Aunt_Mei（招生老师）
    flight_attendant:'XrExE9yKIg1WjnnlVkGX', // Matilda（空乘）
    stalker:         'SOYHLrjzK2X1ezoPC6cr', // Harry（跟踪者）
    taxi_driver:     'CwhRBWXzGAHq8TQ4Fs17', // Roger（马瑟先生）
    tv_anchor:       'onwK4e9ZLuTAKqWW03F9', // Daniel（新闻播报员）
    yith_shao:       'NQeNmZaYigdXrzsGNA9w', // VN_ShaoYang_Muye（“伊斯1219”邵杨躯壳）
    future_shao:     'NQeNmZaYigdXrzsGNA9w', // VN_ShaoYang_Muye（未来的邵杨）
    junior_voice:    'TX3LPaxmHKxFdv7VOQHJ', // Liam（科考后辈）
    salem_mather:    'pqHfZKP75CvOlQylNhV4', // Bill（马瑟大人 1692）
    salem_guard:     'pNInz6obpgDQGcFmaJgB', // Adam（塞勒姆警卫）
    black_man:       'nPczCjzI2devNBz1zQrb', // Brian（黑皮肤的男人）
    xiaowei:         'cgSgspJ2msm6clMCkdW9', // Jessica（维茜娜/小维）
    mazurewicz:      'iP95p4xoKVk53GoZ742B', // Chris（马祖尔维奇）
    freeborn:        'JBFqnCBsd6RMkjVDRZzb', // George（弗利伯恩教授）
    ellie:           'EXAVITQu4vr4xnSDxMaL', // Sarah（艾莉·德斯罗切斯）
    wilmarth:        'pqHfZKP75CvOlQylNhV4', // Bill（威尔玛斯教授）
    miskatonic_boy:  'TX3LPaxmHKxFdv7VOQHJ', // Liam（后桌男生）
    outsider:        'N2lVS1w4EtoT3dr4eOWO', // Callum（神秘男子）
    stranger:        'N2lVS1w4EtoT3dr4eOWO', // Callum（陌生人）
    dark_voice:      'N2lVS1w4EtoT3dr4eOWO', // Callum（黑暗中的声音）
    voice:           'SAz9YHcvj6GT2YYXdXww', // River（低语）
    remote:          'cjVigY5qzO86Huf0OWal', // Eric（电话里的声音）
    thief:           'SOYHLrjzK2X1ezoPC6cr', // Harry（受诅咒的黑影）
    system:          'SAz9YHcvj6GT2YYXdXww', // River（天选者系统播报）
    duet:            'IKne3meq5aSn9XLyUdCD', // Charlie（查理与格蕾合声）
    consultation:    'JBFqnCBsd6RMkjVDRZzb', // George（戴尔与卡特）
    hunger:          'SOYHLrjzK2X1ezoPC6cr', // Harry（人类躯壳“饥饿的意识”）
    star_seed:       'SOYHLrjzK2X1ezoPC6cr', // Harry（人类躯壳“星之种”）
  },

  // 共享语音库（get_shared --language zh）原生中文备选音色，可在控制台按需添加替换
  sharedZhAlternatives: {
    shao_yang:   { id: 'NQeNmZaYigdXrzsGNA9w', name: 'Muye - Calm Modern Mandarin' },
    li_hua:      { id: 'wRGvBzuCaQQE2Z3xUMlm', name: 'Ming - Calm and Storied' },
    lin_xian:    { id: 'upsDIwcLEC8zo0iyX5kE', name: 'Mei - Graceful and Serene' },
    yan_liang:   { id: 'ViTvuF8A56Fkd5Wt4aKC', name: 'Chenxi - Chill' },
    shao_tang:   { id: 'OGk6WAZNOXIP8uyzgUOE', name: 'Komin - Soft, Young' },
    mother:      { id: 'P8J2nPqu63YHpuwiyZv8', name: 'ErikaZ - Warm, Friendly, Relaxed' },
    uncle:       { id: 'bCzyrf4Q5wSnHrOa6I3u', name: 'Don - Warm & Resonant Narrator' },
    village_chief: { id: 'JBcaH1cyL11rS4UNDGT6', name: 'Lianyue - Calm Meditation Guide' },
  },

  // 各角色母语 / 惯用语种倾向（native 模式下结合剧情场景动态决定实际发音语种）
  characterLang: {
    shao_yang: 'contextual', // 私下/内心/炎国/与华人交流 → zh；阿卡姆/密大/与欧美角色交流 → en
    dexter: 'en', dyer: 'en', stewart: 'en', charlie: 'en', grace: 'en',
    joshua: 'en', dan: 'en', hills: 'en', douglas: 'en', annie: 'en',
    jensen: 'en', larry: 'en', nurse: 'en', west: 'en', editor: 'en', pottero: 'en',
    armitage: 'en', piloson: 'en', will: 'en', carter: 'en', ellie: 'en',
    cotton_mather: 'en', mather: 'en', freeborn: 'en', mazurewicz: 'en',
    kasha: 'en', oberon: 'en', simon_doyle: 'en',
    randolph_carter: 'en', aurora: 'en', reed: 'en', morris: 'en', beth: 'en', cressida: 'en', chaos_deputy: 'en',
    wainscott: 'en', chaos_investigator: 'en', pickman_dispatch: 'en',
    chaosium_agent: 'en', juno: 'en', dorm_guard: 'zh',
    // 炎国与中文圈角色
    li_hua: 'zh', leader_li: 'zh', lin_xian: 'zh', shen_shan: 'zh', yan_liang: 'zh',
    shao_tang: 'zh', mother: 'zh', shao_father: 'zh', qi_yan: 'zh',
    uncle: 'zh', aunt: 'zh', village_chief: 'zh', zhong_chen: 'zh',
    gu_xuanhan: 'zh', doctor: 'contextual', reporter: 'zh', villager: 'zh',
    ancient_girl: 'zh', parent: 'zh', teacher: 'zh', girl: 'contextual',
    // 跨语种/非人/幕后角色
    ann: 'contextual', gien_agen: 'contextual', kp: 'contextual',
    jean: 'en',
    knyan_crowd: 'contextual', staff: 'contextual', students: 'contextual', classmate: 'contextual',
    clerk: 'contextual', flight_attendant: 'contextual', stalker: 'contextual', stranger: 'contextual',
    remote: 'contextual', dark_voice: 'contextual', voice: 'contextual', thief: 'contextual',
    system: 'zh', future_shao: 'contextual', yith_shao: 'contextual', junior_voice: 'contextual',
    nelson_pickman: 'en', pickman_butler: 'en', benniu: 'en', younger: 'en',
    taxi_driver: 'en', tv_anchor: 'en', salem_mather: 'en', salem_guard: 'en',
    black_man: 'en', xiaowei: 'en', mazurewicz: 'en', freeborn: 'en', ellie: 'en',
    wilmarth: 'en', miskatonic_boy: 'en', outsider: 'en', duet: 'en', consultation: 'en',
    hunger: 'en', star_seed: 'en',
    walters: 'en', joe: 'en', allen: 'en', gilman: 'en', duraji: 'en', mona: 'en', lucia: 'en',
    gu_daxia: 'zh', keziah: 'en',
    yith_1096: 'contextual', yith_1219: 'contextual', yith_1925: 'contextual',
    yith_admin: 'contextual', yith_soldier: 'contextual',
  },

  // 非类人角色发声映射：不调用人类 TTS，直接播放贴合原著设定的异种交流音效
  nonHumanSfx: {
    yith_1096:    'yith_click',
    yith_1219:    'yith_click',
    yith_admin:   'yith_click',
    yith_soldier: 'yith_click',
    yith_1925:    'yith_click', // 注意：仅在白垩纪伊斯锥体躯壳内用咔哒声；第四卷阿卡姆人类躯壳内正常用人声
    flying_polyp: 'polyp_whistle',
    elder_thing:  'elder_pipe',
    serpent_man:  'toxic_hiss',
    shoggoth:     'polyp_whistle',
    cthulhu:      'ritual_drum',
    yog_sothoth:  'colour_shimmer',
    brown_jenkin: 'yith_click',
    night_hunger: 'wind',
    observer:     'colour_shimmer',
    hound:        'polyp_whistle',
    yith_broadcast: 'yith_click',
  },

  resolveNonHumanSfx(node) {
    if (!node?.speaker) return null;
    const sp = node.speaker;
    const ch = String(node.chapterId || '');
    const loc = String(node.location || '');
    // 第六卷狸花猫形态的邵杨不使用人声配音，改用柔和狸花猫叫 SFX（区别于乌撒黑猫的 cat.wav）
    if (sp === 'shao_yang') {
      const off = Number(node.offset);
      if ((ch === '6.1' && off >= 4953) || (ch === '6.2' && off < 6921) || (ch === '6.9' && off >= 8712 && off < 10056)) {
        return 'cat_tabby';
      }
    }
    // 伊斯意识寄宿于人类躯壳时使用人声配音；白垩纪/锥体躯壳使用伊斯咔哒音效
    if (sp === 'yith_1925' || sp === 'yith_1096' || sp === 'yith_1219') {
      const inCretaceous = /白垩纪|纳克特|古老者|冈瓦纳|澳洲/.test(loc);
      const inHumanBody = !inCretaceous && (
        /古代炎国|苍州|苍山|阿卡姆|密大|草甸山|圣玛丽|塞勒姆|跨时空通讯|3月/.test(loc)
        || (sp === 'yith_1925' && ['4.14','4.15','4.17','4.18','4.19','4.20','4.21','4.22','4.23','4.24','4.25'].includes(ch))
        || (sp === 'yith_1219' && ['4.4','4.11','4.12','4.15'].includes(ch))
      );
      if (inHumanBody) return null;
    }
    return this.nonHumanSfx[sp] || null;
  },

  /**
   * 依据剧情设定与上下文自动解析单句台词的原生语种（'zh' | 'en'）
   */
  resolveNativeLanguage(node) {
    if (!node) return 'zh';
    const sp = node.speaker || '';
    const ch = String(node.chapterId || '');
    const loc = String(node.location || '');
    const text = String(node.text || '');
    const charTendency = this.characterLang[sp] || 'contextual';

    // 1. 明显炎国 / 苍山 / 江海 / 桌游店中文场域
    const isZhLocation = /炎国|江海|苍山|苍州|古代炎国|桌游店|休幕|大伯家|火车站|茶餐厅|桌球馆|特别组|沈山/.test(loc);
    // 2. 明显欧美 / 阿卡姆 / 密大 / 纽约 / 塞勒姆 / 澳大利亚场域
    const isEnLocation = /阿卡姆|密大|密斯卡托尼克|圣玛丽|纽约|芝加哥|老松树|哈佛|阿斯平沃尔|普罗维登斯|塞勒姆|草甸山|鹌鹑乡|卡特公馆|皮克曼|宾格镇|澳大利亚|纳克特|夕阳之城|卡达斯/.test(loc);

    // 邵杨的内心独白 / 括号心理活动始终使用母语中文
    if (node.thought && (sp === 'shao_yang' || charTendency === 'zh')) {
      return 'zh';
    }

    // 明确母语为中文的角色（除明确在欧美用外语交涉外）
    if (charTendency === 'zh') {
      return 'zh';
    }

    // 明确母语为英文的欧美角色（除明确写明说中文的极少情形）
    if (charTendency === 'en') {
      return 'en';
    }

    // contextual（邵杨、安、让、KP 等双语/跨文化角色）按地点与章节发展判定
    if (isZhLocation) return 'zh';
    if (isEnLocation) return 'en';

    // 章节级兜底判断
    if (ch === '1.1' || ch === '3.9' || ch === '3.interlude40' || ch === '3.10' || ch === '3.11' || ch === '3.12' || ch === '3.13' || ch === '3.14') {
      return 'zh';
    }
    if (ch.startsWith('5.')) {
      // 第五卷除 5.1 开头短暂在阿卡姆医院/宿舍外，其余均在炎国江海与苍山
      if (ch === '5.1' && (node.offset || 0) < 2450) return 'en';
      return 'zh';
    }
    if (ch.startsWith('1.') || ch.startsWith('2.') || ch === '3.1' || ch === '3.2' || ch === '4.14' || ch === '4.15' || ch === '4.16' || ch === '4.17' || ch === '4.19' || ch === '4.20' || ch === '4.21' || ch === '4.22' || ch === '4.23' || ch === '4.24' || ch === '4.25') {
      return 'en';
    }
    // 昆扬地下 / 古代 / 未知台词：若文本几乎不含英文字母且非阿卡姆，交由模型多语自然渲染；此处默认中文
    if (/[A-Za-z]{4,}/.test(text) && !/SPECIES|KP|PDF|RGB|UFO/.test(text)) return 'en';
    return 'zh';
  },
};
