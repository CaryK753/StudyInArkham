const {createCanvas,loadImage}=require('@napi-rs/canvas')


module.exports=async function build({c:screen,ramp,alpha}){
 const layer=createCanvas(1280,720),c=layer.getContext("2d")
 const frames=[]
 for(const k of ['recorded-farewell','yith-jenkin-duel','pterosaur-flight','fire-gate','1935-underground','born-1925','cangshan-promise-v2','nakotus-departure','cocoon-return','pnakotus-sunset','prophecy-painting','playful-tide']){
  let img=await loadImage('../../assets/cg/cg-4-'+k+'.webp')
  const v=createCanvas(384,216),ctx=v.getContext('2d')
  ctx.drawImage(img,0,0,384,216)
  frames.push([img,v])
 }
 const pick=(k,w)=>frames[Math.abs(k)%frames.length][w>416?0:1]
 function local(x,y,a,s,fn){
  c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()
 }
 function wall(t){
  const p=ramp(t,198.44,204.77),q=ramp(t,201.56,205.98)
  c.fillStyle='#090f15';c.fillRect(0,0,1280,720)
  const w=1290*Math.exp(-2.18*p),h=w*9/16
  local(640,360-57*p,-.035*p-.16*q,1,()=>{
   const n=Math.ceil(864/w),m=Math.ceil(764/h)
   for(let i=-n;i<=n;i++)for(let j=-m;j<=m;j++){
    let d=Math.hypot(i,j),z=1-.05*q
    let k=d===0?0:1+((i*5+j*3+110)%11)
    let x=i*w*z,y=j*h*z
    local(x,y,q*.012*d,z,()=>{
     const size=1-.036*p
     c.scale(size,size)
     c.drawImage(pick(k,w),-w/2,-h/2,w,h)
     c.strokeStyle='#d2a261aa';c.lineWidth=Math.max(.6,w*.002);c.strokeRect(-w/2,-h/2,w,h)
    })
   }
  })
  const g=c.createRadialGradient(640,317,68,640,317,735-380*q)
  g.addColorStop(0,'#070d1200');g.addColorStop(1,'#020812ec')
  c.fillStyle=g;c.fillRect(0,0,1280,720)
 }
 return t=>{
  const mix=ramp(t,196.21,197.58)*(1-ramp(t,203.83,205.98))
  if(!mix)return
  wall(t)
  alpha(mix,()=>screen.drawImage(layer,0,0))
 }
}
