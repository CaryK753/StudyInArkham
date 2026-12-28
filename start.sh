#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
PORT=8123
AUTO_UPDATE="${AUTO_UPDATE:-1}"
UPDATE_INTERVAL="${UPDATE_INTERVAL:-60}"
while [[ $# -gt 0 ]]; do
  case "$1" in
    --no-update) AUTO_UPDATE=0; shift ;;
    --update-interval)
      [[ $# -ge 2 ]] || { echo '缺少更新间隔' >&2; exit 2; }
      UPDATE_INTERVAL="$2"; shift 2 ;;
    --help|-h)
      echo '用法：./start.sh [端口] [--no-update] [--update-interval 秒]'
      exit 0 ;;
    *)
      [[ "$1" =~ ^[0-9]+$ ]] || { echo "未知参数：$1" >&2; exit 2; }
      PORT="$1"; shift ;;
  esac
done
[[ "$PORT" =~ ^[0-9]{1,5}$ ]] && ((10#$PORT >= 1 && 10#$PORT <= 65535)) || { echo '端口必须为 1–65535' >&2; exit 2; }
[[ "$UPDATE_INTERVAL" =~ ^[0-9]{1,8}$ ]] && ((10#$UPDATE_INTERVAL > 0)) || { echo '更新间隔必须为正整数' >&2; exit 2; }
command -v python3 >/dev/null || { echo '请先安装 Python 3' >&2; exit 1; }
SERVER_PID=''
UPDATER_PID=''
cleanup() {
  trap - EXIT INT TERM
  [[ -z "$SERVER_PID" ]] || kill "$SERVER_PID" 2>/dev/null || true
  [[ -z "$UPDATER_PID" ]] || kill "$UPDATER_PID" 2>/dev/null || true
  [[ -z "$SERVER_PID" ]] || wait "$SERVER_PID" 2>/dev/null || true
  [[ -z "$UPDATER_PID" ]] || wait "$UPDATER_PID" 2>/dev/null || true
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
echo "启动 VividNovel：http://127.0.0.1:${PORT}，按 Ctrl+C 停止"
python3 serve.py "$PORT" 127.0.0.1 &
SERVER_PID=$!
# 服务器正常启动后才允许更新工作区。
sleep 0.3
kill -0 "$SERVER_PID" 2>/dev/null || { wait "$SERVER_PID"; exit 1; }
if [[ "$AUTO_UPDATE" == 1 ]]; then
  python3 tools/auto_update.py --interval "$UPDATE_INTERVAL" &
  UPDATER_PID=$!
else
  echo '自动更新已关闭'
fi
wait "$SERVER_PID"
