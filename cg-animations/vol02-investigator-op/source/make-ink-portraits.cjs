// 将既有立绘转制为第一卷 OP 同规格的复古钢笔墨线版画肖像图集（纯白底、高对比墨线+交叉排线+底部干笔飞白）
const fs = require('fs');
const path = require('path');
const { chromium } = require(
  process.env.PLAYWRIGHT_PATH || '/Users/cary/.npm/_npx/31e32ef8478fbf80/node_modules/playwright'
);

const ROOT = path.resolve(__dirname, '../../..');
const OUT_DIR = path.resolve(__dirname, '../references');

// 每个角色精确裁切半身胸像范围：[file, cropX, cropY, cropW, cropH, gamma, shadowBoost]
// 坐标为原图比例 (0..1)，确保头像居中偏上、露肩胸与标志服饰/道具，对齐 vol01-welcome/portraits1.png 的构图。
const SHEETS = {
  'portraits_v2_a.png': [
    ['assets/sprites/walters-profile.webp', 0.02, 0.00, 0.96, 0.56, 0.88, 0.92], // 0: 哈维·沃尔特
    ['assets/sprites/hills-profile.webp',   0.04, 0.01, 0.92, 0.62, 0.72, 0.84], // 1: 博比·希尔斯（提亮条纹西装细节）
    ['assets/sprites/joe-profile.webp',     0.00, 0.00, 1.00, 0.62, 0.88, 0.94], // 2: 乔·史都华
    ['assets/sprites/ann-profile.webp',     0.02, 0.00, 0.96, 0.55, 0.72, 0.84], // 3: 安·雅布（提亮墨青立领与章鱼扣）
  ],
  'portraits_v2_b.png': [
    ['assets/sprites/douglas-profile.webp', 0.02, 0.00, 0.96, 0.58, 0.86, 0.90], // 0: 道格拉斯探长
    ['assets/sprites/dan-profile.webp',     0.04, 0.02, 0.92, 0.60, 0.70, 0.84], // 1: 丹·道格拉斯（提亮马甲纽扣与发丝层次）
    ['assets/sprites/armitage-profile.webp',0.02, 0.00, 0.96, 0.62, 0.85, 0.90], // 2: 阿米蒂奇
    ['assets/sprites/cast-duraji.webp',     0.00, 0.00, 1.00, 0.68, 0.85, 0.90], // 3: 杜拉吉夫人
  ],
};

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage();
    await page.route('http://ink.local/**', route => {
      const rel = route.request().url().replace('http://ink.local/', '');
      if (!rel || rel === 'index.html') {
        return route.fulfill({ contentType: 'text/html', body: '<!doctype html><html><body></body></html>' });
      }
      const full = path.join(ROOT, rel);
      if (fs.existsSync(full)) return route.fulfill({ path: full });
      return route.fulfill({ status: 404, body: 'not found' });
    });
    await page.goto('http://ink.local/index.html');

    for (const [sheetName, entries] of Object.entries(SHEETS)) {
      const dataUrl = await page.evaluate(async (items) => {
        const CELL = 627;
        const SHEET = CELL * 2;
        const out = document.createElement('canvas');
        out.width = SHEET;
        out.height = SHEET;
        const octx = out.getContext('2d');
        octx.fillStyle = '#ffffff';
        octx.fillRect(0, 0, SHEET, SHEET);

        function hash(n) {
          const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
          return s - Math.floor(s);
        }
        function vnoise(x, y) {
          const ix = Math.floor(x), iy = Math.floor(y);
          const fx = x - ix, fy = y - iy;
          const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
          const a = hash(ix + iy * 571), b = hash(ix + 1 + iy * 571);
          const c = hash(ix + (iy + 1) * 571), d = hash(ix + 1 + (iy + 1) * 571);
          return (1 - v) * ((1 - u) * a + u * b) + v * ((1 - u) * c + u * d);
        }

        function boxBlur(src, w, h, r) {
          const tmp = new Float32Array(w * h);
          const dst = new Float32Array(w * h);
          const inv = 1 / (2 * r + 1);
          for (let y = 0; y < h; y++) {
            let acc = 0;
            for (let k = -r; k <= r; k++) acc += src[y * w + Math.max(0, Math.min(w - 1, k))];
            for (let x = 0; x < w; x++) {
              tmp[y * w + x] = acc * inv;
              const addX = Math.min(w - 1, x + r + 1);
              const subX = Math.max(0, x - r);
              acc += src[y * w + addX] - src[y * w + subX];
            }
          }
          for (let x = 0; x < w; x++) {
            let acc = 0;
            for (let k = -r; k <= r; k++) acc += tmp[Math.max(0, Math.min(h - 1, k)) * w + x];
            for (let y = 0; y < h; y++) {
              dst[y * w + x] = acc * inv;
              const addY = Math.min(h - 1, y + r + 1);
              const subY = Math.max(0, y - r);
              acc += tmp[addY * w + x] - tmp[subY * w + x];
            }
          }
          return dst;
        }

        for (let idx = 0; idx < items.length; idx++) {
          const [rel, cx, cy, cw, ch, gamma, shadowBoost] = items[idx];
          const img = new Image();
          img.src = 'http://ink.local/' + rel;
          await img.decode();

          // Render cropped bust into working CELL canvas
          const work = document.createElement('canvas');
          work.width = CELL;
          work.height = CELL;
          const wctx = work.getContext('2d', { willReadFrequently: true });
          wctx.clearRect(0, 0, CELL, CELL);

          const sx = img.width * cx, sy = img.height * cy;
          const sw = img.width * cw, sh = img.height * ch;
          const pad = 28;
          const availW = CELL - pad * 2;
          const availH = CELL - pad * 2;
          const scale = Math.min(availW / sw, availH / sh);
          const dw = sw * scale, dh = sh * scale;
          const dx = (CELL - dw) / 2;
          const dy = pad + (availH - dh) * 0.45;
          wctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);

          const src = wctx.getImageData(0, 0, CELL, CELL).data;
          const N = CELL * CELL;
          const lum = new Float32Array(N);
          const alpha = new Float32Array(N);

          for (let i = 0; i < N; i++) {
            const a = src[i * 4 + 3] / 255;
            alpha[i] = a;
            // Warm-tinted luminance slightly lifting skin tones like copperplate engraving
            const r = src[i * 4] / 255, g = src[i * 4 + 1] / 255, b = src[i * 4 + 2] / 255;
            const yVal = Math.min(1, 0.34 * r + 0.52 * g + 0.14 * b);
            const adj = Math.pow(Math.max(0, yVal), gamma);
            lum[i] = a * adj + (1 - a) * 1.0;
          }

          // Multi-scale DoG (Difference of Gaussians) for crisp dip-pen contours
          const b1 = boxBlur(lum, CELL, CELL, 1);
          const b2 = boxBlur(lum, CELL, CELL, 3);
          const b4 = boxBlur(lum, CELL, CELL, 7);

          // Alpha edge for crisp outer silhouette ink outline
          const ab = boxBlur(alpha, CELL, CELL, 1);

          const dstImg = wctx.createImageData(CELL, CELL);
          const dst = dstImg.data;

          for (let y = 0; y < CELL; y++) {
            for (let x = 0; x < CELL; x++) {
              const i = y * CELL + x;
              const a = alpha[i];

              // Fine feathery dip-pen diagonal taper at bottom chest (matching portraits0/1)
              const nx = (x - CELL * 0.5) / (CELL * 0.48);
              const n1 = vnoise(x * 0.045, y * 0.045);
              const n2 = vnoise(x * 0.14 + y * 0.07, y * 0.14 - x * 0.04);
              const dryBrush = vnoise((x * 0.72 + y * 0.69) * 0.22, (x * 0.69 - y * 0.72) * 0.045);
              const fineBristle = vnoise((x * 0.72 + y * 0.69) * 0.55, (x * 0.69 - y * 0.72) * 0.09);

              const bottomFade = Math.max(0, Math.min(1, (0.935 - (y / CELL) - 0.11 * nx * nx + 0.075 * (dryBrush - 0.5) + 0.045 * (fineBristle - 0.5)) * 8.5));
              const mask = a * bottomFade;

              if (mask < 0.04) {
                // Occasional subtle dip-pen ink flecks near lower shoulders like portraits0/1
                const nearBottom = y > CELL * 0.50 && y < CELL * 0.92 && Math.abs(nx) < 0.92;
                const nearSilhouette = ab[i] > 0.005 || (nearBottom && vnoise(x * 0.06, y * 0.06) > 0.65);
                const speck = nearSilhouette && nearBottom && hash(i * 3 + idx * 997) > 0.9965 ? 40 : 255;
                dst[i * 4] = dst[i * 4 + 1] = dst[i * 4 + 2] = speck;
                dst[i * 4 + 3] = 255;
                continue;
              }

              // Compute Sobel gradient for edge ink lines
              const xm = Math.max(0, x - 1), xp = Math.min(CELL - 1, x + 1);
              const ym = Math.max(0, y - 1), yp = Math.min(CELL - 1, y + 1);
              const gx = -b1[ym * CELL + xm] + b1[ym * CELL + xp]
                       - 2 * b1[y * CELL + xm] + 2 * b1[y * CELL + xp]
                       - b1[yp * CELL + xm] + b1[yp * CELL + xp];
              const gy = -b1[ym * CELL + xm] - 2 * b1[ym * CELL + x] - b1[ym * CELL + xp]
                       + b1[yp * CELL + xm] + 2 * b1[yp * CELL + x] + b1[yp * CELL + xp];
              const grad = Math.hypot(gx, gy);

              // Silhouette contour ink
              const agx = -ab[y * CELL + xm] + ab[y * CELL + xp];
              const agy = -ab[ym * CELL + x] + ab[yp * CELL + x];
              const silEdge = Math.hypot(agx, agy);

              // DoG dark-ridge detector (captures facial features, eyes, folds, hair strands cleanly)
              const dogFine = Math.max(0, b2[i] - b1[i]);
              const dogBroad = Math.max(0, b4[i] - b1[i]);
              const lineInk = Math.min(1,
                Math.max(0, (dogFine - 0.014) * 16.5) +
                Math.max(0, (dogBroad - 0.032) * 5.2) +
                Math.max(0, (grad - 0.14) * 2.4) +
                Math.max(0, (silEdge - 0.10) * 3.8)
              );

              // Local darkness (0 = white highlight, 1 = deep black)
              const dark = Math.min(1, Math.max(0, (1 - lum[i]) * shadowBoost));

              // Multi-angle engraved cross-hatching with slight hand-drawn wobble
              const wob = (n1 - 0.5) * 2.2 + (n2 - 0.5) * 0.9;
              const u1 = (x * 0.72 + y * 0.69 + wob);      // +44 deg primary hatch
              const u2 = (x * 0.69 - y * 0.72 + wob * 1.1);// -46 deg cross hatch
              const u3 = (x * 0.25 + y * 0.97 + wob);      // near-horizontal dense shadow hatch

              const p1 = Math.abs(((u1 % 4.6) + 4.6) % 4.6 - 2.3) / 2.3; // 0..1 triangle wave
              const p2 = Math.abs(((u2 % 5.2) + 5.2) % 5.2 - 2.6) / 2.6;
              const p3 = Math.abs(((u3 % 3.6) + 3.6) % 3.6 - 1.8) / 1.8;

              let hatchInk = 0;
              // Mid-light shadow: delicate primary diagonal lines
              if (dark > 0.26) {
                const t1 = Math.min(1, (dark - 0.26) / 0.42);
                const s1 = p1 < (0.14 + t1 * 0.52) ? 1 : 0;
                hatchInk = Math.max(hatchInk, s1 * (0.55 + 0.45 * t1));
              }
              // Mid-dark shadow: cross-hatching
              if (dark > 0.48) {
                const t2 = Math.min(1, (dark - 0.48) / 0.34);
                const s2 = p2 < (0.12 + t2 * 0.56) ? 1 : 0;
                hatchInk = Math.max(hatchInk, s2 * (0.68 + 0.32 * t2));
              }
              // Deep shadow: dense third hatch + rich black fill
              if (dark > 0.70) {
                const t3 = Math.min(1, (dark - 0.70) / 0.22);
                const s3 = p3 < (0.24 + t3 * 0.68) ? 1 : 0;
                hatchInk = Math.max(hatchInk, s3 * 0.95);
              }
              if (dark > 0.84) {
                hatchInk = Math.max(hatchInk, Math.min(1, (dark - 0.80) * 6.5));
              }

              // Preserve delicate white specular highlight strokes inside dark garments/hair
              const highlightRidge = Math.max(0, b1[i] - b2[i]);
              const whiteCut = highlightRidge > 0.028 ? Math.min(0.68, (highlightRidge - 0.028) * 14.0) : 0;

              let ink = Math.max(lineInk, hatchInk) * (1 - whiteCut * 0.65);
              if (bottomFade < 0.88) {
                const streak = (dryBrush * 0.55 + fineBristle * 0.45) > (1.0 - bottomFade * 1.18) ? 1 : 0;
                ink *= streak;
              }
              ink = Math.max(0, Math.min(1, (ink - 0.14) * 1.38));
              const v = Math.round(255 * (1 - ink * Math.min(1, mask * 1.35)));
              dst[i * 4] = dst[i * 4 + 1] = dst[i * 4 + 2] = v;
              dst[i * 4 + 3] = 255;
            }
          }

          wctx.putImageData(dstImg, 0, 0);
          octx.drawImage(work, (idx % 2) * CELL, ((idx >> 1) % 2) * CELL);
        }
        return out.toDataURL('image/png').split(',')[1];
      }, entries);

      const outPath = path.join(OUT_DIR, sheetName);
      fs.writeFileSync(outPath, Buffer.from(dataUrl, 'base64'));
      console.log('Generated:', outPath);
    }
  } finally {
    await browser.close();
  }
})();
