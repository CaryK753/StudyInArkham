#!/bin/bash
set -eu
cd "$(dirname "$0")/.."

FRAMES_DIR="$1"
AUDIO_SRC="${2:-/Users/cary/Music/网易云音乐/Carlos Viola - Crows Over The City.mp3}"
OUT_MP4="${3:-exports/vol02-investigator-op-v01.mp4}"

mkdir -p "$(dirname "$OUT_MP4")"

/opt/homebrew/bin/ffmpeg -loglevel error -y \
  -framerate 24 -i "$FRAMES_DIR/%d.jpg" \
  -i "$AUDIO_SRC" \
  -t 72.166667 \
  -af 'afade=t=in:d=0.45:curve=qsin,afade=t=out:st=71.2:d=0.96,volume=-2dB' \
  -c:a aac -b:a 192k \
  -c:v libx264 -preset fast -crf 18 -maxrate 6000k -bufsize 10000k \
  -pix_fmt yuv420p -movflags +faststart \
  -metadata title="第二卷 OP · 调查员初体验" \
  -metadata comment="Carlos Viola - Crows Over The City (The Last Door OST style pixel opening)" \
  "$OUT_MP4"

echo "Exported: $OUT_MP4"
