// 跟随坠落的邵杨，远景、近云、雨丝、翻飞物各走独立轨迹。
function fallingScene(c, images, random, ease) {
 const [original,storm,cloud]=[images[0],images[7],images[8]]
 const {sin,cos,PI}=Math
 const layer=(w,h)=>{
   const el=document.createElement('canvas')
   el.width=w;el.height=h
   return el.getContext('2d')
 }
 const body=layer(1280,720)
 const silhouette=new Path2D(`
 M209 459 L252 443 L254 437 Q207 442 170 424 L194 426
 Q162 425 149 409 L173 412 Q133 397 142 379 L168 390
 Q146 379 158 365 L180 355 Q130 366 134 345 Q139 359 161 349
 Q138 343 151 327 L176 325 Q191 305 221 302 L182 300
 Q197 282 232 290 Q265 275 279 307 L295 316 L286 322
 L301 335 L302 347 L317 355 L315 365 L322 376 L329 382
 Q346 377 357 360 Q367 343 392 337 L432 321 L454 323
 L465 306 L469 291 L474 291 L473 302 L489 279 Q496 275 492 284
 L486 296 L504 280 Q512 277 506 287 L494 302 L489 320
 Q492 326 508 324 Q520 324 516 332 L493 333 L479 338 L466 338
 L466 350 L454 359 L455 369 L423 397 L402 434 L410 463
 Q427 466 442 438 Q460 414 492 401 L521 383 Q545 370 556 397
 L543 410 L516 410 Q498 479 464 511 L478 514
 Q545 426 606 393 Q641 377 657 414 L682 461 L712 438
 Q732 422 739 444 Q743 466 702 497 L688 520 Q663 546 648 505
 L620 487 L569 572 Q599 562 632 562 L713 545 Q747 538 763 571
 L819 618 L822 638 L847 627 Q883 589 896 613 Q908 636 870 671
 L846 700 Q811 722 795 682 Q765 697 710 632
 Q600 682 543 699 Q500 713 468 704 L452 732 L281 733
 Q214 711 206 663 L172 671 L167 686 Q157 691 151 678
 L145 670 L126 675 L120 701 Q109 711 109 699 L107 677
 Q72 671 60 620 Q41 552 129 525 Q81 508 88 435
 Q66 443 46 469 Q48 432 91 422 Q120 412 151 453 Z`)
 body.clip(silhouette);body.drawImage(original,0,0,1280,720)
 const sky=layer(1280,720)
 sky.drawImage(storm,0,0,1280,720)
 const fade=sky.createLinearGradient(0,395,0,719)
 fade.addColorStop(0,'black');fade.addColorStop(1,'transparent')
 sky.globalCompositeOperation='destination-in';sky.fillStyle=fade;sky.fillRect(0,0,1280,720)
 const fog=layer(860,410)
 fog.drawImage(cloud,0,cloud.height*.28,cloud.width,cloud.height*.26,0,0,860,410)
 fog.globalCompositeOperation='destination-in'
 const edge=fog.createRadialGradient(420,200,45,420,200,203)
 edge.addColorStop(0,'#fff');edge.addColorStop(1,'transparent')
 fog.translate(420,200);fog.scale(2.05,1);fog.translate(-420,-200)
 fog.fillStyle=edge;fog.fillRect(0,0,860,410)
 function debris(d,near,t){
   for(let j=near?34:0;j<(near?45:34);j++){
     const v=(near?3.5:1.15)+random(j)*1.5
     const y=940-((d*v+random(j+51)*1180)%1180)
     let x=1260*random(j+5)+80*sin(j+t*.037)+(y-360)*.13
     if(near && random(j+5)>.064 && random(j+5)<.37)x+=384
     const s=(near?2.45:.73)*(.45+random(14+j))
     const phase=j*2+t*(.04+random(j)*.11)
     c.save();c.translate(x,y);c.rotate(phase);c.scale(s,s*(.12+.88*Math.abs(cos(phase*1.35))))
     c.globalAlpha*=near?.68:.84
     c.fillStyle=j%3?'#b4b1a3':'#373d44'
     c.beginPath();c.moveTo(-14,-7);c.lineTo(3,-9);c.lineTo(17,-4);c.lineTo(10,9);c.lineTo(-14,6);c.fill()
     c.fillStyle='#19223288';c.fillRect(1,-5,9,10)
     c.fillStyle='#fff9de88';c.fillRect(-13,-6,13,1);c.restore()
   }
 }
 const h=2650,period=h-400
 const seam=layer(1490,h)
 seam.drawImage(cloud,0,0,1490,h)
 const ramp=seam.createLinearGradient(0,0,0,400)
 ramp.addColorStop(0,'transparent');ramp.addColorStop(1,'black')
 seam.globalCompositeOperation='destination-in';seam.fillStyle=ramp;seam.fillRect(0,0,1490,h)
 return t=>{
   const u=Math.max(0,Math.min(1,(t-588)/32))
   const speed=1-ease(u)
   const d=4*t+.26*t*t
   const travel=t<=30?d:354+19.6*(Math.min(t,588)-30+32*(u-u**3+.5*u**4))
   const offset=travel*.94%period,x=-105+42*sin(t*.022)
   c.drawImage(cloud,x,-offset,1490,h)
   if(offset>period-720)c.drawImage(seam.canvas,x,period-offset)
   if(t<65){
     c.drawImage(sky.canvas,0,-d*.88)
     c.globalAlpha=1-ease(t/5);c.drawImage(original,0,0,1280,720);c.globalAlpha=1
   }
   c.save()
   c.globalAlpha=ease(t/8)
   debris(travel,false,t)
   c.restore()
   const lift=ease(u)
   const settle=ease(t/25)
   c.save()
   c.translate(411+settle*(16*sin(t*.057)+lift*64),502+settle*(29+9*sin(t*.11)-lift*15))
   c.rotate(settle*(.047*sin(t*.066)-.035+lift*.11))
   c.translate(-411,-502);c.drawImage(body.canvas,0,0);c.restore()
   c.save()
   c.globalCompositeOperation='screen'
   for(let j=0;j<8;j++){
     const y=970-((travel*2.35+j*384)%3072)
     c.globalAlpha=(.28+.17*sin(j))*ease(t/9)
     c.drawImage(fog.canvas,(j%2?460:-425)+sin(j)*125,y-270,1220,585)
   }
   c.globalAlpha=ease(t/9)*speed
   for(let j=0;j<200;j++){
     const y=850-(random(j)*1040+travel*(2+random(j+24)*2))%1040
     const x=random(j+106)*1490-100+y*.14
     const len=(12+random(j+12)*74)*(.3+.7*speed)
     c.strokeStyle='rgba(185,217,236,'+(.03+.18*random(j+19))+')'
     c.lineWidth=.5+random(j+26)*1.25
     c.beginPath();c.moveTo(x,y);c.lineTo(x-len*.14,y-len);c.stroke()
   }
   c.restore()
   const delta=Math.min(19.6,4+.52*t)*speed
   c.save()
   for(let i=0;i<7;i++){
     c.globalAlpha=ease(t/12)*(i===0?.41:.095)
     debris(travel-delta*i*.062,true,t-i*.062)
   }
   c.restore()
 }
}
