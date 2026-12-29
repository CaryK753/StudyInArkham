const {chromium}=require('playwright'),fs=require('fs'),{pathToFileURL}=require('url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage()
 await p.route('http://film.local/**',r=>r.fulfill({path:__dirname+'/'+require('path').basename(r.request().url())}));await p.goto('http://film.local/1.png')
 await p.addScriptTag({path:__dirname+"/motion.js"})
 await p.addScriptTag({path:__dirname+"/gate.js"})
 await p.addScriptTag({path:__dirname+'/film.js'})
 await p.evaluate(()=>setup())
 for(let i=0;i<312;i++)fs.writeFileSync(process.argv[2]+'/'+i+'.jpg',Buffer.from(await p.evaluate(f=>frameAt(f),i),'base64'))
 }finally{await b.close()}
})()
