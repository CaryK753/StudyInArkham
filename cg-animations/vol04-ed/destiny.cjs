const {createCanvas,loadImage}=require('@napi-rs/canvas')
const {once}=require('node:events'),fs=require('node:fs')
const verse=require('./verse.cjs')
const {sin,cos,PI}=Math,T=2*PI
const canvas=createCanvas(1280,720),c=canvas.getContext('2d')
function ramp(x,a,b){let u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u)}
const span=(t,a,b,d=.54)=>ramp(t,a,a+d)*(1-ramp(t,b-d,b))
function alpha(v,fn){if(v<=0)return;c.save();c.globalAlpha*=v;fn();c.restore()}
function flare(x,y,size){
 const g=c.createRadialGradient(x,y,0,x,y,size)
 g.addColorStop(0,'#fffada');g.addColorStop(.12,'#ffc450ac');g.addColorStop(1,'#da821900')
 c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)
}
function gold(points){
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y)
 for(const [w,col] of [[6,'#a24d0d44'],[2.4,'#e5a331'],[.93,'#fffac0']]){
 c.lineWidth=w;c.strokeStyle=col;c.stroke()}
}
function stars(t,amount){
 const g=c.createRadialGradient(610,283,15,640,350,770)
 g.addColorStop(0,'#325059');g.addColorStop(.57,'#142433');g.addColorStop(1,'#04080f')
 alpha(amount,()=>{c.fillStyle=g;c.fillRect(0,0,1280,720)})
 for(let i=0;i<345;i++){
 let x=(i*457+t*(2+i%4))%1280,y=(i*137+56*sin(i*8)+720)%720
 alpha(.53+.37*cos(t*1.6+i),()=>{
 c.fillStyle='#ffdea2';c.beginPath();c.arc(x,y,.37+1.09*(i%9)/9,0,T);c.fill()
 if(!(i%27))flare(x,y,9)})}
}
function ribbon(t,a,b,slope=1){
 const u=(t-a)/(b-a),f=ramp(u,0,.24),q=ramp(u,.73,1)
 let pts=[]
 for(let i=0;i<=200;i++){
  const p=q+(f-q)*i/200,x=-30+1340*p
  pts.push([x,401+slope*(153*sin(p*5.7+t*.62)+49*sin(p*9-t*.32))])
 }
 gold(pts)
 let j=Math.floor(200*u);if(pts[j])flare(...pts[j],22)
}
function destiny(t){
 for(const [a,b,d] of [[130.9,138.6,-1],[145.6,151,1],[212.4,222,1]]){
 alpha(.51*span(t,a,b,1.2),()=>ribbon(t,a,b,d))}
}
let cycles,ward,recall
function room(t){
 const pull=ramp(t,111.56,117.92),z=2.06-1.04*pull
 const w=1280*z,h=w*ward.height/ward.width
 // Project the centre of the painted fruit onto the centre of the rotating apple.
 const x=(640-w*277/480)*(1-pull)+(1280-w)*.5*pull
 const y=(320-h*121/269)*(1-pull)+(720-h)*.5*pull
 c.drawImage(ward,x,y,w,h)
 const vignette=c.createRadialGradient(660,320,155,660,320,715)
 vignette.addColorStop(0,'#1b243000');vignette.addColorStop(1,'#0c0e18ad')
 c.fillStyle=vignette;c.fillRect(0,0,1280,720)
 // The rotor is now outside the hospital. Its shadow moves across the daylight.
 alpha(.115*ramp(t,114.74,116.55),()=>{
  c.translate(504,120);c.rotate(.43*(t-114))
  c.filter='blur(16px)';c.fillStyle='#192e36'
  for(let i=0;i<4;i++){c.rotate(PI/2);c.fillRect(0,0,670,61)}
 })
}
// Foreground matte in the locked 1280 × 720 shot. Reveal Jensen's fingers
// in front of the sphere before blending into the painted fruit.
function grasp(fade){
 alpha(fade,()=>{
  c.beginPath()
  c.moveTo(427,443);c.lineTo(486,260);c.lineTo(554,238)
  c.bezierCurveTo(613,215,637,249,543,278)
  c.lineTo(536,301);c.bezierCurveTo(591,290,672,307,668,326)
  c.bezierCurveTo(667,349,611,328,567,345)
  c.lineTo(516,392);c.lineTo(577,363)
  c.bezierCurveTo(626,371,686,390,681,410)
  c.bezierCurveTo(672,427,608,400,580,403)
  c.lineTo(528,427);c.lineTo(594,419)
  c.bezierCurveTo(622,430,700,432,666,457)
  c.lineTo(479,466);c.closePath();c.clip()
  room(111.16)
 })
}
async function compose(f){
 let t=f/24
 c.clearRect(0,0,1280,720)
 recall(t)
 const first=span(t,48.74,56.779,.88)
 const second=span(t,103.14,111.56,1.31)
 const reveal=ramp(t,108.49,111.14)
 const sky=first||ramp(t,101.8,104.5)*(1-ramp(t,111.14,111.56))
 alpha(sky,()=>stars(t,1))
 alpha(reveal*(1-ramp(t,119.74,121.75)),()=>room(t))
 if(first||second){
  const img=await loadImage('/tmp/ed-symbols/'+f+'.png')
  alpha(first||second,()=>{
   if(second){
    const focus=ramp(t,108.49,110.7)
    c.translate(640,320);c.rotate(.218*focus);c.translate(-640,-320)
    c.filter='saturate('+(1-.46*focus)+')'
   }
   c.drawImage(img,0,0)
  })
  if(second)grasp(ramp(t,109.37,110.7)*(1-ramp(t,111.14,111.56)))
 }
 destiny(t)
 cycles(t)
 verse(c,t)
}
;(async()=>{
 recall=await require("./recollections.cjs")({c,ramp,alpha})
 ward=await loadImage('../../assets/cg/exchange-jensen.webp')
 cycles=await require('./cycles.cjs')({c,ramp,span,alpha,flare,gold,stars})
 const tests=process.argv.slice(2).map(v=>Math.round(Number(v)*24))
 if(tests.length){
 for(const f of tests){
 await compose(f);let v=createCanvas(1280,720),ctx=v.getContext('2d')
 const start=Math.floor([211.65,197.69,182.07,160.8,146.76,129.01,114.92,97.23,79.03,60.58,42.1,28.04,12.226,0].find(n=>f>=Math.round(n*24)))
 const reel=({12:'begin.mp4',182:'return.mp4'})[start]||'/tmp/ed'+start+'.mp4'
 const at=({12:12.226,28:28.04,42:42.1,60:60.58,79:79.03,97:97.23,114:114.92,129:129.01,146:146.76,160:160.8,182:182.07,197:197.69,211:211.65})[start]||0
 const data=require('child_process').execFileSync('ffmpeg',['-v','error','-ss',String((f-Math.round(at*24))/24),'-i',reel,'-frames:v','1','-f','image2pipe','-vcodec','png','-'],{maxBuffer:6e6})
 ctx.drawImage(await loadImage(data),0,0);ctx.drawImage(canvas,0,0)
 fs.writeFileSync('/tmp/verse'+f+'.jpg',v.toBuffer('image/jpeg',96))}
 }else for(let f=0;f<5655;f++){
 await compose(f)
 if(!process.stdout.write(c.getImageData(0,0,1280,720).data))await once(process.stdout,'drain')
 }
})()
