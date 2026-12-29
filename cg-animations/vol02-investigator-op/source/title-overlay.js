// 第二卷 OP · 满月标题「调查员初体验」与首尾黑场淡入淡出
window.TitleOverlayV2 = (() => {
  const clamp = x => (x < 0 ? 0 : x > 1 ? 1 : x);
  const smooth = x => { const u = clamp(x); return u * u * (3 - 2 * u); };

  function draw(c, frame) {
    // 1. 片头极短黑幕渐显 (F0..22)
    if (frame < 24) {
      const a = 1 - smooth(frame / 22);
      c.fillStyle = `rgba(5, 7, 12, ${a.toFixed(3)})`;
      c.fillRect(0, 0, 1280, 720);
    }

    // 2. S13 高空满月阿卡姆 · 本卷标题「调查员初体验」(F1522..1636，在 F1622 全曲最高峰锁定满帧！)
    if (frame >= 1520 && frame < 1642) {
      const appear = smooth((frame - 1522) / 26);
      const fadeOut = frame >= 1624 ? 1 - smooth((frame - 1624) / 16) : 1;
      const alpha = appear * fadeOut;
      if (alpha > 0.01) {
        c.save();
        c.globalAlpha = alpha;
        // 居中偏下（让上方巨大像素圆月、绕月乌鸦与左侧钟楼奈亚剪影、下方阿卡姆屋海完整呼吸）
        const cx = 640, cy = 428;

        // 极柔和深靛底衬晕，保证文字在云月之间清晰锐利又不突兀
        const bg = c.createRadialGradient(cx, cy - 8, 24, cx, cy - 8, 360);
        bg.addColorStop(0, 'rgba(6, 10, 18, 0.56)');
        bg.addColorStop(1, 'rgba(6, 10, 18, 0)');
        c.fillStyle = bg;
        c.fillRect(cx - 380, cy - 150, 760, 260);

        // 顶部居中章节大编号（去掉 ARKHAM 字样，大编号居中显示）
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '600 22px Georgia, serif';
        c.fillStyle = 'rgba(226, 206, 158, 0.92)';
        c.fillText('V O L .   I I', cx, cy - 66);

        // 水平细金线（随进度由中心向两侧展开）
        const lineW = 240 * smooth((frame - 1526) / 28);
        c.strokeStyle = 'rgba(216, 184, 118, 0.72)';
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(cx - lineW, cy - 42);
        c.lineTo(cx + lineW, cy - 42);
        c.stroke();

        // 主标题：调 查 员 初 体 验（沉稳复古宋体，微微金白描边与月光投影，绝不漂移）
        const peakPulse = frame >= 1618 && frame <= 1628
          ? Math.sin(((frame - 1618) / 10) * Math.PI) * 0.25
          : 0;
        c.save();
        c.shadowColor = `rgba(210, 228, 245, ${(0.34 + peakPulse).toFixed(3)})`;
        c.shadowBlur = 18 + peakPulse * 24;
        c.font = 'bold 74px "Songti SC", "STSong", serif';
        c.fillStyle = '#f2e8cf';
        c.fillText('调 查 员 初 体 验', cx, cy + 16);
        c.restore();

        // 底部细线与极简英文副标
        c.strokeStyle = 'rgba(216, 184, 118, 0.55)';
        c.lineWidth = 1.1;
        c.beginPath();
        c.moveTo(cx - lineW * 0.78, cy + 68);
        c.lineTo(cx + lineW * 0.78, cy + 68);
        c.stroke();

        c.font = 'italic 17px Georgia, serif';
        c.fillStyle = 'rgba(208, 220, 232, 0.84)';
        c.fillText('First Case as an Investigator', cx, cy + 92);

        c.restore();
      }
    }

    // 3. 片尾踏入辛普森公寓后平滑收黑 (F1710..1732)
    if (frame >= 1710) {
      const a = smooth((frame - 1710) / 20);
      c.fillStyle = `rgba(5, 7, 12, ${a.toFixed(3)})`;
      c.fillRect(0, 0, 1280, 720);
    }
  }

  return { draw };
})();
