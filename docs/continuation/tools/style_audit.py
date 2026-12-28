#!/usr/bin/env python3
"""
Fine-grained Chinese stylometric analyzer & linter for VividNovel continuation.
Compares original Volumes 1-6 (and Vol 5-6 gold benchmark) against continuation chapters.
"""
import glob
import math
import os
import re
import sys
from collections import Counter

ROOT = "/Users/cary/Desktop/Fun/VividNovel"
ORIG_GLOB = os.path.join(ROOT, "assets/story/[123456].*.txt")
CONT_GLOB = os.path.join(ROOT, "docs/continuation/chapters/[6789].*.txt")

ALIEN_WORDS = [
    "那道", "毫无征兆", "微不可察", "干笑", "冷笑", "终究", "眼底", "透出",
    "微凉", "半点", "微微", "隐约", "略微", "略显", "极其", "彻底", "宛如",
    "下意识", "清清楚楚", "安安静静", "靠回椅背", "缓缓", "骤然", "瞬间",
    "脸色发白", "瞳孔", "头皮发麻", "浑身一震", "浑身发抖", "轰然", "咆哮", "嘶吼",
]

ORIG_FAV_WORDS = [
    "不过", "所以", "也许", "似乎", "而且", "但是", "可是", "如此", "然而",
    "于是", "兴许", "而已", "毕竟", "的确", "如同", "完全", "十分", "非常",
    "看到", "感到", "认为", "说道", "问道", "吐槽道", "笑道", "答道",
    "叹了口气", "点点头", "过了片刻", "反应过来",
]

PARTICLES = ["么", "吧", "啊", "呢", "呃", "嗯", "哦", "嘛", "欸", "唔", "啧", "咦"]

LABEL_CLICHES = re.compile(
    r"(傲娇|毒舌|冷静|中二|死鸭子嘴硬|咸鱼|欠揍|大魔王|路痴|温婉|端庄|敏锐|腼腆)"
)
YI_FORMULA = re.compile(
    r"(以[^，。？！；\n“”]{1,18}(?:身份|姿态|方式|名义|条理|口吻|角度|风格|性子|节奏|眼光|立场)|(?:作为|身为)[^，。？！；\n“”]{1,16}[，、的])"
)
DE_CHAIN = re.compile(r"[\u4e00-\u9fff]{1,6}的[\u4e00-\u9fff]{1,6}的[\u4e00-\u9fff]{1,4}")
DI_ADV = re.compile(r"[\u4e00-\u9fff]{2}地[\u4e00-\u9fff]")
AABB_PAT = re.compile(r"([\u4e00-\u9fff])\1([\u4e00-\u9fff])\2")


def analyze_text(txt: str):
    chars = len(re.sub(r"\s+", "", txt))
    if chars == 0:
        return {}
    lines = [l.strip() for l in txt.splitlines() if l.strip()]
    # Skip title line if it matches "6.xx ..."
    body_lines = lines[1:] if lines and re.match(r"^\d+\.\d+\s+", lines[0]) else lines
    scene_breaks = sum(1 for l in body_lines if re.match(r"^[—\-─]{2,}$", l))
    paras = [l for l in body_lines if not re.match(r"^[—\-─]{2,}$", l)]

    para_lens = [len(re.sub(r"\s+", "", p)) for p in paras]
    para_lens_sorted = sorted(para_lens)
    sent_lens = []
    for p in paras:
        for s in re.split(r"[。！？]+", p):
            sl = len(re.sub(r"\s+", "", s))
            if sl >= 2:
                sent_lens.append(sl)
    sent_lens_sorted = sorted(sent_lens)

    def pct(arr, q):
        return arr[min(len(arr) - 1, int(len(arr) * q))] if arr else 0

    d_parts = re.findall(r"“[^”]*”", txt)
    d_chars = len(re.sub(r"\s+", "", "".join(d_parts)))
    narr_txt = re.sub(r"“[^”]*”", "", txt)
    n_chars = max(1, len(re.sub(r"\s+", "", narr_txt)))

    # Dialogue mechanics
    bare_dial = 0
    tagged_dial = 0
    dial_streak = 0
    streaks_3plus = 0
    narr_rhet_q = 0
    for p in paras:
        is_bare = p.startswith("“") and p.endswith("”") and p.count("“") == 1
        if is_bare:
            bare_dial += 1
            dial_streak += 1
            if dial_streak == 3:
                streaks_3plus += 1
        else:
            dial_streak = 0
            if "“" in p:
                tagged_dial += 1
            elif p.endswith("？"):
                narr_rhet_q += 1

    # Punctuation before quote
    comma_before_q = len(re.findall(r"，“", txt))
    colon_before_q = len(re.findall(r"：“", txt))

    # Punctuation per 1k
    p1k = {
        "，": txt.count("，") * 1000 / chars,
        "。": txt.count("。") * 1000 / chars,
        "、": txt.count("、") * 1000 / chars,
        "；": txt.count("；") * 1000 / chars,
        "：": txt.count("：") * 1000 / chars,
        "？": txt.count("？") * 1000 / chars,
        "！": txt.count("！") * 1000 / chars,
        "narr！": narr_txt.count("！") * 1000 / n_chars,
        "！！": txt.count("！！"),
        "…单": len(re.findall(r"(?<!…)…(?!…)", txt)) * 1000 / chars,
        "……双": txt.count("……") * 1000 / chars,
        "——": txt.count("——") * 1000 / chars,
    }

    # Modifier bloat & morphology
    de_per_1k = txt.count("的") * 1000 / chars
    di_adv_per_1k = len(DI_ADV.findall(txt)) * 1000 / chars
    de_chain_per_10k = len(DE_CHAIN.findall(txt)) * 10000 / chars
    aabb_hits = [m.group(0) for m in AABB_PAT.finditer(txt) if m.group(1) != m.group(2)]
    aabb_per_10k = len(aabb_hits) * 10000 / chars

    # Lexical fingerprints
    alien_counts = {w: txt.count(w) for w in ALIEN_WORDS if txt.count(w) > 0}
    alien_total_10k = sum(alien_counts.values()) * 10000 / chars
    orig_fav_total_10k = sum(txt.count(w) for w in ORIG_FAV_WORDS) * 10000 / chars
    particle_10k = sum(txt.count(w) for w in PARTICLES) * 10000 / chars

    # Preference ratios
    me_cnt, ma_cnt = txt.count("么"), txt.count("吗")
    dique_cnt, queshi_cnt = txt.count("的确"), txt.count("确实")
    rutong_cnt, wanru_cnt = txt.count("如同"), txt.count("宛如")

    labels = LABEL_CLICHES.findall(txt)
    yi_hits = YI_FORMULA.findall(txt)
    parens = re.findall(r"（[^）]+）", txt)

    return {
        "chars": chars,
        "paras": len(paras),
        "para_mean": sum(para_lens) / max(1, len(para_lens)),
        "para_p50": pct(para_lens_sorted, 0.5),
        "para_p90": pct(para_lens_sorted, 0.9),
        "long_para_pct": sum(1 for x in para_lens if x > 100) * 100 / max(1, len(para_lens)),
        "short_para_pct": sum(1 for x in para_lens if x <= 18) * 100 / max(1, len(para_lens)),
        "sent_mean": sum(sent_lens) / max(1, len(sent_lens)),
        "sent_p50": pct(sent_lens_sorted, 0.5),
        "scene_breaks": scene_breaks,
        "dial_ratio": d_chars * 100 / chars,
        "bare_dial_pct": bare_dial * 100 / max(1, bare_dial + tagged_dial),
        "streaks_3plus": streaks_3plus,
        "comma_q_ratio": comma_before_q * 100 / max(1, comma_before_q + colon_before_q),
        "narr_rhet_q_10k": narr_rhet_q * 10000 / chars,
        "paren_10k": len(parens) * 10000 / chars,
        "p1k": p1k,
        "de_per_1k": de_per_1k,
        "di_adv_per_1k": di_adv_per_1k,
        "de_chain_10k": de_chain_per_10k,
        "aabb_10k": aabb_per_10k,
        "alien_10k": alien_total_10k,
        "alien_top": sorted(alien_counts.items(), key=lambda x: -x[1])[:8],
        "orig_fav_10k": orig_fav_total_10k,
        "particle_10k": particle_10k,
        "me_ratio": me_cnt * 100 / max(1, me_cnt + ma_cnt),
        "dique_vs_queshi": (dique_cnt, queshi_cnt),
        "rutong_vs_wanru": (rutong_cnt, wanru_cnt),
        "labels": labels,
        "yi_hits": yi_hits,
    }


def analyze_group(paths):
    combined = "\n———\n".join(open(p, encoding="utf-8").read() for p in paths)
    # Also compute true per-chapter scene break avg
    sbs = []
    for p in paths:
        txt = open(p, encoding="utf-8").read()
        sbs.append(len(re.findall(r"^[—\-─]{2,}$", txt, re.M)))
    res = analyze_text(combined)
    res["files"] = len(paths)
    res["avg_ch_chars"] = res["chars"] / max(1, len(paths))
    res["avg_breaks"] = sum(sbs) / max(1, len(sbs))
    return res


def fidelity_score(m, ref):
    """Score 0-100 against Vol 5-6 gold reference across 6 core axes."""
    penalties = []

    def pen(name, val, target, tol, max_p):
        diff = abs(val - target)
        if diff <= tol:
            return 0.0
        p = min(max_p, max_p * ((diff - tol) / max(tol * 2.0, 1.0)))
        if p >= 2.0:
            penalties.append((p, f"{name}: {val:.1f} (目标 {target:.1f}±{tol:.1f})"))
        return p

    score = 100.0
    # 1. Paragraph & sentence rhythm (20 pts)
    score -= pen("平均段长", m["para_mean"], ref["para_mean"], 10.0, 12.0)
    score -= pen("平均句长", m["sent_mean"], ref["sent_mean"], 6.0, 8.0)
    # 2. Dialogue mechanics (20 pts)
    score -= pen("裸对话%", m["bare_dial_pct"], ref["bare_dial_pct"], 12.0, 14.0)
    score -= pen("引号前逗号%", m["comma_q_ratio"], ref["comma_q_ratio"], 18.0, 6.0)
    # 3. Punctuation fingerprint (20 pts)
    score -= pen("顿号/1k", m["p1k"]["、"], 0.05, 0.35, 7.0)
    score -= pen("分号/1k", m["p1k"]["；"], 0.02, 0.15, 4.0)
    score -= pen("单省略号/1k", m["p1k"]["…单"], ref["p1k"]["…单"], 3.5, 5.0)
    score -= pen("逗号/1k", m["p1k"]["，"], ref["p1k"]["，"], 10.0, 4.0)
    # 4. Free-indirect & narrator voice (10 pts)
    score -= pen("旁白自问/10k", m["narr_rhet_q_10k"], ref["narr_rhet_q_10k"], 3.5, 10.0)
    # 5. Modifier bloat (12 pts — only penalize EXCESS bloat above original, not cleaner prose)
    if m["di_adv_per_1k"] > ref["di_adv_per_1k"] + 1.5:
        score -= pen("XX地副词偏多/1k", m["di_adv_per_1k"], ref["di_adv_per_1k"], 1.5, 6.0)
    if m["de_chain_10k"] > ref["de_chain_10k"] + 6.0:
        score -= pen("连的定语偏多/10k", m["de_chain_10k"], ref["de_chain_10k"], 6.0, 6.0)
    # 6. Lexical DNA & alien words (18 pts)
    score -= pen("异味词/10k", m["alien_10k"], ref["alien_10k"], 5.0, 10.0)
    score -= pen("原著偏好词/10k", m["orig_fav_10k"], ref["orig_fav_10k"], 20.0, 5.0)
    score -= pen("语气词/10k", m["particle_10k"], ref["particle_10k"], 40.0, 3.0)

    # Hard rule deductions
    if m["labels"]:
        score -= min(5.0, len(m["labels"]) * 2.0)
        penalties.append((len(m["labels"]) * 2.0, f"刻板标签词: {m['labels']}"))
    if m["yi_hits"]:
        score -= min(5.0, len(m["yi_hits"]) * 2.5)
        penalties.append((len(m["yi_hits"]) * 2.5, f"公式句: {m['yi_hits']}"))
    if m["p1k"]["！！"] > 0:
        score -= 3.0
        penalties.append((3.0, f"双感叹号: {m['p1k']['！！']}"))

    penalties.sort(reverse=True)
    return max(0.0, round(score, 1)), penalties


def print_profile(title, m):
    p = m["p1k"]
    print(f"【{title}】 chars={m['chars']:,} | para_mean={m['para_mean']:.1f} (p50={m['para_p50']}, >100字={m['long_para_pct']:.1f}%) | sent_mean={m['sent_mean']:.1f}")
    print(f"  对话: 占比={m['dial_ratio']:.1f}% | 裸对话={m['bare_dial_pct']:.1f}% | 3+连打={m['streaks_3plus']} | 引号前逗号={m['comma_q_ratio']:.1f}% | 旁白自问={m['narr_rhet_q_10k']:.2f}/10k")
    print(f"  标点/1k: ，={p['，']:.1f} 。={p['。']:.1f} 、={p['、']:.2f} ；={p['；']:.2f} ：={p['：']:.2f} ？={p['？']:.2f} ！={p['！']:.2f}(旁白{p['narr！']:.2f}) …单={p['…单']:.2f} ……双={p['……双']:.2f}")
    print(f"  构词: 的/1k={m['de_per_1k']:.1f} | XX地/1k={m['di_adv_per_1k']:.2f} | 连的/10k={m['de_chain_10k']:.1f} | AABB/10k={m['aabb_10k']:.1f} | 么/(么+吗)={m['me_ratio']:.1f}%")
    print(f"  词库/10k: 原著偏好={m['orig_fav_10k']:.1f} | 语气词={m['particle_10k']:.1f} | 异味词={m['alien_10k']:.1f} {m['alien_top'][:5]}")


def main():
    orig_all = sorted([p for p in glob.glob(ORIG_GLOB) if not re.search(r"6\.(1[789]|2[0-6])\.txt$", p)])
    # Main chapters of Vol 5-6 (excluding pure script interludes/extras/alt)
    orig_v56 = [p for p in orig_all if re.match(r"^[56]\.\d+\.txt$", os.path.basename(p))]
    cont_paths = sorted(glob.glob(CONT_GLOB))

    ref_all = analyze_group(orig_all)
    ref_v56 = analyze_group(orig_v56)
    cont_all = analyze_group(cont_paths)

    print("=== 基准语料画像 ===")
    print_profile(f"原著全六卷 ({len(orig_all)}篇)", ref_all)
    print_profile(f"原著卷五–六正章基准 ({len(orig_v56)}篇)", ref_v56)
    print_profile(f"续写当前汇总 ({len(cont_paths)}篇)", cont_all)
    tot_score, tot_pens = fidelity_score(cont_all, ref_v56)
    print(f"\n>>> 续写整体原著贴合度评分: {tot_score:.1f} / 100")
    for _, msg in tot_pens[:8]:
        print(f"    - 扣分项: {msg}")

    print("\n=== 逐章诊断（对照原著卷五–六基准） ===")
    for p in cont_paths:
        fn = os.path.basename(p)
        m = analyze_text(open(p, encoding="utf-8").read())
        sc, pens = fidelity_score(m, ref_v56)
        top_p = "; ".join(msg for _, msg in pens[:4])
        print(f"{fn:9s} | 分={sc:5.1f} | 字={m['chars']:4d} | 段均={m['para_mean']:4.1f} | 裸对={m['bare_dial_pct']:4.1f}% | 、={m['p1k']['、']:.2f} | …单={m['p1k']['…单']:.2f} | 自问={m['narr_rhet_q_10k']:.1f} | 地={m['di_adv_per_1k']:.1f} | 异味={m['alien_10k']:.1f}")
        if top_p:
            print(f"          主扣分: {top_p}")


if __name__ == "__main__":
    main()
