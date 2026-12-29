// 《The Last Door》多景别像素角色与道具库（支持全景小人、中景双人、近景胸像特写、参考图1雕塑乌鸦、查理挥手道别！）
window.PixelSprites = (() => {
  const { px, rect, line, softPixelGlow } = window.PixelPrimitives;

  function walkCycle(phase, walking = true) {
    if (!walking) return [0, 0, 0, 0];
    const step = ((Math.floor(phase) % 4) + 4) % 4;
    if (step === 0) return [-2, 2, -1, 1];
    if (step === 1) return [0, 0, 0, 0];
    if (step === 2) return [2, -2, -1, -1];
    return [0, 0, 0, 0];
  }

  function groundShadow(c, x, y, w = 8) {
    c.fillStyle = 'rgba(5,7,12,0.55)';
    c.fillRect(Math.round(x - w / 2), Math.round(y), w, 2);
  }

  // 参考图 1 经典雕塑感大黑鸦特写（栖息在烟囱边缘望向阿卡姆城，支持抬头与振翅起飞！）
  function drawHeroCrow(c, x, y, state = 'perched', phase = 0) {
    const ix = Math.round(x), iy = Math.round(y);
    if (state === 'perched') {
      const headDip = Math.sin(phase * 1.4) > 0.72 ? 1 : 0;
      // 爪与脚
      rect(c, ix - 2, iy - 2, 2, 2, '#121318');
      rect(c, ix + 1, iy - 2, 3, 2, '#121318');
      // 倾斜斜长尾羽（参考图 1 左下斜拖尾）
      line(c, ix - 11, iy - 1, ix - 3, iy - 6, '#0c0d12');
      line(c, ix - 10, iy - 2, ix - 2, iy - 7, '#191b22');
      // 厚实饱满鸦身（深黑 + 背部冷灰高光层次）
      rect(c, ix - 6, iy - 8, 10, 5, '#0c0d12');
      rect(c, ix - 4, iy - 10, 9, 4, '#181a22');
      rect(c, ix - 3, iy - 11, 7, 2, '#272b36'); // 羽背冷光
      // 挺立鸦头与啄喙（望向右侧城廓）
      rect(c, ix + 2, iy - 15 + headDip, 6, 5, '#0b0c10');
      rect(c, ix + 3, iy - 16 + headDip, 4, 2, '#1c1f29');
      rect(c, ix + 7, iy - 14 + headDip, 3, 2, '#14161e'); // 尖喙
      px(c, ix + 6, iy - 14 + headDip, '#3a404f');         // 极暗眸光
      return;
    }
    // 振翅起飞状态
    const flap = Math.round(Math.sin(phase * 12) * 7);
    rect(c, ix - 5, iy - 5, 11, 4, '#090b10');
    rect(c, ix + 5, iy - 6, 4, 3, '#0b0c10');
    rect(c, ix + 9, iy - 5, 2, 1, '#1a1d26');
    // 舒展双翼
    for (let k = 0; k < 3; k++) {
      line(c, ix - 1, iy - 4 + k, ix - 12, iy - 5 + flap + k, '#090b10');
      line(c, ix + 1, iy - 4 + k, ix + 10, iy - 6 - flap + k, '#13161f');
    }
  }

  // 远/中/近景飞行黑鸦
  function drawCrow(c, x, y, wingPhase, size = 1, perched = false) {
    const ix = Math.round(x), iy = Math.round(y);
    if (perched) {
      rect(c, ix - 2, iy - 3, 4, 3, '#090b11');
      px(c, ix + 2, iy - 3, '#1e2433');
      px(c, ix - 3, iy - 1, '#090b11');
      return;
    }
    const flap = Math.sin(wingPhase);
    if (size <= 0.7) {
      const dy = flap > 0 ? -1 : 1;
      px(c, ix, iy, '#07090f');
      px(c, ix - 1, iy + dy, '#0a0d16');
      px(c, ix + 1, iy + dy, '#0a0d16');
      px(c, ix - 2, iy + dy * 2, '#141926');
      px(c, ix + 2, iy + dy * 2, '#141926');
    } else if (size <= 1.3) {
      rect(c, ix - 1, iy - 1, 3, 2, '#07090f');
      px(c, ix + 2, iy - 1, '#1c2230');
      const wy = Math.round(flap * 3);
      line(c, ix - 1, iy, ix - 5, iy + wy, '#07090f');
      line(c, ix + 1, iy, ix + 5, iy + wy, '#07090f');
    } else {
      rect(c, ix - 3, iy - 2, 7, 4, '#05070c');
      rect(c, ix + 4, iy - 1, 3, 2, '#0d111d');
      const wy = Math.round(flap * 7);
      for (let k = 0; k < 3; k++) {
        line(c, ix - 2, iy - 1 + k, ix - 12, iy + wy + k, '#05070c');
        line(c, ix + 2, iy - 1 + k, ix + 11, iy + wy + k, '#05070c');
      }
    }
  }

  // 1. 邵杨（中景全身小人：黑微卷发、棕色粗花呢西装、墨绿背心、斜挎棕皮包带）
  function drawShaoYang(c, x, y, phase, opts = {}) {
    const { walking = true, lookBack = false, elderSign = 0, alpha = 1 } = opts;
    const [lLeg, rLeg, bob, arm] = walkCycle(phase, walking);
    const ix = Math.round(x), iy = Math.round(y) + bob;
    c.save();
    if (alpha < 1) c.globalAlpha = alpha;
    groundShadow(c, ix, Math.round(y), 8);
    rect(c, ix - 2 + lLeg, iy - 9, 2, 8, '#2b2019');
    rect(c, ix + 1 + rLeg, iy - 9, 2, 8, '#382a21');
    rect(c, ix - 2 + lLeg, iy - 1, 3, 1, '#120e0b');
    rect(c, ix + 1 + rLeg, iy - 1, 3, 1, '#120e0b');
    rect(c, ix - 4, iy - 20, 9, 12, '#69462f');
    rect(c, ix - 4, iy - 20, 2, 11, '#523422');
    rect(c, ix + 3, iy - 19, 2, 10, '#7d553a');
    rect(c, ix - 1, iy - 19, 3, 8, '#2c423b');
    rect(c, ix - 1, iy - 20, 3, 2, '#d6c6a8');
    line(c, ix - 3, iy - 20, ix + 3, iy - 11, '#472c1a');
    rect(c, ix - 5, iy - 12, 3, 4, '#593722');
    px(c, ix - 4, iy - 9, '#c7a460');
    rect(c, ix - 5, iy - 18 + arm, 2, 6, '#5a3a26');
    rect(c, ix + 4, iy - 18 - arm, 2, 6, '#754e35');
    rect(c, ix - 2, iy - 26, 5, 6, '#cfa984');
    rect(c, ix - 3, iy - 28, 7, 3, '#171518');
    if (lookBack) rect(c, ix + 2, iy - 26, 2, 4, '#171518');
    else rect(c, ix - 3, iy - 26, 2, 4, '#171518');
    if (elderSign > 0.05) {
      softPixelGlow(c, ix + 1, iy - 18, 9 * elderSign, '248,210,118', 0.45 * elderSign, 4);
      px(c, ix + 1, iy - 18, '#fff7d6');
    }
    c.restore();
  }

  // 1B. 邵杨近景特写胸像（S03 专属特写镜头！大幅电影构图：粗花呢大衣、墨绿针织背心、斜挎皮包带、抬手轻按胸口发光旧印！）
  function drawShaoCloseup(c, x, y, t, elderSign = 0) {
    const ix = Math.round(x), iy = Math.round(y);
    const breath = Math.round(Math.sin(t * 2.2) * 0.6);
    // 宽厚粗花呢肩背与西装翻领
    rect(c, ix - 24, iy - 48 + breath, 48, 52, '#5c3c27');
    rect(c, ix - 24, iy - 48 + breath, 12, 52, '#452c1c');
    rect(c, ix + 12, iy - 46 + breath, 12, 50, '#734d34');
    // 墨绿 V 领针织毛衣与米白敞口衬衫领
    rect(c, ix - 9, iy - 48 + breath, 18, 44, '#293e38');
    rect(c, ix - 7, iy - 48 + breath, 14, 14, '#d9cbb0');
    rect(c, ix - 5, iy - 48 + breath, 10, 6, '#c49d79'); // 脖颈
    // 斜挎棕色皮包宽肩带与黄铜扣
    for (let k = -2; k <= 2; k++) {
      line(c, ix - 16 + k, iy - 48 + breath, ix + 14 + k, iy + 2, '#422818');
    }
    rect(c, ix - 6, iy - 28 + breath, 6, 5, '#c7a45a');
    rect(c, ix - 5, iy - 27 + breath, 4, 3, '#422818');
    // 抬起的右手轻按胸口旧印位置
    const handLift = Math.round(elderSign * 6);
    rect(c, ix + 4, iy - 16 - handLift + breath, 12, 16, '#6e4931');
    rect(c, ix - 1, iy - 20 - handLift + breath, 7, 7, '#d1aa86');
    // 胸口旧印柔和暖金微光（从毛衣领口透出，绝美特写！）
    if (elderSign > 0.04) {
      softPixelGlow(c, ix + 1, iy - 26 + breath, 22 * elderSign, '248,205,112', 0.42 * elderSign, 5);
      softPixelGlow(c, ix + 1, iy - 26 + breath, 9 * elderSign, '255,244,200', 0.55 * elderSign, 3);
      rect(c, ix, iy - 27 + breath, 3, 3, '#fff9df');
    }
    // 《The Last Door》特写无五官雕塑感头颈与标志微卷黑发
    rect(c, ix - 9, iy - 70 + breath, 18, 22, '#cfa782');
    rect(c, ix - 9, iy - 70 + breath, 5, 22, '#a88160'); // 左侧暗面阴影
    // 极克制眼窝阴影（保留《The Last Door》神秘无五官气质）
    rect(c, ix - 4, iy - 61 + breath, 4, 2, '#8c6749');
    rect(c, ix + 3, iy - 61 + breath, 4, 2, '#8c6749');
    // 蓬松微卷黑发冠
    rect(c, ix - 12, iy - 78 + breath, 25, 10, '#161418');
    rect(c, ix - 13, iy - 72 + breath, 5, 14, '#161418');
    rect(c, ix + 8, iy - 73 + breath, 5, 8, '#1f1c22');
    rect(c, ix - 6, iy - 80 + breath, 15, 3, '#26232b');
    px(c, ix + 11, iy - 76 + breath, '#2c2933');
  }

  // 2. 查理·皮克曼（支持在校门口【挥手道别】动画！酒红麻花针织开衫、灰格马甲、蓬松栗棕卷发）
  function drawCharlie(c, x, y, phase, opts = {}) {
    const { walking = false, waving = false, wavePhase = 0, crystal = 0, alpha = 1 } = opts;
    const [lLeg, rLeg, bob, arm] = walkCycle(phase, walking);
    const ix = Math.round(x), iy = Math.round(y) + bob;
    c.save();
    if (alpha < 1) c.globalAlpha = alpha;
    groundShadow(c, ix, Math.round(y), 9);
    rect(c, ix - 3 + lLeg, iy - 9, 3, 8, '#393e47');
    rect(c, ix + 1 + rLeg, iy - 9, 3, 8, '#484f59');
    rect(c, ix - 3 + lLeg, iy - 1, 3, 1, '#141214');
    rect(c, ix + 1 + rLeg, iy - 1, 3, 1, '#141214');
    rect(c, ix - 5, iy - 21, 11, 13, '#732f36');
    rect(c, ix - 5, iy - 21, 2, 12, '#572228');
    rect(c, ix + 4, iy - 20, 2, 11, '#8a3a42');
    rect(c, ix - 1, iy - 20, 3, 9, '#4d4a48');
    rect(c, ix - 1, iy - 21, 3, 2, '#d8cab0');
    px(c, ix + 3, iy - 18, '#c7b07b');
    // 左臂自然垂落
    rect(c, ix - 6, iy - 19 + arm, 2, 7, '#61252b');
    px(c, ix - 6, iy - 12 + arm, '#dbb595');
    // 右臂：在校门口向离去的邵杨与格蕾高举挥手道别！
    if (waving) {
      const sway = Math.round(Math.sin(wavePhase * 6) * 2);
      line(c, ix + 5, iy - 19, ix + 8 + sway, iy - 27, '#82363e');
      line(c, ix + 5, iy - 18, ix + 8 + sway, iy - 26, '#82363e');
      rect(c, ix + 7 + sway, iy - 29, 2, 2, '#e3be9e');
    } else {
      rect(c, ix + 5, iy - 19 - arm, 2, 7, '#7a3139');
      px(c, ix + 5, iy - 12 - arm, '#dbb595');
    }
    // 头部与蓬松栗棕卷发
    rect(c, ix - 2, iy - 27, 5, 6, '#dbb595');
    rect(c, ix - 4, iy - 30, 9, 4, '#633c26');
    rect(c, ix - 4, iy - 27, 2, 4, '#4c2c1b');
    px(c, ix + 4, iy - 28, '#7a4b31');
    px(c, ix - 2, iy - 31, '#70442c');
    px(c, ix + 1, iy - 31, '#7a4b31');
    if (crystal > 0.05) {
      softPixelGlow(c, ix, iy - 16, 6 * crystal, '215,235,255', 0.45 * crystal, 3);
      px(c, ix, iy - 16, '#ffffff');
    }
    c.restore();
  }

  // 3. 格蕾·匹斯里（栗棕短波波头+左侧金发夹、米白灯笼袖、深炭灰背心、暗红百褶裙、硬壳笔记）
  function drawGrace(c, x, y, phase, opts = {}) {
    const { walking = true, writing = false, alpha = 1 } = opts;
    const [lLeg, rLeg, bob, arm] = walkCycle(phase, walking);
    const ix = Math.round(x), iy = Math.round(y) + bob;
    c.save();
    if (alpha < 1) c.globalAlpha = alpha;
    groundShadow(c, ix, Math.round(y), 7);
    rect(c, ix - 2 + lLeg, iy - 7, 2, 6, '#211c21');
    rect(c, ix + 1 + rLeg, iy - 7, 2, 6, '#2b252b');
    rect(c, ix - 4, iy - 13, 9, 6, '#66343d');
    rect(c, ix - 4, iy - 13, 2, 6, '#4d262e');
    rect(c, ix - 3, iy - 20, 7, 8, '#2b303b');
    rect(c, ix - 1, iy - 20, 3, 2, '#d8cab2');
    px(c, ix, iy - 19, '#566473');
    px(c, ix, iy - 20, '#c7a45b');
    if (writing) {
      rect(c, ix - 4, iy - 19, 2, 5, '#cfc0a7');
      rect(c, ix + 3, iy - 19, 3, 4, '#dfd2bc');
      rect(c, ix + 2, iy - 16, 5, 4, '#b89f7d');
      rect(c, ix + 3, iy - 15, 3, 2, '#efe5cf');
    } else {
      rect(c, ix - 5, iy - 19 + arm, 2, 6, '#c2b399');
      rect(c, ix + 4, iy - 19 - arm, 2, 6, '#d8cab2');
      rect(c, ix + 3, iy - 16 - arm, 3, 4, '#a68c6c');
    }
    rect(c, ix - 2, iy - 26, 5, 6, '#dfc0a8');
    rect(c, ix - 4, iy - 28, 9, 3, '#523426');
    rect(c, ix - 4, iy - 26, 2, 5, '#42291e');
    rect(c, ix + 3, iy - 26, 2, 4, '#5e3c2d');
    px(c, ix - 3, iy - 26, '#e6c267'); // 标志金发夹
    c.restore();
  }

  // 4. 哈维·沃尔特（高大卡其风衣、深棕背心、暗红领带、皮革记事本与钢笔）
  function drawWalters(c, x, y, opts = {}) {
    const { raiseCollar = false } = opts;
    const ix = Math.round(x), iy = Math.round(y);
    groundShadow(c, ix, iy, 10);
    rect(c, ix - 2, iy - 7, 2, 6, '#3b3128');
    rect(c, ix + 1, iy - 7, 2, 6, '#322921');
    rect(c, ix - 5, iy - 23, 11, 17, '#ab987d');
    rect(c, ix - 5, iy - 23, 2, 16, '#877760');
    rect(c, ix + 4, iy - 22, 2, 15, '#bdad93');
    rect(c, ix - 2, iy - 22, 5, 11, '#4a3829');
    rect(c, ix - 1, iy - 23, 3, 2, '#d8ceb9');
    rect(c, ix, iy - 22, 1, 5, '#6e2626');
    rect(c, ix - 3, iy - 16, 4, 5, '#3b251c');
    px(c, ix + 3, iy - 16, '#1a1c22');
    rect(c, ix - 2, iy - 29, 5, 6, '#c7a48a');
    if (raiseCollar) rect(c, ix - 3, iy - 24, 7, 2, '#99876d');
    rect(c, ix - 4, iy - 32, 9, 4, '#543524');
    rect(c, ix - 4, iy - 29, 2, 4, '#452b1d');
  }

  // 5. 博比·泰德·希尔斯（近中景隔窗版，放大比例突出条纹三件套、小胡子与举起的黄金蜂蜜酒杯！）
  function drawHillsMedium(c, x, y, toast = 0) {
    const ix = Math.round(x), iy = Math.round(y);
    // 条纹深褐三件套西装（约 46px 高半身）
    rect(c, ix - 16, iy - 34, 32, 36, '#2b1f1a');
    rect(c, ix - 7, iy - 32, 14, 30, '#3a2a23');
    for (let sx = -14; sx <= 14; sx += 4) {
      rect(c, ix + sx, iy - 32, 1, 32, '#45332a');
    }
    // 衬衫领、酒红领带、金色怀表链
    rect(c, ix - 4, iy - 35, 8, 4, '#e6dac3');
    rect(c, ix - 1, iy - 33, 3, 12, '#732128');
    line(c, ix - 6, iy - 12, ix + 4, iy - 9, '#d4ac55');
    // 头部、油头与标志小胡子
    rect(c, ix - 6, iy - 48, 12, 14, '#cfa482');
    rect(c, ix - 6, iy - 48, 3, 14, '#ab8263');
    rect(c, ix - 7, iy - 52, 14, 6, '#261812');
    rect(c, ix - 3, iy - 40, 6, 2, '#261812'); // 小胡子
    // 举杯动作（高举琥珀色发光黄金蜂蜜酒！）
    const lift = Math.round(toast * 8);
    rect(c, ix - 22, iy - 20 - lift, 8, 18, '#2b1f1a');
    rect(c, ix - 24, iy - 26 - lift, 6, 6, '#d1a482');
    rect(c, ix - 26, iy - 32 - lift, 8, 8, '#e8ab3f');
    rect(c, ix - 25, iy - 31 - lift, 6, 5, '#ffd773');
    rect(c, ix - 26, iy - 33 - lift, 8, 1, '#fff3cc');
    softPixelGlow(c, ix - 22, iy - 29 - lift, 14 + toast * 6, '245,186,78', 0.34, 4);
  }

  // 6. 乔·史都华（娇小、短黑卷发、米白粗针织开衫、墨绿水手领、抱书轻快行走）
  function drawJoe(c, x, y, phase, opts = {}) {
    const { walking = true } = opts;
    const [lLeg, rLeg, bob] = walkCycle(phase, walking);
    const ix = Math.round(x), iy = Math.round(y) + bob;
    groundShadow(c, ix, Math.round(y), 7);
    rect(c, ix - 2 + lLeg, iy - 6, 2, 5, '#26292e');
    rect(c, ix + 1 + rLeg, iy - 6, 2, 5, '#26292e');
    rect(c, ix - 4, iy - 11, 8, 5, '#24302d');
    rect(c, ix - 4, iy - 19, 9, 9, '#d6c8b0');
    rect(c, ix - 4, iy - 19, 2, 9, '#bfb097');
    rect(c, ix - 3, iy - 19, 7, 3, '#24332f');
    px(c, ix - 2, iy - 18, '#dcd0ba'); px(c, ix + 2, iy - 18, '#dcd0ba');
    rect(c, ix - 2, iy - 16, 4, 4, '#7a3529');
    rect(c, ix - 1, iy - 17, 3, 2, '#b09668');
    rect(c, ix - 2, iy - 25, 5, 6, '#e0bca2');
    rect(c, ix - 4, iy - 27, 9, 3, '#1d1c20');
    rect(c, ix - 4, iy - 25, 2, 4, '#1d1c20');
    rect(c, ix + 3, iy - 25, 2, 4, '#1d1c20');
  }

  function drawJoeShadowEgg(c, x, y, variant = 0) {
    const ix = Math.round(x), iy = Math.round(y);
    if (variant === 0) {
      rect(c, ix - 4, iy - 18, 8, 17, '#090c14');
      rect(c, ix - 2, iy - 23, 5, 5, '#090c14');
      rect(c, ix - 1, iy - 25, 3, 2, '#1c2436');
    } else {
      rect(c, ix - 3, iy - 21, 7, 20, '#090c14');
      rect(c, ix - 2, iy - 26, 5, 5, '#090c14');
      rect(c, ix - 4, iy - 27, 9, 2, '#1c2436');
    }
  }

  // 7. 安·雅布（仰拍桥头放大版：高挑墨青立领长风衣、长直黑发迎风飘拂、古铜章鱼头圆扣闪光）
  function drawAnnBridge(c, x, y, t) {
    const ix = Math.round(x), iy = Math.round(y);
    const wind = Math.round(Math.sin(t * 2.8) * 2);
    // 墨青修身长风衣与浅灰滚边
    rect(c, ix - 6, iy - 18, 13, 18, '#1b3134');
    rect(c, ix - 5, iy - 32, 11, 15, '#244145');
    rect(c, ix - 2, iy - 31, 4, 14, '#292830');
    line(c, ix - 3, iy - 32, ix - 5, iy - 16, '#758787');
    line(c, ix + 3, iy - 32, ix + 5, iy - 16, '#758787');
    // 高立领 + 古铜章鱼头圆扣微光
    rect(c, ix - 3, iy - 35, 7, 3, '#244145');
    rect(c, ix - 1, iy - 34, 2, 2, '#e0b85c');
    softPixelGlow(c, ix, iy - 33, 6, '235,195,98', 0.35, 3);
    // 左臂夹黑皮古籍
    rect(c, ix + 5, iy - 24, 4, 8, '#171921');
    px(c, ix + 7, iy - 22, '#99825a');
    // 古铜肤色头部与迎风飘扬的黑直长发
    rect(c, ix - 3, iy - 43, 6, 8, '#b8805c');
    rect(c, ix - 4, iy - 46, 9, 4, '#0e1017');
    rect(c, ix - 5, iy - 43, 2, 16, '#0e1017');
    rect(c, ix + 3, iy - 43, 3, 15, '#0e1017');
    // 随风飘起的发丝
    rect(c, ix + 6, iy - 38, 3 + Math.max(0, wind), 8, '#131722');
    rect(c, ix + 8 + Math.max(0, wind), iy - 34, 2, 5, '#191f2e');
  }

  // 8. 道格拉斯探长（银灰发与白须、橄榄绿粗花呢外套、旧牛皮案卷、冒热气白瓷杯、呼白雾）
  function drawDouglas(c, x, y, t, breathAmt = 0) {
    const ix = Math.round(x), iy = Math.round(y);
    groundShadow(c, ix, iy, 10);
    rect(c, ix - 2, iy - 9, 2, 8, '#383634');
    rect(c, ix + 1, iy - 9, 2, 8, '#45423f');
    rect(c, ix - 5, iy - 22, 11, 14, '#545744');
    rect(c, ix - 5, iy - 22, 2, 13, '#404233');
    rect(c, ix - 1, iy - 21, 3, 10, '#8f7d65');
    rect(c, ix - 1, iy - 22, 3, 2, '#cfc4ad');
    rect(c, ix - 5, iy - 16, 4, 6, '#7a6345');
    rect(c, ix + 4, iy - 17, 3, 3, '#ded7c5');
    const sy = Math.floor(t * 4) % 4;
    px(c, ix + 5, iy - 19 - sy, '#a6b5c4');
    px(c, ix + 6, iy - 21 - ((sy + 2) % 4), '#7b8c9e');
    rect(c, ix - 2, iy - 28, 5, 6, '#c79f83');
    rect(c, ix - 3, iy - 30, 7, 3, '#a4abb3');
    rect(c, ix - 1, iy - 24, 3, 1, '#b5bcc4');
    if (breathAmt > 0.05) {
      softPixelGlow(c, ix + 5 + breathAmt * 8, iy - 25 - breathAmt * 3, 4 + breathAmt * 3, '175,192,208', 0.34 * (1 - breathAmt * 0.6), 3);
    }
  }

  // 9. 奥伯伦·詹金（S09 后段暗窗特写版！放大比例、极富压迫感的立领暗红绣边长袍、猩红结扣与诡异暗红墨丝！）
  function drawOberonCloseup(c, x, y, t) {
    const ix = Math.round(x), iy = Math.round(y);
    const pulse = 0.65 + 0.35 * Math.sin(t * 6.5);
    // 宽大深棕灰巫师披肩长袍与高立领
    rect(c, ix - 22, iy - 42, 44, 48, '#211c1d');
    rect(c, ix - 16, iy - 46, 32, 8, '#2b2425');
    rect(c, ix - 9, iy - 50, 18, 6, '#2e2628'); // 高立领
    // 门襟两侧宽暗红几何绣边
    rect(c, ix - 8, iy - 44, 3, 44, '#6e2024');
    rect(c, ix + 5, iy - 44, 3, 44, '#6e2024');
    for (let ry = iy - 42; ry < iy; ry += 4) {
      px(c, ix - 7, ry, '#962e33');
      px(c, ix + 6, ry, '#962e33');
    }
    // 领口猩红凯尔特结扣微光
    rect(c, ix - 2, iy - 47, 4, 4, '#9c262b');
    rect(c, ix - 1, iy - 46, 2, 2, pulse > 0.78 ? '#f25757' : '#cc373d');
    softPixelGlow(c, ix, iy - 45, 11 * pulse, '218,56,64', 0.32 * pulse, 4);
    // 冷峻棱角面庞与向后梳的灰褐短发
    rect(c, ix - 7, iy - 64, 14, 16, '#b39584');
    rect(c, ix - 7, iy - 64, 4, 16, '#876d5f');
    rect(c, ix - 5, iy - 57, 4, 2, '#5e4940'); // 深眼窝阴影
    rect(c, ix + 2, iy - 57, 4, 2, '#5e4940');
    rect(c, ix - 8, iy - 69, 16, 6, '#423d3c');
    rect(c, ix - 9, iy - 65, 2, 7, '#332f2e');
    rect(c, ix + 7, iy - 65, 2, 7, '#332f2e');
    // 抬手掌心浮起的暗红/黑紫诡谲墨丝
    rect(c, ix + 15, iy - 28, 9, 5, '#b39584');
    for (let k = 0; k < 5; k++) {
      const wx = ix + 19 + Math.round(Math.sin(t * 7 + k) * 3);
      const wy = iy - 31 - k * 3;
      rect(c, wx, wy, 2, 2, k % 2 ? '#c93840' : '#4a1220');
    }
    softPixelGlow(c, ix + 19, iy - 34, 10, '196,42,58', 0.28 * pulse, 3);
  }

  // 10. 丹·道格拉斯（暗巷纵深高潮版：黑背头、黑卷袖、炭灰马甲、青绿领带、浅蓝+翠绿异色双瞳微光！）
  function drawDan(c, x, y, t, eyeGlint = 0, mist = 0) {
    const ix = Math.round(x), iy = Math.round(y);
    groundShadow(c, ix, iy, 9);
    rect(c, ix - 2, iy - 10, 2, 9, '#1b1f26');
    rect(c, ix + 1, iy - 10, 2, 9, '#232830');
    rect(c, ix - 4, iy - 22, 9, 13, '#15191f');
    rect(c, ix - 3, iy - 21, 7, 11, '#2f3840');
    rect(c, ix, iy - 21, 1, 6, '#23706a');
    rect(c, ix - 5, iy - 20, 2, 4, '#15191f');
    rect(c, ix - 5, iy - 16, 2, 4, '#c7a184');
    rect(c, ix + 4, iy - 20, 2, 4, '#15191f');
    rect(c, ix + 4, iy - 16, 2, 4, '#c7a184');
    rect(c, ix - 2, iy - 28, 5, 6, '#c7a184');
    rect(c, ix - 3, iy - 31, 7, 4, '#0f1116');
    if (mist > 0.05) {
      softPixelGlow(c, ix, iy - 18, 16 * mist, '165,192,208', 0.22 * mist, 4);
    }
    if (eyeGlint > 0.08) {
      softPixelGlow(c, ix - 1, iy - 26, 6 * eyeGlint, '102,240,255', 0.42 * eyeGlint, 3);
      softPixelGlow(c, ix + 1, iy - 26, 6 * eyeGlint, '82,255,154', 0.42 * eyeGlint, 3);
      px(c, ix - 1, iy - 26, '#7af4ff');
      px(c, ix + 1, iy - 26, '#62ffaa');
    }
  }

  // 11. 杜拉吉夫人 / 莫娜与露希娅 / 戴尔与阿米蒂奇 / 奈亚拉托提普（远处）
  function drawDuraji(c, x, y) {
    const ix = Math.round(x), iy = Math.round(y);
    rect(c, ix - 4, iy - 9, 9, 8, '#544638');
    rect(c, ix - 5, iy - 18, 11, 10, '#6e362b');
    rect(c, ix - 4, iy - 15, 9, 3, '#5c2b22');
    rect(c, ix - 1, iy - 19, 3, 2, '#d4c8b2');
    rect(c, ix - 2, iy - 24, 5, 5, '#cca68d');
    rect(c, ix - 3, iy - 26, 7, 3, '#989ca3');
    rect(c, ix - 2, iy - 28, 5, 2, '#868a91');
  }

  function drawMonaLucia(c, x, y, t) {
    const ix = Math.round(x), iy = Math.round(y);
    const sway = Math.round(Math.sin(t * 1.4) * 0.5);
    rect(c, ix - 3, iy - 10, 5, 10, '#382115');
    rect(c, ix - 2, iy - 14, 3, 4, '#382115');
    rect(c, ix + 2, iy - 7, 3, 7, '#472a1a');
    rect(c, ix + 2, iy - 10 + sway, 3, 3, '#472a1a');
    px(c, ix + 1, iy - 9 + sway, '#472a1a');
    px(c, ix + 5, iy - 9 + sway, '#472a1a');
  }

  function drawDyerArmitage(c, x, y) {
    const ix = Math.round(x), iy = Math.round(y);
    rect(c, ix - 4, iy - 10, 4, 10, '#382215');
    rect(c, ix - 3, iy - 14, 3, 4, '#382215');
    rect(c, ix + 2, iy - 8, 5, 8, '#382215');
    rect(c, ix + 3, iy - 12, 3, 4, '#382215');
  }

  function drawNyarlathotep(c, x, y, t, glint = 0) {
    const ix = Math.round(x), iy = Math.round(y);
    rect(c, ix - 1, iy - 9, 3, 9, '#070910');
    rect(c, ix - 2, iy - 7, 5, 5, '#0c101c');
    rect(c, ix - 1, iy - 12, 3, 3, '#070910');
    px(c, ix, iy - 13, '#171f30');
    px(c, ix, iy - 9, '#571d25'); // 极微酒红领巾点
    if (Math.sin(t * 2.5) > 0) px(c, ix + 2, iy - 2, '#0c101c');
    if (glint > 0.25) {
      softPixelGlow(c, ix, iy - 11, 5 * glint, '245,208,112', 0.42 * glint, 3);
      px(c, ix, iy - 11, '#ffe79e');
    }
  }

  function drawVintageCar(c, x, groundY) {
    const ix = Math.round(x), iy = Math.round(groundY);
    // 柔和雾灯前照光锥
    for (let dy = -9; dy <= 5; dy++) {
      const len = 54 - Math.abs(dy + 2) * 4;
      if (len > 0) {
        c.fillStyle = `rgba(245,212,132,${(0.22 - Math.abs(dy + 2) * 0.02).toFixed(2)})`;
        c.fillRect(ix - 20 - len, iy - 13 + dy, len, 1);
      }
    }
    rect(c, ix - 20, iy - 22, 66, 15, '#080b12');
    rect(c, ix - 4, iy - 34, 38, 13, '#0b0f18');
    rect(c, ix, iy - 31, 13, 8, '#26344a');
    rect(c, ix + 16, iy - 31, 14, 8, '#1b2638');
    rect(c, ix - 22, iy - 16, 4, 4, '#fff3c4');
    rect(c, ix + 44, iy - 15, 3, 3, '#c43535');
    rect(c, ix - 13, iy - 9, 10, 9, '#04060a');
    rect(c, ix + 28, iy - 9, 10, 9, '#04060a');
    rect(c, ix - 10, iy - 6, 4, 3, '#2d3748');
    rect(c, ix + 31, iy - 6, 4, 3, '#2d3748');
  }

  return {
    drawHeroCrow, drawCrow,
    drawShaoYang, drawShaoCloseup, drawCharlie, drawGrace,
    drawWalters, drawHillsMedium, drawJoe, drawJoeShadowEgg,
    drawAnnBridge, drawDouglas, drawOberonCloseup, drawDan,
    drawDuraji, drawMonaLucia, drawDyerArmitage, drawNyarlathotep,
    drawVintageCar,
  };
})();
