from pathlib import Path
import subprocess as sp
import os
os.chdir(Path(__file__).parent)
song, = (Path.home()/'Downloads').glob('*Windmills Of Your Mind.mp3')
def ff(*args):
    sp.run(['ffmpeg','-loglevel','error','-y',*args],check=True)
times=[0,12.226,28.04,42.1,60.58,79.03,97.23,114.92,129.01,146.76,160.8,182.07,197.69,211.65,235.6361]
for n,src in [(12,'begin'),(182,'return')]:
    ff('-i',src+'.mp4','-map','0:v','-c','copy',f'/tmp/ed{n}.mp4')
# Decode each reel independently to avoid inheriting the preceding reel's range.
inputs=[]
for a,z in zip(times,times[1:]):
    clip=f'/tmp/ed{int(a)}.mp4'
    count=int(sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',clip]))
    if count!=round(z*24)-round(a*24):
        raise ValueError([clip,count,round(z*24)-round(a*24)])
    inputs.append(clip)
overlay=sp.Popen(['node','destiny.cjs'],stdout=sp.PIPE)
pipe=overlay.stdout.fileno()
encoder=sp.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-s','1280x720',
    '-pix_fmt','yuv420p','-framerate','24','-i','-',
    '-f','rawvideo','-s','1280x720','-pix_fmt','rgba','-framerate','24','-i',f'pipe:{pipe}',
    '-i',song,'-filter_complex','[0:v][1:v]overlay=shortest=1:format=yuv420[out]',
    '-map','[out]','-map','2:a',
    '-c:v','libx264','-preset','veryfast','-crf','19','-maxrate','3000k','-bufsize','5400k',
    '-c:a','aac','-b:a','192k','-movflags','+faststart','windmills-v5.mp4'],stdin=sp.PIPE,pass_fds=(pipe,))
overlay.stdout.close()
try:
    for clip in inputs:
        sp.run(['ffmpeg','-loglevel','error','-i',clip,'-an','-vf','scale=in_range=auto:out_range=tv',
                '-pix_fmt','yuv420p','-f','rawvideo','-'],stdout=encoder.stdin,check=True)
finally:
    encoder.stdin.close()
    if encoder.wait(): raise RuntimeError('encode')
if overlay.wait(): raise RuntimeError('overlay')
target='windmills-v5.mp4'
frames=int(sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',target]))
if frames!=round(times[-1]*24):
    raise ValueError(frames)
