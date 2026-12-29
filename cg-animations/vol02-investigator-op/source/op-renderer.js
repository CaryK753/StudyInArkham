// 第二卷 OP · 帧合成器（320×180 像素世界精确 4× 最近邻放大 + 1280×720 羊皮纸档案与满月卷名）
window.createVol2OpRenderer = function createVol2OpRenderer(portraitSheets) {
  const OUT_W = 1280, OUT_H = 720;
  const pixCanvas = document.createElement('canvas');
  pixCanvas.width = window.PixelWorld.W;
  pixCanvas.height = window.PixelWorld.H;
  const pixCtx = pixCanvas.getContext('2d');
  pixCtx.imageSmoothingEnabled = false;

  const mainCanvas = document.createElement('canvas');
  mainCanvas.width = OUT_W;
  mainCanvas.height = OUT_H;
  const mainCtx = mainCanvas.getContext('2d');

  const dossiers = window.createDossiersV2(portraitSheets);

  function renderFrame(frame) {
    // 1. 在 320×180 原生画布绘制《The Last Door》像素世界
    window.PixelWorld.render(pixCtx, frame);

    // 2. 精确 4× 最近邻放大到 1280×720（零模糊、锐利像素块）
    mainCtx.imageSmoothingEnabled = false;
    mainCtx.clearRect(0, 0, OUT_W, OUT_H);
    mainCtx.drawImage(pixCanvas, 0, 0, OUT_W, OUT_H);

    // 3. 极细微复古暗角质感（不影响像素锐度）
    mainCtx.imageSmoothingEnabled = true;

    // 4. 叠放第一卷同款复古羊皮纸演员名单与人物档案
    dossiers.draw(mainCtx, frame);

    // 5. 叠放高空满月卷名「调查员初体验」与首尾淡入淡出
    window.TitleOverlayV2.draw(mainCtx, frame);

    return mainCanvas;
  }

  return { canvas: mainCanvas, renderFrame, totalFrames: 1732, fps: 24 };
};
