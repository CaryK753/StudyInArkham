export async function direct({T,prints,scene,camera,renderer,ramp,paper,inner,outer,windows,thread,motes,amber,chair,boy,yith,screen,group,mesh,gold,rig}){
 const {PI,sin,cos}=Math
 for(const file of ['cities','seasons']){
  const a=await new T.TextureLoader().loadAsync(file+'.png')
  for(let i=0;i<4;i++){
   const map=a.clone(),bound=file==='cities'?[0,.247,.51,.76,1]:[0,.25,.497,.749,1]
   map.offset.x=bound[i];map.repeat.x=bound[i+1]-bound[i]
   map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
   prints.push(new T.MeshStandardMaterial({map,side:T.DoubleSide,alphaTest:.49}))
  }
 }
 for(const v of [chair,boy,yith,screen,...windows])v.parent.visible=false
 thread.geometry.setDrawRange(0,Infinity)
 const acts=[]
 function stage(start,end){
  const g=group(),props=[]
  function add(index,x,z,h,a=0){
   const b=paper(g,index,x,.18,z,h,a)
   props.push(b);return b
  }
  const act={start,end,g,add,props}
  acts.push(act);return act
 }
 function view(x,y,z,X=0,Y=1.38,Z=0){
  camera.position.set(x,y,z);camera.lookAt(X,Y,Z)
 }
 const {fair:carousel,puppet,horses,dance}=await import('./props.js')
 const fair=stage(28.04,42.1)
 const stone=fair.add(4,0,.36,2.54),tent=fair.add(5,0,.34,2.55)
 for(let j of [-1,1]){
  fair.add(8,2.47*j,-1,3.55,-j*.23)
  fair.add(6,1.12*j,-2.14,3.23)
 }
 const city=fair.add(6,0,-.8,3.56)
 fair.g.add(carousel)
 const lantern=new T.PointLight(0xffdfac,1.56,2.4);carousel.add(lantern);lantern.position.set(0,.34,.45)
 const moon=mesh(fair.g,new T.SphereGeometry(.57,38,21),new T.MeshBasicMaterial({color:0xffe6ad}),2.45,3.83,-3.22)
 fair.paint=(t,u)=>{
  let rise=ramp(t,34,36.8)
  carousel.scale.setScalar(.73*rise+.001)
  carousel.rotation.y=(t-35)*.86
  carousel.position.set(0,.18+.995*rise,.72)
  horses.forEach((v,i)=>{v.position.y=-.12+.31*sin((t-35)*3.43+i*PI/2)})
  moon.position.x=2.54-.25*(t-35)
  moon.visible=t>34
  let f=ramp(t,30.7,32.51),h=ramp(t,34.38,36.7)
  stone.visible=f<.5;tent.visible=f>=.5
  stone.rotation.y=f*PI;tent.rotation.y=(f-1)*PI
  tent.parent.position.y=.18+6.48*h
  city.rotation.x=-1.52*(1-h)
  view(-1.6+3.1*u,4.2-2.6*sin(u*PI),4.12+2.23*sin(u*PI)+2.31*rise,0,1.42+.26*h,.36*h)
 }
 const passage=stage(60.58,79.03)
 for(let i=0;i<6;i++)passage.add(7,0,3.85-i*1.35,3.6)
 for(let i of [-1,1])passage.add(9,2.12*i,-1.28,3.54)
 passage.add(6,0,-4,3.3)
 const mills=[-1,1].map(j=>rig.mill(passage.g,2.15*j,1.05,.94))
 passage.paint=(t,u)=>{
  mills.forEach((m,i)=>{m.rotation.z=.87*t+i;m.parent.rotation.y=i?-.28:.28})
  passage.props.slice(0,6).forEach((v,i)=>{v.rotation.y=.18*sin(i+t*.7);v.rotation.x=-1.48*(1-ramp(t,64.2+1.23*i,65.9+1.23*i))})
  view(.23*sin(9*u),1.2+.67*sin(u*PI)+1.15*(1-ramp(t,61,66)),9.24-10.9*ramp(t,62,79),0,1.55,-4)
  camera.rotateZ(.16*sin(PI*2*u))
 }
 const fall=stage(97.23,114.92)
 for(let i=-3;i<=3;i++)fall.add(6,i*1.16,-1.9+.3*cos(i*4),2.68+.54*cos(i*8))
 fall.add(9,1.55,.61,2.81);fall.add(9,-2.12,.52,1.81)
 fall.paint=(t,u)=>{
  let a=ramp(t,98.8,104.7),d=ramp(t,105,113)
  fall.props.slice(0,7).forEach((v,i)=>{
   let f=ramp(t,103.62+.52*i,105.45+.53*i)
   v.rotation.x=-f*1.56;v.parent.position.y=.18-f*1.32
  })
  view(-2.41+4.5*u,1.1+4.2*a-3.98*d,4.26+1.9*a-1.42*d,0,1.34-.72*a+.81*d,-1)
  camera.rotateZ(.21*sin(2*PI*u))
 }
 const oath=stage(129.01,146.76)
 for(let i of [-1,1])for(let j of [0,1])oath.add(8,i*(2.44-.85*j),1.21-j*3.13,3.74+.45*j,-i*.34)
 oath.add(10,0,.02,2.57)
 oath.paint=(t,u)=>{
  let p=ramp(t,129,135.78),q=ramp(t,139.24,146.76)
  view(-1.51+2.8*u,2.28-.67*p-1.17*q,6.1-2.14*p+.24*q,0,1.35+.23*p-1.22*q)
 }
 const lost=stage(160.8,182.07)
 for(let i=0;i<10;i++){
  let a=i*PI/5
  if(i!==5)lost.add([3,5,4,8,2,1,6,9,10,7][i],2.96*sin(a),-2.96*cos(a),2.08,-a)
 }
 const page=lost.add(1,0,0,2.35),reverse=lost.add(10,0,-.03,2.35)
 const hanger=group(lost.g);hanger.add(puppet)
 lost.paint=(t,u)=>{
  dance(t)
  const lift=ramp(t,160.8,163.7),release=ramp(t,170.1,172.9)
  hanger.scale.setScalar(.77*(1-release)+.0001)
  hanger.position.set(0,1.41+4*(1-lift)-1.21*release,0)
  page.parent.visible=reverse.parent.visible=t>170.1
  page.parent.scale.setScalar(.001+release)
  reverse.parent.scale.setScalar(.001+release)
  let a=ramp(t,160.8,165.45),b=ramp(t,172.51,175.82),c=ramp(t,174,181.6)
  lost.g.rotation.y=-.83*(1-a)
  for(let v of [page,reverse]){
   v.rotation.y=PI*b+(v===reverse?-PI:0)
   v.visible=v===page?b<.5:b>=.5
   v.parent.position.y=.18+1.33*b+3.8*c
  }
  view(0,4.77-3*a+1.7*b,7.77-1.6*a-.74*b,0,1.08+.75*a+1.23*b-1.56*c)
 }
 const finale=stage(197.69,211.65)
 for(let i=0;i<12;i++){
  let a=i*PI/6
  finale.add([4,5,6,9,3,7,10,8,2,1,3,4][i],3.24*sin(a),-3.24*cos(a),1.68,-a)
 }
 finale.add(11,0,0,2.12)
 const lastMill=rig.mill(finale.g,-2.14,-1.56,.71)
 const loop=rig.snakeGate(finale.g,0,1.32,-.21,1.36)
 finale.paint=(t,u)=>{
  lastMill.rotation.z=-t*.73
  loop.rotation.z=(t-205)*.37
  let f=ramp(t,197.69,206.72)
  finale.props.slice(0,12).forEach((v,i)=>v.rotation.x=-1.56*ramp(t,197.71+i*.51,199.63+i*.51))
  finale.g.rotation.y=PI*(f-1)
  view(1.7*(1-f),6.54-5.01*f,5.75-1.62*u,0,1.27)
 }
 return t=>{
  const active=acts.find(a=>t>=a.start-.001&&t<a.end)
  for(const a of acts)a.g.visible=a===active
  const u=(t-active.start)/(active.end-active.start)
  inner.rotation.y=-t*.17;outer.rotation.y=t*.073;motes.rotation.y=t*.031
  amber.position.x=2.31*sin(t*.48)
  active.paint(t,u);renderer.render(scene,camera)
 }
}
