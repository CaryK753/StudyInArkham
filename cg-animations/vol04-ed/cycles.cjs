const {createCanvas,loadImage}=require('@napi-rs/canvas')


module.exports=async function build({c:screen,ramp,alpha}){
 const layer=createCanvas(1280,720),c=layer.getContext("2d")
 const frames=[]
 // Spiral outward from the recording, moving back through the volumes.
 const reels=[
  'cg-4-born-1925 cg-4-field-study cg-4-yith-jenkin-duel cg-4-dexter-bargain cg-4-cangshan-promise-v2 cg-4-pterosaur-flight cg-4-cocoon-return cg-4-playful-tide cg-4-fire-gate cg-4-1935-underground cg-4-polyp-ambush cg-4-nakotus-departure',
  'cg-3-jean-care cg-3-gallery-anomaly cg-3-lang-tergos cg-3-nkai-rift cg-3-nyarlathotep cg-3-tsath-vista jean-unmask',
  'cg-2-corridor-relief cg-2-entanglement-offer carter-geometry chalk-light hound-angle geometry-note yog-all-in-one chandelier winter-promise empty-deck',
  'cg-1-grace-ruffles-hair cg-1-star-seed-entry cg-1-plane-breakup cg-1-stewart-office-charge cg-1-stewart-office-ward cg-1-stewart-office-melt arrival sky-window ocean-tentacle dorm-night night-library slate-test forest-practice study-table mineral-test pickman charlie-confession-profile grace-truth-profile joshua-warning-profile'
 ]
 const keys=['cg-4-recorded-farewell',...reels.flatMap(row=>row.split(' '))]
 for(const k of keys){
  const img=await loadImage('../../assets/cg/'+k+'.webp')
  const v=createCanvas(384,216),ctx=v.getContext('2d')
  ctx.drawImage(img,0,0,384,216)
  frames.push([frames.length?null:img,v])
 }
 const cells=[[0,0]]
 for(let r=1;r<=3;r++)for(let j=-r;j<r;j++){
  cells.push([j,-r],[r,j],[-j,r],[-r,-j])
 }
 function local(x,y,a,s,fn){
  c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()
 }
 function wall(t){
  const p=ramp(t,198.44,203.83),q=ramp(t,201.56,205.98)
  c.fillStyle='#090f15';c.fillRect(0,0,1280,720)
  const w=1280*Math.exp(-Math.log(7)*p),h=w*9/16
  local(640,360,0,1,()=>{
   cells.forEach(([i,j],k)=>{
    const d=Math.max(Math.abs(i),Math.abs(j))
    if(Math.abs(i*w)>640+w/2||Math.abs(j*h)>360+h/2)return
    const id=k
    const image=frames[id][0]||frames[id][1]
    local(i*w,j*h,0,1-.026*p,()=>{
     c.drawImage(image,-w/2,-h/2,w,h)
     c.fillStyle='rgba(6,14,21,'+(d*.063*p)+')'
     c.fillRect(-w/2,-h/2,w,h)
     c.strokeStyle='#d2a26188';c.lineWidth=.85*p+.01
     c.strokeRect(-w/2,-h/2,w,h)
    })
   })
  })
  const g=c.createRadialGradient(640,317,68,640,317,822-184*q)
  g.addColorStop(0,'#070d1200');g.addColorStop(1,'#020812ec')
  c.fillStyle=g;c.fillRect(0,0,1280,720)
 }
 return t=>{
  const mix=ramp(t,196.21,197.58)*(1-ramp(t,204.77,206.61))
  if(!mix)return
  wall(t)
  alpha(mix,()=>screen.drawImage(layer,0,0))
 }
}
