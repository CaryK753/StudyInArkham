// Keep the horizon fixed. Each sequence bridges a cut in the paper theatre.
const {loadImage,createCanvas}=require('@napi-rs/canvas')
module.exports=async function build({c,ramp,alpha}){
 const sequences=[
  [26.25,35.65,[
   [26.25,'exchange-awake',.48,.37,1.14,1.02],
   [30.74,'cg-4-field-study',.53,.39,1.02,1.1]]],
  [40.35,50.51,[[40.35,'ruby-contact',.48,.46,1.03,1.18]]],
  [55.1,62.36,[[55.41,'cg-4-pterosaur-flight',.53,.41,1.14,1.01]]],
  [66.85,80.79,[
   [66.85,'cg-4-nakotus-departure',.53,.46,1.01,1.12],
   [74.31,'cg-4-polyp-ambush',.62,.45,1.03,1.13]]],
  [95.46,103.61,[[95.46,'cg-4-dexter-bargain',.34,.48,1.04,1.21]]],
  [134.81,148.5,[[134.81,'cg-4-playful-tide',.57,.47,1.15,1.01]]],
  [169.95,183.86,[
   [169.95,'cg-4-1935-underground',.43,.5,1.03,1.13],
   [176.19,'cg-4-cocoon-return',.61,.39,1.03,1.16]]]
 ]
 const layer=createCanvas(1280,720),ctx=layer.getContext('2d')
 const shade=ctx.createRadialGradient(640,320,215,640,320,762)
 shade.addColorStop(0,'#07101b00');shade.addColorStop(1,'#040c18a3')
 for(const [,,shots] of sequences)for(const shot of shots)
  shot[1]=await loadImage('../../assets/cg/'+shot[1]+'.webp')
 return t=>{
  for(const [start,end,shots] of sequences){
   if(t<start||t>=end)continue
   shots.forEach(([at,img,x,y,z0,z1],i)=>{
    if(t<at)return
    const u=ramp(t,at,i+1<shots.length?shots[i+1][0]+1.8:end)
    const s=Math.max(1280/img.width,720/img.height)*(z0+(z1-z0)*u)
    const w=img.width*s,h=img.height*s
    ctx.globalAlpha=i?ramp(t,at,at+1.8):1
    ctx.drawImage(img,(1280-w)*x,(720-h)*y,w,h)
   })
   ctx.globalAlpha=1
   ctx.fillStyle=shade;ctx.fillRect(0,0,1280,720)
   alpha(ramp(t,start,start+1.68)*(1-ramp(t,end-1.68,end)),()=>c.drawImage(layer,0,0))
  }
 }
}
