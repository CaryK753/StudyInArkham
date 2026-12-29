// 作者 wwj · 节奏样片
const fs=require('fs'),path=require('path'),{chromium}=require('playwright')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage()
 const names=['../../assets/cg/cg-1-plane-breakup.webp','ink1.png','ink2.png','ink3.png','catch.png','cover.png','../../assets/cg/arrival.webp']
 await p.route('http://boards.local/**',r=>r.fulfill({path:path.resolve(__dirname,names[+r.request().url().split('/').pop()])}))
 await p.goto('http://boards.local/0')
 await p.evaluate(async()=>{
 const A=await Promise.all(Array.from({length:7},async(_,i)=>{const a=new Image();a.src='/'+i;await a.decode();return a}))
 const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720
 const c=canvas.getContext('2d'),{sin,cos,PI}=Math
 const random=i=>Math.abs(sin(i*215.72+6)*62133)%1,clamp=x=>Math.min(1,Math.max(0,x))
 const ease=x=>clamp(x)**2*(3-2*clamp(x))
 function draw(n,z=1,x=640,y=360,a=1){
  c.save();c.globalAlpha=a;c.translate(640,360);c.scale(z,z);c.drawImage(A[n],-x,-y,1280,720);c.restore()
 }
 function sweep(n,u,z,x,y){
  c.save();const reverse=n===5,edge=reverse?1300:-20;c.beginPath();c.moveTo(edge,-20)
  for(let j=0;j<=740;j+=4){
   const x=-340+2110*u-.34*j+125*sin(.008*j)+33*sin(j*.1)+random(j)*31; c.lineTo(reverse?1280-x:x,j)
  }
  c.lineTo(edge,740);c.closePath();c.clip();draw(n,z,x,y);c.restore()
 }
 function flash(a){
   c.fillStyle='rgba(255,235,184,'+clamp(a)+')';c.fillRect(0,0,1280,720)
 }
 function paper(f){
  for(let j=0;j<39;j++){
   const k=(random(j)+f*.005)%1
   const x=640+cos(j+f*.015)*k*950,y=320+sin(j+f*.018)*k*580
   c.save();c.translate(x,y);c.rotate(j+f*.043);c.scale(k,k*cos(f*.08+j))
   c.fillStyle='#ffedc7ab';c.fillRect(-18,-10,36,20);c.restore()
  }
 }
 function evidence(t){
   c.save();c.translate(935,285+45*(1-t));c.rotate(-.11);c.globalAlpha=ease(t*6)*(1-ease((t-.77)*5))
   c.fillStyle='#d5b375';c.fillRect(-183,-131,366,262)
   c.fillStyle='#29201a';c.font='bold 15px Georgia';c.fillText('P A S S E N G E R   /   L I S T',-155,-98)
   for(let j=0;j<6;j++){
     c.fillStyle='#40332666';c.fillRect(-155,-86+j*28,300,1)
     if(j===2){c.save();c.beginPath();c.rect(-155,-30,300*(1-ease((t-.28)*3)),27);c.clip();c.fillStyle='#201916';c.font='bold 17px Georgia';c.fillText('SHAO,  YANG',-145,-10);c.restore()}
     else for(let k=0;k<8;k++)c.fillRect(-145+k*34,-76+j*28,12+random(k+j)*20,6)
   }
   c.rotate(.23);c.fillStyle='#fff0c8';c.fillRect(-138,70,335,88);c.fillStyle='#24232b'
   c.font='14px Georgia';c.fillText('BOARDING PASS     /     SHAO, YANG',-120,96)
   c.font='bold 18px Georgia';c.fillText('SHANGHAI    —    NEW YORK',-120,134);c.restore()
 }
 window.board=f=>{
   const shift=(n,d)=>ease((f-n)/d)
   if(f<112){
    draw(0,1+.11*shift(0,56));paper(f)
    sweep(1,shift(37,19),1.16-.12*shift(44,68),558+104*shift(44,68),350)
   }else if(f<186){
    draw(1,1.04,662,350)
    sweep(2,shift(112,16),1.05+.14*shift(115,71),640,360)
   }else if(f<283){
    draw(2,1.19);sweep(3,shift(186,17),1.16-.16*shift(187,79),640,360)
    if(f>=256)draw(0,1.11,640,360,shift(256,26))
   }else if(f<462){
    draw(0,1.11-.11*shift(282,105));paper(f)
    if(f>=316&&f<397)evidence((f-316)/81)
    const t=shift(383,62)
    for(let i=0;i<14;i++){
      c.strokeStyle=i%3?'#090e16':'#9d7842';c.lineWidth=(i%3?7:1.6)*sin(t*PI)
      c.beginPath();c.moveTo(1320,675-i*10);c.bezierCurveTo(900,760-500*t,290,810+i,130-210*t,790-360*t-i*5);c.stroke()
    }
    sweep(4,shift(391,36),1.06,640,360)
   }else if(f<580){
    draw(4,1.06-.06*shift(462,90));paper(f)
    sweep(5,shift(538,41),1,640,360)
   }else{
    draw(5);if(f>=670)draw(6,1,640,360,shift(670,45))
    flash(.74*Math.sin(PI*shift(670,45)))
   }
   return canvas.toDataURL('image/jpeg',.94).split(',')[1]
 }
 })
 for(let i=Number(process.argv[3]||0);i<720;i++)fs.writeFileSync(path.join(process.argv[2],i+'.jpg'),Buffer.from(await p.evaluate(f=>board(f),i),'base64'))
 }finally{await b.close()}
})()
