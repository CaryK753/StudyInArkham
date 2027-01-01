const fs=require('node:fs'),{GlobalFonts}=require('@napi-rs/canvas')
GlobalFonts.registerFromPath('/System/Library/Fonts/Supplemental/Georgia Italic.ttf','Verse')
GlobalFonts.registerFromPath(process.env.HOME+'/Library/Fonts/AlibabaPuHuiTi-2-55-Regular.otf','Mandarin')
const home=[process.env.HOME+'/Downloads/',process.env.HOME+'/Music/网易云音乐/'].find(dir=>fs.existsSync(dir)&&fs.readdirSync(dir).some(n=>n.endsWith('The Windmills Of Your Mind.lrc')))
if(!home)throw Error('Missing Windmills LRC')
const files=fs.readdirSync(home).filter(n=>n.endsWith('The Windmills Of Your Mind.lrc'))
if(files.length!==1)throw Error('Missing or ambiguous Windmills LRC')
const zh=fs.readFileSync('lyrics.zh.txt','utf8').trim().split(/\r?\n/)
const lyrics=[...fs.readFileSync(home+files[0],'utf8').matchAll(/^\[(\d+):(\d+\.\d+)\](.+)$/gm)]
 .map(([,min,sec,text],i)=>({t:60*min+Number(sec),en:text.trim().replace(/\bit ?'s (face|own)/g,'its $1').replace("that 's","that’s"),zh:zh[i]}))
if(lyrics.length!==zh.length||lyrics.some((v,i)=>!v.zh||i&&v.t<=lyrics[i-1].t))throw Error('Check verse pairing')
module.exports=function verse(c,t){
 const i=lyrics.findLastIndex(l=>l.t<=t)
 if(i<0)return
 const {t:start,en,zh}=lyrics[i],end=lyrics[i+1]?.t??221.35
 if(t>end)return
 c.save()
 const g=c.createLinearGradient(0,491,0,720)
 g.addColorStop(0,'#06091500');g.addColorStop(.68,'#040914ba');g.addColorStop(1,'#04080ee6')
 c.globalAlpha=Math.min(1,(t-12.22)*2,(221.35-t)*1.6)
 c.fillStyle=g;c.fillRect(0,491,1280,230)
 c.globalAlpha*=Math.min(1,(t-start)*6.5,(end-t)*7.5)
 c.textAlign='center';c.shadowColor='#080509';c.shadowBlur=6;c.shadowOffsetY=2
 c.fillStyle='#ffedc1';c.font='italic 26px Verse';c.letterSpacing='.5px';c.fillText(en,640,626)
 c.fillStyle='#fff9ee';c.font='29px Mandarin';c.letterSpacing='2px';c.fillText(zh,640,674)
 c.restore()
}
