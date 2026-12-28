#!/usr/bin/env python3
"""定时安全快进 origin/main；不覆盖本地修改、不创建合并提交。"""
import argparse
import fcntl
import os
from pathlib import Path
import signal
import subprocess
import threading
from datetime import datetime

ROOT = Path(__file__).resolve().parents[1]
STOP = threading.Event()


def log(message):
    print(f'[{datetime.now():%Y-%m-%d %H:%M:%S}] 自动更新：{message}', flush=True)


def git(root, *args):
    env = dict(os.environ, GIT_TERMINAL_PROMPT='0', GIT_MERGE_AUTOEDIT='no')
    return subprocess.run(['git', '-C', str(root), *args], env=env,
                          text=True, capture_output=True, timeout=45, check=True).stdout.strip()


def update(root):
    try:
        if git(root, 'branch', '--show-current') != 'main':
            log('跳过：当前分支不是 main')
            return False
        if git(root, 'status', '--porcelain', '--untracked-files=normal'):
            log('跳过：存在本地未提交或未跟踪文件')
            return False
        git_dir = Path(git(root, 'rev-parse', '--absolute-git-dir'))
        if any((git_dir / name).exists() for name in
               ('MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'rebase-merge', 'rebase-apply')):
            log('跳过：存在未完成的 Git 操作')
            return False
        git(root, 'fetch', '--no-tags', 'origin', 'refs/heads/main')
        target = git(root, 'rev-parse', 'FETCH_HEAD')
        before = git(root, 'rev-parse', 'HEAD')
        if before == target:
            log('已是最新版本')
            return False
        # 拉取期间用户可能编辑文件，再检查一次。
        if git(root, 'branch', '--show-current') != 'main' or git(root, 'status', '--porcelain'):
            log('跳过：拉取期间工作区发生变化')
            return False
        try:
            git(root, 'merge-base', '--is-ancestor', before, target)
        except subprocess.CalledProcessError:
            log('跳过：本地领先或与远端分叉，请手动处理')
            return False
        git(root, 'merge', '--ff-only', target)
        log(f'已快进合并 {before[:8]} → {target[:8]}；刷新页面加载新内容')
        return True
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired, OSError) as exc:
        # 不输出远端 URL 或 Git 原始错误，以免日志泄露凭据。
        log(f'检查失败（{type(exc).__name__}），保持本地状态，下次重试')
        return False


def positive(value):
    number = int(value)
    if number < 1:
        raise argparse.ArgumentTypeError('间隔必须大于 0 秒')
    return number


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', type=Path, default=ROOT)
    parser.add_argument('--interval', type=positive, default=60)
    parser.add_argument('--once', action='store_true')
    args = parser.parse_args()
    root = args.repo.resolve()
    try:
        git_dir = Path(git(root, 'rev-parse', '--absolute-git-dir'))
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired, OSError):
        parser.error('无法读取 Git 工作区，请检查 Git 安装和仓库路径')
    with (git_dir / 'vividnovel-update.lock').open('w') as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            log('已有更新服务运行，本次退出')
            return
        for sig in (signal.SIGINT, signal.SIGTERM):
            signal.signal(sig, lambda *_: STOP.set())
        log(f'监听 origin/main，间隔 {args.interval} 秒')
        while not STOP.is_set():
            update(root)
            if args.once or STOP.wait(args.interval):
                break
        log('服务已停止')


if __name__ == '__main__':
    main()
