#!/bin/bash
set -e
cd "$(dirname "$0")"
PORT="${1:-8123}"
echo "Starting VividNovel at http://127.0.0.1:${PORT}"
echo "Press Ctrl+C to stop."
python3 -m http.server "${PORT}" --bind 127.0.0.1
