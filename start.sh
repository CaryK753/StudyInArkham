#!/bin/bash
set -e
cd "$(dirname "$0")"
PORT="${1:-8123}"
echo "Starting VividNovel (SPA mode) at http://127.0.0.1:${PORT}"
echo "Press Ctrl+C to stop."
python3 serve.py "${PORT}" 127.0.0.1
