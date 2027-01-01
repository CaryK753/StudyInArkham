"""Verify the encoded subtitle at each cue against a separately rendered text mask."""
import re
import os
import subprocess as sp
from pathlib import Path
import numpy as np
import sys
os.chdir(Path(__file__).parent)
target=sys.argv[1] if len(sys.argv)>1 else '../../assets/video/vol04-windmills.mp4'
song=Path('../../assets/bgm/windmills-of-your-mind.mp3')
lrc=next(p for d in ['Downloads','Music/网易云音乐'] for p in (Path.home()/d).glob('*Windmills Of Your Mind.lrc'))
cue=[round((int(m)*60+float(s)+.69)*24) for m,s in re.findall(r'^\[(\d+):([.\d]+)\]',lrc.read_text(),re.M)]
assert len(cue)==52
def extract(args):
    return sp.check_output(['ffmpeg','-v','error',*args])
def audio(name):
    return np.frombuffer(extract(['-i',name,'-vn','-ar','12000','-ac','1','-f','f32le','-']),np.float32)
count=int(sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',target]))
assert count==5655
reference=sp.check_output(['node','-e',"""
const c=require('@napi-rs/canvas').createCanvas(1280,720).getContext('2d')
for(const f of JSON.parse(process.argv[1])){
 c.fillStyle='#000';c.fillRect(0,0,1280,720)
 require('./verse.cjs')(c,f/24)
 process.stdout.write(c.getImageData(0,592,1280,96).data)
}""",str(cue)])
mask=np.frombuffer(reference,np.uint8).reshape((52,96,1280,4))[:,:,:,1]
sel='+'.join(f'eq(n\\,{n})' for n in cue)
frames=np.frombuffer(extract(['-i',target,'-an','-vf',f'select={sel},crop=1280:96:0:592','-fps_mode','passthrough','-pix_fmt','gray','-f','rawvideo','-']),np.uint8).reshape(mask.shape)
for band in [slice(0,45),slice(45,96)]:
    score=[]
    for a,b in zip(mask[:,band],frames[:,band]):
        glyph=a>156
        assert glyph.sum()>50
        score.append(b[glyph].mean()-b[a<12].mean())
    print('captions',len(score),'minimum contrast',min(score))
    assert min(score)>80
x,y=audio(song),audio(target)
for t in [6,14,17,21,25,36,51,61,81,108,110,111,113,115,117,152,166,182,188,194,198,201,205,212,222]:
    k=t*12000
    delta=np.correlate(x[k-1200:k+7200],y[k:k+6000],'valid').argmax()-1200
    print(t,delta/12)
    assert abs(delta)<12
