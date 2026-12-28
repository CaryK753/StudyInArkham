#!/usr/bin/env python3
"""生成独立 Pages 静态目录，不修改 Vercel 源文件。"""
import argparse
import json
from pathlib import Path
import shutil
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]


def build(output, base):
    if not base.startswith('/') or not base.endswith('/') or any(c in base for c in '<>"?#'):
        raise ValueError('base 必须是以 / 开始和结束的 URL 路径')
    output = output.resolve()
    if output == ROOT or ROOT in output.parents and output.name != '_site':
        raise ValueError('项目内输出目录必须命名为 _site')
    # 不清空用户目录；只写入明确列出的发布文件。
    output.mkdir(parents=True, exist_ok=True)
    for name in ('assets', 'css', 'js'):
        shutil.copytree(ROOT / name, output / name, dirs_exist_ok=True)
    for name in ('index.html', '404.html', 'sw.js', 'manifest.webmanifest'):
        shutil.copy2(ROOT / name, output / name)
    for name in ('index.html', '404.html'):
        path = output / name
        html = path.read_text()
        html = html.replace('<base href="/" />', f'<base href="{base}" />')
        html = html.replace('href="/assets/', 'href="assets/').replace('href="/manifest', 'href="manifest')
        html = html.replace('href="/"', f'href="{base}"')
        html = html.replace("(location.href = '/')", f'(location.href = {json.dumps(base).replace(chr(34), "&quot;")})')
        config = json.dumps({'base': base, 'hash': True})
        html = html.replace('<head>', f'<head>\n  <script>window.VN_DEPLOY = {config};</script>')
        path.write_text(html)
    (output / '.nojekyll').touch()
    print(f'Pages output: {output}, base: {base}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT / '_site')
    parser.add_argument('--base', default='/StudyInArkham/')
    parser.add_argument('--url', help='由 configure-pages 提供的站点 URL，优先于 --base')
    args = parser.parse_args()
    base = urlparse(args.url).path.rstrip('/') + '/' if args.url else args.base
    build(args.output, base)
