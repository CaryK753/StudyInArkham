/**
 * 全角色英文名映射（立绘角色）与全六卷 120 个小章节英文标题映射
 *
 * 洛夫克拉夫特原著人物严格遵循原著拼写：
 * - Ambrose Dexter (The Haunter of the Dark)
 * - William Dyer (At the Mountains of Madness)
 * - Henry Armitage (The Dunwich Horror)
 * - Randolph Carter / Cat of Ulthar / Shantak (The Dream-Quest of Unknown Kadath)
 * - Walter Gilman / Keziah Mason / Cotton Mather (The Dreams in the Witch House)
 * - West (Herbert West—Reanimator 姓氏原型；本作 2.4.txt:383 / 6.24.txt:25 均为女性“她”，仅称 Dr. West)
 * - Pickman / Peaslee / Whateley / Bishop / Aspinwall 家族姓氏
 */
(() => {
  window.CHARACTER_EN_NAMES = {
    // 核心主角团
    shao_yang: 'Yang Shao',
    charlie: 'Charlie Pickman',
    grace: 'Grace Peaslee',
    joshua: 'Joshua Whateley',
    dan: 'Dan Douglas',
    ann: 'Ann Yab',
    jean: 'Jean Yab',
    annie: 'Annie Bishop',

    // 密斯卡托尼克大学 / 阿卡姆 / 欧美人物
    dexter: 'Ambrose Dexter',
    dyer: 'William Dyer',
    stewart: 'Polpo Stewart',
    hills: 'Bobby Ted Hills',
    douglas: 'Inspector Douglas',
    jensen: 'Jensen Drake',
    larry: 'Larry',
    nurse: 'Nurse',
    west: 'Dr. West',
    editor: 'Tabloid Editor',
    pottero: 'Pottero',
    walters: 'Harvey Walters',
    armitage: 'Henry Alex Armitage',
    joe: 'Joe Stewart',
    carter: 'Serena Carter',
    allen: 'Allen',
    will: 'Ms. Will',
    piloson: 'Prof. Piloson',
    gilman: 'Prof. Walter Gilman',
    duraji: 'Mrs. Duraji',
    mona: 'Mona',
    lucia: 'Lucia',
    aurora: 'Aurora Aspinwall',
    juno: 'Juno',
    reed: 'Alexander Reed',
    morris: 'Morris',
    wainscott: 'Wainscott',
    chaosium_agent: 'Chaosium Agent',
    chaos_investigator: 'Chaosium Investigator',

    // 炎国 / 江海 / 苍山人物
    shen_shan: 'Shan Shen',
    shao_tang: 'Tang Shao',
    yan_liang: 'Liang Yan',
    li_hua: 'Hua Li',
    lin_xian: 'Xian Lin',
    mother: "Yang Shao's Mother",
    qi_yan: 'Yan Qi',
    zhong_chen: 'Chen Zhong',
    uncle: 'Uncle',
    dorm_guard: 'Dorm Guard',
    kp: 'Keeper',

    // 古代 / 塞勒姆 / 幻梦境 / 伊斯 / 异界人物
    yith_1096: 'Yithian 1096',
    yith_1219: 'Yithian 1219',
    yith_1925: 'Yithian 1925',
    yith_admin: 'Pnakotus Administrator',
    yith_soldier: 'Yithian Soldier',
    gu_daxia: 'Swordsman Gu (Yithian)',
    cotton_mather: 'Cotton Mather Jr.',
    kasha: 'Kasha',
    oberon: 'Oberon Jenkin',
    keziah: 'Keziah Mason',
    simon_doyle: 'Simon Doyle',
    ulthar_cat: 'Cat of Ulthar',
    shantak: 'Shantak',
    randolph_carter: 'Randolph Carter',
  };

  window.CHARACTER_EN_ALIASES = {
    '邵杨': 'Yang Shao',
    '西蒙·道尔': 'Simon Doyle',
    '西蒙': 'Simon Doyle',
    '奥萝拉': 'Aurora Aspinwall',
    '奥萝拉·阿斯平沃尔': 'Aurora Aspinwall',
    '查理': 'Charlie Pickman',
    '格蕾': 'Grace Peaslee',
    '约书亚': 'Joshua Whateley',
    '丹': 'Dan Douglas',
    '安妮': 'Annie Bishop',
    '戴尔教授': 'William Dyer',
    '威廉·戴尔': 'William Dyer',
    '阿米蒂奇': 'Henry Alex Armitage',
    '阿米蒂奇馆长': 'Henry Alex Armitage',
    '亨利·阿米蒂奇': 'Henry Alex Armitage',
    '史都华': 'Polpo Stewart',
    '德克斯特': 'Ambrose Dexter',
    '德克斯特先生': 'Ambrose Dexter',
    '伦道夫·卡特': 'Randolph Carter',
    '卡特': 'Randolph Carter',
    '瑟蕾娜': 'Serena Carter',
    '瑟蕾娜·卡特': 'Serena Carter',
    '乌撒黑猫': 'Cat of Ulthar',
    '乌撒的猫': 'Cat of Ulthar',
    '小黑猫': 'Cat of Ulthar',
    '夏塔克鸟': 'Shantak',
    '吉尔曼': 'Prof. Walter Gilman',
    '凯夏·梅森': 'Keziah Mason',
    '韦斯特医生': 'Dr. West',
    '里德': 'Alexander Reed',
    '亚历山大·里德': 'Alexander Reed',
    '莫里斯': 'Morris',
    '韦恩斯科特': 'Wainscott',
    '韦恩斯科特校长': 'Wainscott',
    '简森': 'Jensen Drake',
    '简森·德雷克': 'Jensen Drake',
    '柯顿·马瑟': 'Cotton Mather Jr.',
    '小柯顿·马瑟': 'Cotton Mather Jr.',
    '杜拉吉夫人': 'Mrs. Duraji',
    '皮洛森教授': 'Prof. Piloson',
    '沃尔特': 'Harvey Walters',
    '哈维·沃尔特': 'Harvey Walters',
    '李华': 'Hua Li',
    '林娴': 'Xian Lin',
    '沈山': 'Shan Shen',
    '闫良': 'Liang Yan',
    '齐颜': 'Yan Qi',
    '钟辰': 'Chen Zhong',
    '邵堂': 'Tang Shao',
    'KP': 'Keeper',
  };

  window.getSpeakerEnglishName = (speakerId, displayLabel) => {
    const strip = (s) => String(s || '').trim().replace(/^[“"「『]+|[”"」』]+$/g, '');
    const baseChar = speakerId ? window.CHARACTERS?.[speakerId] : null;
    const rawLabel = strip(displayLabel);
    if (baseChar && (!rawLabel || rawLabel === strip(baseChar.name))) {
      return window.CHARACTER_EN_NAMES[speakerId] || '';
    }
    // 若通过 speakerLabel 覆盖为他人名或别名（如身体互换、化名），按覆盖名查找，绝不张冠李戴
    if (rawLabel) {
      if (window.CHARACTER_EN_ALIASES[rawLabel]) return window.CHARACTER_EN_ALIASES[rawLabel];
      for (const [id, char] of Object.entries(window.CHARACTERS || {})) {
        if (strip(char.name) === rawLabel) return window.CHARACTER_EN_NAMES[id] || '';
      }
    }
    return '';
  };

  window.CHAPTER_EN_TITLES = {
    // 第一卷
    '1.1': 'A Special Admission',
    '1.2': 'Across the Pacific',
    '1.3': 'The Elder Sign',
    '1.4': 'Entrance Examination',
    '1.5': 'Path of the Investigator',
    '1.6': 'My Roommate',
    '1.7': 'Night Walk',
    '1.8': 'Test of Arcane Might',
    '1.9': "Roommate's Secret",
    '1.10': 'Borrowed Time',
    '1.11': 'Trial of Sorcery',
    '1.12': 'Seeking the Dragon',
    '1.13': 'Warning in the Woods',

    // 第二卷
    '2.1': 'First Case as an Investigator',
    '2.2': 'The Simpson Apartments',
    '2.3': 'The Tenant Next Door',
    '2.4': 'Pursuit in the Dark Alley',
    '2.5': 'Northside Speakeasy',
    '2.6': 'Silent Domination',
    '2.interlude': 'Interlude · Correspondence',
    '2.7': 'Fog over Quail Village',
    '2.8': 'Shadow of the Hound',
    '2.9': 'Reunion at the Mansion',
    '2.10': 'Breaking In',
    '2.11': 'Ten Seconds Left',
    '2.12': 'Celestial Geometry',
    '2.13': 'The Keeper',
    '2.14': 'Nothing Left Behind',
    '2.15': 'Night of the Regatta',
    '2.16': 'An Unfinished Game',

    // 第三卷
    '3.1': "Pickman's Invitation",
    '3.2': 'Binger & the Mound',
    '3.3': "Tsath, City of Gold",
    '3.4': 'Upheaval in Yoth',
    '3.5': 'One Fifth',
    '3.6': "Altar of N'kai",
    '3.7': 'The Arena of Tsath',
    '3.8': 'Secret Oath & Homecoming',
    '3.9': 'Undercurrents in Jianghai',
    '3.interlude40': 'Interlude · Missing Persons File',
    '3.10': 'Night at the Wax Museum',
    '3.11': 'Knocking in the Hall of Time',
    '3.12': 'The Time-Stop Loop',
    '3.13': 'Turning the Hands of Dawn',
    '3.14': 'Midnight Stars',

    // 第四卷
    '4.1': 'Return & Exchange',
    '4.2': 'Invitation from Pnakotus',
    '4.3': 'Yang Shao in Pnakotus',
    '4.4': 'Awakening in the Cretaceous',
    '4.5': 'The Great Library',
    '4.interlude51': 'Interlude · Connection Logs',
    '4.6': 'Antarctica & Gondwana',
    '4.7': 'The Flying Polyps',
    '4.8': 'The Lightning Gun',
    '4.9': 'Race of Reason',
    '4.10': 'Interrogation in the City',
    '4.11': 'Dual-Line Transmission',
    '4.interlude58': 'Interlude · The Jensen File',
    '4.12': 'Secret Inquiry in Arkham',
    '4.13': 'The Elder Things',
    '4.14': 'Mole in the Cult',
    '4.15': 'March Twentieth',
    '4.16': 'Bound & Questioned',
    '4.17': 'Sleep & Dream Traces',
    '4.18': 'Jianghai Undercurrents',
    '4.19': 'Confrontation & Exposure',
    '4.20': 'Beltane Bonfire',
    '4.21': 'The Haunter of Horror',
    '4.22': 'Facing Jenkin',
    '4.23': 'Salem, 1692',
    '4.24': 'The Exhibition & an Empty Gun',
    '4.25': 'Endgame of 1925',
    '4.26': 'Rampage of the Polyps',
    '4.27': 'Winds Across Australia',
    '4.28': 'The Promise & the Return',
    '4.bonus': 'Bonus · Tape from 1925',

    // 第五卷
    '5.1': 'Homecoming & a Plea',
    '5.2': 'Youth of Cangshan',
    '5.3': 'Scaled Shadow in the Tomb',
    '5.4': 'Journey to Cangshan',
    '5.5': 'Lloigor',
    '5.6': 'Tomb of the Ancestors',
    '5.7': 'The Veiled Sculpture',
    '5.8': 'Covert Inquiry in Jianghai',
    '5.9': "Yan Qi's Farewell",
    '5.interlude86': 'Interlude · Mudslide Report',
    '5.10': 'Seventy-Two Hours',
    '5.11': "Jianghai People's Park",
    '5.12': 'Colour Out of the Stars',
    '5.break': 'Intermission · Eve of Act II',

    // 第六卷
    '6.1': 'The Cat & Antarctica',
    '6.2': 'The New Metamorphosis',
    '6.3': 'Mind City & Memory Classroom',
    '6.4': 'Ritual of the Thirteen',
    '6.5': 'Astray in Olathoë',
    '6.6': 'Temple of Shelter',
    '6.7': 'The Black-Sailed Galley',
    '6.8': 'Moon-Fruit & Old Days',
    '6.9': 'Flight over Olathoë',
    '6.10': 'Primordial Waters',
    '6.11': 'Ulthar & the Necronomicon',
    '6.12': 'The Counseling Room',
    '6.13': 'Aurora & the Law Firm',
    '6.interlude104': 'Interlude · Dinner in Chicago',
    '6.14': 'The Sunset City',
    '6.15': 'Old Summer & the Current',
    '6.extra': 'Extra · Waking Amnesiac',
    '6.ne1': 'NE1 · End of the Dark Room',
    '6.15.alt': 'Sunset Station',
    '6.16.alt': 'The Witching Hour',
    '6.17': '"The Dream-Quest of Unknown Kadath"',
    '6.18': 'Hello, Simon',
    '6.19': 'Escape from the Rabbit Hole',
    '6.20': 'Old Pine Motel',
    '6.21': 'Ambush in the Rain',
    '6.22': 'Uninvited Guests',
    '6.23': 'The Old Formula',
    '6.24': 'The Empty Ward',
    '6.25': 'The Forty-Eighth',
    '6.26': 'Bound South',
  };
})();
