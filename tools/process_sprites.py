#!/usr/bin/env python3
"""
Convert chroma-green (#00CC55-like) raw visual novel character portraits
into crisp transparent RGBA PNGs with flood-fill edge cleanup and green despill.
"""
import os
import sys
import numpy as np
from PIL import Image
from collections import deque

RAW_DIR = "/Users/cary/Desktop/Fun/VividNovel/assets/raw"
OUT_DIR = "/Users/cary/Desktop/Fun/VividNovel/assets/sprites"
os.makedirs(OUT_DIR, exist_ok=True)


def remove_chroma_green(img_path: str, out_path: str):
    im = Image.open(img_path).convert("RGBA")
    arr = np.array(im, dtype=np.float32)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Sample background color from the four corners
    corners = np.concatenate([
        arr[:12, :12, :3].reshape(-1, 3),
        arr[:12, -12:, :3].reshape(-1, 3),
        arr[-12:, :12, :3].reshape(-1, 3),
        arr[-12:, -12:, :3].reshape(-1, 3),
    ], axis=0)
    bg = np.median(corners, axis=0)

    # Color distance to sampled background + green dominance
    dist = np.sqrt((r - bg[0]) ** 2 + (g - bg[1]) ** 2 + (b - bg[2]) ** 2)
    green_excess = g - np.maximum(r, b)
    is_bg_candidate = (dist < 115) | ((green_excess > 38) & (g > 110))

    # Flood-fill from outer border so interior green details (eyes/ties) stay intact
    visited = np.zeros((h, w), dtype=bool)
    q = deque()
    for x in range(w):
        if is_bg_candidate[0, x]:
            visited[0, x] = True
            q.append((0, x))
        if is_bg_candidate[h - 1, x]:
            visited[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(h):
        if is_bg_candidate[y, 0]:
            visited[y, 0] = True
            q.append((y, 0))
        if is_bg_candidate[y, w - 1]:
            visited[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
                if is_bg_candidate[ny, nx]:
                    visited[ny, nx] = True
                    q.append((ny, nx))

    # Also remove isolated bright-green trapped pockets (e.g., between arm and torso)
    trapped_green = (dist < 72) & (green_excess > 45) & (g > 125)
    bg_mask = visited | trapped_green

    alpha = np.where(bg_mask, 0.0, 255.0)

    # Soft feathering & green despill around foreground boundary (pure numpy dilation)
    def dilate(mask, iterations=1):
        out = mask.copy()
        for _ in range(iterations):
            p = np.pad(out, 1, mode='constant', constant_values=False)
            out = (
                p[1:-1, 1:-1]
                | p[:-2, 1:-1]
                | p[2:, 1:-1]
                | p[1:-1, :-2]
                | p[1:-1, 2:]
                | p[:-2, :-2]
                | p[:-2, 2:]
                | p[2:, :-2]
                | p[2:, 2:]
            )
        return out

    edge = dilate(bg_mask, iterations=3) & (~bg_mask)
    if np.any(edge):
        # Soft alpha ramp on immediate green-tinted edge pixels
        ramp = np.clip((dist[edge] - 42.0) / 70.0, 0.0, 1.0)
        soft_mask = green_excess[edge] > 18
        e_alpha = alpha[edge]
        e_alpha[soft_mask] = 255.0 * ramp[soft_mask]
        alpha[edge] = e_alpha

        # Green despill
        g_new = np.minimum(arr[:, :, 1], np.maximum(arr[:, :, 0], arr[:, :, 2]) + 4.0)
        arr[edge, 1] = np.where(green_excess[edge] > 6, g_new[edge], arr[edge, 1])

    # Gentle despill for any residual spill anywhere near edges
    edge2 = dilate(bg_mask, iterations=5) & (~bg_mask)
    if np.any(edge2):
        g_cap = (arr[edge2, 0] + arr[edge2, 2]) * 0.52 + 8.0
        spill = arr[edge2, 1] > g_cap
        vals = arr[edge2, 1]
        vals[spill] = g_cap[spill]
        arr[edge2, 1] = vals

    arr[:, :, 3] = np.clip(alpha, 0, 255)

    # Crop tightly with slight bottom-aligned padding
    out = Image.fromarray(arr.astype(np.uint8), "RGBA")
    bbox = out.getbbox()
    if bbox:
        l, t, right, bot = bbox
        pad_x = int((right - l) * 0.04)
        pad_t = int((bot - t) * 0.03)
        l = max(0, l - pad_x)
        right = min(w, right + pad_x)
        t = max(0, t - pad_t)
        out = out.crop((l, t, right, bot))

    # Resize to crisp max height 1100px for smooth fast Web Canvas rendering
    max_h = 1100
    if out.height > max_h:
        ratio = max_h / out.height
        out = out.resize((int(out.width * ratio), max_h), Image.Resampling.LANCZOS)

    out.save(out_path, "PNG", optimize=True)
    print(f"Processed {os.path.basename(img_path)} -> {os.path.basename(out_path)} ({out.width}x{out.height})")


if __name__ == "__main__":
    targets = sys.argv[1:] if len(sys.argv) > 1 else sorted(os.listdir(RAW_DIR))
    for fn in targets:
        if not fn.lower().endswith((".jpg", ".jpeg", ".png")):
            continue
        stem = os.path.splitext(fn)[0]
        remove_chroma_green(os.path.join(RAW_DIR, fn), os.path.join(OUT_DIR, f"{stem}.png"))
