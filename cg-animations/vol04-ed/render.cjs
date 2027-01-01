const {chromium}=require('playwright'),{spawn}=require('node:child_process'),{once}=require('node:events')
const fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage()
 p.on('pageerror',console.error)
 await p.goto('http://127.0.0.1:8394/cg-animations/vol04-ed/stage.html')
 await p.waitForFunction(()=>window.paint!==undefined)
 const frame=async(t,back)=>Buffer.from(await p.evaluate(([t,back])=>{
 window.paint(t,back);return document.querySelector('canvas').toDataURL('image/jpeg',.952).split(',')[1]
 },[t,back]),'base64')
 for(let back of [false,true]){
 let name=back?'return':'begin'
 if(!process.argv[2]){
 for(let t of [0,4,5.6,7,8,10,11.5,12.5,13.6,15])fs.writeFileSync('/tmp/'+name+t+'.jpg',await frame(t,back))
 continue}
 let duration=back?15.617:15.814
 const proc=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','24','-i','-','-ss',back?'182.070':'12.226','-t',String(duration),'-i',process.argv[2],'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',name+'.mp4'],{stdio:['pipe','inherit','inherit']})
 let done=once(proc,'close')
 for(let i=0;i<Math.round(duration*24);i++)if(!proc.stdin.write(await frame(i/24,back)))await once(proc.stdin,'drain')
 proc.stdin.end();if((await done)[0])throw Error(name)
 }
 }finally{await b.close()}
})()
