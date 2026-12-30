// 《The Last Door》写实油画感像素基元（256×144 原生画布 → 精确 5× 整数放大至 1280×720）
// 彻底摒弃稀疏点阵光斑，严格复刻参考图中的：多阶平滑色带天空、雕塑感波浪层云、多层雾霭建筑剪影、苔藓砖石肌理与柔和像素光晕
window.PixelPrimitives = (() => {
  const W = 256, H = 144;

  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }

  function vnoise(x, y, seed = 0) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = hash(ix + iy * 313 + seed);
    const b = hash(ix + 1 + iy * 313 + seed);
    const c = hash(ix + (iy + 1) * 313 + seed);
    const d = hash(ix + 1 + (iy + 1) * 313 + seed);
    return (1 - v) * ((1 - u) * a + u * b) + v * ((1 - u) * c + u * d);
  }

  function clamp(v, lo = 0, hi = 1) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function smooth(t) {
    const x = clamp(t);
    return x * x * (3 - 2 * x);
  }

  function px(c, x, y, col) {
    c.fillStyle = col;
    c.fillRect(x | 0, y | 0, 1, 1);
  }

  function rect(c, x, y, w, h, col) {
    if (w <= 0 || h <= 0) return;
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function line(c, x0, y0, x1, y1, col) {
    c.fillStyle = col;
    let ix0 = Math.round(x0), iy0 = Math.round(y0);
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const dx = Math.abs(ix1 - ix0), sx = ix0 < ix1 ? 1 : -1;
    const dy = -Math.abs(iy1 - iy0), sy = iy0 < iy1 ? 1 : -1;
    let err = dx + dy;
    for (let g = 0; g < 600; g++) {
      c.fillRect(ix0, iy0, 1, 1);
      if (ix0 === ix1 && iy0 === iy1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; ix0 += sx; }
      if (e2 <= dx) { err += dx; iy0 += sy; }
    }
  }

  // 柔和像素圆形光晕（实色半透明同心像素圆阶梯，复刻《The Last Door》油灯光晕，绝不用稀疏点阵！）
  function softPixelGlow(c, cx, cy, maxR, rgbStr, peakAlpha = 0.24, steps = 5) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let s = steps; s >= 1; s--) {
      const r = Math.max(1, Math.round((maxR * s) / steps));
      const a = peakAlpha * (1 - (s - 1) / steps) * 0.52;
      c.fillStyle = `rgba(${rgbStr},${a.toFixed(3)})`;
      for (let dy = -r; dy <= r; dy++) {
        const py = iy + dy;
        if (py < 0 || py >= H) continue;
        const hw = Math.floor(Math.sqrt(r * r - dy * dy));
        c.fillRect(ix - hw, py, hw * 2 + 1, 1);
      }
    }
  }

  // 向下倾泻的柔和煤气灯雾光锥（逐行整数像素，无硬点阵）
  function softLampCone(c, cx, topY, height, halfBottom, rgbStr, peakAlpha = 0.16) {
    const ix = Math.round(cx), ty = Math.round(topY);
    for (let dy = 0; dy < height; dy++) {
      const py = ty + dy;
      if (py < 0 || py >= H) continue;
      const t = dy / height;
      const hw = Math.round(2 + t * halfBottom);
      const a = peakAlpha * (1 - t * 0.78);
      c.fillStyle = `rgba(${rgbStr},${a.toFixed(3)})`;
      c.fillRect(ix - hw, py, hw * 2 + 1, 1);
      // 内芯略亮光束
      const inner = Math.max(1, Math.round(hw * 0.52));
      c.fillStyle = `rgba(${rgbStr},${(a * 0.65).toFixed(3)})`;
      c.fillRect(ix - inner, py, inner * 2 + 1, 1);
    }
  }

  // 参考图 2 风格：多阶水平色带天空 + 雕塑感波浪下缘翻涌层云！
  function painterlyCloudSky(c, yTop, yBottom, palette, scrollX = 0, seed = 1) {
    // palette: array of 6 hex colors from top (darkest) to horizon (brightest)
    const span = Math.max(1, yBottom - yTop);
    // 先铺平滑分段水平色带
    for (let y = Math.max(0, Math.floor(yTop)); y < Math.min(H, Math.ceil(yBottom)); y++) {
      const t = clamp((y - yTop) / span);
      const idx = Math.min(palette.length - 1, Math.floor(t * palette.length));
      c.fillStyle = palette[idx];
      c.fillRect(0, y, W, 1);
    }
    // 叠加 5 层翻涌波浪状雕塑云底（直接致敬参考图 2 "They are coming." 的厚重云海！）
    for (let band = 0; band < 5; band++) {
      const bandY = yTop + span * (0.14 + band * 0.175);
      const darkCol = palette[Math.max(0, band)];
      const liteCol = palette[Math.min(palette.length - 1, band + 1)];
      const rimCol  = palette[Math.min(palette.length - 1, band + 2)];
      const speed = 0.25 + band * 0.18;
      for (let x = 0; x < W; x++) {
        const wx = x + scrollX * speed;
        // 交错圆拱波浪构成《The Last Door》标志性笔触云朵
        const w1 = Math.sin(wx * 0.095 + band * 2.1 + seed) * 3.8;
        const w2 = Math.abs(Math.sin(wx * 0.21 - band * 1.4 + seed * 3)) * 2.6;
        const w3 = (vnoise(wx * 0.08, band * 3.7, seed) - 0.5) * 4.2;
        const bottom = Math.round(bandY + w1 + w2 + w3);
        const thick = 4 + Math.round(Math.abs(Math.cos(wx * 0.06 + band)) * 4);
        if (bottom < 0 || bottom - thick >= H) continue;
        // 云体暗腹
        rect(c, x, bottom - thick, 1, thick, darkCol);
        // 云底微亮反光缘
        px(c, x, bottom, liteCol);
        if ((x + band) % 3 !== 0 && band >= 2) px(c, x, bottom + 1, rimCol);
      }
    }
  }

  // 参考图 1 风格：厚重苔藓红砖/老旧石墙肌理（带青苔、赭石、暗褐水平分层砖块）
  function mossyBrickBlock(c, x, y, w, h, seed = 1, mossTop = true) {
    const ix = Math.round(x), iy = Math.round(y);
    const tones = ['#3d2619', '#4c301f', '#5c3b24', '#332016', '#69452a', '#2b1b13'];
    const moss  = ['#2e331b', '#3e4222', '#4c4f28', '#242916'];
    rect(c, ix, iy, w, h, '#221610');
    for (let row = 0; row * 3 < h; row++) {
      const by = iy + row * 3;
      const bh = Math.min(2, iy + h - by);
      const off = (row % 2) * 4;
      const isMossBand = mossTop && row >= 1 && row <= 5;
      for (let bx = -off; bx < w; bx += 8) {
        const sx = Math.max(ix, ix + bx);
        const ex = Math.min(ix + w, ix + bx + 7);
        if (ex <= sx) continue;
        const n = hash(seed * 97 + row * 31 + bx * 13);
        let col;
        if (isMossBand && n > 0.22) {
          col = moss[Math.floor(n * moss.length) % moss.length];
        } else {
          col = tones[Math.floor(n * tones.length) % tones.length];
        }
        rect(c, sx, by, ex - sx, bh, col);
        // 砖块顶缘微高光
        if (n > 0.65 && bh >= 2) {
          rect(c, sx, by, ex - sx, 1, isMossBand ? '#5b5e31' : '#785234');
        }
      }
    }
  }

  // 参考图 2 风格：单栋 3/4 透视维多利亚老宅（带斜坡石板屋顶、侧山墙、烟囱与柔和暖窗）
  function victorianHouse(c, x, baseY, w, h, roofH, cols, litSeed = 1, windowGlow = true) {
    const ix = Math.round(x), iy = Math.round(baseY);
    const { wallL, wallR, roofL, roofR, ridge, chim } = cols;
    const split = Math.round(w * 0.42);
    // 左侧受光/侧山墙 + 右侧正立面
    rect(c, ix, iy - h, split, h, wallL);
    rect(c, ix + split, iy - h, w - split, h, wallR);
    // 左侧三角形山墙与右侧斜坡屋顶
    for (let dy = 0; dy < roofH; dy++) {
      const t = (dy + 1) / roofH;
      const gHalf = Math.max(1, Math.round(t * (split / 2)));
      const gCx = ix + Math.round(split / 2);
      rect(c, gCx - gHalf, iy - h - roofH + dy, gHalf * 2, 1, wallL);
      // 屋脊向右侧延伸的斜坡顶面
      rect(c, gCx + gHalf - 1, iy - h - roofH + dy, Math.max(2, w - split + 2), 1, dy < 2 ? ridge : roofR);
      px(c, gCx - gHalf, iy - h - roofH + dy, roofL);
    }
    // 屋顶小烟囱
    if (hash(litSeed * 19) > 0.3) {
      const cx = ix + split + Math.round((w - split) * 0.55);
      rect(c, cx, iy - h - roofH - 5, 4, 7, chim || roofL);
      rect(c, cx - 1, iy - h - roofH - 6, 6, 1, ridge);
    }
    // 零星温暖小窗（克制柔和，参考图 2 的精巧亮窗点）
    if (w >= 14 && h >= 12) {
      const winCount = Math.max(1, Math.floor((w - split) / 8));
      for (let i = 0; i < winCount; i++) {
        if (hash(litSeed * 43 + i * 17) > 0.62) {
          const wx = ix + split + 3 + i * 7;
          const wy = iy - h + 4 + (i % 2) * 5;
          if (wx + 3 < ix + w && wy + 4 < iy - 2) {
            rect(c, wx, wy, 2, 3, '#f2d99c');
            if (windowGlow) softPixelGlow(c, wx + 1, wy + 1, 5, '235,190,115', 0.24, 3);
          }
        }
      }
    }
  }

  // 参考图 2 风格：5 层大气纵深阿卡姆维多利亚全景屋海（支持暮色暖调或满月冷调！）
  function arkhamPanorama(c, baseY, scrollX, mode = 'dusk', seed = 1, midDraw = null) {
    const isDusk = mode === 'dusk';
    // 5 层由远及近的大气雾化色板
    const layers = isDusk ? [
      { yOff: -34, par: 0.08, col: '#69564e', roof: '#5a4944', lit: false, dense: 5 },
      { yOff: -24, par: 0.16, col: '#4a3d3c', roof: '#3c3234', lit: true,  dense: 16 },
      { yOff: -14, par: 0.28, col: '#312a2d', roof: '#262126', lit: true,  dense: 22 },
      { yOff: -4,  par: 0.44, col: '#1f1d23', roof: '#16151b', lit: true,  dense: 28 },
      { yOff: 12,  par: 0.68, col: '#0d0b10', roof: '#09080c', lit: false, dense: 34 },
    ] : [
      { yOff: -36, par: 0.08, col: '#414c5e', roof: '#354052', lit: false, dense: 5 },
      { yOff: -25, par: 0.16, col: '#2b3445', roof: '#222a38', lit: true,  dense: 16 },
      { yOff: -14, par: 0.28, col: '#1c2330', roof: '#151b26', lit: true,  dense: 22 },
      { yOff: -3,  par: 0.44, col: '#111621', roof: '#0c1019', lit: true,  dense: 28 },
      { yOff: 14,  par: 0.68, col: '#07090f', roof: '#05070c', lit: false, dense: 34 },
    ];

    // Layer 0: 极远方锯齿状地平线城廓（参考图 2 天际线细密尖顶与烟囱！）
    const farY = Math.round(baseY + layers[0].yOff);
    for (let x = 0; x < W; x += 2) {
      const wx = Math.floor((x + scrollX * 0.08) / 2);
      const n = hash(wx * 19 + seed);
      let bh = 4 + Math.floor(n * 8);
      if (hash(wx * 53 + seed) > 0.90) bh += 6; // 远方尖顶教堂/烟囱
      rect(c, x, farY - bh, 2, bh + 30, layers[0].col);
    }

    // Layers 1..3: 3/4 透视维多利亚老宅屋海 + 层间薄雾带！
    for (let li = 1; li <= 3; li++) {
      const L = layers[li];
      const ly = Math.round(baseY + L.yOff);
      // 层间柔和水平雾幕，拉开极致空气透视！
      c.fillStyle = isDusk
        ? `rgba(148,118,96,${(0.16 - li * 0.03).toFixed(2)})`
        : `rgba(88,108,136,${(0.15 - li * 0.03).toFixed(2)})`;
      c.fillRect(0, ly - 16, W, 18);

      const step = L.dense;
      const startI = Math.floor((scrollX * L.par) / step) - 1;
      for (let i = startI; i < startI + Math.ceil(W / step) + 3; i++) {
        const hx = Math.round(i * step - scrollX * L.par);
        const hw = step + 4 + Math.floor(hash(i * 37 + li * 11 + seed) * 10);
        const hh = 12 + Math.floor(hash(i * 23 + li * 7 + seed) * 14);
        const rh = 6 + Math.floor(hash(i * 41 + li * 5 + seed) * 7);
        victorianHouse(c, hx, ly + 22, hw, hh, rh, {
          wallL: L.col,
          wallR: L.roof,
          roofL: L.roof,
          roofR: L.col,
          ridge: isDusk ? '#52443e' : '#323d52',
          chim: L.roof,
        }, i * 17 + li * 101 + seed, L.lit);
      }
      if (li === 2 && typeof midDraw === 'function') midDraw();
    }

    // Layer 4: 前景压暗深黑斜顶屋脊、大烟囱与圆顶钟塔剪影（参考图 2 下缘强烈剪影压框！）
    const nearY = Math.round(baseY + layers[4].yOff);
    const nStep = layers[4].dense;
    const nStart = Math.floor((scrollX * layers[4].par) / nStep) - 1;
    for (let i = nStart; i < nStart + Math.ceil(W / nStep) + 3; i++) {
      const hx = Math.round(i * nStep - scrollX * layers[4].par);
      const hw = nStep + 8;
      const hh = 16 + Math.floor(hash(i * 61 + seed) * 16);
      const rh = 9 + Math.floor(hash(i * 29 + seed) * 8);
      victorianHouse(c, hx, nearY + 28, hw, hh, rh, {
        wallL: layers[4].col,
        wallR: layers[4].roof,
        roofL: layers[4].roof,
        roofR: layers[4].col,
        ridge: isDusk ? '#262022' : '#1b2230',
        chim: layers[4].roof,
      }, i * 83 + seed, false);
    }
  }

  // 柔和古典煤气路灯（实色光晕 + 柔和雾光锥，完全无点阵网格）
  function gasLamp(c, x, groundY, height = 42, lit = true, warmth = 1) {
    const ix = Math.round(x);
    const ty = Math.round(groundY - height);
    rect(c, ix - 2, groundY - 3, 5, 3, '#10131a');
    rect(c, ix - 1, groundY - 7, 3, 4, '#181d26');
    rect(c, ix, ty + 5, 1, height - 12, '#1d2430');
    rect(c, ix - 2, ty + 5, 5, 1, '#2a3342');
    rect(c, ix - 2, ty + 1, 5, 4, '#0f131c');
    rect(c, ix - 1, ty, 3, 1, '#2a3342');
    px(c, ix, ty - 1, '#3a4659');
    if (lit) {
      rect(c, ix - 1, ty + 2, 3, 2, '#f5d284');
      px(c, ix, ty + 2, '#fff7dc');
      softPixelGlow(c, ix, ty + 3, 18, '232,168,82', 0.30 * warmth, 5);
      softPixelGlow(c, ix, ty + 3, 7, '255,232,166', 0.42 * warmth, 3);
      softLampCone(c, ix, ty + 5, height - 3, 22, '224,158,76', 0.16 * warmth);
    }
  }

  // 多阶像素圆月（柔和大气光环 + 月海肌理，无粗糙棋盘点阵）
  function fullMoon(c, cx, cy, r = 24) {
    const ix = Math.round(cx), iy = Math.round(cy);
    softPixelGlow(c, ix, iy, r + 32, '92,116,148', 0.24, 6);
    softPixelGlow(c, ix, iy, r + 14, '166,188,214', 0.28, 4);
    for (let dy = -r; dy <= r; dy++) {
      const py = iy + dy;
      if (py < 0 || py >= H) continue;
      for (let dx = -r; dx <= r; dx++) {
        const d = Math.hypot(dx, dy);
        if (d > r) continue;
        const px0 = ix + dx;
        if (px0 < 0 || px0 >= W) continue;
        const rim = d / r;
        const crater = vnoise((dx + r) * 0.16, (dy + r) * 0.16, 42);
        let col = '#eef3f5';
        if (rim > 0.88) col = '#a2b2c2';
        else if (rim > 0.74 || crater > 0.62) col = '#cfd8e0';
        else if (crater > 0.50) col = '#dde4ea';
        px(c, px0, py, col);
      }
    }
  }

  return {
    W, H, hash, vnoise, clamp, smooth,
    px, rect, line,
    softPixelGlow, softLampCone,
    painterlyCloudSky, mossyBrickBlock, victorianHouse, arkhamPanorama,
    gasLamp, fullMoon,
  };
})();
