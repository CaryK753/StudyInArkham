#!/usr/bin/env python3
"""
统计小说原著（assets/story/*.txt）中的高频可复用对白与短句，
用于优先规划 ElevenLabs 免费额度（10,000 chars）的高性价比配音清单。

用法示例：
  python3 tools/voice_freq_analysis.py                # 仅统计正篇（排除同人续写 6.17–6.26）
  python3 tools/voice_freq_analysis.py --all          # 包含全部 120 章
  python3 tools/voice_freq_analysis.py --min-count 3 --max-len 10
  python3 tools/voice_freq_analysis.py --split-sentences  # 额外按句号/问号/叹号切分短句
  python3 tools/voice_freq_analysis.py --json /tmp/voice_freq.json
"""
import argparse
import glob
import json
import os
import re
from collections import Counter, defaultdict

FANFIC_IDS = {f'6.{i}' for i in range(17, 27)}
PUNCT_RE = re.compile(r'[。！!？?，,、…—～~·“”"\'（）()\[\]\s]+')
ADDR_RE = re.compile(r'(邵杨|邵先生|小邵|杨哥|杨|邵杨哥)')


def norm_key(s: str) -> str:
    return PUNCT_RE.sub('', s.strip())


def load_voiced_index():
    """读取已配音的 manifest.json，按归一化文本与说话人做覆盖标记。"""
    by_key = Counter()
    by_sp_key = defaultdict(list)
    for mf in sorted(glob.glob('assets/voice/*/manifest.json')):
        ch = os.path.basename(os.path.dirname(mf))
        data = json.load(open(mf, encoding='utf-8'))
        for off, clip in data.get('clips', {}).items():
            sk = norm_key(clip.get('subtitle', ''))
            if not sk:
                continue
            by_key[sk] += 1
            by_sp_key[sk].append({
                'chapter': ch,
                'offset': off,
                'speaker': clip.get('speaker', ''),
                'lang': clip.get('lang', ''),
                'file': clip.get('file', ''),
            })
    return by_key, by_sp_key


def collect_files(include_all: bool):
    files = []
    for p in sorted(glob.glob('assets/story/*.txt')):
        ch = os.path.basename(p)[:-4]
        if not include_all and ch in FANFIC_IDS:
            continue
        files.append((ch, p))
    return files


def analyze(files, min_count: int, max_len: int, split_sentences: bool, top_n: int):
    voiced_cnt, voiced_refs = load_voiced_index()
    exact_cnt = Counter()
    key_cnt = Counter()
    key_examples = defaultdict(Counter)
    key_chapters = defaultdict(set)
    addr_cnt = Counter()
    addr_examples = defaultdict(Counter)

    total_quotes = 0
    total_chars = 0

    for ch, path in files:
        text = open(path, encoding='utf-8').read()
        for m in re.finditer(r'“([^”\n]+)”', text):
            raw = m.group(1).strip()
            total_quotes += 1
            total_chars += len(raw)

            units = re.findall(r'[^。！!？?]+[。！!？?]?', raw) if split_sentences else [raw]
            for u in units:
                u_clean = re.sub(r'\s+', '', u)
                sk = norm_key(u_clean)
                if not sk:
                    continue
                exact_cnt[u_clean] += 1
                key_cnt[sk] += 1
                key_examples[sk][u_clean] += 1
                key_chapters[sk].add(ch)
                if ADDR_RE.search(sk) and len(sk) <= 14:
                    addr_cnt[sk] += 1
                    addr_examples[sk][u_clean] += 1

    rows = []
    for sk, c in key_cnt.most_common():
        if c < min_count or len(sk) > max_len:
            continue
        ex = key_examples[sk].most_common(1)[0][0]
        rows.append({
            'key': sk,
            'example': ex,
            'count': c,
            'chapters': len(key_chapters[sk]),
            'chapter_list': sorted(key_chapters[sk]),
            'len': len(sk),
            'voiced_count': voiced_cnt[sk],
            'voiced_speakers': sorted({r['speaker'] for r in voiced_refs.get(sk, []) if r['speaker']}),
        })

    addr_rows = []
    for sk, c in addr_cnt.most_common(40):
        if c < 2:
            continue
        addr_rows.append({
            'key': sk,
            'example': addr_examples[sk].most_common(1)[0][0],
            'count': c,
            'voiced_count': voiced_cnt[sk],
        })

    return {
        'mode': 'split-sentences' if split_sentences else 'full-quotes',
        'chapters': len(files),
        'total_quotes': total_quotes,
        'total_chars': total_chars,
        'unique_keys': len(key_cnt),
        'repeated_ge2_keys': sum(1 for _, c in key_cnt.items() if c >= 2),
        'repeated_ge2_occ': sum(c for _, c in key_cnt.items() if c >= 2),
        'rows': rows[:top_n],
        'addressing_rows': addr_rows,
    }


def main():
    ap = argparse.ArgumentParser(description='分析高频可复用对白与短句')
    ap.add_argument('--all', action='store_true', help='包含同人续写 6.17–6.26')
    ap.add_argument('--min-count', type=int, default=3, help='最小出现次数（默认 3）')
    ap.add_argument('--max-len', type=int, default=12, help='最大归一化字符数（默认 12）')
    ap.add_argument('--top', type=int, default=60, help='输出前 N 条（默认 60）')
    ap.add_argument('--split-sentences', action='store_true', help='按 。！？ 切分为短句统计')
    ap.add_argument('--json', dest='json_path', help='导出 JSON 报告路径')
    args = ap.parse_args()

    files = collect_files(args.all)
    res = analyze(files, args.min_count, args.max_len, args.split_sentences, args.top)

    scope = '全部 120 章（含同人续写）' if args.all else '正篇 110 章（不含 6.17–6.26）'
    print(f'=== 高频对白统计 · {scope} · 模式: {res["mode"]} ===')
    print(f'总引号对白: {res["total_quotes"]} | 总字符: {res["total_chars"]} | 唯一规范化句式: {res["unique_keys"]}')
    print(f'重复 (>=2次) 句式: {res["repeated_ge2_keys"]} 条，覆盖 {res["repeated_ge2_occ"]} 次')
    print(f'\n{"次":>4} {"章":>3} {"已配":>5} {"长":>2}  {"示例"}  [已配说话人]')
    for r in res['rows']:
        done = f'x{r["voiced_count"]}' if r['voiced_count'] else '-'
        sp = f'  {",".join(r["voiced_speakers"])}' if r['voiced_speakers'] else ''
        print(f'{r["count"]:4d} {r["chapters"]:3d} {done:>5} {r["len"]:2d}  “{r["example"]}”{sp}')

    print('\n=== 含主角称呼（邵杨/邵先生/小邵/杨哥）的重复短句 ===')
    for r in res['addressing_rows'][:25]:
        done = f'x{r["voiced_count"]}' if r['voiced_count'] else '-'
        print(f'{r["count"]:4d} {done:>5}  “{r["example"]}”')

    if args.json_path:
        with open(args.json_path, 'w', encoding='utf-8') as f:
            json.dump(res, f, ensure_ascii=False, indent=2)
        print(f'\n已导出 JSON: {args.json_path}')


if __name__ == '__main__':
    main()
