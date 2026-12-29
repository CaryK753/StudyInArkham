#!/usr/bin/env python3
"""为书架生成按内容寻址的缩略封面；不改原图。作者：wwj"""
from pathlib import Path
import hashlib
import re
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]

def build():
    page = ROOT / 'index.html'
    html = page.read_text()
    folder = ROOT / 'assets' / 'covers'
    folder.mkdir(exist_ok=True)
    def replace(match):
        tag = match[0]
        src = re.search(r'src="([^"]+)"', tag)[1]
        data = (ROOT / src).read_bytes()
        digest = hashlib.sha256(data).hexdigest()[:10]
        stem = Path(src).stem
        outputs = []
        with Image.open(ROOT / src) as image:
            for width in (320, 640):
                path = folder / f'{stem}-{digest}-{width}.webp'
                image.convert('RGB').resize((width, width * 3 // 2), Image.Resampling.LANCZOS).save(path, quality=87)
                outputs.append(f'{path.relative_to(ROOT)} {width}w')
        tag = re.sub(r' (?:srcset|sizes)="[^"]*"', '', tag)
        return tag.replace('>', f' srcset="{", ".join(outputs)}" sizes="(max-width:760px) 42vw, (max-width:1100px) 27vw, 22vw">')
    html = re.sub(r'<img src="assets/volume-[^"]+"[^>]+>', replace, html)
    page.write_text(html)

if __name__ == '__main__':
    build()
