#!/usr/bin/env python3
"""使用一次性本地远端验证更新安全边界，不访问真实仓库。"""
from pathlib import Path
import subprocess
import tempfile
import sys
import time
import unittest
from auto_update import update


def run(root, *args):
    return subprocess.run(['git', '-C', str(root), *args], check=True,
                          capture_output=True, text=True).stdout.strip()


class AutoUpdateTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        base = Path(self.temp.name)
        self.remote, self.writer, self.local = [base / n for n in ('remote', 'writer', 'local')]
        subprocess.run(['git', 'init', '--bare', '--initial-branch=main', str(self.remote)],
                       check=True, capture_output=True)
        for path in (self.writer, self.local):
            subprocess.run(['git', 'clone', str(self.remote), str(path)], check=True, capture_output=True)
            run(path, 'config', 'user.name', 'wwj')
            run(path, 'config', 'user.email', 'wwj@example.invalid')
        self.commit(self.writer, 'initial.txt')
        run(self.writer, 'push', 'origin', 'main')
        run(self.local, 'pull', 'origin', 'main')
        self.commit(self.writer, 'remote.txt')
        run(self.writer, 'push', 'origin', 'main')

    def tearDown(self):
        self.temp.cleanup()

    def commit(self, root, name):
        (root / name).write_text(name)
        run(root, 'add', name)
        run(root, 'commit', '-m', name)

    def test_fast_forward_and_repeat(self):
        self.assertTrue(update(self.local))
        self.assertEqual(run(self.local, 'rev-parse', 'HEAD'), run(self.writer, 'rev-parse', 'HEAD'))
        self.assertFalse(update(self.local))

    def test_untracked_and_tracked_changes_preserved(self):
        before = run(self.local, 'rev-parse', 'HEAD')
        for name in ('untracked.txt', 'initial.txt'):
            (self.local / name).write_text('local edit')
            self.assertFalse(update(self.local))
            self.assertEqual((self.local / name).read_text(), 'local edit')
        self.assertEqual(run(self.local, 'rev-parse', 'HEAD'), before)

    def test_divergence_preserved(self):
        self.commit(self.local, 'local.txt')
        before = run(self.local, 'rev-parse', 'HEAD')
        self.assertFalse(update(self.local))
        self.assertEqual(run(self.local, 'rev-parse', 'HEAD'), before)
        self.assertFalse((self.local / '.git/MERGE_HEAD').exists())

    def test_other_branch_and_detached_head(self):
        run(self.local, 'checkout', '-b', 'feature')
        self.assertFalse(update(self.local))
        run(self.local, 'checkout', '--detach')
        self.assertFalse(update(self.local))

    def test_network_failure(self):
        before = run(self.local, 'rev-parse', 'HEAD')
        run(self.local, 'remote', 'set-url', 'origin', str(self.remote / 'missing'))
        self.assertFalse(update(self.local))
        self.assertEqual(run(self.local, 'rev-parse', 'HEAD'), before)

    def test_polling_service(self):
        process = subprocess.Popen([sys.executable, str(Path(__file__).with_name('auto_update.py')),
                                    '--repo', str(self.local), '--interval', '1'],
                                   stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
        try:
            deadline = time.monotonic() + 12
            while not (self.local / 'remote.txt').exists() and time.monotonic() < deadline:
                time.sleep(0.1)
            self.assertTrue((self.local / 'remote.txt').exists())
            duplicate = subprocess.run([sys.executable, str(Path(__file__).with_name('auto_update.py')),
                                        '--repo', str(self.local), '--once'],
                                       capture_output=True, text=True, timeout=5)
            self.assertIn('已有更新服务运行', duplicate.stdout)
            self.commit(self.writer, 'next-update.txt')
            run(self.writer, 'push', 'origin', 'main')
            deadline = time.monotonic() + 12
            while not (self.local / 'next-update.txt').exists() and time.monotonic() < deadline:
                time.sleep(0.1)
            self.assertTrue((self.local / 'next-update.txt').exists())
        finally:
            process.terminate()
            process.communicate(timeout=10)
        self.assertEqual(process.returncode, 0)

    def test_pending_merge(self):
        (self.local / '.git/MERGE_HEAD').write_text(run(self.local, 'rev-parse', 'HEAD'))
        self.assertFalse(update(self.local))


if __name__ == '__main__':
    unittest.main()
