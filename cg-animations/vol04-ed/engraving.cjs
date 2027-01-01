const {createCanvas,loadImage}=require('@napi-rs/canvas')
const {spawn}=require('node:child_process'),{once}=require('node:events')
const canvas=createCanvas(1280,720),c=canvas.getContext('2d')
const {sin,cos,PI}=Math,T=2*PI
const clip=x=>Math.min(1,Math.max(0,x)),ease=x=>clip(x)**2*(3-2*clip(x))
const ramp=(t,a,b)=>ease((t-a)/(b-a)),gold='#edc382',ink='#101d22'
const images={}
function path(pts,col,width=1){
 c.beginPath();for(let [x,y] of pts)c.lineTo(x,y)
 c.strokeStyle=col;c.lineWidth=width;c.stroke()
}
function alpha(a,fn){if(a<=0)return;c.save();c.globalAlpha*=clip(a);fn();c.restore()}
function fill(col){c.fillStyle=col;c.fillRect(0,0,1280,720)}
function art(key,z=1,px=.5,py=.5){
 const v=images[key],w=Math.max(1280,720*v.width/v.height)*z,h=w*v.height/v.width
 c.drawImage(v,(1280-w)*px,(720-h)*py,w,h)
}
function ring(x,y,r,col,w=1,p=1,start=-PI/2){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,start,start+T*p);c.stroke()
}
function glow(x,y,r,a){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ffecbb');g.addColorStop(.21,'#e6a55266');g.addColorStop(1,'#da821900')
 alpha(a,()=>{c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)})
}
function words(x,y,label,size,space,a){
 alpha(a,()=>{c.font=size+'px Georgia';c.fillStyle='#ffe2a5';c.textAlign='center';c.letterSpacing=space+'px';c.fillText(label,x,y)})
}
function dial(x,y,r,a,N,gap=0){
 c.save();c.translate(x,y);c.rotate(a)
 for(let k of [0,5,28])ring(0,0,r-k,gold,k===5?2:1,1-gap,0)
 for(let j=0;j<N*(1-gap);j++){
 let h=j%5?8:23
 c.fillStyle=j%5?'#dcba7e':'#ffe6b4'
 c.fillRect(r-h-5,0,h,j%5?1:2.4);c.rotate(T/N)}
 c.restore()
}
function lens(key,r,z,x=640,y=360,px=.5,py=.5){
 c.save();c.beginPath();c.arc(x,y,r,0,T);c.clip();art(key,z,px,py);c.restore()
}
function dust(t){
 for(let i=0;i<121;i++){
 let q=(i*.33317+t*.047)%1
 alpha(.6*sin(PI*q)**2,()=>{c.fillStyle=gold;c.beginPath();c.arc((i*73+19*t)%1280,720*q+22*sin(t+i),.47+i%4*.38,0,T);c.fill()})}
}
function breeze(t,p){
 for(let i=0;i<31;i++){
 let coords=[]
 for(let j=0;j<=100;j++){
 let q=j/100,a=q*4+t*1.9+i*.14
 coords.push([1280*q,430-156*q+sin(a)*(34+p*124)+i*3.4+22*sin(14*q+t)])}
 path(coords,i%5?'#ebd3a233':'#ffeac880',i%5?.7:1.55)
 }
}
function opening(t,u){
 let a=ramp(t,.7,6),b=ramp(t,7.1,12.23)
 art('farewell',1+.18*a,.43,.48);alpha(.93*a,()=>fill(ink))
 let pts=[]
 for(let i=0;i<=240;i++){
 let q=i/240,h=T*q-PI/2
 pts.push([(1-b)*(q*1380-50)+b*(640+288*cos(h)),(1-b)*(344+sin(q*22+t*2)*9)+b*(360+288*sin(h))])}
 path(pts,gold,1.65)
 const f=ramp(t,2.1,4.52)*(1-ramp(t,7,8.35))
 words(640,288,'The Windmills Of Your Mind',48,2,f)
 words(640,417,'MEL TORMÉ',24,8,f)
 alpha(b,()=>dial(640,360,320,t*.24,120,1/12))
 lens('farewell',Math.max(0,283*b),1.23,.5*1280,360,.4,.5)
 glow(...pts[Math.floor(239*u)],116,1)
}
function jewel(t,u){
 const a=ramp(t,42.1,49.25),b=ramp(t,52.4,57),k=ramp(t,57,60.58)
 art('flight',1.18,.25+.54*u,.46);alpha(.44+.49*a,()=>fill(ink))
 let r=286+583*k
 lens('ruby',r,1.04+.56*b+3.1*k,640,360,.5,.36+.57*k)
 dial(640,360,r+38,.20944*a+u,30)
 dial(640,360,r+78,-T*a+u,180)
 for(let j=0;j<2;j++){let h=PI*j+u;glow(640+cos(h)*(r+14),360+sin(h)*(r+14),106,.71)}
 alpha(.89*k,()=>fill('#340d18'))
}
function dual(t,u){
 let a=ramp(t,82.42,86.2),b=ramp(t,90.34,97.23)
 art('fire',1.05+.28*u,.27,.39)
 c.save();let x=1360-1660*a
 c.beginPath();c.moveTo(x,0);c.lineTo(x-180,720);c.lineTo(1500,720);c.lineTo(1500,0);c.clip()
 art('duel',1.03+.23*u,.65,.31);c.restore()
 path([[x,0],[x-180,720]],gold,4)
 alpha(ramp(t,86.2,87.18),()=>art('polyp',1.1+.65*b,.61,.41))
 alpha(ramp(t,86.2,89),()=>breeze(t,b))
 if(t>90.34){
 let r=845*(1-b)+8
 c.beginPath();c.rect(0,0,1280,720);c.arc(640,360,r,0,T,true);c.fillStyle=ink;c.fill('evenodd')
 dial(640,360,r+30,t*.66,90)
 alpha(ramp(t,94,96),()=>fill('#05090b'))}
}
function rebirth(t,u){
 let a=ramp(t,119.7,121.34),b=ramp(t,123,128)
 art('save',1.45-.4*u,.38,.48)
 alpha(1-a,()=>breeze(t,.78-u))
 alpha(a,()=>art('birth',1+.39*b,.68,.59))
 for(let i=0;i<5;i++){
 let q=((t-114.92)*.36+i*.2)%1
 alpha(a*(1-q),()=>{c.translate(745,557);c.scale(1,.22);ring(0,0,520*q,'#ffeabd',3)})}
 alpha(.59*b,()=>fill(ink))
 words(640,396,'1925',86,14,ramp(t,125.19,126)*(1-ramp(t,128,129)))
}
function memory(t,u){
 art('promise',1+.25*u,.51,.4)
 const p=ramp(t,149.78,154.1)
 alpha(.9*p,()=>fill(ink))
 for(let i=0;i<3;i++){
 let f=ramp(t,150+i*1.57,152.4+i*1.57)
 if(!f)continue
 let x=233+i*407,y=356+32*sin(t*.71+i),r=179*f
 path([[x,0],[x,y-r]],gold)
 const pic=images[['promise','farewell','birth'][i]],width=pic.height*[.58,.65,.56][i]
 const cx=pic.width*[.373,.779,.68][i],cy=pic.height*[.42,.352,.56][i]
 c.save();c.beginPath();c.arc(x,y,r,0,T);c.clip()
 c.drawImage(pic,cx-width/2,cy-width/2,width,width,x-r,y-r,2*r,2*r);c.restore()
 ring(x,y,r+5,gold,2);ring(x,y,r+11,gold)
 }
 alpha(ramp(t,158,160.8),()=>fill(ink))
}
function sky(t,u){
 const a=ramp(t,211.65,218.8),b=ramp(t,217,230.45),d=ramp(t,230.6,233.58)
 art('wake',1.33-.3*a,.73,.48)
 alpha(a,()=>art('sky',1.08+.28*b,.44,.47))
 const r=810-568*b
 c.beginPath();c.rect(0,0,1280,720);c.arc(640,360,r,0,T,true);c.fillStyle=ink;c.fill('evenodd')
 dial(640,360,r+39,4.7*b,96,1/12)
 ring(640,360,r+56,gold,1,11/12,4.7*b)
 const q=ramp(t,225.4,231.7)
 alpha(b,()=>{c.translate(632+237*q+47*sin(8*q),580-650*q)
 c.rotate(q*9);c.fillStyle=gold;c.beginPath();c.moveTo(0,-29);c.quadraticCurveTo(25,1,0,28);c.quadraticCurveTo(-22,4,0,-29);c.fill()
 path([[0,-22],[0,35]],'#896230')})
 alpha(d,()=>fill('#000'))
}
const shots=[[0,12.226,opening],[42.1,60.58,jewel],[79.03,97.23,dual],[114.92,129.01,rebirth],[146.76,160.8,memory],[211.65,235.6361,sky]]
;(async()=>{
 for(let [k,n] of Object.entries({farewell:'cg-4-recorded-farewell',flight:'cg-4-pterosaur-flight',ruby:'ruby-contact', polyp:'cg-4-polyp-ambush',duel:'cg-4-yith-jenkin-duel',fire:'cg-4-fire-gate',save:'cg-4-1935-underground',birth:'cg-4-born-1925',promise:'cg-4-cangshan-promise-v2',wake:'cg-4-cocoon-return',sky:'june-sky'}))images[k]=await loadImage('../../assets/cg/'+n+'.webp')
 for(let [a,z,fn] of shots){
 if(process.argv.length>2&&!process.argv.slice(2).includes(String(Math.floor(a))))continue
 let proc=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1280x720','-r','24','-i','-','-c:v','libx264','-preset','veryfast','-crf','15','-pix_fmt','yuv420p','/tmp/ed'+Math.floor(a)+'.mp4'],{stdio:['pipe','inherit','inherit']})
 let done=once(proc,'close')
 for(let i=Math.round(a*24);i<Math.round(z*24);i++){
 let t=Math.max(a,i/24)
 c.save();fill(ink);fn(t,(t-a)/(z-a));if(t<230)dust(t)
 let g=c.createRadialGradient(640,360,251,640,360,752);g.addColorStop(0,'#03070c00');g.addColorStop(1,'#06070bcc');fill(g)
 c.restore()
 if(!proc.stdin.write(c.getImageData(0,0,1280,720).data))await once(proc.stdin,'drain')
 }
 proc.stdin.end();if((await done)[0])throw Error(a)
 }
})()
