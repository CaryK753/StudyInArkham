// 纸张纤维、流场及墨色沉积。作者 wwj
function inkFlow(c,draw){
 const W=1280,H=720,N=W*H
 const clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t))
 const table=new Float32Array(65536)
 let seed=105
 for(let i=0;i<table.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;table[i]=seed/2147483648-1}
 function noise(x,y){
   const i=Math.floor(x),j=Math.floor(y),p=i+256*j
   const a=smooth(x-i),b=smooth(y-j)
   return (1-b)*((1-a)*table[p&65535]+a*table[(p+1)&65535])+b*((1-a)*table[(p+256)&65535]+a*table[(p+257)&65535])
 }
 function fbm(x,y){
   let s=0,w=.57
   for(let i=0;i<6;i++){
     s+=noise(x,y)*w
     const z=x*1.72-y*1.14
     y=x*1.14+y*1.72;x=z;w*=.54
   }
   return s
 }
 const fiber=new Float32Array(N),paper=new Float32Array(N)
 for(let i=0;i<N;i++){
   const x=i%W,y=(i/W)|0
   fiber[i]=noise(x*.2,y*.45)*.014+table[i&65535]*.011
   paper[i]=240+fbm(x*.018,y*.018)*16+fiber[i]*540
 }
 const seeds=[
   [[.32,.56],[.68,.22],[.8,.7]],
   [[.21,.34],[.76,.31],[.46,.75]],
   [[.50,.40],[.24,.49],[.8,.51]],
   [[.48,.70],[.19,.44],[.83,.35]],
   [[.33,.65],[.59,.48],[.77,.25]],
   [[.72,.51],[.75,.15],[.21,.47]]
 ]
 const grid=new Float32Array(321*181)
 function flow(id,t){
   for(let j=0,k=0;j<=180;j++)for(let i=0;i<=320;i++,k++){
     const x=i/320,y=j/180
     const a=fbm(x*4+t*.6,y*2.7+t*.85+id*9)
     const b=fbm(x*4+a*1.7,y*2.7+a*1.6+t*.55)
     const q=fbm(x*8+b*2.5,y*4.5+a*2.3+t*.9)
     let dist=2
     for(let l=0;l<3;l++){
       const [cx,cy]=seeds[id][l]
       const dx=x-cx+.095*a,dy=(y-cy)*.62+.08*b
       dist=Math.min(dist,Math.sqrt(dx*dx+dy*dy)+.056*l)
     }
     grid[k]=dist+.17*q+.078*b+.032*a
   }
 }
 return (id,t,z=1,x=640,y=360)=>{
   if(t<=0)return
   if(t>=1){draw(id,z,x,y);return}
   const old=c.getImageData(0,0,W,H).data
   draw(id,z,x,y)
   const image=c.getImageData(0,0,W,H),out=image.data
   flow(id,t)
   for(let i=0;i<N;i++){
     const row=(i/W)|0,g=(i%W>>2)+321*(row>>2),a=(i&3)*.25,b=(row&3)*.25
     const r=(1-b)*(grid[g]*(1-a)+grid[g+1]*a)+b*(grid[g+321]*(1-a)+grid[g+322]*a)+fiber[i]
     const front=1.48*t-.34-r
     const p=i*4,ink=1-out[p+1]/210
     const wash=smooth((front+.17)*5.5),settle=smooth((front-.024+.09*ink)*5)
     const veil=Math.exp(-((front-.02)**2)*73)*(.46+.32*Math.sin(r*65+fiber[i]*11))
     const base=paper[i],tone=id>0&&id<4?base:base*.19
     for(let ch=0;ch<3;ch++){
       const pigment=tone*(ch===0?1:ch===1?.79:.48)
       const wet=old[p+ch]*(1-wash)+pigment*wash
       out[p+ch]=(wet*(1-veil)+veil*17)*(1-settle)+out[p+ch]*settle
     }
   }
   c.putImageData(image,0,0)
 }
}
