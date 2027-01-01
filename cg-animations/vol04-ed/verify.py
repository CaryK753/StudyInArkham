from pathlib import Path
import numpy as np
import subprocess as sp
import os
os.chdir(Path(__file__).parent)
target='../../assets/video/vol04-windmills.mp4'
def extract(args):
    return sp.check_output(['ffmpeg','-v','error',*args])
def frames(*args):
    return np.frombuffer(extract([*args,'-an','-vf','scale=80:45','-pix_fmt','gray','-f','rawvideo','-']),np.uint8).reshape((-1,45,80))
def audio(name):
    return np.frombuffer(extract(['-i',name,'-vn','-ar','12000','-ac','1','-f','f32le','-']),np.float32)
master=frames('-i',target)
print(len(master),flush=True)
start=0
for n in [0,12,28,42,60,79,97,114,129,146,160,182,197,211]:
    ref=frames('-i',f'/tmp/ed{n}.mp4')
    compare=master[start:start+len(ref)]
    err=np.abs(compare.astype(float)-ref).mean(axis=(1,2))
    print(n,len(ref),round(err.mean(),2),round(err.max(),2),flush=True)
    if err.max()>12:
        raise ValueError(n)
    start+=len(ref)
assert start==len(master)==round(235.6361*24)
song,=(Path.home()/'Downloads').glob('*Windmills Of Your Mind.mp3')
x,y=audio(song),audio(target)
for t in [6,17,48,81,118,152,188,222]:
    k=t*12000
    delta=np.correlate(x[k-1200:k+7200],y[k:k+6000],'valid').argmax()-1200
    print(t,delta/12)
    assert abs(delta)<12
