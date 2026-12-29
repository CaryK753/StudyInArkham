// 天圣几何 · 门之钥 · wwj
async function gate(c,glow,rand,ease){
 const art=new Image();art.src='yog.png';await art.decode()
 return f=>{
   const t=(f-91)/86,open=ease((f-93)/25),rush=ease((f-157)/20)
   c.save()
   c.setTransform(1920/420,0,0,1920/420,0,0)
   c.translate(210,83)
   const scale=1+.088*t+.25*rush
   c.scale(scale,scale)
   c.save()
   if(open<1){
     c.beginPath()
     for(const side of [1,-1])for(let i=0;i<=60;i++){
       const y=(side===1?i:60-i)*5-120
       const width=open*(30+255*open)+ease(t*24)*(Math.cos(y*.08)*3+rand(Math.abs(y)+2)*6+5)
       c.lineTo(side*width,y)
     }
     c.closePath();c.shadowColor="#ffe4a8";c.shadowBlur=42;c.lineWidth=2;c.strokeStyle="#fff5ce";c.stroke();c.stroke();c.shadowBlur=0;c.clip()
   }
   c.drawImage(art,-210,-83,420,236.25)
   c.restore()
   c.globalCompositeOperation='screen'
   for(let j=0;j<3;j++){
     c.save();c.rotate(t*(j%2?-.48:.35))
     c.strokeStyle='rgba(255,220,146,'+(.29*open)+')'
     c.lineWidth=.25;c.beginPath();c.arc(0,0,38+j*23,0,Math.PI*2);c.stroke()
     c.beginPath()
     for(let k=0;k<120;k++){
       c.rotate(Math.PI/60);c.moveTo(38+j*23,0);c.lineTo(39+j*23+(k%5?0:3),0)
     }c.stroke();c.restore()
   }
   for(let i=0;i<240;i++){
     const d=(rand(i)+t*.46)%1
     const a=rand(i+9)*Math.PI*2+t*.64+d*2
     const x=Math.cos(a)*d*245,y=Math.sin(a)*d*166
     const r=(.35+rand(i+32)**8*15)*d
     const alpha=Math.sin(d*Math.PI)*open
     if(r>2){
       const g=c.createRadialGradient(x,y,0,x,y,r)
       g.addColorStop(0,'#00000000');g.addColorStop(.76,'#66427830')
       g.addColorStop(.92,'#95cde997');g.addColorStop(1,'#ffdea800')
       c.globalAlpha=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.globalAlpha=1
     }
     glow(x-r*.52,y-r*.61,Math.max(.5,r*.31),alpha)
   }
   glow(0,0,21+45*open+240*rush,.68+.23*Math.cos((f-105)*.26))
   c.restore()
 }
}
