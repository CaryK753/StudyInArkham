// 天圣几何 v02 · 坐标与原画对应 · wwj
async function motion(c,plates,glow,rand,ease,clamp){
 const bases=await Promise.all([1,2,3].map(async n=>{
   const im=new Image();im.src='base'+n+'.png';await im.decode();return im
 }))
 const {sin,cos,PI}=Math
 const paint=im=>c.drawImage(im,0,0,420,236.25)
 function part(id,path,x=0,y=0,angle=0,px=0,py=0){
   c.save();c.translate(x+px,y+py);c.rotate(angle);c.translate(-px,-py)
   c.clip(new Path2D(path));paint(plates[id]);c.restore()
 }
 const grip='M193 172L193 166L199 148Q192 151 194 134L187 101Q185 95 190 90L219 43Q224 25 239 31L289 39L297 27L305 18L313 0H420V81L369 108L347 105L314 94Q301 111 279 117L266 126Q278 146 263 147Q262 154 245 151Q244 161 230 157L223 159L217 154L206 168Z'
 function chalk(f){
   paint(bases[0])
   const u=ease((f-1)/18),lift=ease((f-19)/10)
   const tip=t=>[184+84*t,165+35*t-8*t*t-7*t*t*t]
   const [x,y]=tip(u)
   glow(184,165,36,.48*ease(f/8))
   c.save();c.lineCap='round'
   for(let j=0;j<3;j++){
     c.beginPath()
     for(let i=0;i<=100;i++)c.lineTo(...tip(u*i/100))
     c.lineWidth=[3,1.3,.55][j];c.strokeStyle=['#ffdb9133','#ffe8b591','#fff6db'][j];c.stroke()
   }
   for(let i=0;i<420;i++){
     if(rand(i)>u)continue
     const [a,b]=tip(rand(i));c.fillStyle='#ffecc18c'
     c.fillRect(a,b+sin(i)*rand(i+8)*3,.4,.32)
   }
   const dx=x-193+lift*20,dy=y-172-lift*27,angle=-.07+.10*u-.09*lift
   c.translate(193+dx,172+dy);c.rotate(angle);c.scale(1.055,1.055);c.translate(-193,-172)
   c.save();c.translate(10+lift*12,18+lift*7);c.scale(1,.95)
   c.shadowBlur=27;c.shadowColor='#080812';c.fillStyle='rgba(6,5,12,'+(.58-lift*.38)+')'
   c.fill(new Path2D(grip));c.restore()
   part(0,grip);c.restore()
   glow(x,y,13+lift*68,.28+.69*ease((f-13)/8))
   for(let i=0;i<66;i++){
     const a=clamp((f-rand(i)*16-3)/10)
     glow(x+a*(rand(i+2)-.35)*42,y-20*a*(1-a)*rand(i+3),.65,.85*sin(PI*a))
   }
 }
 const skull='M224 95L235 64L233 48L240 44L269 0L255 34L285 0L274 26L311 7L291 31L314 38L286 48L263 71L239 104L234 98L246 77L249 64L235 79Z'
 const limb='M301 16Q336 21 378 54L346 96L355 107L343 110L334 122L332 111L322 126L319 111L308 130L307 113L315 103L325 102L354 57L288 40Z'
 function tongue(f,x,y){
   const t=ease((f-61)/20),pull=ease((f-87)/15)
   if(!t)return
   const len=t*(1-.38*pull)
   const point=u=>[x-71*len*u,y+len*(14*sin(u*5+f*.14)-7*u+15*u*u)]
   c.save();c.lineCap='round'
   for(const [w,color,dy] of [[8,'#251d22',1],[7,'#8f7666',0],[5,'#493338',1],[1,'#c7ab8e',-2]]){
     c.strokeStyle=color;c.lineWidth=w*t;c.beginPath()
     for(let j=0;j<=60;j++){const [a,b]=point(j/60);c.lineTo(a,b+dy*t)}
     c.stroke()
   }
   for(let j=1;j<24*len;j++){
     const [a,b]=point(j/(24*len))
     c.strokeStyle='#e2d6be55';c.lineWidth=.6;c.beginPath();c.arc(a,b,3.2,-1.5,1.4);c.stroke()
   }
   const [a,b]=point(1)
   c.beginPath();c.ellipse(a,b,5*t,7*t,.49,0,PI*2)
   c.fillStyle='#1b1719';c.fill();c.strokeStyle='#b49879';c.lineWidth=t*1.2;c.stroke()
   c.fillStyle='#b5e3d980';c.fillRect(a,b+6,.45,((f-60)%16)*1.3*t);c.restore()
 }
 function hound(f){
   paint(bases[1])
   const reach=ease((f-31)/20),lunge=ease((f-41)/29),snap=ease((f-71)/9),back=ease((f-85)/18)
   const dx=70*(1-lunge)-8*snap+20*back,dy=-49*(1-lunge)+4*snap-10*back
   c.save();c.clip(new Path2D('M155 0H380L420 48L391 83L318 139L148 143Z'))
   c.globalAlpha=ease((f-31)/10)
   part(1,limb,36*(1-reach),-55*(1-reach)-7*sin(PI*reach),.18*(reach-1),343,64)
   c.globalAlpha=ease((f-41)/16)
   part(1,'M262 29L310 4L367 21L397 68L358 50L300 43L274 57Z',dx*.38,dy*.5)
   const a=.27*(1-lunge)-.12*snap+.22*back
   part(1,skull,dx,dy,a,244,86)
   tongue(f,244+dx,88+dy)
   c.restore()
   for(let i=0;i<26;i++){
     const u=((f-29)/52+rand(i))%1
     glow(360-152*u+34*sin(i),40+60*u+42*cos(i),13+u*30,.095*sin(PI*u),'195,204,217')
   }
   for(let i=0;i<35;i++){
     const t=(f-47-rand(i)*6)/21;if(t<0||t>1)continue
     c.fillStyle='#9e8c78';c.fillRect(323+rand(i)*19-42*t*rand(i+2),113+126*t*t,1,.85)
   }
 }
 const outline=new Path2D('M64 171L65 125L98 113L98 92L92 89L118 51L161 68L182 54L199 68L246 49L262 68L282 73L304 55L324 62L331 39L345 65L361 87L361 112L389 122L384 143L368 149L368 174L272 182L216 191L128 173Z')
 // 共用不规则断面，支柱先失稳，二楼及残顶随后失去支撑。
 const xs=[49,99,129,161,190,207,249,265,299,320,344,366,395]
 const ys=[32,69,101,116,150,194]
 function vertex(i,j){return [xs[i]+(rand(i*21+j)-.5)*7,ys[j]+(rand(i+j*17)-.5)*8]}
 function edge(i,j,a,b){
   const [x,y]=vertex(i,j),[X,Y]=vertex(a,b)
   const key=19*(a+i)+43*(b+j)
   for(let n=0;n<10;n++){
     const v=n/10,offset=n?(rand(key+(a<i||b<j?10-n:n))-.5)*5:0
     c.lineTo(x+(X-x)*v+(a===i?offset:0),y+(Y-y)*v+(j===b?offset:0))
   }
 }
 function collapse(f){
   paint(bases[2])
   const age=f-110,t=clamp(age/34)
   glow(222,130,148,.65*sin(PI*t))
   for(let j=0;j<5;j++)for(let i=0;i<12;i++){
     const k=i+j*12,x=(xs[i]+xs[i+1])/2,y=(ys[j]+ys[j+1])/2
     const delta=(x-223)/165
     const delay=2+Math.abs(delta)*6+(4-j)*1.45+rand(k)*3
     const u=Math.max(0,age-delay)/24
     const speed=rand(k+5),height=170-y
     const fall=Math.min(height+14,175*u*u-(15+35*speed)*u)
     const tilt=(.5-rand(k+7))*u*1.6
     c.save();c.beginPath();c.rect(0,0,420,188);c.clip()
     c.translate(x+(delta*27+24*(rand(k+2)-.5))*u,y+fall)
     c.rotate(tilt);c.translate(-x,-y);c.clip(outline)
     c.beginPath()
     edge(i,j,i+1,j);edge(i+1,j,i+1,j+1)
     edge(i+1,j+1,i,j+1);edge(i,j+1,i,j)
     c.closePath();c.clip();paint(plates[2])
     c.strokeStyle='rgba(37,27,19,'+ease(u*6)+')';c.lineWidth=2.4;c.stroke()
     c.restore()
   }
   for(let j=0;j<90;j++){
     const u=clamp((age-5-rand(j)*9)/12)
     glow(222+(rand(j+6)-.5)*(193+143*u),158-u*(35+rand(j+3)*54),u*27,.29*sin(PI*u),'189,175,155')
   }
   for(let i=0;i<220;i++){
     const u=(age-2-rand(i)*10)/24
     if(u<=0)continue
     const x=222+(rand(i+7)-.5)*(142+360*u)
     const y=164-(65+rand(i+5)*240)*u+200*u*u
     if(y>187)continue
     c.save();c.translate(x,y);c.rotate(i+u*(i%2?-6:9))
     const w=2+rand(i+8)**4*27,h=1+rand(i+9)*5
     c.drawImage(plates[2],430+rand(i)*800,300+rand(i+1)*320,w*4,h*4,-w/2,-h/2,w,h)
     c.fillStyle='#ffe2bdad';c.fillRect(-w/2,-h/2,w,.34);c.restore()
   }
   glow(220,172,46+120*t,.28+.69*sin(PI*t))
   for(let i=0;i<95;i++){
     const u=clamp((age-2-rand(i)*15)/23)
     const x=220+(rand(i+2)-.5)*(260+135*u)
     const y=177-u*(12+rand(i+1)*108)
     glow(x,y,6+u*52,.25*u,i%3?'181,175,166':'251,222,193')
     glow(x,175+8*cos(i),7+24*u,.24*ease(t*3),'204,189,166')
   }
 }
 return [chalk,hound,collapse]
}
