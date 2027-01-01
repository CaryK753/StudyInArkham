export async function machinery({T,group,mesh,gold,ink,scene,ramp,inner}){
 const {PI,cos,sin}=Math,tau=2*PI
 async function print(src){
  const m=await new T.TextureLoader().loadAsync(src)
  m.colorSpace=T.SRGBColorSpace;m.anisotropy=4
  return new T.MeshStandardMaterial({map:m,alphaTest:.49,side:T.DoubleSide,roughness:.89})
 }
 const [snake,stone]=await Promise.all(['ouroboros.png','mill.png'].map(print))
 function ring(g,r,h,d=.02){
  let o=mesh(g,new T.TorusGeometry(r,d,8,90),gold,0,h)
  o.rotation.x=PI/2;return o
 }
 function snakeGate(g,x,y,z,r){
  const root=group(g);root.position.set(x,y,z)
  const o=mesh(root,new T.PlaneGeometry(2*r,2*r),snake)
  o.castShadow=true
  for(let i of [-1,1])mesh(root,new T.TorusGeometry(r*.915,r*.019,10,90),gold,0,0,i*.022)
  o.position.z=.085
  return root
 }
 function mill(g,x,z,size){
  const stand=group(g);stand.position.set(x,.17,z);stand.scale.setScalar(size)
  const tower=mesh(stand,new T.PlaneGeometry(2.5,2.7),stone,0,1.35)
  tower.castShadow=true
  const rotor=group(stand);rotor.position.set(0,2.31,.1)
  const wood=new T.MeshStandardMaterial({color:0x532c1a})
  const sail=new T.MeshStandardMaterial({color:0xecd39c,roughness:1})
  for(let j=0;j<4;j++){
   const arm=group(rotor);arm.rotation.z=j*PI/2
   mesh(arm,new T.BoxGeometry(.061,1.62,.054),wood,0,.81).castShadow=true
   mesh(arm,new T.BoxGeometry(.27,1.12,.025),sail,.16,1.03).castShadow=true
   for(let i=0;i<9;i++)mesh(arm,new T.BoxGeometry(.32,.016,.034),wood,.14,.49+i*.138)
   mesh(arm,new T.BoxGeometry(.024,1.15,.04),wood,.296,1.04)
  }
  mesh(rotor,new T.SphereGeometry(.12),gold,0,0,.03)
  return rotor
 }
 function wheel(parent,r,n,x,y){
  const g=group(parent);g.position.set(x,y,0)
  ring(g,r,0,.038);ring(g,r-.106,0,.013)
  for(let j=0;j<n;j++){
   const a=tau*j/n
   mesh(g,new T.BoxGeometry(.066,.06,.105),gold,r*sin(a),0,r*cos(a)).rotation.y=a
  }
  for(let j=0;j<6;j++){
   const a=tau*j/6
   mesh(g,new T.BoxGeometry(.045,.044,r-.04),gold,.5*r*sin(a),0,.5*r*cos(a)).rotation.y=a
  }
  mesh(g,new T.CylinderGeometry(.104,.104,.09,32),gold)
  return g
 }
 const drum=group(inner)
 const spiral=new T.CatmullRomCurve3(Array.from({length:321},(_,i)=>{
  let f=i/320,a=tau*3*f,r=.24+f*2.15
  return new T.Vector3(r*sin(a),.204,r*cos(a))
 }))
 const coil=mesh(drum,new T.TubeGeometry(spiral,320,.019,7),gold)
 const bead=mesh(drum,new T.SphereGeometry(.084),new T.MeshStandardMaterial({color:0xf9d37d,emissive:0xd99128}))
 const train=group(drum)
 const enamel=new T.MeshStandardMaterial({color:0x0d2930,roughness:.7})
 mesh(train,new T.CylinderGeometry(2.31,2.31,.025,96),enamel,0,.203)

 wheel(train,2.32,84,0,.23)
 const carrier=group(train),pinion=wheel(carrier,.773,28,1.51,.294)
 mesh(pinion,new T.CylinderGeometry(.747,.747,.022,64),new T.MeshStandardMaterial({color:0x6a2220}),0,-.038)
 mesh(pinion,new T.SphereGeometry(.11),new T.MeshBasicMaterial({color:0xffd18a}),0,.051)
 const crown=snakeGate(scene,-.94,1.48,.85,1.56)
 const roll=group(scene)
 roll.position.set(0,1.26,2.87)
 const map=document.createElement('canvas');map.width=4096;map.height=512
 const ctx=map.getContext('2d')
 ctx.fillStyle='#edd2a1';ctx.fillRect(0,0,4096,512)
 await Promise.all(['pterosaur-flight','fire-gate','cangshan-promise-v2','1935-underground','recorded-farewell'].map(async(k,i)=>{
  let img=new Image();img.src='../../assets/cg/cg-4-'+k+'.webp';await img.decode()
  ctx.drawImage(img,819*i+4,26,811,460)
 }))
 for(let i=0;i<128;i++){ctx.fillStyle='#59361d';ctx.fillRect(32*i,8,15,9);ctx.fillRect(32*i,494,15,9)}
 let film=new T.CanvasTexture(map);film.colorSpace=T.SRGBColorSpace;film.anisotropy=4
 film.wrapS=T.RepeatWrapping
 let geo=new T.PlaneGeometry(4.24,1.7,64,1),p=geo.attributes.position
 for(let i=0;i<p.count;i++)p.setZ(i,.26-.075*p.getX(i)**2)
 geo.computeVertexNormals()
 const paper=mesh(roll,geo,new T.MeshStandardMaterial({map:film,side:T.DoubleSide}))
 paper.castShadow=true
 const spools=[]
 for(let j of [-1,1]){
  const axis=group(roll);axis.position.x=j*2.12;spools.push(axis)
  mesh(axis,new T.CylinderGeometry(.11,.11,1.8,24),new T.MeshStandardMaterial({color:0xc39968})).castShadow=true
  for(let k of [-1,1]){
   mesh(axis,new T.CylinderGeometry(.15,.15,.06,24),gold,0,k*.9)
   mesh(axis,new T.SphereGeometry(.075),gold,0,k*.99)
  }
 }
 function direct(t,back,cam,start,flip){
  const a=ramp(t,.1,3.8),b=ramp(t,3.8,4.76)
  const dir=back?-1:1
  drum.visible=t<start
  train.scale.setScalar(.001+.999*b)
  coil.geometry.setDrawRange(0,Math.floor(320*a*(1-b))*42)
  bead.visible=b<1;bead.position.copy(spiral.getPoint(a*(1-b)))
  carrier.rotation.y=dir*t*1.35;pinion.rotation.y=-3*dir*t*1.35
  drum.rotation.y=dir*(-.5+t*.34)
  crown.visible=true;crown.rotation.z=(t-10)*.24*dir
  crown.position.y=1.45-3.5*(1-ramp(t,6.9,start+.16))
  const f=ramp(t,flip-.6,flip+.6)
  roll.visible=f>0
  roll.position.y=-1.24+2.61*f
  roll.rotation.y=-.19+.38*ramp(t,flip,flip+3.46)
  film.repeat.x=.32-.125*ramp(t,flip+1.6,flip+3.5)
  film.offset.x=(back?.45:.03)+.352*ramp(t,flip-.38,flip+3.6)
  spools.forEach(v=>v.rotation.y=4*t)
  if(t<start){
   let lift=ramp(t,.82,4.1)*(1-ramp(t,6.35,start))
   cam.position.y+=lift*5.47;cam.position.z-=lift*5.72
   cam.lookAt(-.92*(1-a),1.41-.26*a-1.08*lift,1-.56*a-.41*lift)
  }else if(f===0){
   cam.position.z+=1.46*ramp(t,start,start+1)*(1-ramp(t,flip-1.6,flip-.6))
  }else if(f>0){
   const push=ramp(t,flip+.69,flip+3.65)
   cam.position.lerp(new T.Vector3(-.3+.71*push,2.3-.85*push,7.26-1.42*push),f)
   cam.lookAt(-.94+.94*f,1.43,1+2.07*f)
  }
 }
 return {mill,snakeGate,direct,drum,crown,roll}
}
