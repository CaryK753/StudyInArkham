#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
s=../../assets/sfx
ffmpeg -loglevel error -y -i exports/b-long.wav -i "$s/ink.wav" -i "$s/monster_growl_deep.mp3" -i "$s/colour_shimmer.wav" -i "$s/burst.wav" -i "$s/glass.wav" -i "$s/thunder.wav" -i "$s/wind.wav" -filter_complex '
[0]volume=0.82[m];
[1]atrim=duration=1.05,highpass=f=650,volume=27,afade=t=out:st=0.66:d=0.16,adelay=30:all=1[a];
[2]atrim=duration=1.62,volume=0.108,afade=t=out:st=1:d=0.62,adelay=1640:all=1[b];
[3]atrim=duration=1.72,volume=0.17,afade=t=out:st=1.45:d=0.27,adelay=2560:all=1[c];
[4]volume=0.64,adelay=7375:all=1[d];
[5]volume=0.58,adelay=8150:all=1[e];
[6]volume=0.42,adelay=8980:all=1[f];
[7]atrim=duration=1.16,volume=0.33,afade=t=out:st=0.45:d=0.71,adelay=9220:all=1[g];
[m][a][b][c][d][e][f][g]amix=inputs=8:normalize=0:duration=first,alimiter=limit=0.84:level=false:latency=true,afade=t=out:st=12.7:d=0.3[out]' -map '[out]' -ar 48000 "$1/mix.wav"
ffmpeg -loglevel error -y -framerate 24 -i "$1/%d.jpg" -i "$1/mix.wav" -c:v libx264 -pix_fmt yuv420p -crf 16 -c:a aac -b:a 256k -movflags +faststart -metadata comment="Verdi, Dies irae — Tullio Serafin, Rome Royal Opera Chorus & Orchestra (1939), transfer F. Reeder, CC BY-NC-SA 3.0, excerpt 0.270–13.270, archive.org/details/VERDIRequiem-NEWTRANSFER_201404" exports/v02-sacred-geometry-v04.mp4
