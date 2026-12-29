// 第二卷 OP · 纸质档案叠层（匹配 13 镜多景别剪辑：校门道别出查理 → 特写出邵杨 → 车窗出格蕾 → 街角沃尔特 → 酒窗希尔斯 → 雾街乔 → 石桥安 → 雾道探长 → 暗巷丹）
window.createDossiersV2 = function createDossiersV2(sheets) {
  const W = 900, H = 552;
  const { PI, sin, cos } = Math;

  const random = i => Math.abs(sin(i * 215.72 + 6) * 62133) % 1;
  const clamp = x => (x < 0 ? 0 : x > 1 ? 1 : x);
  const ease = x => { const u = clamp(x); return u * u * (3 - 2 * u); };

  // 10 张羊皮纸卷宗：「演员名单」置于最开头烟囱黑鸦特写右侧（黑鸦起飞时翻离），随后 9 位人物严格同步各景别出场！
  const RECORDS = [
    { type: 'title', cn: '演员名单', en: 'DRAMATIS PERSONAE', start: 8, end: 70, side: 'right' },
    { no: '001', cn: '查理·皮克曼', en: 'CHARLIE PICKMAN', portrait: [0, 0, 0], sig: 1, start: 182, end: 280, side: 'right' },
    { no: '002', cn: '邵杨', en: 'YANG SHAO', portrait: [0, 1, 1], sig: 0, start: 296, end: 404, side: 'right' },
    { no: '003', cn: '格蕾·匹斯里', en: 'GRACE PEASLEE', portrait: [0, 1, 0], sig: 2, start: 420, end: 528, side: 'left' },
    { no: '004', cn: '哈维·沃尔特', en: 'HARVEY WALTERS', portrait: [1, 0, 0], sig: 3, start: 582, end: 654, side: 'right' },
    { no: '005', cn: '博比·泰德·希尔斯', en: 'BOBBY TED HILLS', portrait: [1, 1, 0], sig: 4, start: 672, end: 774, side: 'left' },
    { no: '006', cn: '乔·史都华', en: 'JOE STEWART', portrait: [1, 0, 1], sig: 5, start: 822, end: 900, side: 'right' },
    { no: '007', cn: '安·雅布', en: 'ANN YAB', portrait: [1, 1, 1], sig: 6, start: 916, end: 1020, side: 'right_lower' },
    { no: '008', cn: '道格拉斯探长', en: 'INSPECTOR DOUGLAS', portrait: [2, 0, 0], sig: 7, start: 1036, end: 1106, side: 'left' },
    { no: '009', cn: '丹·道格拉斯', en: 'DAN DOUGLAS', portrait: [2, 1, 0], sig: 8, start: 1164, end: 1272, side: 'left', danTint: true },
  ];

  function layer() {
    const a = document.createElement('canvas');
    a.width = W; a.height = H;
    return a.getContext('2d', { willReadFrequently: true });
  }

  const sheet = layer(), plate = layer(), wet = layer();
  const base = sheet.createImageData(W, H);
  const noise = new Float32Array(W * H);

  function grain(x, y) {
    const a = Math.floor(x), b = Math.floor(y), p = a + b * 1024 + 777;
    const u = ease(x - a), v = ease(y - b);
    return (1 - v) * ((1 - u) * random(p) + u * random(p + 1))
      + v * ((1 - u) * random(p + 1024) + u * random(p + 1025));
  }

  for (let y = 0, k = 0; y < H; y++) {
    for (let x = 0; x < W; x++, k++) {
      const a = grain(x / 70, y / 70);
      const b = grain(x / 20 + a * 4, y / 23 + a * 6);
      const d = random(k + 91);
      const fiber = grain(x / 5 + b * 5, y / 6 + a * 6);
      const edge = Math.min(x, W - 1 - x, y, H - 1 - y);
      const v = 224 + 22 * (d - 0.5) + 15 * (a - 0.5) + 10 * (b - 0.5) + 9 * (fiber - 0.5) - 43 * Math.exp(-edge / 22);
      base.data.set([v + 4, v - 12, v - 42, edge < d * 2 + b * 3 ? 0 : 255], 4 * k);
      noise[k] = 0.26 * (a - 0.5) + 0.19 * (b - 0.5) + 0.10 * (fiber - 0.5) + 0.055 * (d - 0.5);
    }
  }

  function compose(rec) {
    const q = plate;
    q.fillStyle = '#fff';
    q.fillRect(0, 0, W, H);
    q.strokeStyle = '#756f64';
    q.lineWidth = 1.5;
    q.strokeRect(27, 25, 846, 501);
    q.beginPath();
    q.moveTo(27, 78);
    q.lineTo(873, 78);
    q.stroke();
    q.fillStyle = '#312b24';
    q.font = 'bold 18px Georgia';
    q.fillText('M I S K A T O N I C    /    A R C H I V E S', 51, 60);

    if (rec.type === 'title') {
      q.textAlign = 'center';
      q.font = 'bold 92px "Songti SC", serif';
      q.fillText('演 员 名 单', 450, 290);
      q.font = '24px Georgia';
      q.fillText('D R A M A T I S    P E R S O N A E', 450, 365);
      q.textAlign = 'left';
      q.font = '18px Georgia';
      q.fillText('VOL. II     /     ARKHAM', 626, 60);
    } else {
      q.font = '18px Courier';
      q.fillText('VOL. II    No. ' + rec.no, 626, 60);
      const [sIdx, col, row] = rec.portrait;
      const img = sheets[sIdx];
      const cellW = img.width / 2, cellH = img.height / 2;
      q.drawImage(img, col * cellW, row * cellH, cellW, cellH, 39, 86, 430, 430);
      q.fillStyle = '#161516';
      q.font = 'bold 34px "Songti SC", serif';
      q.fillText(rec.cn, 486, 205, 357);
      q.fillStyle = '#50483d';
      q.font = '14px Georgia';
      q.fillText(rec.en.split('').join(' '), 488, 237, 350);
      q.strokeStyle = '#928877';
      q.lineWidth = 1;
      for (const y of [262, 430]) {
        q.beginPath();
        q.moveTo(486, y);
        q.lineTo(841, y);
        q.stroke();
      }
      q.font = '14px Georgia';
      q.fillText('S I G N A T U R E', 486, 458);
    }

    const pix = q.getImageData(0, 0, W, H).data;
    const pigment = new Uint8Array(W * H);
    const time = new Float32Array(W * H);
    for (let y = 0, k = 0; y < H; y++) {
      for (let x = 0; x < W; x++, k++) {
        pigment[k] = 255 - pix[4 * k];
        const r = Math.min(
          Math.hypot(x - 232, y - 215) / 490,
          0.21 + Math.hypot(x - 648, y - 286) / 470,
          0.34 + Math.hypot(x - 480, y - 80) / 610
        );
        time[k] = r * 0.73 + noise[k] + 0.09;
      }
    }
    return { pigment, time };
  }

  const pages = RECORDS.map(compose);
  const pens = Array.from({ length: 9 }, (_, i) => window.autographV2(i));
  const output = wet.createImageData(W, H);

  function reveal(i, age) {
    const rec = RECORDS[i];
    const { pigment, time } = pages[i];
    const u = (age - 4) / 20;
    const danTint = rec.danTint ? 1 : 0;
    for (let k = 0; k < time.length; k++) {
      const f = u - time[k];
      const ink = ease(f * 8);
      const front = Math.max(0, 1 - Math.abs(f + 0.016) * 7);
      const water = front * front * (0.36 + noise[k] * 1.25);
      const density = ink * pigment[k] * 0.00368 + water;
      const a = 4 * k;
      output.data[a]     = base.data[a] * (1 - density) + (danTint ? 12 : 11) * density;
      output.data[a + 1] = base.data[a + 1] * (1 - density) + (danTint ? 28 : 10) * density;
      output.data[a + 2] = base.data[a + 2] * (1 - density) + (danTint ? 32 : 9) * density;
      output.data[a + 3] = base.data[a + 3];
    }
    wet.putImageData(output, 0, 0);
    if (rec.type !== 'title') {
      wet.save();
      wet.beginPath();
      wet.rect(460, 260, 430, 168);
      wet.clip();
      pens[rec.sig](wet, ease((age - 11) / 22), rec.danTint ? '#12262b' : '#201914');
      wet.restore();
    }
  }

  function draw(c, frame) {
    for (let i = 0; i < RECORDS.length; i++) {
      const rec = RECORDS[i];
      const stay = rec.end - rec.start;
      const age = frame - rec.start;
      if (age < 0 || age >= stay + 14) continue;

      const inAir = 1 - ease(age / 12);
      const out = ease((age - stay) / 14);
      const t = age / 70;
      const phase = t * PI * 1.15 + i * 2.1;

      let anchorX = 918, anchorY = 236, drift = 1;
      if (rec.side === 'left') {
        anchorX = 352; anchorY = 236; drift = -1;
      } else if (rec.side === 'right_lower') {
        anchorX = 945; anchorY = 348; drift = 1;
      } else if (rec.type === 'title') {
        anchorX = 885; anchorY = 246; drift = 1;
      }

      const x = anchorX + 16 * sin(phase) + drift * inAir * 250 + drift * out * 270;
      const y = anchorY - inAir * 190 - out * 220 + 9 * cos(phase * 1.2);
      const z = (rec.type === 'title' ? 0.56 : 0.62) + 0.014 * cos(phase) - 0.08 * inAir + 0.04 * out;

      const jitterX = rec.danTint && out > 0.05 ? (random(frame * 13) - 0.5) * 14 * out : 0;
      const jitterY = rec.danTint && out > 0.05 ? (random(frame * 29) - 0.5) * 8 * out : 0;

      reveal(i, age);
      c.save();
      c.globalAlpha = clamp(1 - out * 1.15);
      c.translate(x + jitterX, y + jitterY);
      c.rotate(0.03 * sin(phase) + 0.22 * drift * inAir + 0.24 * drift * out);
      c.scale(z, z * (1 - 0.26 * inAir - 0.20 * out));
      c.translate(-W / 2, -H / 2);

      c.save();
      c.shadowColor = 'rgba(3, 6, 12, 0.78)';
      c.shadowBlur = 32;
      c.shadowOffsetY = 20;
      c.fillStyle = '#18130c';
      c.fillRect(36, 52, W - 72, H - 104);
      c.restore();

      for (let sx = 0; sx < W; sx += 4) {
        const w = sx / W - 0.5;
        const bend = sin(4.8 * w + phase * 1.4);
        const dy = (7 + 26 * (inAir + out)) * bend + 11 * w * w;
        const h = H * (1 + w * (0.05 * sin(phase) + 0.20 * (inAir - out)));
        c.drawImage(wet.canvas, sx, 0, 4, H, sx, dy + (H - h) / 2, 4.6, h);
      }
      c.restore();
    }
  }

  return { draw, RECORDS };
};
