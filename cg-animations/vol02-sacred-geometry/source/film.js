// 天圣几何 · 24 fps · wwj
async function setup() {
 const plates=await Promise.all([1,2,3,4,5].map(async n=>{
   const im=new Image(); im.src=n+'.png'; await im.decode();return im
 }))
 const canvas=document.createElement('canvas')
 canvas.width=1920;canvas.height=1080
 const c=canvas.getContext('2d'), {sin,cos,PI}=Math
 const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t))
 const rand=i=>Math.abs(sin(i*139.581+79)*43758.54)%1
 function glow(x,y,r,a,color='255,243,210'){
   if(a<=0||r<=0)return
   const g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'rgba('+color+','+clamp(a)+')')
   g.addColorStop(1,'rgba('+color+',0)')
   c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
 }
 function polygon(points){
   c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.closePath()
 }
 function rain(f){
   c.strokeStyle='#c7dcff42';c.lineWidth=.28;c.beginPath()
   for(let i=0;i<630;i++){
     const x=(rand(i)*500+1000-f*2)%500-40,y=(rand(i+8)*300+f*10)%300-30
     c.moveTo(x,y);c.lineTo(x-1.6,y+8)
   }c.stroke()
 }
 function fragments(t,near){
   for(let i=0;i<(near?11:62);i++){
     const u=t-rand(i)*.45;if(u<0)continue
     const x=near?-65+u*740+i*13:220+(rand(i+5)-.5)*(155+u*620)
     const y=near?rand(i+4)*235-100*u+180*u*u:170-u*(70+rand(i+1)*320)+220*u*u
     const s=(near?4:1)*(.35+rand(i+7))*(1+u)
     c.save();c.translate(x,y);c.rotate(i+u*(i%2?7:-5));c.scale(s,s)
     polygon([[-3,-1],[2,-1.3],[3,1],[-2,1.4]])
     c.fillStyle=i%3?'#3a2926':'#65554e';c.fill()
     c.fillStyle='#be9276';c.fillRect(-2,-1,4,.32);c.restore()
   }
 }
 function interior(f){
   const t=clamp((f-63)/42)
   glow(254,85,110,.18+.12*sin(f*.27),'186,212,238')
   glow(155,224,300*t,.95*t)
   for(let i=0;i<185;i++){
     const u=(t+rand(i))%1
     glow(rand(i+6)*420+12*sin(u*6+i),240-u*220,.45+rand(i+3)*1.5,t*sin(PI*u))
   }
   for(let i=0;i<38;i++){
     const u=clamp((t-rand(i)*.74)*1.95)
     if(!u||u===1)continue
     const x=rand(i+40)*430+10*sin(i+u*3),y=255-u*(115+rand(i+1)*185)
     const r=(7+rand(i+5)**3*39)*ease(u*4)*(1+u*.44)
     const g=c.createLinearGradient(x-r,y-r,x+r,y+r)
     ;['#bde6ff','#fffde3','#f1b3dd','#82e8d8','#fff3cb'].forEach((v,j)=>g.addColorStop(j*.25,v))
     c.save();c.globalCompositeOperation='screen';c.globalAlpha=.78*sin(PI*u)**.45
     c.beginPath();c.arc(x,y,r,0,2*PI);c.strokeStyle=g;c.lineWidth=.45+r*.017;c.stroke()
     c.lineWidth=r*.067;c.beginPath();c.arc(x,y,r*.89,3.8,4.55);c.stroke()
     glow(x-r*.4,y-r*.6,r*.47,.65,'198,232,255');c.restore()
   }
   glow(190,165,450,ease((f-92)/13),'255,252,239')
 }
 const actions=await motion(c,plates,glow,rand,ease,clamp)
 const reveal=await gate(c,glow,rand,ease)
 const eyes=new Image();eyes.src="eyes.png";await eyes.decode()
 window.frameAt=frame=>{
   const f=frame<91?frame:frame<177?Math.min(104,91+(frame-91)*.52):frame-72
   const id=f<29?0:f<105?1:f<145?2:f<177?3:4
   const shake=id===2?2.5*Math.exp(-(f-105)/23):id===3?1.8*Math.exp(-(f-145)/14):0
   const scale=[1.09-f*.002,1.01,1.03,1.06-(f-145)*.001,1+.065*(1-ease((f-177)/55))][id]
   c.setTransform(1920/420,0,0,1920/420,0,0)
   c.translate(210+sin(f*13)*shake,118+cos(f*5)*shake);c.scale(scale,scale);c.translate(-210,-118)
   if(id<3)actions[id](f);else c.drawImage(plates[id],0,0,420,236.25)
   if(id===1){
     interior(f)
     const open=ease((frame-79)/3)
     if(open){
       for(const [x,y] of [[109,52],[134.5,50]]){
         c.save();c.beginPath();c.ellipse(x,y,9,5.3*open,-.08,0,Math.PI*2);c.clip()
         c.drawImage(eyes,0,0,420,236.25);c.restore()
         glow(x,y,15+12*ease((frame-82)/13),open*.43,"230,244,255")
       }
     }
   }
   if(frame>=91&&frame<177)reveal(frame)
   if(id===3){fragments((f-145)/31,true);glow(165,125,170,.62*(1-(f-145)/32))}
   if(id>=2)rain(f)
   if(id===4){
     const u=ease((f-177)/19)
     c.fillStyle='rgba(2,10,26,'+(.63*(1-u)+.16*ease((f-205)/34))+')';c.fillRect(0,0,420,237)
     glow(284,96,46+206*u,.24+.5*u-.61*ease((f-198)/36))
     glow(281,98,65+105*u,.42*u-.31*ease((f-200)/32))
   }
   const flash=frame<177?ease((frame-171)/6):1-ease((frame-178)/7)
   c.fillStyle='rgba(255,250,238,'+flash+')';c.fillRect(0,0,420,237)
   return canvas.toDataURL('image/jpeg',.965).split(',')[1]
 }
}
