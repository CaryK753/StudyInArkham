// 第一卷 · 飘落的卷宗 · wwj
function dossiers(c,A,random,ease) {
 const W=900,H=552,{PI,sin,cos}=Math
 const records=[
  ['安布罗斯·德克斯特','Ambrose Dexter'],
  ['威廉·戴尔','William Dyer'],
  ['波尔波·史都华','Polpo Stewart'],
  ['瑟蕾娜·卡特','Serena Carter'],
  ['查理·皮克曼','Charlie Pickman'],
  ['格蕾·匹斯里','Grace Peaslee'],
  ['约书亚·沃特雷','Joshua Whateley'],
  ['邵杨','邵杨'],['演员名单','CAST']
 ]
 function layer(){
   const a=document.createElement('canvas');a.width=W;a.height=H
   return a.getContext('2d',{willReadFrequently:true})
 }
 const sheet=layer(),plate=layer(),wet=layer()
 const base=sheet.createImageData(W,H),noise=new Float32Array(W*H)
 function grain(x,y){
   const a=Math.floor(x),b=Math.floor(y),p=a+b*1024+777
   const u=ease(x-a),v=ease(y-b)
   return (1-v)*((1-u)*random(p)+u*random(p+1))+v*((1-u)*random(p+1024)+u*random(p+1025))
 }
 for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++){
   const a=grain(x/70,y/70),b=grain(x/20+a*4,y/23+a*6),d=random(k+91)
   const fiber=grain(x/5+b*5,y/6+a*6)
   const edge=Math.min(x,W-1-x,y,H-1-y)
   const v=224+22*(d-.5)+15*(a-.5)+10*(b-.5)+9*(fiber-.5)-43*Math.exp(-edge/22)
   base.data.set([v+5,v-12,v-43,edge<d*2+b*3?0:255],4*k)
   noise[k]=.26*(a-.5)+.19*(b-.5)+.10*(fiber-.5)+.055*(d-.5)
 }
 function compose(i){
   const [cn,en]=records[i]
   const q=plate
   q.fillStyle='#fff';q.fillRect(0,0,W,H)
   q.strokeStyle='#756f64';q.lineWidth=1.5;q.strokeRect(27,25,846,501)
   q.beginPath();q.moveTo(27,78);q.lineTo(873,78);q.stroke()
   q.fillStyle='#312b24';q.font='bold 18px Georgia';q.fillText('M I S K A T O N I C    /    A R C H I V E S',51,60)
   if(i===8){
     q.textAlign='center';q.font='bold 92px "Songti SC"';q.fillText('演 员 名 单',450,290)
     q.font='24px Georgia';q.fillText('D R A M A T I S    P E R S O N A E',450,365)
     q.textAlign='left';q.font='18px Georgia';q.fillText('VOL. I     /     ARKHAM',636,60)
   }else{
   q.font='18px Courier';q.fillText('VOL. I     No. 00'+(i+1),630,60)
   q.drawImage(A[9+(i>>2)],(i%2)*627,((i>>1)%2)*627,627,627,39,86,430,430)
   q.fillStyle='#161516';q.font='bold 36px "Songti SC",serif';q.fillText(cn,486,205,357)
   q.fillStyle='#50483d';q.font='15px Georgia';q.fillText(i===7?'S H A O   Y A N G':en.toUpperCase().split('').join(' '),488,237,345)
   q.strokeStyle='#928877';q.lineWidth=1
   for(const y of [262,430]){q.beginPath();q.moveTo(486,y);q.lineTo(841,y);q.stroke()}
   q.font='14px Georgia';q.fillText('S I G N A T U R E',486,458)
   }
   const pix=q.getImageData(0,0,W,H).data
   const pigment=new Uint8Array(W*H),time=new Float32Array(W*H)
   for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++){
     pigment[k]=255-pix[4*k]

     const r=Math.min(Math.hypot(x-232,y-215)/490,.21+Math.hypot(x-648,y-286)/470,.34+Math.hypot(x-480,y-80)/610)
     time[k]=r*.73+noise[k]+.09
   }
   return {pigment,time}
 }
 const pages=records.map((_,i)=>compose(i))
 const pens=Array.from({length:8},(_,i)=>autograph(i))
 const output=wet.createImageData(W,H)
 function reveal(i,age){
   const {pigment,time}=pages[i]
   const u=(age-6)/21,erase=i===7?ease((age-39)/10):0
   for(let k=0;k<time.length;k++){
     const x=k%W,y=k/W|0
     const f=u-time[k],ink=ease(f*8)
     const fade=erase&&x>470&&y>80&&y<489?ease((erase-(x-470)/465)*9):0
     const front=Math.max(0,1-Math.abs(f+.016)*7)
     const water=front
     const density=(ink*pigment[k]*.00364+water*water*(.39+noise[k]*1.3))*(1-fade)
     const a=4*k
     for(let j=0;j<3;j++)output.data[a+j]=base.data[a+j]*(1-density)+9*density
     output.data[a+3]=base.data[a+3]
   }
   wet.putImageData(output,0,0)
   if(i<8){
     wet.save();wet.beginPath();wet.rect(460+erase*410,260,430,168);wet.clip()
     pens[i](wet,ease((age-17)/(i===7?19:23)))
     wet.restore()
   }
 }
 // 镜头向下加速，较轻的纸张相对镜头上浮。
 function objects(f,near){
   for(let j=0;j<12;j++){
     const n=(j*5+3)%8,prop=A[11+n]
     const right=random(j+98)>.5
     if(near!==(!right&&j%3!==1))continue
     const t=(f-53-j*36-random(j+311)*23)/(33+random(j+11)*31)
     if(t<0||t>1)continue
     const x=near?(right?1182:116)+67*sin(t*5+j):right?1204+43*sin(j+5*t):180+930*random(j+20)+190*t
     const y=935-1160*t+53*sin(PI*2*t+j)
     const size=(near?184:right?172:126)*(1.2-.42*t)*(.83+.38*random(j+39))
     const z=size/Math.max(prop.width,prop.height)
     c.save();c.translate(x,y);c.rotate(j+t*(random(j+200)-.5)*9)
     c.scale(z,z*(.19+.81*Math.abs(cos(j+4*t))))
     c.drawImage(prop,-prop.width/2,-prop.height/2);c.restore()
   }
 }
 const starts=[63,116,173,225,279,336,386,441,18]
 return f=>{
   objects(f,false)
   for(let i=0;i<9;i++){
     const age=f-starts[i]
     const stay=i===8?40:i===7?50:starts[i+1]-starts[i]-5
     if(age<0||age>=stay+18)continue
     const inAir=1-ease(age/(14+5*random(i+47))),out=ease((age-stay)/18)
     const t=age/65,phase=t*PI*(1.1+random(i+61))+i*2.7
     const drift=[1,-1,.3,-.74,.65,-.25,1,-1,.2][i]
     const x=760+53*sin(phase)+drift*inAir*418+out*460*cos(i*4)
     const y=359+inAir*749-out*837+29*cos(phase*1.24)-64*(t-.5)
     reveal(i,age)
     c.save();c.translate(x,y)
     c.rotate(.087*sin(phase)+.61*drift*inAir+.72*sin(i+4)*out)
     const z=(i===8?.77:.95)+.045*cos(phase)-(.19+.22*random(i+8))*inAir+.12*out
     c.scale(z,z*(1-.56*inAir-.38*out+.04*sin(phase*2)))
     c.translate(-W/2,-H/2)
     c.save();c.shadowColor='#030709c9';c.shadowBlur=38;c.shadowOffsetY=28
     c.fillStyle='#19140d';c.fillRect(48,74,W-96,H-148);c.restore()
     for(let x=0;x<W;x+=3){
       const w=x/W-.5
       const bend=sin(5*w+phase*1.54)
       const dy=(13+52*(inAir+out))*bend+21*w*w
       const h=H*(1+w*(.1*sin(phase)+.46*(inAir-out)))
       c.drawImage(wet.canvas,x,0,3,H,x,dy+(H-h)/2,3.8,h)
     }
     c.restore()
   }
   objects(f,true)
 }
}
