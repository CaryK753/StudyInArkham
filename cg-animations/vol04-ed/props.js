import * as T from '../../assets/vendor/three/three.module.min.js'
const {sin,cos,PI}=Math,tau=PI*2
function mat(color,metalness=0,roughness=.54){
 return new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
}
function group(p=new T.Group()){let g=new T.Group();p.add(g);return g}
function mesh(g,geo,m,x=0,y=0,z=0){
 const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o
}
const gold=mat(0xe4a950,.53,.27),wine=mat(0x9a2533),blue=mat(0x12313a),cream=mat(0xffe8bc)
const gleam=new T.MeshBasicMaterial({color:0xffdd85})
function rod(g,x,y,z,h,w,m,b=w){return mesh(g,new T.CylinderGeometry(w,b,h,36),m,x,y,z)}
function ball(g,x,y,z,d,m){return mesh(g,new T.SphereGeometry(d,24,16),m,x,y,z)}
function hoop(g,y,d,w,m){
 const o=mesh(g,new T.TorusGeometry(d,w,8,96),m,0,y);o.rotation.x=PI/2;return o}
const fair=group()
rod(fair,0,0,0,3.1,.19,blue)
for(let y of [-1.25,1.05]){
 rod(fair,0,y,0,.19,2.31,wine)
 for(let s of [-1,1])hoop(fair,y+s*.1,2.31,.036,gold)
 for(let i=0;i<80;i++)ball(fair,2.32*sin(i*tau/80),y,2.32*cos(i*tau/80),.032,gleam)
}
for(let i=0;i<24;i++){
 let a=i*tau/24
 mesh(fair,new T.CylinderGeometry(.13,2.37,.81,6,1,true,a,tau/24),[wine,cream,blue,cream][i%4],0,1.55)
 let bead=ball(fair,2.03*sin(a),.97,2.03*cos(a),.27,i%2?wine:blue)
 bead.scale.y=.68
}
ball(fair,0,2.04,0,.16,gold)
const texture=await new T.TextureLoader().loadAsync('horse.png')
texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
const equine=new T.MeshStandardMaterial({map:texture,alphaTest:.49,side:T.DoubleSide,roughness:1})
const horses=[]
for(let i=0;i<8;i++){
 const a=i*PI/4,x=1.77*sin(a),z=1.77*cos(a)
 rod(fair,x,-.1,z,2.3,.029,gold)
 const h=mesh(fair,new T.PlaneGeometry(1.48,.99),equine,x,0,z)
 h.rotation.y=a;h.translateZ(.045);horses.push(h)
 for(let y of [-.99,.74])ball(fair,x,y,z,.075,gold)
}
const apple=group()
const skin=mat(0xffffff,.07,.39)
const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512
const c=canvas.getContext('2d')
c.fillStyle='#ab1c1c';c.fillRect(0,0,1024,512)
for(let i=0;i<7600;i++){
 let x=Math.random()*1024,y=Math.random()*512
 c.fillStyle=i%2?'#48052317':'#ffb43417';c.fillRect(x,y,Math.random()*5,Math.random()*64)
 c.fillStyle='#ffcb7b91';c.fillRect(x,y,1,1)
}
for(let i=0;i<9;i++){
 let x=i*128
 c.beginPath();c.moveTo(x,320);c.bezierCurveTo(x+65,299,x+101,217,x+128,192)
 c.lineWidth=1.8;c.strokeStyle='#ffca76';c.stroke()
 c.fillStyle='#ffe3aa';c.fillRect(x,318,5,5)
}
skin.map=new T.CanvasTexture(canvas);skin.map.colorSpace=T.SRGBColorSpace
const fruit=new T.SphereGeometry(1,96,64),p=fruit.attributes.position
for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i),d=x*x+z*z
 let f=1+.14*y+.025*cos(5*Math.atan2(x,z))
 p.setXYZ(i,x*f,.94*y-(y>0?.29:-.16)*Math.exp(-14*d),z*f)
}
fruit.computeVertexNormals();mesh(apple,fruit,skin)
const stem=new T.CatmullRomCurve3([[0,.59,0],[.03,.96,0],[.19,1.3,0]].map(v=>new T.Vector3(...v)))
mesh(apple,new T.TubeGeometry(stem,16,.049,8),mat(0x563119))
const leaf=ball(apple,-.33,1.17,0,.39,mat(0x739c42))
leaf.scale.set(1,.38,.095);leaf.rotation.z=-.42
const halo=hoop(apple,0,1.48,.006,gleam);halo.rotation.x+=.37
const puppet=group(),timber=mat(0xc18049,.05),joint=mat(0x582e20)
const head=ball(puppet,0,.94,0,.31,timber);head.scale.y=1.16
for(let j of [-1,1])ball(puppet,.102*j,.99,.289,.036,joint)
rod(puppet,0,.61,0,.24,.098,gold)
rod(puppet,0,.24,0,.61,.32,blue,.177)
rod(puppet,0,.53,0,.065,.33,gold)
ball(puppet,0,-.17,0,.23,wine).scale.y=.87
for(let i=0;i<3;i++)ball(puppet,0,.42-.14*i,.31-.036*i,.033,gold)
const lines=[],limbs=[]
function string(x,y,tip){
 let line=rod(puppet,x,y,0,1,.006,gleam)
 lines.push({line,x,y,tip})
}
string(0,3,head)
for(let j of [-1,1])for(let arm of [true,false]){
 let limb=group(puppet),length=arm?.47:.56
 limb.position.set(j*(arm?.325:.14),arm?.48:-.27,0)
 let bend=group(limb);bend.position.y=-length
 for(let b of [limb,bend]){
  ball(b,0,0,0,.104,joint)
  rod(b,0,-length*.49,0,length*.77,.09,timber,.064)
  rod(b,0,-length*.21,0,.04,.095,gold)
 }
 let tip=ball(bend,0,-length,0,.11,arm?timber:blue)
 tip.scale.set(arm?.85:1.55,arm?1.32:.78,1)
 string(j*(arm?1.34:.61),2.85,arm?tip:bend)
 limbs.push({arm,j,limb,bend})
}
const bar=mesh(puppet,new T.BoxGeometry(3,.083,.11),gold,0,2.85)
const clamp=x=>Math.max(0,Math.min(x,1)),ease=x=>clamp(x)**2*(3-2*clamp(x))
function dance(t){
 let f=ease((t-168.846)/1.82),a=t*2.35
 puppet.position.y=.12+.094*cos(a)-.48*f
 puppet.rotation.z=.12*sin(a)*(1-f)-.27*f
 bar.rotation.z=.16*sin(a);bar.position.y=2.85+1.6*f
 for(let {arm,j,limb,bend} of limbs){
  limb.rotation.z=j*(arm?1.16+.58*sin(a*j):.33+.21*sin(a*j))*(1-f)+j*.16*f
  bend.rotation.z=j*(arm?.28+.35*cos(a):-.53+.21*cos(a))*(1-f)-.32*j*f
 }
 puppet.updateMatrixWorld(true)
 for(let {line,x,y,tip} of lines){
  let b=puppet.worldToLocal(tip.getWorldPosition(new T.Vector3()))
  let h=new T.Vector3(x,y+bar.rotation.z*x+f*1.6,0)
  b.lerp(h,f)
  line.position.lerpVectors(b,h,.5);line.scale.y=b.distanceTo(h)
  if(f<1)line.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),h.sub(b).normalize())
 }
}

for(const item of [fair,puppet])item.traverse(v=>{
 if(v.isMesh){v.castShadow=v.material!==cream&&v.material!==wine&&v.material!==blue;v.receiveShadow=true}
})
export {fair,horses,puppet,dance,apple,halo,leaf,stem,skin}
