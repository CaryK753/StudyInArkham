// 第二卷 OP · 《The Last Door》多景别电影级像素导演引擎（256×144 原生画布 → 精确 5× 整数放大至 1280×720）
// 13 组景别切换：烟囱特写 → 暮色全景 → 校门道别（查理留校挥手）→ 邵杨胸口旧印特写 → 格蕾车内侧窗视角 →
// 车影擦拭沃尔特 → 地下酒吧雨窗主观 → 双人雾街乔异影 → 石桥仰拍安 → 鹌鹑乡雾道探长 → 暗窗特写詹金 →
// 一线天纵深暗巷丹异色瞳 → 辛普森公寓门前 → 垂直上摇满月阿卡姆+群鸦+奈亚+卷名 → 垂直下移双人入楼！
window.PixelWorld = (() => {
  const P = window.PixelPrimitives;
  const S = window.PixelSprites;
  const { W, H, hash, clamp, smooth, px, rect, line, softPixelGlow, painterlyCloudSky, mossyBrickBlock, arkhamPanorama, gasLamp, fullMoon } = P;

  const SKY_DUSK = ['#1c1515', '#30221e', '#4d3326', '#754c33', '#a37249', '#c49668'];
  const SKY_TWILIGHT = ['#12131c', '#1f2130', '#333142', '#52444d', '#735754', '#94705e'];
  const SKY_NIGHT = ['#070a12', '#0d1320', '#161f30', '#233045', '#35455c', '#4b5c73'];
  const SKY_FOG = ['#3f444a', '#52575d', '#666b70', '#767a7e', '#84878a', '#919396'];

  // 通用湿石板地面与倒影
  function drawWetGround(c, gY, scrollX, darkMode = 0.5) {
    rect(c, 0, gY, W, 2, darkMode > 0.6 ? '#242b38' : '#323845');
    rect(c, 0, gY + 2, W, H - gY, darkMode > 0.6 ? '#0d111a' : '#151924');
    const off = ((Math.round(scrollX) % 14) + 14) % 14;
    for (let x = -off; x < W + 14; x += 14) {
      rect(c, x, gY + 6, 8, 1, '#1d2433');
      rect(c, x + 5, gY + 12, 9, 1, '#1a202e');
    }
    // 柔和雾面水洼反光
    const sp = Math.floor(scrollX / 58) * 58;
    for (let wx = sp; wx < scrollX + W + 60; wx += 58) {
      const rx = Math.round(wx - scrollX);
      const pw = 18 + Math.floor(hash(wx) * 22);
      const py = gY + 7 + Math.floor(hash(wx + 9) * 8);
      if (py >= H - 2) continue;
      rect(c, rx, py, pw, 3, '#1e2838');
      rect(c, rx + 3, py + 1, pw - 6, 1, '#314057');
    }
  }

  // 细密斜雨
  function drawRain(c, frame, count = 32) {
    c.fillStyle = 'rgba(130,152,182,0.42)';
    for (let i = 0; i < count; i++) {
      const rx = (((hash(i * 47) * W - frame * 2.1) % W) + W) % W;
      const ry = (((hash(i * 83) * H + frame * 5.2) % H) + H) % H;
      c.fillRect(rx | 0, ry | 0, 1, 3);
    }
  }

  // ---- S01A (F0..82): 参考图 1 致敬 · 烟囱黑鸦特写望阿卡姆灰雾城廓 ----
  function sceneCrowChimney(c, frame) {
    const t = frame / 24;
    // 参考图 1 阴郁灰雾水平天空
    painterlyCloudSky(c, 0, H, SKY_FOG, t * 2.5, 7);
    // 远景两层阿卡姆烟囱与屋顶剪影（灰蓝远层 + 暗绛红中层，精准致敬参考图 1！）
    for (let x = 86; x < W; x += 6) {
      const h1 = 18 + Math.floor(hash(x * 13) * 34);
      rect(c, x, H - h1, 7, h1, '#686b70');
      if (hash(x * 29) > 0.5) rect(c, x + 2, H - h1 - 5, 3, 5, '#686b70');
    }
    for (let x = 94; x < W; x += 12) {
      const h2 = 12 + Math.floor(hash(x * 37) * 24);
      rect(c, x, H - h2, 11, h2, '#4a2b2d');
      if (hash(x * 19) > 0.45) {
        rect(c, x + 2, H - h2 - 4, 2, 4, '#4a2b2d');
        rect(c, x + 6, H - h2 - 4, 2, 4, '#4a2b2d');
      }
    }
    // 左侧前景：厚重苔藓老红砖大烟囱特写（固定机位稳如磐石，绝不下缩！）
    const driftY = 0;
    // 3 根暖赭色陶土烟囱管
    for (let i = 0; i < 3; i++) {
      const cx = 8 + i * 24;
      rect(c, cx, 36 + driftY, 15, 28, '#8a6244');
      rect(c, cx, 36 + driftY, 5, 28, '#9e7454');
      rect(c, cx + 10, 36 + driftY, 5, 28, '#694730');
      rect(c, cx - 1, 35 + driftY, 17, 3, '#a87d5c');
      // 淡淡青烟
      const sy = 30 + driftY - ((frame + i * 9) % 16);
      softPixelGlow(c, cx + 8 + Math.sin(t * 2 + i) * 3, sy, 6, '150,154,158', 0.22, 3);
    }
    // 烟囱石台顶沿与厚重苔藓红砖主体
    rect(c, 0, 62 + driftY, 88, 5, '#7c7668');
    rect(c, 0, 62 + driftY, 88, 2, '#948e7e');
    mossyBrickBlock(c, 0, 67 + driftY, 94, H - 62, 11, true);

    // 雕刻感像素黑鸦：F0..72 静栖烟囱边缘望城，F72..82 振翅向右起飞！
    if (frame < 72) {
      S.drawHeroCrow(c, 68, 63 + driftY, 'perched', t);
    } else {
      const u = (frame - 72) / 10;
      S.drawHeroCrow(c, 68 + u * 68, 63 + driftY - u * 26, 'flying', t);
    }
  }

  // ---- S01B (F82..164): 参考图 2 致敬 · 橙暮翻涌云海下的阿卡姆大远景全景 ----
  function sceneArkhamDuskPanorama(c, frame) {
    const t = (frame - 82) / 24;
    const pan = (frame - 82) * 0.22;
    painterlyCloudSky(c, 0, 96, SKY_DUSK, pan * 1.4, 21);
    // 远方右侧密大哥特钟楼尖顶（插在远景屋海与近景屋脊之间，底座稳稳落地至画底，避免悬浮）
    const tx = Math.round(198 - pan * 0.45);
    const drawBellTower = () => {
      rect(c, tx - 5, 42, 10, H - 42, '#261e21');
      rect(c, tx - 5, 42, 2, H - 42, '#342729');
      rect(c, tx + 3, 42, 2, H - 42, '#1c1518');
      rect(c, tx - 6, 62, 12, 1, '#3b2c2b');
      rect(c, tx - 6, 86, 12, 1, '#312526');
      rect(c, tx - 7, 40, 14, 2, '#3d2e2d');
      for (let dy = 0; dy < 14; dy++) {
        const hw = Math.max(1, Math.round((dy / 14) * 6));
        rect(c, tx - hw, 26 + dy, hw * 2, 1, '#261e21');
      }
      rect(c, tx - 1, 48, 2, 4, '#d9a452');
    };
    arkhamPanorama(c, 112, pan * 2.2, 'dusk', 15, drawBellTower);
    // 一两只远鸦顺着晚风滑过橙云
    S.drawCrow(c, 34 + t * 28, 34 + Math.sin(t * 3) * 4, t * 9, 0.65);
    S.drawCrow(c, 12 + t * 22, 46 + Math.cos(t * 2.5) * 3, t * 8 + 1, 0.55);
  }

  // ---- S02 (F164..290): 密大暮门道别 · 查理留校挥手目送邵杨与格蕾出发（+ 演员名单 & No.001 查理） ----
  function sceneCampusFarewell(c, frame) {
    const t = frame / 24;
    const gY = 122;
    const pan = smooth((frame - 164) / 126) * 28;
    painterlyCloudSky(c, 0, 95, SKY_TWILIGHT, pan, 33);
    // 远方校园红砖建筑与钟楼
    arkhamPanorama(c, 106, pan * 0.8, 'dusk', 33);

    // 密大左侧学院楼立面（暖窗内戴尔与阿米蒂奇静默目送）
    const hx = Math.round(-12 - pan * 0.6);
    mossyBrickBlock(c, hx, gY - 76, 86, 76, 5, false);
    rect(c, hx - 2, gY - 79, 90, 4, '#1b1d26');
    // 一楼宽大暖窗（戴尔与阿米蒂奇）
    rect(c, hx + 16, gY - 36, 22, 22, '#141216');
    rect(c, hx + 18, gY - 34, 18, 18, '#d99c48');
    softPixelGlow(c, hx + 27, gY - 25, 18, '235,172,78', 0.25, 4);
    S.drawDyerArmitage(c, hx + 27, gY - 17);
    rect(c, hx + 26, gY - 34, 1, 18, '#1a1516');
    rect(c, hx + 18, gY - 25, 18, 1, '#1a1516');
    // 二楼窗
    rect(c, hx + 18, gY - 64, 14, 16, '#c78b3c');
    rect(c, hx + 48, gY - 64, 14, 16, '#141824');

    // 密大石柱与敞开铁艺校门
    const gateX = Math.round(78 - pan * 0.6);
    rect(c, gateX, gY - 52, 10, 52, '#3a404f');
    rect(c, gateX - 2, gY - 55, 14, 4, '#4c5466');
    rect(c, gateX + 46, gY - 52, 10, 52, '#3a404f');
    rect(c, gateX + 44, gY - 55, 14, 4, '#4c5466');
    line(c, gateX + 10, gY - 48, gateX + 28, gY - 58, '#161a24');
    line(c, gateX + 28, gY - 58, gateX + 46, gY - 48, '#161a24');
    // 校门外铁艺围栏
    rect(c, gateX + 56, gY - 10, 180, 10, '#232836');
    for (let fx = gateX + 60; fx < W + 10; fx += 6) {
      rect(c, fx, gY - 32, 1, 22, '#141824');
    }
    gasLamp(c, gateX + 58, gY, 44, true, 1.0);

    drawWetGround(c, gY, pan, 0.45);

    // 核心原著表演：查理停留在校门口暖灯下向二人高举挥手道别！邵杨与格蕾并肩走出校门向右离去！
    const p = smooth((frame - 164) / 118);
    const charlieX = gateX + 26;
    const duoX = gateX + 42 + p * 92;
    const phase = frame / 5.2;
    S.drawCharlie(c, charlieX, gY + 1, 0, {
      walking: false,
      waving: frame >= 188,
      wavePhase: t,
      crystal: frame >= 242 && frame < 284 ? Math.sin(((frame - 242) / 42) * Math.PI) : 0,
    });
    S.drawGrace(c, duoX - 10, gY + 2, phase + 1.5, { walking: true });
    S.drawShaoYang(c, duoX + 8, gY + 1, phase, { walking: true, lookBack: frame > 205 && frame < 252 });

    // 飘落秋叶
    for (let i = 0; i < 10; i++) {
      const lx = (((hash(i * 23) * 280 - t * (18 + i * 2)) % 270) + 270) % 270 - 10;
      const ly = (((hash(i * 41) * 110 + t * 8 + Math.sin(t * 3 + i) * 5) % 120) + 120) % 120;
      rect(c, lx, ly, 2, 1, i % 2 ? '#8f5228' : '#b57034');
    }
  }

  // ---- S03 (F290..413): 【近景特写】邵杨胸口旧印微光（大幅电影近景 + No.002 邵杨） ----
  function sceneShaoCloseup(c, frame) {
    const t = (frame - 290) / 24;
    const pan = (frame - 290) * 0.45;
    painterlyCloudSky(c, 0, 84, SKY_TWILIGHT, pan * 0.6, 44);
    // 虚化/柔化中远景密大校园大道树木与温暖路灯光斑（浅景深电影感！）
    rect(c, 0, 74, W, 70, '#12151f');
    for (let i = 0; i < 4; i++) {
      const lx = (((70 + i * 82 - pan * 1.4) % 330) + 330) % 330 - 30;
      rect(c, lx, 22, 3, 98, '#191f2c');
      softPixelGlow(c, lx + 1, 34, 24, '235,174,84', 0.28, 5);
      rect(c, lx - 1, 32, 5, 4, '#f2ca74');
    }
    // 左侧前景大幅【邵杨特写胸像】，抬手按胸口触发暖金旧印微光！
    const elder = frame >= 312 && frame < 392 ? Math.sin(((frame - 312) / 80) * Math.PI) : 0;
    const walkBob = Math.round(Math.sin(t * 4.5) * 1.2);
    S.drawShaoCloseup(c, 68, 144 + walkBob, t, elder);

    // 掠过前景的秋叶
    for (let i = 0; i < 7; i++) {
      const lx = (((hash(i * 31) * 280 - t * (34 + i * 5)) % 270) + 270) % 270 - 10;
      const ly = (((hash(i * 17) * 120 + t * 14) % 130) + 130) % 130;
      rect(c, lx, ly, 3, 1, '#9c5c2d');
    }
  }

  // ---- S04 (F413..538): 【特殊视角 · 车窗侧影】格蕾驾车穿城赴南区（+ No.003 格蕾） ----
  function sceneGraceCarPOV(c, frame) {
    const t = (frame - 413) / 24;
    const speed = (frame - 413) * 2.8;
    // 车窗外飞速掠过的密斯卡托尼克河岸、石桥与阿卡姆夜色灯火！
    painterlyCloudSky(c, 16, 84, SKY_NIGHT, speed * 0.15, 55);
    arkhamPanorama(c, 92, speed * 0.55, 'night', 55);
    // 河面流光与飞掠路灯
    rect(c, 0, 88, W, 24, '#0c1320');
    for (let i = 0; i < 6; i++) {
      const lx = (((i * 64 - speed * 1.1) % 340) + 340) % 340 - 40;
      rect(c, lx, 34, 2, 62, '#101521');
      softPixelGlow(c, lx + 1, 40, 16, '232,175,86', 0.34, 4);
      rect(c, lx, 39, 3, 2, '#fff0be');
      // 河面拉长暖光倒影
      rect(c, lx - 6, 94 + (i % 3) * 4, 16, 2, 'rgba(218,162,78,0.45)');
    }
    // 车窗玻璃斜向微雨与流光
    drawRain(c, frame, 24);

    // 车厢内部黑色框架（特殊主/侧视角！）
    rect(c, 0, 0, W, 18, '#07090e');        // 车顶棚
    rect(c, 0, 108, W, 36, '#080a10');      // 车门下沿与仪表台
    rect(c, 0, 18, 12, 92, '#07090e');      // A 柱
    rect(c, 134, 18, 8, 92, '#090b12');     // 中间 B 柱
    rect(c, 244, 18, 12, 92, '#07090e');    // C 柱
    // 仪表盘极微弱琥珀暖光
    rect(c, 18, 114, 16, 5, '#1a1512');
    rect(c, 21, 116, 4, 2, '#d49a48');
    rect(c, 28, 116, 3, 2, '#996a2e');

    // 右侧车窗前：驾驶座上的【格蕾·匹斯里】侧影（短波波头 + 1px 金发夹 + 握方向盘，灯火周期照亮侧脸！）
    const lightPass = 0.4 + 0.6 * Math.pow(Math.max(0, Math.sin(t * 2.8)), 2);
    const gx = 186, gy = 114;
    // 方向盘剪影
    line(c, gx - 24, gy - 8, gx - 16, gy - 28, '#191e29');
    rect(c, gx - 22, gy - 22, 6, 6, '#38302c');
    // 格蕾肩背（深炭灰背心 + 米白灯笼袖）
    rect(c, gx - 14, gy - 30, 32, 34, '#242933');
    rect(c, gx - 18, gy - 26, 12, 16, lightPass > 0.7 ? '#d6c7ad' : '#9c8f7b'); // 抬手握方向盘的米白袖
    rect(c, gx - 4, gy - 32, 10, 5, '#cfc0a6');
    // 头部与短波波头轮廓 + 闪亮金色发夹
    rect(c, gx - 7, gy - 48, 14, 17, lightPass > 0.7 ? '#dbb99f' : '#9e826e');
    rect(c, gx - 9, gy - 53, 21, 8, '#3d251b');
    rect(c, gx + 4, gy - 48, 9, 18, '#331f17');
    rect(c, gx - 10, gy - 48, 4, 12, '#4a2e22');
    rect(c, gx + 5, gy - 46, 3, 2, '#f0cc6c'); // 标志金色发夹

    // 左侧车窗剪影：副驾驶位望着窗外灯火的邵杨
    rect(c, 64, 86, 26, 24, '#171314');
    rect(c, 70, 68, 13, 17, '#1d181a');
    rect(c, 68, 63, 17, 7, '#0d0c10');
  }

  // ---- S05 (F538..660): 【车影擦拭揭幕】镇中心街角 · 哈维·沃尔特（+ No.004 沃尔特） ----
  function sceneWaltersStreet(c, frame) {
    const t = (frame - 538) / 24;
    const gY = 122;
    const drift = smooth((frame - 538) / 122) * 14;
    painterlyCloudSky(c, 0, 82, SKY_NIGHT, drift * 0.4, 61);
    // 古典阿卡姆主街砖石建筑与老报摊
    mossyBrickBlock(c, -10 - drift, gY - 82, 152, 82, 61, false);
    mossyBrickBlock(c, 144 - drift, gY - 76, 132, 76, 63, false);
    for (let i = 0; i < 4; i++) {
      const wx = 12 + i * 56 - drift;
      rect(c, wx, gY - 64, 14, 18, i === 1 ? '#c78a3a' : '#101522');
      if (i === 1) softPixelGlow(c, wx + 7, gY - 55, 14, '224,158,72', 0.22, 3);
      rect(c, wx + 7, gY - 64, 1, 18, '#141720');
      rect(c, wx, gY - 55, 14, 1, '#141720');
    }
    // 报摊与煤气灯
    const nx = Math.round(52 - drift);
    rect(c, nx, gY - 30, 38, 30, '#2b201b');
    rect(c, nx - 4, gY - 34, 46, 5, '#4c2324');
    rect(c, nx + 5, gY - 22, 28, 10, '#161210');
    rect(c, nx + 8, gY - 19, 22, 6, '#cfc2a6');
    gasLamp(c, nx + 48, gY, 46, true, 1.0);
    drawWetGround(c, gY, drift, 0.55);

    // F578 轿车呼啸掠过前景揭幕！轿车过后，风衣【哈维·沃尔特】赫然立于暖灯下目送远方！
    if (frame >= 578) {
      S.drawWalters(c, nx + 42, gY + 1, { raiseCollar: frame > 630 });
    }
    // F556..588 前景复古轿车从右向左疾驰掠过（在 F578 精准卡点 24.10s -8.6dB 强音！）
    if (frame >= 554 && frame <= 590) {
      const p = (frame - 554) / 36;
      S.drawVintageCar(c, 280 - p * 360, gY + 6);
    }
    drawRain(c, frame, 18);
  }

  // ---- S06 (F660..785): 【特殊镜头 · 雨窗主观透视】北区地下酒吧 · 博比·希尔斯（+ No.005 希尔斯） ----
  function sceneSpeakeasyWindow(c, frame) {
    const t = (frame - 660) / 24;
    // 温暖迷离的爵士地下酒吧室内背景（暖金/红褐油画质感，呼应 assets/bg/speakeasy.webp）
    rect(c, 0, 0, W, H, '#24130c');
    rect(c, 0, 14, W, 94, '#3d2011');
    softPixelGlow(c, 174, 52, 74, '232,158,64', 0.36, 6);
    // 满墙发光酒柜排架
    for (let row = 0; row < 3; row++) {
      const sy = 26 + row * 16;
      rect(c, 92, sy + 11, 152, 2, '#1d0f09');
      for (let b = 0; b < 16; b++) {
        const bx = 98 + b * 9;
        const bh = 6 + (b * 3 + row) % 4;
        rect(c, bx, sy + 11 - bh, 4, bh, b % 3 === 0 ? '#d99938' : b % 3 === 1 ? '#8c4c1b' : '#572d14');
        px(c, bx + 1, sy + 12 - bh, '#ffe69e');
      }
    }
    // 暗红天鹅绒帷幕两侧
    rect(c, 0, 0, 44, H, '#3b0e14');
    rect(c, 224, 0, 32, H, '#3b0e14');
    rect(c, 36, 0, 8, H, '#54151e');
    rect(c, 218, 0, 6, H, '#54151e');

    // 右中景【博比·泰德·希尔斯】隔窗举琥珀黄金蜂蜜酒杯致意（F730..765 举杯，F765 后退入暗红帷幕！）
    const toast = frame >= 722 && frame < 768 ? smooth((frame - 722) / 18) : 0;
    const retreat = frame >= 764 ? smooth((frame - 764) / 20) * 32 : 0;
    S.drawHillsMedium(c, 174 + retreat, 114, toast);

    // 吧台暗木前景与暖灯台灯
    rect(c, 0, 110, W, 34, '#1a0e09');
    rect(c, 0, 110, W, 2, '#4a2b18');
    // 前景雨夜深木格子窗框（横向窗棂压低至 y=92，完全不遮挡希尔斯面庞与举杯！）
    rect(c, 0, 0, W, 10, '#090b10');
    rect(c, 0, H - 10, W, 10, '#090b10');
    rect(c, 0, 0, 10, H, '#090b10');
    rect(c, W - 10, 0, 10, H, '#090b10');
    rect(c, 118, 0, 4, H, '#0c0e14');
    rect(c, 0, 92, W, 3, '#0c0e14');
    // 玻璃上滑落的细雨珠
    drawRain(c, frame, 22);
  }

  // ---- S07 (F785..907): 【双人雾街中景】邵杨与格蕾步行入南区边缘 + 乔·史都华擦肩三帧异影（+ No.006 乔） ----
  function sceneJoeFogStreet(c, frame) {
    const t = (frame - 785) / 24;
    const gY = 122;
    const pan = (frame - 785) * 0.95;
    painterlyCloudSky(c, 0, 74, SKY_NIGHT, pan * 0.2, 71);
    arkhamPanorama(c, 92, pan * 0.4, 'night', 71);
    // 街道暗色石砖老屋
    for (let i = 0; i < 4; i++) {
      const bx = Math.round(i * 92 - (pan % 92));
      mossyBrickBlock(c, bx, gY - 68, 88, 68, 70 + i, false);
      rect(c, bx + 16, gY - 50, 12, 16, i % 2 ? '#101522' : '#9c6a30');
      rect(c, bx + 52, gY - 50, 12, 16, '#101522');
    }
    gasLamp(c, Math.round(110 - (pan % 140)), gY, 44, true, 0.9);
    gasLamp(c, Math.round(250 - (pan % 140)), gY, 44, true, 0.9);
    drawWetGround(c, gY, pan, 0.65);

    // 仅【邵杨与格蕾二人】步行前进！（忠于原著！）
    const phase = frame / 5.1;
    S.drawGrace(c, 84, gY + 2, phase + 1.8, { walking: true });
    S.drawShaoYang(c, 102, gY + 1, phase, { walking: true });

    // 【乔·史都华】迎面轻快向左擦肩；F855..857 经过前景铸铁路灯杆瞬间闪现 3 帧暗影彩蛋！
    const p = (frame - 796) / 108;
    const joeX = 272 - p * 310;
    if (frame >= 855 && frame <= 857) {
      S.drawJoeShadowEgg(c, joeX, gY + 3, frame === 856 ? 1 : 0);
    } else {
      S.drawJoe(c, joeX, gY + 3, frame / 4.2, { walking: true });
    }
    // 前景铸铁路灯柱（F856 与乔重合！）
    if (frame >= 836 && frame <= 880) {
      const poleX = Math.round(104 - (frame - 856) * 5.6);
      rect(c, poleX, 0, 5, H, '#05070d');
      rect(c, poleX + 1, 0, 1, H, '#1b2233');
    }
    // 贴地雾带
    c.fillStyle = 'rgba(98,118,142,0.16)';
    c.fillRect(0, gY - 10, W, 14);
    drawRain(c, frame, 26);
  }

  // ---- S08 (F907..1030): 【仰拍特殊视角】月夜石桥高台 · 安·雅布俯视下方穿行二人（+ No.007 安） ----
  function sceneAnnLowAngleBridge(c, frame) {
    const t = (frame - 907) / 24;
    const u = (frame - 907) / 123;
    // 强烈仰拍：上方大半是翻涌冷蓝夜云与微露冷月光晕
    painterlyCloudSky(c, 0, 96, SKY_NIGHT, u * 18, 82);
    softPixelGlow(c, 82, 34, 48, '124,150,186', 0.22, 5);

    // 横贯画幅中部的雄伟石拱桥（上方高台立着安，下方桥洞走过邵杨与格蕾！）
    rect(c, 0, 74, W, 18, '#232a38');
    rect(c, 0, 72, W, 3, '#4c5b73'); // 月光石栏顶边
    // 石块拼缝纹理
    for (let x = 0; x < W; x += 14) {
      rect(c, x, 75, 1, 16, '#141924');
    }
    // 下方拱形石桥洞与左右桥墩
    rect(c, 0, 92, 46, 52, '#161b26');
    rect(c, 148, 92, 108, 52, '#161b26');
    rect(c, 46, 92, 102, 52, '#090c14');
    // 桥洞内远处微光街景与穿行的【邵杨 & 格蕾】
    const duoX = 56 + u * 84;
    const phase = frame / 5.4;
    drawWetGround(c, 132, u * 30, 0.75);
    S.drawGrace(c, duoX - 10, 133, phase + 1.5, { walking: true });
    S.drawShaoYang(c, duoX + 6, 132, phase, { walking: true });

    // 石桥高台中央偏左：迎风静立俯瞰的【安·雅布】（古铜章鱼头扣微光 + 黑直长发飘拂！）
    S.drawAnnBridge(c, 84, 72, t);
    drawRain(c, frame, 24);
  }

  // ---- S09A (F1030..1114): 鹌鹑乡雾道孤灯 · 道格拉斯探长（+ No.008 探长） ----
  function sceneDouglasFog(c, frame) {
    const t = (frame - 1030) / 24;
    const gY = 122;
    painterlyCloudSky(c, 0, 94, ['#1b2029', '#29313d', '#3a4452', '#4e5966', '#616c78', '#737d87'], t * 3, 91);
    // 浓雾中若隐若现的枯树与老宅剪影
    for (let i = 0; i < 5; i++) {
      const tx = 20 + i * 54;
      rect(c, tx, 56, 3, 66, '#262d38');
      line(c, tx + 1, 74, tx - 10, 62, '#262d38');
      line(c, tx + 1, 68, tx + 11, 58, '#262d38');
    }
    // 浓重流动灰白像素雾幕
    c.fillStyle = 'rgba(132,146,162,0.28)';
    c.fillRect(0, 66, W, 56);
    c.fillStyle = 'rgba(155,168,182,0.22)';
    c.fillRect(0, 96, W, 32);

    // 路牌 `QUAIL` 与昏黄孤灯
    rect(c, 150, gY - 34, 3, 34, '#362920');
    rect(c, 146, gY - 31, 22, 6, '#4d3b2d');
    rect(c, 149, gY - 29, 14, 2, '#1f1712');
    gasLamp(c, 178, gY, 46, true, 0.92);
    drawWetGround(c, gY, t * 4, 0.5);

    // 孤灯下的【道格拉斯探长】呼出白雾，目送远方消失于雾中的邵杨与格蕾小背影
    const breath = ((frame - 1030) % 48) / 48;
    S.drawDouglas(c, 190, gY + 1, t, breath);
    // 远处雾中渐远的双人背影
    const farX = 212 + ((frame - 1030) / 84) * 32;
    S.drawShaoYang(c, farX + 8, gY + 1, frame / 5.5, { walking: true, alpha: 0.45 });
    S.drawGrace(c, farX - 4, gY + 2, frame / 5.5 + 1.5, { walking: true, alpha: 0.45 });
  }

  // ---- S09B (F1114..1157): 【阴森暗窗特写】教团反派 · 奥伯伦·詹金彩蛋（无档案卡，极强压迫感！） ----
  function sceneOberonWindowCloseup(c, frame) {
    const t = (frame - 1114) / 24;
    // 整屏几乎由暗红斑驳旧砖墙 + 中央高大漆黑窗格构成！
    mossyBrickBlock(c, 0, 0, W, H, 99, false);
    // 压暗外墙烘托幽森暗窗
    c.fillStyle = 'rgba(6,5,10,0.48)';
    c.fillRect(0, 0, W, H);

    // 中央高大老式木窗框
    const wx = 78, wy = 14, ww = 100, wh = 114;
    rect(c, wx - 6, wy - 6, ww + 12, wh + 12, '#0b090e');
    rect(c, wx - 10, wy + wh + 6, ww + 20, 6, '#2e2a33'); // 石窗台
    rect(c, wx, wy, ww, wh, '#050408');

    // F1146 厚黑布帘/黑鸦掠过遮蔽！此前【奥伯伦·詹金】冷峻立于暗窗内！
    if (frame < 1146) {
      c.save();
      c.beginPath();
      c.rect(wx, wy, ww, wh);
      c.clip();
      S.drawOberonCloseup(c, wx + 50, wy + 106, t);
      c.restore();
    } else {
      // 骤然拉拢的冰冷黑灰窗帘
      rect(c, wx + 2, wy + 2, ww - 4, wh - 4, '#141219');
      rect(c, wx + 49, wy + 2, 2, wh - 4, '#08070c');
    }
    // 细木窗棂（偏移至一侧与偏下，完整露出奥伯伦冷峻面庞、猩红结扣与暗红墨丝！）
    rect(c, wx + 22, wy, 2, wh, '#18141c');
    rect(c, wx + 76, wy, 2, wh, '#18141c');
    rect(c, wx, wy + 84, ww, 3, '#18141c');
    // F1142..1151 一只黑鸦近景黑影疾掠窗前，带出窗帘合拢的惊悚转场！
    if (frame >= 1140 && frame <= 1154) {
      const p = (frame - 1140) / 14;
      S.drawCrow(c, 260 - p * 300, 62, t * 18, 2.0);
    }
    drawRain(c, frame, 24);
  }

  // ---- S10 (F1157..1291): 【一线天暗巷透视 · 大高潮】尖角白雾中的丹·道格拉斯（+ No.009 丹） ----
  function sceneDanAlleyPerspective(c, frame) {
    const t = (frame - 1157) / 24;
    const gY = 122;
    painterlyCloudSky(c, 0, 74, SKY_NIGHT, t * 2, 108);

    // 极具压迫感的低地南区一线天纵深窄巷（两侧高耸暗红砖墙向中心巷口汇聚！）
    mossyBrickBlock(c, 0, 0, 128, gY + 6, 101, false);
    mossyBrickBlock(c, 184, 0, 76, gY + 6, 102, false);
    // 左侧生锈消防铁梯与凌乱头顶电线
    for (let ly = 16; ly < 102; ly += 14) {
      rect(c, 92, ly, 24, 2, '#0a0d14');
      line(c, 94, ly, 114, ly + 12, '#0a0d14');
    }
    line(c, 128, 26, 184, 34, '#0d1018');
    line(c, 128, 44, 184, 39, '#121724');

    // 中央深巷锐利尖角阴影（x=128..184）
    rect(c, 128, 0, 56, gY, '#05070d');
    // 48.5s (F1164) 首波大高潮：冷白微闪劈开深巷尖角！
    const flash = frame >= 1160 && frame < 1216 ? Math.sin(((frame - 1160) / 56) * Math.PI) : 0;
    if (flash > 0.04) {
      c.fillStyle = `rgba(52,82,106,${(0.32 * flash).toFixed(3)})`;
      c.fillRect(128, 0, 56, gY);
    }
    drawWetGround(c, gY, t * 2, 0.8);

    // F1216 惊鸦横扫前景前：【丹·道格拉斯】静立尖角白雾中，浅蓝+翠绿异色瞳光亮起！
    if (frame < 1217) {
      const glint = frame >= 1164 && frame < 1214 ? smooth((frame - 1164) / 10) : 0;
      const mist = smooth((frame - 1157) / 24);
      S.drawDan(c, 156, gY + 1, t, glint, mist);
    }

    // 前景左侧：停步对望的【邵杨与格蕾】二人！
    S.drawGrace(c, 74, gY + 4, 0, { walking: false });
    S.drawShaoYang(c, 96, gY + 3, 0, { walking: false });

    // F1208..1236 成群黑鸦自巷顶俯冲横扫前景，抹去丹的身影！
    if (frame >= 1208 && frame <= 1238) {
      const p = (frame - 1208) / 30;
      for (let i = 0; i < 10; i++) {
        const cx = 275 - (p * 330 + i * 22);
        const cy = 22 + (i * 19) % 104 + Math.sin(p * 8 + i) * 7;
        S.drawCrow(c, cx, cy, t * 18 + i * 1.3, i % 3 === 0 ? 1.8 : 1.0);
      }
    }
    drawRain(c, frame, 34);
  }

  // ---- S11–S13 (F1291..1732): 辛普森公寓门前 → 真实纵深视差垂直上摇至满月阿卡姆全景 → 垂直下移双人入楼！ ----
  // 严格透视关系：辛普森公寓是前景三层实体楼，镜头上摇越过其斜屋顶与烟囱时，阿卡姆层叠屋海直接从其屋脊正后方自然浮现，
  // 辛普森公寓的暗黑山墙与烟囱顺理成章成为满月全景画幅最底端的前景剪影，绝不出现“城漂浮在楼顶上方”的割裂感！
  function sceneSimpsonAndFinale(c, frame) {
    const t = frame / 24;
    // camY: 0 (公寓一楼街道) -> -160 (越过三层屋脊定格在满月+阿卡姆全景，公寓暗黑山墙屋脊与烟囱稳稳坐镇底缘!) -> 0 (原路下移回门洞)
    let camY = 0;
    if (frame >= 1411 && frame < 1507) {
      camY = -160 * smooth((frame - 1411) / (1507 - 1411));
    } else if (frame >= 1507 && frame < 1627) {
      camY = -160 - Math.sin((frame - 1507) * 0.03) * 1.2;
    } else if (frame >= 1627 && frame < 1684) {
      camY = -160 * (1 - smooth((frame - 1627) / (1684 - 1627)));
    } else if (frame >= 1684) {
      camY = 0;
    }

    const craneP = clamp(-camY / 160); // 0 = 街道，1 = 高空满月定格
    const gY = Math.round(124 - camY); // 街道地面：0 时在 124，定格时在 276（此时 140px 高公寓的屋脊刚好在 y = 114..136，紧贴画幅底缘！）

    // 1. 远景夜空与雕塑翻涌层云（视差 0.42×）
    const skyShiftY = Math.round(-camY * 0.42);
    painterlyCloudSky(c, -86 + skyShiftY, 96 + skyShiftY, SKY_NIGHT, t * 1.8, 123);

    // 2. 巨大柔和像素圆月（随上摇平滑落入画面中上方 y=38，视差 0.46×）
    const moonY = Math.round(-32 - camY * 0.46);
    if (moonY > -42 && moonY < H + 42) {
      fullMoon(c, 128, moonY, 22);
    }

    // 3. 阿卡姆全城 4 层雾霭维多利亚屋海（真实建筑透视：直接坐落在辛普森公寓屋脊正后方！视差 0.64×）
    // 当 camY = 0 时，屋海刚好藏在三层公寓楼身背后（仅在左右楼隙间略露暗影）；
    // 当镜头上摇越过公寓三楼屋檐（camY = -45..-152）时，整片阿卡姆屋海从屋脊后方连绵铺展至地平线！
    const cityBaseY = Math.round(14 - camY * 0.68);
    if (cityBaseY > -20 && cityBaseY < H + 90) {
      // 远景锯齿地平线 + 3 层 3/4 透视维多利亚老宅（不画最黑前景层，前景直接由辛普森公寓与邻楼屋脊承担！）
      const farY = cityBaseY - 26;
      for (let x = 0; x < W; x += 2) {
        const wx = Math.floor(x / 2);
        let bh = 4 + Math.floor(hash(wx * 19 + 135) * 8);
        if (hash(wx * 53 + 135) > 0.90) bh += 6;
        rect(c, x, farY - bh, 2, bh + 90, '#3a4559');
      }
      const midLayers = [
        { yOff: -16, col: '#283142', roof: '#1f2736', ridge: '#3c4961', dense: 16, par: 0.16, lit: true },
        { yOff: -6,  col: '#1a212e', roof: '#131924', ridge: '#2d384d', dense: 22, par: 0.28, lit: true },
        { yOff: 6,   col: '#101520', roof: '#0b0f18', ridge: '#222b3d', dense: 28, par: 0.42, lit: true },
      ];
      for (let li = 0; li < midLayers.length; li++) {
        const L = midLayers[li];
        const ly = cityBaseY + L.yOff;
        // 层间大气薄雾带，拉开清晰远近空气透视
        c.fillStyle = `rgba(74,94,122,${(0.16 - li * 0.03).toFixed(2)})`;
        c.fillRect(0, ly - 14, W, 16);
        const step = L.dense;
        for (let i = -1; i < Math.ceil(W / step) + 2; i++) {
          const hx = Math.round(i * step - (t * 0.6 * L.par));
          const hw = step + 4 + Math.floor(hash(i * 37 + li * 11 + 135) * 9);
          const hh = 13 + Math.floor(hash(i * 23 + li * 7 + 135) * 14);
          const rh = 6 + Math.floor(hash(i * 41 + li * 5 + 135) * 7);
          P.victorianHouse(c, hx, ly + 36, hw, hh, rh, {
            wallL: L.col, wallR: L.roof, roofL: L.roof, roofR: L.col, ridge: L.ridge, chim: L.roof,
          }, i * 17 + li * 101 + 135, L.lit);
        }
      }

      // 左侧中远景高耸哥特钟楼（自然扎根于阿卡姆城中层屋海！）+ 迎月俯瞰全城的【奈亚拉托提普（远处）】
      const sx0 = 40;
      const topY = cityBaseY - 48;
      rect(c, sx0 - 8, topY + 12, 16, 120, '#090d16');
      rect(c, sx0 + 7, topY + 12, 1, 78, '#465a78');
      rect(c, sx0 - 11, topY + 10, 22, 3, '#0c111c');
      rect(c, sx0 - 11, topY + 10, 22, 1, '#6a82a3');
      for (let dy = 0; dy < 20; dy++) {
        const hw = Math.max(1, Math.round((dy / 20) * 7));
        rect(c, sx0 - hw, topY - 10 + dy, hw * 2, 1, '#090d16');
        px(c, sx0 + hw, topY - 10 + dy, '#4f6585');
      }
      line(c, sx0, topY - 18, sx0, topY - 10, '#6a82a3');
      rect(c, sx0 - 2, topY + 21, 4, 6, '#1a2333');
      rect(c, sx0 - 1, topY + 23, 2, 3, '#c78c3e');
      const ng = frame > 1545 && frame < 1625 ? Math.max(0, Math.sin(((frame - 1545) / 80) * Math.PI)) : 0;
      S.drawNyarlathotep(c, sx0 + 7, topY + 10, t, ng);
    }

    // 4. 前景实体建筑群：辛普森公寓（三层老砖楼）及左右紧邻的低地南区斜顶屋脊！
    // 当镜头上摇至 camY = -152 时，三栋前景建筑的斜屋顶与红砖烟囱刚好停留在画幅底部 y=112..144，
    // 并随镜头高度自然转入逆光剪影暗调，与后方阿卡姆城构成完全统一的近→中→远透视！
    if (gY < H + 195) {
      // 左侧紧邻老楼 + 斜屋顶（高度 118）
      mossyBrickBlock(c, -6, gY - 118, 78, 118, 141, false);
      for (let dy = 0; dy < 18; dy++) {
        const span = Math.round(((dy + 1) / 18) * 80);
        rect(c, -6 + Math.round((78 - span) / 2), gY - 136 + dy, span, 1, '#0c0f17');
      }
      rect(c, 12, gY - 144, 7, 16, '#141216'); // 左邻烟囱

      // 右侧紧邻老楼 + 斜屋顶（高度 116）
      mossyBrickBlock(c, 186, gY - 116, 76, 116, 142, false);
      for (let dy = 0; dy < 18; dy++) {
        const span = Math.round(((dy + 1) / 18) * 78);
        rect(c, 186 + Math.round((76 - span) / 2), gY - 134 + dy, span, 1, '#0c0f17');
      }
      rect(c, 224, gY - 142, 8, 16, '#141216'); // 右邻烟囱

      // 中央主角建筑：辛普森公寓（x=74..184，三层未粉刷残旧老砖楼，高度 138 + 屋脊 24 = 162px）
      const ax = 74, aw = 110, ah = 138;
      mossyBrickBlock(c, ax, gY - ah, aw, ah, 150, true);
      // 屋檐与破旧新英格兰斜屋顶 + 红砖烟囱（上摇定格时屋脊恰位于 y = 276 - 162 = 114，完美坐镇前景底缘！）
      rect(c, ax - 3, gY - ah - 3, aw + 6, 4, '#151216');
      for (let dy = 0; dy < 24; dy++) {
        const span = Math.round(((dy + 1) / 24) * (aw + 4));
        const rx = ax + Math.round((aw - span) / 2);
        rect(c, rx, gY - ah - 27 + dy, span, 1, '#0a0d14');
        // 屋顶右坡微弱月光勾边，增强立体感
        px(c, rx + span - 1, gY - ah - 27 + dy, '#2b384d');
      }
      rect(c, ax + 16, gY - ah - 36, 10, 20, '#1f1617');
      rect(c, ax + 15, gY - ah - 37, 12, 2, '#302527');
      // 烟囱淡烟
      for (let k = 0; k < 4; k++) {
        const sy = gY - ah - 40 - k * 4 - ((frame >> 2) + k * 2) % 5;
        softPixelGlow(c, ax + 21 + Math.sin(t * 2 + k) * 2 + k, sy, 3 + k, '95,112,135', 0.16, 2);
      }

      // 一楼敞开的昏黄门洞 + 摇曳裸露灯泡 + 杜拉吉夫人抱臂审视
      const dx = ax + 40, dy0 = gY - 36, dw = 30, dh = 36;
      rect(c, dx - 2, dy0 - 2, dw + 4, dh + 2, '#140f10');
      rect(c, dx, dy0, dw, dh, '#261811');
      rect(c, dx + 3, dy0 + 4, dw - 6, dh - 4, '#452b18');
      const sw = Math.round(Math.sin(t * 2.8) * 1.2);
      const flk = frame > 1704 && frame < 1714 ? 0.35 : 0.94 + 0.06 * Math.sin(t * 10);
      line(c, dx + 15, dy0, dx + 15 + sw, dy0 + 5, '#120e0d');
      px(c, dx + 15 + sw, dy0 + 6, '#fff6d4');
      softPixelGlow(c, dx + 15 + sw, dy0 + 7, 17 * flk, '235,172,78', 0.36 * flk, 4);
      if (frame < 1688) {
        S.drawDuraji(c, dx + 10, gY);
      }

      // 一、二、三楼窗格
      const drawW = (x, y, w, h, lit) => {
        rect(c, x - 1, y - 1, w + 2, h + 2, '#0b0e16');
        rect(c, x, y, w, h, lit ? '#d49642' : '#0a0e18');
        if (lit) softPixelGlow(c, x + w / 2, y + h / 2, 13, '232,168,76', 0.22, 3);
        rect(c, x + (w >> 1), y, 1, h, '#141720');
        rect(c, x, y + (h >> 1), w, 1, '#141720');
      };
      drawW(ax + 10, gY - 30, 16, 18, false);
      drawW(ax + 84, gY - 30, 16, 18, false);
      drawW(ax + 12, gY - 78, 16, 20, false);
      drawW(ax + 47, gY - 78, 16, 20, true);
      drawW(ax + 82, gY - 78, 16, 20, false);
      // 三楼左窗：莫娜 & 露希娅暖黄剪影
      drawW(ax + 14, gY - 122, 22, 22, true);
      S.drawMonaLucia(c, ax + 24, gY - 101, t);
      // 三楼中窗与右窗（丹的暗窗 + 窗台黑鸦）
      drawW(ax + 48, gY - 122, 14, 22, false);
      drawW(ax + 76, gY - 122, 20, 22, false);
      if (frame < 1411) {
        S.drawCrow(c, ax + 90, gY - 99, t * 8, 1, true);
      }

      // 镜头上摇至高空时，让公寓屋顶下方自然压入柔和逆光暗影，强化前景剪影层次
      if (craneP > 0.25) {
        c.fillStyle = `rgba(6,8,14,${((craneP - 0.25) * 0.62).toFixed(2)})`;
        c.fillRect(0, Math.max(0, gY - ah - 4), W, ah + 20);
      }

      gasLamp(c, 58, gY, 46, true, 0.9);
      drawWetGround(c, gY, 0, 0.72);

      // 地面仅有【邵杨与格蕾二人】抵达公寓门前，尾声 S13 (F1684..1728) 先后跨入门洞没入幽暗门廊！
      let duoX, walk, shaoA = 1, graceA = 1;
      if (frame < 1356) {
        const u = smooth((frame - 1291) / 65);
        duoX = 12 + u * 66;
        walk = true;
      } else if (frame < 1684) {
        duoX = 78;
        walk = false;
      } else {
        const u = clamp((frame - 1684) / 38);
        duoX = 78 + u * 54;
        walk = true;
        shaoA = 1 - smooth((u - 0.42) / 0.34);
        graceA = 1 - smooth((u - 0.56) / 0.34);
      }
      const ph = frame / 5.2;
      S.drawGrace(c, duoX - 10, gY + 2, ph + 1.6, { walking: walk, alpha: graceA });
      S.drawShaoYang(c, duoX + 8, gY + 1, ph, { walking: walk, alpha: shaoA });
    }

    // 5. 高空盘旋像素乌鸦群（F1411 自三楼窗台腾空，随镜头上摇绕圆月与阿卡姆屋海盘旋！）
    if (frame >= 1411 && frame < 1656) {
      const up = clamp((frame - 1411) / 86);
      const fade = frame > 1627 ? 1 - clamp((frame - 1627) / 29) : 1;
      if (fade > 0.05) {
        for (let i = 0; i < 24; i++) {
          const spd = 0.52 + hash(i * 13) * 0.6;
          const ang = t * spd + i * 1.05;
          const rx = 24 + hash(i * 29) * 94;
          const ry = 10 + hash(i * 37) * 30;
          const cx = 128 + Math.cos(ang) * rx;
          const cy = Math.round((-26 + Math.sin(ang) * ry - (1 - up) * 28) - camY * 0.46);
          if (cy < -10 || cy > H + 10) continue;
          S.drawCrow(c, cx, cy, t * (9 + (i % 5)) + i, hash(i * 71) > 0.56 ? 1.0 : 0.6);
        }
        // 三只清晰剪影乌鸦直接掠过银白月盘前方！
        if (frame >= 1510 && frame < 1635) {
          const p1 = (frame - 1510) / 125;
          S.drawCrow(c, 82 + p1 * 116, 30 + Math.sin(p1 * 6) * 5, t * 9, 1.05);
          S.drawCrow(c, 182 - p1 * 112, 44 + Math.cos(p1 * 5) * 4, t * 10 + 1.5, 0.95);
          if (frame >= 1564) {
            const p2 = (frame - 1564) / 72;
            S.drawCrow(c, 272 - p2 * 300, 76 - Math.sin(p2 * 4) * 6, t * 9 + 2, 1.65);
          }
        }
      }
    }

    drawRain(c, frame, 20);
  }

  // 主调度：按 13 组景别精确切镜（配合极克制的 4 帧暗切呼吸，杜绝单调平移）
  function render(c, frame) {
    if (frame < 82) sceneCrowChimney(c, frame);
    else if (frame < 164) sceneArkhamDuskPanorama(c, frame);
    else if (frame < 290) sceneCampusFarewell(c, frame);
    else if (frame < 413) sceneShaoCloseup(c, frame);
    else if (frame < 538) sceneGraceCarPOV(c, frame);
    else if (frame < 660) sceneWaltersStreet(c, frame);
    else if (frame < 785) sceneSpeakeasyWindow(c, frame);
    else if (frame < 907) sceneJoeFogStreet(c, frame);
    else if (frame < 1030) sceneAnnLowAngleBridge(c, frame);
    else if (frame < 1114) sceneDouglasFog(c, frame);
    else if (frame < 1157) sceneOberonWindowCloseup(c, frame);
    else if (frame < 1291) sceneDanAlleyPerspective(c, frame);
    else sceneSimpsonAndFinale(c, frame);

    // 切镜间 4 帧柔和压暗过渡（影院胶片感，不生硬闪跳）
    const cuts = [82, 164, 290, 413, 538, 660, 785, 907, 1030, 1114, 1157, 1291];
    for (const k of cuts) {
      const d = Math.abs(frame - k);
      if (d <= 3) {
        const a = (1 - d / 4) * 0.55;
        c.fillStyle = `rgba(5,7,12,${a.toFixed(2)})`;
        c.fillRect(0, 0, W, H);
      }
    }
  }

  return { W, H, render };
})();
