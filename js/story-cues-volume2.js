/**
 * 第二卷《调查员初体验》精修演出脚本（全 17 篇）
 * 涵盖：18 首 BGM 轮换、24 个公开录音音效、特效（arcane/chant/omen/echo/shock/rain）、
 * 道具与 CG 转场、丹·道格拉斯等立绘出场，以及精确地点提示。
 */
window.STORY_CHAPTERS_VOL2 = [
  {
    id: '2.1', name: '调查员初体验', title: '2.1 · 调查员初体验',
    stage: { bg: 'campus', location: '密斯卡托尼克大学 · 秋日校园', bgm: 'mystery_campus', cast: ['shao_yang'] },
    cues: [
      ['邵杨敲了敲地质学系主任办公室的门', { bg: 'science_class', location: '地质学系 · 戴尔办公室', bgm: 'cafe_autumn', sfx: 'knock', cast: ['shao_yang', 'dyer'] }],
      ['“邵杨，旧印带来了吧。”', { prop: 'elderSign', effect: 'arcane', sfx: 'chimes' }],
      ['“保养得很好。”', { prop: null, effect: null }],
      ['邵杨走进大楼', { bg: 'underground_class', location: 'LL&A 大楼 · 礼堂', bgm: 'alchemy_class', sfx: 'school', cast: ['shao_yang', 'charlie'] }],
      ['邵杨也说不好自己的心情是沉重还是轻松', { effect: 'omen', bgm: 'threshold' }],
    ],
  },
  {
    id: '2.2', name: '辛普森公寓', title: '2.2 · 辛普森公寓',
    stage: { bg: 'campus', location: '密大 · 准备出发', bgm: 'ny_transit', cast: ['shao_yang', 'grace'] },
    cues: [
      ['“委托人：辛普森公寓，杜拉吉', { prop: 'notice', sfx: 'page', effect: null, cinema: null }],
      ['查理匆匆与二人告别', { prop: null, cinema: null, cast: ['shao_yang', 'grace'], sfx: 'steps' }],
      ['走在路上的感觉比邵杨想象中好一点', { bg: 'arkham_gate', location: '阿卡姆 · 低地南区', bgm: 'noir_investigation', effect: 'rain', sfx: 'rain' }],
      ['而且邵杨听到了他们的议论', { sfx: 'crowd_chatter' }],
    ],
  },
  {
    id: '2.3', name: '隔壁房客', title: '2.3 · 隔壁房客',
    stage: { bg: 'dorm', location: '低地南区 · 辛普森公寓', bgm: 'noir_investigation', cast: ['shao_yang', 'grace'] },
    cues: [
      ['“我懂了，这是绝命毒生的剧情。”', { bgm: 'mystery_campus', sfx: 'hinge' }],
      ['离开莫娜的房间后', { bgm: 'noir_investigation', sfx: 'door', cast: ['shao_yang', 'grace'] }],
      ['回去的路上，邵杨和格蕾的神情都很严峻', { bg: 'arkham_gate', location: '返回校园途中', bgm: 'threshold', effect: 'rain', sfx: 'rain' }],
    ],
  },
  {
    id: '2.4', name: '暗巷追踪', title: '2.4 · 暗巷追踪',
    stage: { bg: 'arkham_gate', location: '低地南区 · 阴暗窄巷', bgm: 'tense_horror', effect: 'rain', cast: ['shao_yang', 'grace'] },
    cues: [
      ['“有几个？”', { sfx: 'rain', effect: 'rain' }],
      ['“哦，你说电击炮吗？', { prop: 'stunGun', effect: 'shock', sfx: 'glass' }],
      ['他睡了个无梦的好觉。', { bg: 'hospital', prop: null, location: '圣玛丽医院 · 病房', bgm: 'hospital_quiet', effect: null, sfx: 'clock', cast: ['shao_yang', 'charlie'] }],
      ['查理和格蕾都不在，病房显得有些冷清', { bgm: 'threshold', effect: 'omen', sfx: 'wind', cast: ['shao_yang'] }],
    ],
  },
  {
    id: '2.5', name: '北区地下酒吧', title: '2.5 · 北区地下酒吧',
    stage: { bg: 'hospital', location: '圣玛丽医院', bgm: 'hospital_quiet', effect: null, cast: ['shao_yang', 'grace'] },
    cues: [
      ['和格蕾告别后，邵杨坐上了查理的车子', { bg: 'car', location: '前往北区 · 加里森街', bgm: 'ny_transit', sfx: 'door', cast: ['shao_yang', 'charlie'] }],
      ['地下酒吧位于北区的加里森街', { bg: 'cafeteria', location: '北区 · 地下酒吧', cutaway: 'speakeasyIntel', bgm: 'jazz_speakeasy', sfx: 'pour', cast: ['shao_yang', 'charlie', 'hills'] }],
      ['来点黄金蜂蜜酒如何？”', { cutaway: null, prop: 'honeyMead', sfx: 'sip', cast: ['charlie', 'hills'] }],
    ],
  },
  {
    id: '2.6', name: '无声的支配', title: '2.6 · 无声的支配',
    stage: { bg: 'hospital', location: '圣玛丽医院 · 急诊外', bgm: 'tense_horror', cast: ['shao_yang', 'charlie'] },
    cues: [
      ['“医生！格蕾，格蕾她怎么样了？”', { effect: 'shock', sfx: 'steps' }],
      ['离开病房后，邵杨脸上温和的表情一下子消失了', { bg: 'library_night', location: '阿卡姆夜色', bgm: 'night_prowl', effect: 'omen', sfx: 'wind', cast: ['shao_yang'] }],
      ['查理留在医院陪格蕾', { bg: 'campus', location: '密大 · 沃尔特侦探社', bgm: 'noir_investigation', effect: null, sfx: 'knock' }],
    ],
  },
  {
    id: '2.interlude', name: '幕间 · 往来邮件', title: '幕间 · 往来邮件',
    stage: { bg: 'archive', location: '档案室 · 邮件整理', bgm: 'reading_room', effect: 'echo', cast: [], cinema: { style: 'dossier', kicker: 'PRIVATE ARCHIVE · DAN DOUGLAS' } },
    cues: [
      ['12/8', { bgm: 'threshold', effect: 'omen', sfx: 'ink', cinema: { style: 'arcane', kicker: 'DEC 08 · ANOMALY LOG' } }],
      ['（记录结束）', { bgm: 'dark_archive', effect: null, sfx: 'page', cinema: { style: 'dossier', kicker: 'END OF RECORD' } }],
    ],
  },
  {
    id: '2.7', name: '鹌鹑乡之雾', title: '2.7 · 鹌鹑乡之雾',
    stage: { bg: 'arkham_gate', location: '鹌鹑乡 · 清晨白雾', bgm: 'field_notes', effect: 'echo', cast: ['shao_yang'] },
    cues: [
      ['婉拒了主编共进午餐的邀请', { bg: 'car', location: '鹌鹑乡小镇街道', bgm: 'ny_transit', effect: null, sfx: 'door' }],
      ['（格蕾的担心是多余的', { bg: 'forest', location: '雾中乡道 · 道格拉斯老宅', bgm: 'mystery_campus', sfx: 'steps' }],
    ],
  },
  {
    id: '2.8', name: '猎犬的阴影', title: '2.8 · 猎犬的阴影',
    stage: { bg: 'home', location: '鹌鹑乡 · 道格拉斯老宅', bgm: 'cafe_autumn', sfx: 'sip', cast: ['shao_yang', 'douglas'] },
    cues: [
      ['“不知道邵杨调查得怎么样了。”', { bg: 'hospital', location: '阿卡姆 · 圣玛丽医院', bgm: 'hospital_quiet', effect: null, cast: ['charlie'] }],
      ['旧卡特公馆孤零零地伫立在镇子西南处', { bg: 'redHill', location: '旧卡特公馆 · 暮色山坡', bgm: 'carter_dread', effect: 'omen', sfx: 'dog', cast: ['charlie'] }],
      ['那时，道格拉斯探长的情绪十分激动', { effect: 'echo', sfx: 'wind', flashback: { label: '回忆 · 鹌鹑乡旧案' } }],
    ],
  },
  {
    id: '2.9', name: '公馆重逢', title: '2.9 · 公馆重逢',
    stage: { bg: 'forest', location: '前往旧卡特公馆', bgm: 'night_prowl', effect: 'rain', cast: ['shao_yang'] },
    cues: [
      ['原初之水，按1：3的比例稀释', { prop: 'primordialWater', sfx: 'sip' }],
      ['[绕到公馆的侧面，有入口。]', { bg: 'redHill', location: '旧卡特公馆 · 暮色山坡', prop: null, bgm: 'carter_dread', effect: null, sfx: 'hinge' }],
      ['“学弟，你醒了。”', { bg: 'mansionLit', location: '旧卡特公馆 · 门厅', bgm: 'carter_dread', effect: 'shock', sfx: 'door', cast: ['shao_yang', 'dan'] }],
    ],
  },
  {
    id: '2.10', name: '破门而入', title: '2.10 · 破门而入',
    stage: { bg: 'archive_horror', location: '旧卡特公馆 · 激战', bgm: 'carter_dread', effect: 'shock', cast: ['shao_yang', 'grace', 'dan'] },
    cues: [
      ['话音刚刚落下，格蕾先发制人', { effect: 'flash', sfx: 'lightning_gun' }],
      ['“电击炮，你是伊斯人。”', { prop: 'stunGun', sfx: 'glass', effect: 'shock' }],
      ['轰的一声，天花板被打掉了一块', { effect: 'quake', sfx: 'burst' }],
      ['从外部看，卡特公馆是一栋二层带阁楼的洋房', { bg: 'manor', prop: null, location: '旧卡特公馆 · 夜色', bgm: 'carter_dread', effect: 'omen', sfx: 'rain', cast: ['dan'] }],
      ['“已经没有力气了吗，食尸鬼？”', { bg: 'mansionLit', location: '旧卡特公馆 · 门厅', bgm: 'tense_horror', effect: 'chant', sfx: 'crow', cast: ['charlie', 'dan'] }],
    ],
  },
  {
    id: '2.11', name: '倒数十秒', title: '2.11 · 倒数十秒',
    stage: { bg: 'corridor', location: '旧卡特公馆 · 内廊', bgm: 'tense_horror', effect: 'chant', sfx: 'clock', cast: ['shao_yang'], cinema: { style: 'impact', kicker: 'COUNTDOWN · TEN SECONDS' } },
    cues: [
      ['犹如附骨之疽般，从白雾中', { effect: 'omen', effectSpan: { id: 'v2_11_hound', effect: 'warp' }, sfx: 'whisper_void' }],
      ['“砰”的一声，束缚住丹的停滞块突然断开', { effectSpan: null, effect: 'shock', sfx: 'glass' }],
      ['时间拨回大约十分钟前。', { bg: 'brokenLobby', location: '旧卡特公馆 · 坍塌门厅', bgm: 'cosmic_dread', effectSpan: null, effect: 'echo', sfx: 'wind', flashback: { label: '回忆 · 十分钟前' }, cinema: { style: 'dream', kicker: 'TEN MINUTES EARLIER' } }],
      ['（查理和格蕾…怎么样了', { bg: 'corridor', location: '旧卡特公馆 · 内廊', bgm: 'threshold', effect: 'omen', sfx: 'steps', flashback: null, cinema: null }],
    ],
  },
  {
    id: '2.12', name: '天圣几何', title: '2.12 · 天圣几何',
    stage: { bg: 'corridor', location: '旧卡特公馆 · 内廊', bgm: 'alchemy_class', effect: 'omen', sfx: 'ink', cast: ['shao_yang'] },
    cues: [
      ['束缚猎犬，是件尤为困难的事', { bg: 'corridor', location: '旧卡特公馆 · 内廊', bgm: 'cosmic_dread', effect: 'omen', sfx: null, cutaway: null, cinema: null }],
      ['邵杨做了个在温暖的海洋球池里不断下落的梦', { bg: 'dream', cutaway: null, bgm: 'cosmic_dread', effect: 'echo', sfx: 'chimes', cinema: { style: 'dream', kicker: 'THE FALLING DREAM' } }],
      ['自己会不会又莽撞了一些？', { bg: 'shelter', location: '储藏室 · 石膏封角', bgm: 'cosmic_dread', effect: null, sfx: null, cinema: null }],
      ['脚下粉笔的尘屑开始发出微弱的', { cutaway: 'carterGeometry', bgm: 'cosmic_dread', sfx: 'chimes', cinema: { style: 'arcane', kicker: 'SACRED GEOMETRY · RIFT' } }],
      ['属于祂的力量，在此间释放', { cutaway: 'yogAllInOne', cast: [], cinema: { style: 'dream', kicker: 'THE ALL-IN-ONE' } }],
    ],
  },
  {
    id: '2.13', name: '守秘人', title: '2.13 · 守秘人',
    stage: { bg: 'yog_cosmos', location: '无尽虚空 · 万物归一', bgm: 'threshold', effect: 'echo', cast: [], cinema: { style: 'dream', kicker: 'VOID · AWAKENING' } },
    cues: [
      ['“邵杨。”', { cinema: null }],
      ['邵杨睁开了眼睛，日光灯的白色光芒', { bg: 'hospital', location: '圣玛丽医院 · 苏醒', bgm: 'hospital_quiet', effect: null, sfx: 'bells', cast: ['shao_yang', 'charlie'], cinema: null }],
      ['“中期考核是密大克系的一项特殊制度', { bgm: 'reading_room', sfx: 'page' }],
      ['没错，那时候，在丹变成猎犬时', { bgm: 'cosmic_dread' }],
    ],
  },
  {
    id: '2.14', name: '空无残留', title: '2.14 · 空无残留',
    stage: { bg: 'hospital', location: '圣玛丽医院 · 复查', bgm: 'hospital_quiet', effect: null, cast: ['shao_yang'] },
    cues: [
      ['“他的身上没有超越者力量的残留', { bg: 'science_class', location: '密大 · 校内问询', bgm: 'mystery_campus', effect: 'omen', cast: ['shao_yang', 'joshua'] }],
      ['一路上，邵杨不安地瞥了好几眼约书亚。', { bg: 'campus', location: '密大校园小径', bgm: 'night_prowl', effect: null, sfx: 'steps', cast: ['shao_yang', 'joshua'] }],
    ],
  },
  {
    id: '2.15', name: '赛船之夜', title: '2.15 · 赛船之夜',
    stage: { bg: 'campus', location: '密斯卡托尼克大学 · 冬日校园', bgm: 'cafe_autumn', effect: null, cast: ['shao_yang'] },
    cues: [
      ['不知不觉间，邵杨出院已经一周', { bg: 'campus', bgm: 'warm_dorm', sfx: 'birds' }],
      ['晚上，三人来到了“赛船”', { bg: 'cafeteria', location: '密斯卡托尼克河畔 · 赛船餐厅', bgm: 'winter_river', sfx: 'pour', cast: ['shao_yang', 'charlie', 'grace'] }],
      ['“丹学长。”', { bg: 'arkham_gate', location: '密斯卡托尼克河岸', bgm: 'winter_river', effect: 'echo', sfx: 'wind', cast: ['shao_yang', 'dan'] }],
    ],
  },
  {
    id: '2.16', name: '棋局未终', title: '2.16 · 棋局未终',
    stage: { bg: 'arkham_gate', location: '密斯卡托尼克河岸', bgm: 'winter_river', effect: null, cast: ['shao_yang', 'dan'] },
    cues: [
      ['“在安学姐的说法里，莫娜女士是正好要搬家', { bgm: 'noir_investigation', effect: 'echo', cast: ['shao_yang', 'dan'] }],
      ['确认了没什么问题后，邵杨让查理和格蕾先回去', { bg: 'campus', location: '密大冬夜 · 校门外', bgm: 'field_notes', effect: null, sfx: 'steps', cast: ['shao_yang'] }],
      ['丹长叹一口气，看着邵杨', { bg: 'arkham_gate', location: '阿卡姆市区 · 河畔', bgm: 'winter_river', effect: 'omen', sfx: 'clock', cast: ['shao_yang', 'dan'] }],
      ['邵杨还记得在鹌鹑乡发生的事情：', { bg: 'home', location: '鹌鹑乡 · 道格拉斯老宅', bgm: 'cafe_autumn', effect: 'echo', sfx: 'chimes', flashback: { label: '回忆 · 鹌鹑乡老宅' }, cast: ['shao_yang', 'douglas'] }],
      ['“呃，学长，道格拉斯探长真的很想你', { bg: 'arkham_gate', location: '阿卡姆市区 · 河畔', bgm: 'winter_river', effect: null, sfx: 'wind', flashback: null, cast: ['shao_yang', 'dan'] }],
    ],
  },
];
