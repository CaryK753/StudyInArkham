"""Inventory exported VN art; candidate counts require story review. Author: wwj."""
import argparse
import collections
import json
from pathlib import Path

from PIL import Image


def count_values(nodes, field):
    return sorted({n[field] for n in nodes if n.get(field)})


def inventory(export_dir, root):
    assets = json.loads((export_dir / 'assets.json').read_text())
    refs = set()
    for group in ['backgrounds', 'illustrations', 'props', 'portraits']:
        for item in assets[group].values():
            refs.update(item[k].split('?')[0] for k in ['src', 'interior'] if item.get(k))
    for actor in assets['characters'].values():
        for item in [actor, *actor.get('forms', {}).values()]:
            if item.get('sprite'):
                refs.add(item['sprite'].split('?')[0])
    raster = []
    absent = []
    for src in sorted(refs):
        path = root / src
        if not path.is_file():
            absent.append(src)
            continue
        if path.suffix.lower() not in {'.png', '.webp', '.jpg', '.jpeg'}:
            continue
        with Image.open(path) as image:
            image.load()
            row = {'src': src, 'size': list(image.size), 'mode': image.mode}
            if image.mode == 'RGBA':
                row['alpha'] = list(image.getchannel('A').getextrema())
            raster.append(row)
    sizes = {x['src']: x['size'] for x in raster}
    non_wide = []
    for key, item in assets['backgrounds'].items():
        size = sizes.get(item['src'].split('?')[0])
        if size and abs(size[0] / size[1] - 16 / 9) > .06:
            non_wide.append({'key': key, 'src': item['src'], 'size': size})
    volumes = []
    used_props = set()
    for number in range(1, 7):
        data = json.loads((export_dir / f'vol{number}.json').read_text())
        chapters = data['chapters']
        nodes = [n for n in data['nodes'] if n.get('text')]
        silhouettes = collections.Counter()
        voice_candidates = []
        for n in nodes:
            sp = n.get('avatarSpeaker') or n.get('speaker')
            src = assets['portraits'].get(sp, {}).get('src', '')
            if src.endswith('.svg'):
                silhouettes[sp] += 1
            excluded = any(n.get(k) for k in ['remote', 'prop', 'cutaway', 'cinema', 'stageOnly'])
            visible = any(a['id'] == sp for a in n.get('actors', []))
            if n.get('dialogue') and sp in assets['characters'] and not excluded and not visible:
                voice_candidates.append({'id': n['id'], 'speaker': sp,
                                         'thought': bool(n.get('thought')), 'feature': n.get('feature')})
        used_props.update(count_values(nodes, 'prop'))
        no_inserts = []
        for chapter in chapters:
            pages = [n for n in nodes if n['chapterId'] == chapter['id']]
            if not any(n.get('prop') or n.get('cutaway') for n in pages):
                no_inserts.append(chapter['id'])
        volumes.append({
            'id': f'vol{number}', 'canonChapters': sum(not c.get('fanfic') for c in chapters),
            'fanficChapters': sum(bool(c.get('fanfic')) for c in chapters), 'textPages': len(nodes),
            'backgrounds': count_values(nodes, 'bg'), 'props': count_values(nodes, 'prop'),
            'cgs': count_values(nodes, 'cutaway'), 'svgPortraitPages': dict(silhouettes),
            'namedPortraitOnlyCandidates': voice_candidates,
            'chaptersWithoutPropOrCg': no_inserts,
        })
    loose = sorted(str(p.relative_to(root)) for folder in ['bg', 'cg', 'props', 'sprites', 'portraits']
                   for p in (root / 'assets' / folder).rglob('*')
                   if p.suffix.lower() in {'.png', '.webp', '.jpg', '.jpeg'}
                   and str(p.relative_to(root)) not in refs)
    return {
        'version': 1, 'author': 'wwj',
        'scope': 'Volumes 1-6; canon and continuation counted separately',
        'interpretation': 'Portrait-only and no-insert counts are review candidates, not errors. '
                          'Offscreen speech, recollections, embedded companions and plain dialogue can be intentional.',
        'registered': {k: len(assets[k]) for k in ['characters', 'backgrounds', 'illustrations', 'props', 'portraits']},
        'uniqueImageRefs': sorted(refs), 'rasterImages': raster,
        'missingFiles': absent, 'nonWideBackgroundCandidates': non_wide,
        'registeredUnusedProps': sorted(set(assets['props']) - used_props),
        'unregisteredRasterFiles': loose, 'unregisteredNote': 'May include superseded versions or deliberate prototypes; do not delete automatically.',
        'volumes': volumes,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('export_dir', type=Path, help='Output from node tools/export-story.cjs')
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()
    report = inventory(args.export_dir, args.root)
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({
        'registered': report['registered'], 'images': len(report['uniqueImageRefs']),
        'raster': len(report['rasterImages']), 'missing': len(report['missingFiles']),
        'nonWideBackgroundCandidates': len(report['nonWideBackgroundCandidates']),
        'volumes': [{'id': v['id'], 'canon': v['canonChapters'], 'fanfic': v['fanficChapters']}
                    for v in report['volumes']],
    }, ensure_ascii=False))
    if report['missingFiles']:
        raise SystemExit(1)


if __name__ == '__main__':
    main()
