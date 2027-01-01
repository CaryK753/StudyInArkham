import * as T from '../../assets/vendor/three/three.module.min.js'
const {sin,cos,PI}=Math,tau=PI*2
const camera=new T.PerspectiveCamera(33,16/9,.05,60),scene=new T.Scene()
const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
r.setSize(1280,720);document.body.append(r.domElement)
const light=new T.DirectionalLight(0xffe6be,2.4)
light.position.set(-4,6,4)
const rim=new T.DirectionalLight(0xffbb60,3.8);rim.position.set(1,1,-2)
scene.add(light,rim,new T.HemisphereLight(0xfaf0df,0x927c86,1.1))
import {apple,halo,leaf,skin} from './props.js'
scene.add(apple)
window.drawAt=t=>{
 const second=t>90,u=t-(second?103.622:49.254)
 const smooth=x=>x*x*(3-2*x)
 const lock=second?smooth(Math.min(1,Math.max(0,(t-107.32)/3.48))):0
 const a=second?Math.min(u,3.7)+3.6*(1-(1-Math.max(0,Math.min(1,(u-3.7)/3.6)))**2)/2:u
 apple.rotation.set(.21*cos(a)*(1-lock),a*.68,second?-.35-a*.76-1.66*lock:-.35+u*.73)
 apple.position.set(second?(1.75-u*.34)*(1-lock):-.81+.21*u,second?(.21+.27*sin(u))*(1-lock)+.28*lock:.21+.27*sin(u),0)
 halo.scale.setScalar(1-lock)
 leaf.scale.set(.39*(1-lock)+.61*(1-lock),.38*(1-lock),.095*(1-lock))
 apple.scale.setScalar(1-.24*lock)
 skin.color.setRGB(1-.59*lock,1-.48*lock,1-.37*lock)
 camera.position.set(0,0,second?8.82:6.62+.36*cos(u));camera.lookAt(0,0,0)
 r.render(scene,camera)
}
