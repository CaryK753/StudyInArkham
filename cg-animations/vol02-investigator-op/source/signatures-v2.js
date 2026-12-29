// 第二卷 OP · 钢笔手写签名轨迹（邵杨、查理、格蕾沿用第一卷原稿路径；其余六位按角色性格手工定制）
window.autographV2 = function autographV2(id) {
  const scripts = [
    // 0: 邵杨（沿用 vol01-welcome/signatures.js #7）
    [5.4, -0.07, 'M19 18 Q43 16 81 8 Q72 62 56 44 M48 19 Q42 47 5 61 M20 63 L23 96 M21 66 L66 56 L56 88 M24 90 L64 86 M86 16 L119 7 Q114 23 98 37 Q136 72 94 67 M87 14 L80 112 M140 44 L195 31 M171 2 L161 106 M164 41 Q153 65 118 83 M168 47 L188 65 M206 22 L267 11 L201 52 L289 35 Q272 109 244 92 M229 49 Q212 77 177 94 M259 44 Q242 83 199 108'],
    // 1: 查理·皮克曼（沿用 vol01-welcome/signatures.js #4）
    [6.0, 0.042, 'M51 25 C19 -31 -23 85 32 71 Q49 67 53 51 M65 2 L63 70 Q90 11 89 68 M127 41 C102 19 90 104 126 36 L129 70 M146 32 L148 70 Q146 42 168 35 M181 5 L185 66 L196 64 M210 34 L213 67 M208 14 l1 2 M229 53 Q270 48 249 35 C221 20 219 93 264 61 M12 88 L242 82 M266 77 l10 9 17 -24'],
    // 2: 格蕾·匹斯里（沿用 vol01-welcome/signatures.js #5）
    [4.7, -0.09, 'M88 25 C115 -22 14 7 12 63 C11 97 68 63 77 41 Q62 112 31 98 C-8 82 64 31 108 40 M94 66 L114 35 L108 61 Q126 27 137 44 Q146 54 171 38 C149 25 118 101 171 39 Q151 95 204 41 C170 38 165 92 218 52 C241 25 207 35 207 59 Q212 85 282 34 M112 81 C216 61 250 98 273 68 C289 42 194 83 130 99'],
    // 3: 哈维·沃尔特（H. Walters — 沉稳沧桑的记者硬笔行书）
    [3.6, -0.04, 'M10 12 L4 74 M42 10 L35 74 M6 42 Q24 38 42 40 M54 68 l2 -2 M74 14 L84 72 L104 28 L114 72 L138 12 M152 46 C134 32 126 78 154 50 L156 70 M170 12 L166 72 M186 16 L181 70 M174 34 L198 32 M204 54 Q232 48 218 38 C196 30 198 76 230 62 M242 38 L238 70 Q246 42 262 40 M284 40 C266 34 260 52 280 56 C296 60 284 76 264 68 M18 88 Q145 78 292 80'],
    // 4: 博比·泰德·希尔斯（B. T. Hills — 潇洒圆滑的酒廊花体签）
    [3.2, -0.11, 'M14 76 L28 12 C68 6 66 40 24 44 C76 42 74 82 14 76 M78 68 l2 -2 M92 16 L138 10 M116 14 L104 74 M134 68 l2 -2 M162 12 L150 74 M192 10 L180 74 M154 44 Q174 38 190 42 M204 38 L200 72 M206 18 l1 2 M224 12 L218 72 M242 12 L236 72 M268 42 C250 34 246 52 264 56 C278 60 270 76 250 68 M84 88 C166 72 240 94 294 64'],
    // 5: 乔·史都华（Joe Stewart — 轻快灵动的少女圆体，完整拼写 Joe Stewart）
    [3.8, -0.05, 'M20 14 L60 12 M44 14 L36 68 C32 88 8 86 14 68 M68 46 C54 44 54 72 70 70 C84 68 84 46 68 46 M92 56 Q114 50 104 42 C88 36 88 74 114 64 M152 24 C136 12 120 32 140 46 C162 58 150 78 126 68 M168 18 L163 70 M156 36 L178 34 M186 54 Q206 48 196 40 C180 36 182 72 206 62 M214 42 L222 68 L230 46 L238 68 L246 42 M268 46 C252 40 250 72 270 52 L272 70 M282 42 L280 70 Q288 44 300 44 M314 18 L310 70 M302 36 L324 34 M22 86 Q170 78 320 80'],
    // 6: 安·雅布（Ann Yab — 克制隽秀的锋利体）
    [2.7, -0.06, 'M10 74 L38 10 L56 74 M18 52 Q36 48 54 48 M70 40 L68 72 Q78 36 92 44 L92 72 M108 40 L106 72 Q116 36 130 44 L130 72 M162 12 L180 44 L204 10 M180 44 L172 84 M222 46 C202 36 196 76 224 52 L226 72 M242 12 L238 72 C254 40 282 48 264 72 Q250 76 238 70 M24 88 L276 84'],
    // 7: 道格拉斯探长（Douglas — 苍劲厚重老警探签名）
    [4.4, 0.015, 'M14 14 L12 74 M12 16 C64 8 68 74 12 74 M82 44 C64 42 64 74 84 72 C100 70 98 44 82 44 M110 42 L108 68 Q122 76 134 42 L134 72 M164 44 C144 36 142 72 164 56 L162 84 C158 100 136 96 144 80 M180 14 L178 72 M208 46 C188 38 186 74 210 52 L212 72 M240 42 C222 36 218 54 238 58 C252 62 244 76 222 68 M10 88 L248 86'],
    // 8: 丹·道格拉斯（Dan Douglas — 利落锋锐，完整拼写 Dan Douglas）
    [3.4, -0.09, 'M10 16 L6 74 M8 18 C52 8 52 70 6 74 M72 46 C54 38 52 72 74 52 L76 70 M88 42 L86 70 Q98 38 108 44 L108 70 M136 14 L130 74 M132 16 C176 8 176 70 130 74 M192 46 C176 44 176 72 194 70 C208 68 206 46 192 46 M216 44 L214 68 Q226 74 236 44 L236 70 M258 44 C242 38 242 70 260 54 L258 84 C254 96 238 92 244 80 M274 14 L270 70 M294 46 C278 40 276 72 296 52 L298 70 M322 44 C306 38 304 54 320 58 C332 62 324 74 306 68 M14 88 L328 76'],
  ];

  const [weight, tilt, script] = scripts[id];
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  let total = 0;
  const strokes = script.slice(1).split('M').map(d => {
    path.setAttribute('d', 'M' + d);
    const n = Math.ceil(path.getTotalLength());
    const points = Array.from({ length: n + 1 }, (_, j) => path.getPointAtLength(j));
    total += n + 11;
    return points;
  });
  const bounds = strokes.flat();
  const width = Math.max(...bounds.map(p => p.x));
  const scale = Math.min(1.22, 344 / Math.max(1, width));

  return (ctx, progress, inkColor = '#201914') => {
    let remaining = total * progress;
    ctx.save();
    ctx.translate(663, 345);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);
    ctx.translate(-width / 2, -48);
    ctx.lineCap = 'round';
    ctx.strokeStyle = inkColor;
    for (const points of strokes) {
      for (let j = 1; j < points.length && j <= remaining; j++) {
        const a = points[j - 1], b = points[j];
        ctx.lineWidth = weight * (0.67 + 0.34 * (b.y - a.y) + 0.11 * Math.sin(j * 0.13))
          * Math.min(1, 0.32 + Math.min(j, points.length - j) / 8);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      remaining -= points.length + 10;
    }
    ctx.restore();
  };
};
