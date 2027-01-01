import * as T from '../../assets/vendor/three/three.module.min.js'
const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,16/9,.05,60)
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(1280,720,false)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
document.body.append(renderer.domElement)
scene.background=new T.Color(0x101a22)
scene.fog=new T.FogExp2(0x15222a,.047)
const {PI,sin,cos}=Math,turn=PI*2
const ramp=(x,a,b)=>{let f=Math.max(0,Math.min(1,(x-a)/(b-a)));return f*f*(3-2*f)}
function group(parent=scene){let g=new T.Group();parent.add(g);return g}
function mesh(g,geo,mat,x=0,y=0,z=0){
 let m=new T.Mesh(geo,mat);g.add(m);m.position.set(x,y,z);m.receiveShadow=true;return m
}
const gold=new T.MeshStandardMaterial({color:0xd9a454,roughness:.48,metalness:.43})
const edge=new T.MeshStandardMaterial({color:0x492c24})
const ink=new T.MeshStandardMaterial({color:0x123444})
function texture(size,paint){
 const v=document.createElement('canvas');v.width=v.height=size;paint(v.getContext('2d'),size)
 let map=new T.CanvasTexture(v);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
const face=texture(1536,(c,n)=>{
 c.fillStyle='#153940';c.fillRect(0,0,n,n);c.translate(n/2,n/2)
 for(let i=0;i<90000;i++){
 c.fillStyle=i%2?'#ffe7ba20':'#13031342';c.fillRect(Math.random()*n-n/2,Math.random()*n-n/2,1,3)}
 c.strokeStyle='#e2b569';c.fillStyle='#e2b569'
 for(let r of [132,141,230,341,344,351,443,478,489,640,684,690,741,747,762]){
 c.beginPath();c.arc(0,0,r,0,turn);c.lineWidth=r%2?1:4;c.stroke()}
 for(let i=0;i<360;i++){
 c.rotate(turn/360);c.fillRect(0,695,i%5?1:3,i%15?16:43)
 if(i%15)continue
 c.save();c.translate(0,563);c.beginPath()
 for(let j=0;j<=16;j++){let a=j*PI/8,r=j%2?11:j%4?30:62;c.lineTo(r*sin(a),r*cos(a))}
 c.fill();c.restore()
 c.beginPath();c.ellipse(0,286,34,170,.28,0,turn);c.lineWidth=1.5;c.stroke()
 }
})
scene.background=texture(768,(c,n)=>{
 let g=c.createRadialGradient(350,412,3,368,330,450)
 g.addColorStop(0,'#805238');g.addColorStop(.55,'#1b3337');g.addColorStop(1,'#080c14')
 c.fillStyle=g;c.fillRect(0,0,n,n)
 for(let i=0;i<1800;i++){
 c.fillStyle=i%8?'#d7c69355':'#f9d59acc';c.fillRect(Math.random()*n,Math.random()*n,.65,1.3)}
})
const outer=group(),inner=group()
function disk(g,r,y){
 mesh(g,new T.CylinderGeometry(r,r,.18,128),edge,0,y-.095)
 let dial=mesh(g,new T.CircleGeometry(r,128),new T.MeshStandardMaterial({map:face}),0,y,0)
 dial.rotation.x=-PI/2
 for(let d of [0,.072])mesh(g,new T.TorusGeometry(r,.018,6,128),gold,0,y-d).rotation.x=PI/2
}
disk(outer,4.7,0);disk(inner,2.77,.16)
mesh(scene,new T.CylinderGeometry(5.15,5.25,.25,128),ink,0,-.34)
const atlas=await new T.TextureLoader().loadAsync('paper.png')
atlas.colorSpace=T.SRGBColorSpace
const prints=[0,1,2,3].map(i=>{
 let map=atlas.clone();map.repeat.x=.25;map.offset.x=i/4;map.needsUpdate=true
 return new T.MeshStandardMaterial({map,side:T.DoubleSide,alphaTest:.49,roughness:1})
})
function paper(parent,n,x,y,z,h,angle=0){
 const pivot=group(parent);pivot.position.set(x,y,z);pivot.rotation.y=angle
 const body=group(pivot),geo=new T.PlaneGeometry(h*.75,h)
 for(let side of [-1,0,1]){
 let mat=side?prints[n].clone():prints[n]
 if(side)mat.color.setHex(0x9b6944)
 let sheet=mesh(body,geo,mat,0,h/2,-Math.abs(side)*.015)
 if(side)sheet.position.x=side*.008
 sheet.castShadow=!side
 }
 mesh(pivot,new T.BoxGeometry(h*.56,.048,.12),gold,0,.025,0)
 return body
}
const windows=[]
for(let i=-4;i<=4;i++){
 let a=i*turn/12+PI
 windows.push(paper(outer,3,4.13*sin(a),0,4.13*cos(a),2.8+.32*cos(i*PI),a+PI))
}
const chair=paper(scene,0,-.94,.18,1.08,2.39,.18)
const boy=paper(scene,2,-.94,.18,1.08,2.39,.18)
const yith=paper(inner,1,1.17,.18,-.34,2.52,-.23)
const screen=paper(scene,3,1.5,.04,1.74,2.73,-.24)
const shadowPrint=prints[1].clone()
shadowPrint.colorWrite=false
shadowPrint.depthWrite=false
const needle=group(inner)
for(let i=0;i<48;i++){
 let a=i*turn/48
 mesh(needle,new T.BoxGeometry(.115,.095,.16),gold,2.61*sin(a),.2,2.61*cos(a)).rotation.y=a
}
const filament=[]
for(let i=0;i<240;i++){
 let a=i/239*turn*1.35
 filament.push(new T.Vector3(2.42*sin(a),.28+.32*(1-cos(a)),2.42*cos(a)))
}
const thread=mesh(inner,new T.TubeGeometry(new T.CatmullRomCurve3(filament),240,.012,6),new T.MeshBasicMaterial({color:0xffbb60}))
const key=new T.DirectionalLight(0xfff1de,1.68)
key.position.set(-4,7,4);key.castShadow=true;key.shadow.mapSize.set(1536,1536)
Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:25})
key.shadow.normalBias=.012
scene.add(key,new T.HemisphereLight(0xfff4e3,0x859ab4,1.58))
const amber=new T.PointLight(0xffaf55,9,10)
amber.position.set(-1,2,-1.7);scene.add(amber)
let dust=[]
for(let i=0;i<810;i++)dust.push(Math.random()*16-8,Math.random()*9-2,Math.random()*11-7)
const motes=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(dust,3)),new T.PointsMaterial({color:0xffda98,size:.014,transparent:true,opacity:.61}))
scene.add(motes)
const {machinery}=await import('./apparatus.js')
const rig=await machinery({T,group,mesh,gold,ink,scene,ramp,inner})
window.paint=(t,back)=>{
 const start=back?8.349:8.53,flip=back?11.829:12.293
 const pull=ramp(t,0,6.65),rise=ramp(t,1.755,7.94),roll=ramp(t,4.515,8.35)
 outer.rotation.y=-.84+.89*rise
 inner.rotation.y=.35-.62*roll
 yith.children.forEach((s,i)=>{s.visible=back||i===1})
 yith.children[1].material=back?prints[1]:shadowPrint
 screen.parent.visible=!back
 screen.parent.position.x=1.28-.38*pull+.32*roll
 screen.parent.rotation.y=-.29+.24*rise
 windows.forEach((v,i)=>v.rotation.x=-1.24*(1-ramp(t,.18+.18*i,2.89+.19*i)))
 thread.geometry.setDrawRange(0,36*Math.round(240*ramp(t,0,5)))
 motes.rotation.y=.021*t
 const swap=ramp(t,start-.71,start+.71)
 chair.visible=swap<.5;boy.visible=!chair.visible
 chair.rotation.y=swap*PI;boy.rotation.y=(swap-1)*PI
 camera.position.set(-.27+.45*pull,1.58+2.45*pull,3.35+3.90*pull)
 camera.lookAt(-.92+.92*pull,1.41-.26*pull,1-.56*pull)
 if(t>=start){
 let a=ramp(t,start,flip),b=ramp(t,flip,flip+2.9)
 camera.position.set(-.42+.7*a+1.7*b,1.78+.21*a+.38*b,4.16-.74*a+1.95*b)
 camera.lookAt(-1.16+.2*a+2.1*b,1.57-.14*a+.06*b,1.07-1.11*b)
 inner.rotation.y-=.23*b
 yith.rotation.y=.98*b
 yith.rotation.x=back?-.23*ramp(t,flip+1.31,flip+3.63):0
 }else yith.rotation.set(0,0,0)
 const open=ramp(t,1.3,4)*(1-ramp(t,6.35,start))
 chair.parent.position.x=boy.parent.position.x=-.94-1.96*open
 screen.parent.position.x+=1.96*open
 yith.parent.position.x=1.17+1.94*open
 rig.direct(t,back,camera,start,flip)
 renderer.render(scene,camera)
}
window.paint(0,false)
if(location.search==='?film'){
 for(let v of [rig.drum,rig.crown,rig.roll])v.visible=false
 const {direct}=await import('./acts.js')
 window.act=await direct({T,prints,scene,camera,renderer,ramp,paper,inner,outer,windows,thread,motes,amber,chair,boy,yith,screen,group,mesh,gold,rig})
}
