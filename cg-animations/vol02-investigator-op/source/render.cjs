// 第二卷 OP · 无头 Chrome 批量逐帧渲染器与 16 格关键帧审查表生成器
const fs = require('fs');
const path = require('path');
const { chromium } = require(
  process.env.PLAYWRIGHT_PATH || '/Users/cary/.npm/_npx/31e32ef8478fbf80/node_modules/playwright'
);

const PROJECT_DIR = path.resolve(__dirname, '..');
const CG_ROOT = path.resolve(__dirname, '../..');

const mode = process.argv[2] || 'contact';
const outTarget = process.argv[3] || path.join(PROJECT_DIR, 'references/keyframe-review.jpg');
const startFrame = Number(process.argv[4] || 0);
const endFrame = Number(process.argv[5] || 1732);

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.route('http://op2.local/**', route => {
      const rel = route.request().url().replace('http://op2.local/', '');
      if (!rel || rel === 'index.html') {
        return route.fulfill({ contentType: 'text/html', body: '<!doctype html><html><body></body></html>' });
      }
      const full = path.resolve(CG_ROOT, rel);
      if (fs.existsSync(full)) return route.fulfill({ path: full });
      return route.fulfill({ status: 404, body: 'not found: ' + rel });
    });
    await page.goto('http://op2.local/index.html');

    for (const file of [
      'pixel-primitives.js',
      'pixel-sprites.js',
      'pixel-world.js',
      'signatures-v2.js',
      'dossiers-v2.js',
      'title-overlay.js',
      'op-renderer.js',
    ]) {
      await page.addScriptTag({ path: path.join(__dirname, file) });
    }

    await page.evaluate(async () => {
      const loadImg = src => new Promise((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = src;
      });
      const sheets = await Promise.all([
        loadImg('http://op2.local/vol01-welcome/portraits1.png'),
        loadImg('http://op2.local/vol02-investigator-op/references/portraits_v2_a.png'),
        loadImg('http://op2.local/vol02-investigator-op/references/portraits_v2_b.png'),
      ]);
      window.__renderer = window.createVol2OpRenderer(sheets);
    });

    if (mode === 'contact') {
      // 16 格全片关键帧审查总览（覆盖 13 组景别：烟囱黑鸦特写、暮色全景、校门挥别查理、邵杨特写、格蕾车窗、沃尔特、希尔斯酒窗、乔异影、安石桥仰拍、探长雾道、詹金暗窗特写、丹暗巷透视、辛普森门前、满月阿卡姆卷名、双人入楼）
      const samples = [
        ['S01A 烟囱黑鸦·演员名单(F42)', 42],
        ['S01B 阿卡姆暮色全景(F126)', 126],
        ['S02 校门道别(F176)', 176],
        ['S02 查理校门挥手(F240)', 240],
        ['S03 邵杨旧印特写(F352)', 352],
        ['S04 格蕾车窗视角(F476)', 476],
        ['S05 沃尔特街角(F618)', 618],
        ['S06 希尔斯雨窗透视(F744)', 744],
        ['S07 双人雾街·乔档案(F856)', 856],
        ['S08 石桥仰拍·安(F966)', 966],
        ['S09A 雾道探长(F1074)', 1074],
        ['S09B 暗窗特写·詹金(F1132)', 1132],
        ['S10 一线天暗巷·丹(F1196)', 1196],
        ['S11 辛普森门前双人(F1370)', 1370],
        ['S12 满月阿卡姆+奈亚+卷名(F1616)', 1616],
        ['S13 下移双人入楼(F1698)', 1698],
      ];
      const b64 = await page.evaluate(list => {
        const cols = 4, rows = 4, cw = 480, ch = 270;
        const grid = document.createElement('canvas');
        grid.width = cols * cw;
        grid.height = rows * ch;
        const g = grid.getContext('2d');
        g.fillStyle = '#07090f';
        g.fillRect(0, 0, grid.width, grid.height);
        list.forEach(([label, f], idx) => {
          const out = window.__renderer.renderFrame(f);
          const x = (idx % cols) * cw;
          const y = Math.floor(idx / cols) * ch;
          g.drawImage(out, x, y, cw, ch);
          g.fillStyle = 'rgba(6, 9, 16, 0.72)';
          g.fillRect(x + 6, y + 6, 236, 22);
          g.fillStyle = '#f2dfb0';
          g.font = 'bold 13px "PingFang SC", sans-serif';
          g.fillText(label, x + 12, y + 21);
        });
        return grid.toDataURL('image/jpeg', 0.92).split(',')[1];
      }, samples);
      fs.mkdirSync(path.dirname(outTarget), { recursive: true });
      fs.writeFileSync(outTarget, Buffer.from(b64, 'base64'));
      console.log('Contact sheet saved:', outTarget);
    } else if (mode === 'frames') {
      fs.mkdirSync(outTarget, { recursive: true });
      const t0 = Date.now();
      for (let f = startFrame; f < endFrame; f++) {
        const b64 = await page.evaluate(frame => {
          return window.__renderer.renderFrame(frame).toDataURL('image/jpeg', 0.94).split(',')[1];
        }, f);
        fs.writeFileSync(path.join(outTarget, f + '.jpg'), Buffer.from(b64, 'base64'));
        if ((f - startFrame + 1) % 200 === 0 || f === endFrame - 1) {
          const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
          console.log(`Rendered ${f - startFrame + 1}/${endFrame - startFrame} frames (${elapsed}s)`);
        }
      }
    }
  } finally {
    await browser.close();
  }
})();
