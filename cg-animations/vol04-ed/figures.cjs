const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 let p=await b.newPage();p.on('pageerror',console.error)
 await p.goto('http://127.0.0.1:8394/cg-animations/vol04-ed/symbols.html')
 await p.waitForFunction(()=>window.drawAt!==undefined)
 fs.mkdirSync('/tmp/ed-symbols',{recursive:true})
 for(let [a,z] of [[48.74,56.779],[103.14,111.537]]){
 for(let f=Math.floor(a*24);f<=Math.ceil(z*24);f++){
 const data=await p.evaluate(f=>{drawAt(f/24);return document.querySelector('canvas').toDataURL().split(',')[1]},f)
 fs.writeFileSync('/tmp/ed-symbols/'+f+'.png',Buffer.from(data,'base64'))
 }
 console.log(z)
 }
 }finally{await b.close()}
})()
