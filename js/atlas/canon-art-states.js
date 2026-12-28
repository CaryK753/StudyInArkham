// 共享夕阳之城沙盘的原著清泉与后续血镜状态，不混用剧情阶段。
export function syncCanonSunset(root,stop) {
  const water=root.getObjectByName('sunset-fountain-water');
  if(!water) return;
  const mat=water.material;
  water.userData.originalWater ||= {color:mat.color.getHex(),emissive:mat.emissive.getHex(),intensity:mat.emissiveIntensity};
  const original=water.userData.originalWater;
  mat.color.setHex(stop.canonSunset?0x729eab:original.color);
  mat.emissive.setHex(stop.canonSunset?0x142a36:original.emissive);
  mat.emissiveIntensity=stop.canonSunset ? .15 : original.intensity;
}
