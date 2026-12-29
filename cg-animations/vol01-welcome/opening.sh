#!/bin/bash
set -eu
cd "$(dirname "$0")"
ffmpeg -loglevel error -y -framerate 24 -i "$1/%d.jpg" -ss 30.691667 -t 38.958333 -i "$2" -af 'afade=t=in:d=0.68:curve=qsin,afade=t=out:st=38.158333:d=0.8,volume=-3dB' -c:a aac -b:a 192k -c:v libx264 -preset fast -crf 20 -maxrate 5000k -bufsize 8500k -pix_fmt yuv420p -movflags +faststart -metadata comment="HPLHS – The Carol of the Old Ones. User recording 30.692–69.650." ../../assets/video/welcome-ink-v4.mp4
