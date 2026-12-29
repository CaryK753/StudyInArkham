// 作者 wwj · 节奏样片
const fs=require('fs'),path=require('path'),{chromium}=require('playwright')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage()
 const names=['../../assets/cg/cg-1-plane-breakup.webp','ink1.png','ink2.png','ink3.png','catch.png','cover.png','../../assets/cg/arrival.webp','storm.png','clouds.png',
 'portraits0.png','portraits1.png',...['letter','minerals','elder-sign','primordial-water','bestiary','prop-school-oldsign-notebook','fortune','brochure'].map(n=>'../../assets/props/'+n+'.webp')]
 await p.route('http://boards.local/**',r=>r.fulfill({path:path.resolve(__dirname,names[+r.request().url().split('/').pop()])}))
 await p.goto('http://boards.local/0')
 await p.addScriptTag({path:__dirname+'/ink.js'})
 await p.addScriptTag({path:__dirname+'/fall.js'})
 for(const name of ['signatures','dossiers'])await p.addScriptTag({path:__dirname+'/'+name+'.js'})
 await p.evaluate(async()=>{
 const A=await Promise.all(Array.from({length:19},async(_,i)=>{const a=new Image();a.src='/'+i;await a.decode();return a}))
 const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720
 const c=canvas.getContext('2d'),{sin,cos,PI}=Math
 const random=i=>Math.abs(sin(i*215.72+6)*62133)%1,clamp=x=>Math.min(1,Math.max(0,x))
 const ease=x=>clamp(x)**2*(3-2*clamp(x))
 const fall=fallingScene(c,A,random,ease)

 function draw(n,z=1,x=640,y=360,a=1){

  c.save();c.globalAlpha=a;c.translate(640,360);c.scale(z,z);c.drawImage(A[n],-x,-y,1280,720);c.restore()
 }
 const bloom=inkFlow(c,draw)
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
 // 档案在云层与人物前景之间掠过
 const archive=dossiers(c,A,random,ease)
 window.board=frame=>{
   const f=frame-215
   const shift=(n,d)=>ease((f-n)/d)
   if(f<462){
    fall(frame)
    if(frame<521)archive(frame)
    if(f>=316&&f<397)evidence((f-316)/81)
    const t=shift(383,62)
    for(let i=0;t>0&&t<1&&i<14;i++){
      c.strokeStyle=i%3?'#090e16':'#9d7842';c.lineWidth=(i%3?7:1.6)*sin(t*PI)
      c.beginPath();c.moveTo(1320,675-i*10);c.bezierCurveTo(900,760-500*t,290,810+i,130-210*t,790-360*t-i*5);c.stroke()
    }
    bloom(4,(f-383)/66,1.06)
   }else if(f<580){
    draw(4,1.06-.06*shift(462,90));c.globalAlpha=shift(462,15)*(1-shift(508,29));paper(f);c.globalAlpha=1
    bloom(5,(f-520)/59)
   }else{
    draw(5);if(f>=670)draw(6,1,640,360,shift(670,45))
    flash(.74*Math.sin(PI*shift(670,45)))
   }

   return canvas.toDataURL('image/jpeg',.94).split(',')[1]
 }
 })
 for(let i=Number(process.argv[3]||0);i<Number(process.argv[4]||935);i+=Number(process.argv[5]||1))fs.writeFileSync(path.join(process.argv[2],i+'.jpg'),Buffer.from(await p.evaluate(f=>board(f),i),'base64'))
 }finally{await b.close()}
})()
