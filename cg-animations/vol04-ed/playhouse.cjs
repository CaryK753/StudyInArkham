const {chromium}=require('playwright'),{spawn}=require('node:child_process'),{once}=require('node:events')
const fs=require('node:fs')
const segments=[[28.04,42.1],[60.58,79.03],[97.23,114.92],[129.01,146.76],[160.8,182.07],[197.69,211.65]]
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage()
 p.on('pageerror',console.error)
 await p.goto('http://127.0.0.1:8394/cg-animations/vol04-ed/stage.html?film')
 await p.waitForFunction(()=>window.act!==undefined)
 const frame=async t=>Buffer.from(await p.evaluate(t=>{
 window.act(t);return document.querySelector('canvas').toDataURL('image/jpeg',.952).split(',')[1]
 },t),'base64')
 for(let [a,z] of segments){
 let name='/tmp/ed'+Math.floor(a)
 if(!process.argv[2]){
 for(let i=0;i<4;i++)fs.writeFileSync(name+'-'+i+'.jpg',await frame(a+(z-a)*(i+.36)/4))
 continue}
 if(!process.argv.slice(2).includes(String(Math.floor(a))))continue
 const proc=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','24','-i','-','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p',name+'.mp4'],{stdio:['pipe','inherit','inherit']})
 let done=once(proc,'close')
 for(let i=Math.round(a*24);i<Math.round(z*24);i++)if(!proc.stdin.write(await frame(Math.max(a,i/24))))await once(proc.stdin,'drain')
 proc.stdin.end();if((await done)[0])throw Error(name)
 console.log(name)
 }
 }finally{await b.close()}
})()
