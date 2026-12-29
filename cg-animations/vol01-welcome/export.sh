#!/bin/bash
set -eu
cd "$(dirname "$0")"
ffmpeg -loglevel error -y -framerate 24 -i "$1/%d.jpg" -ss 39.65 -t 30 -i "$2" -af 'afade=t=in:d=0.1,afade=t=out:st=29.2:d=0.8,volume=-3dB' -c:a aac -b:a 192k -c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p -movflags +faststart -metadata comment="Storyboard study, HPLHS – The Carol of the Old Ones. User recording 39.650–69.650." welcome-animatic.mp4
