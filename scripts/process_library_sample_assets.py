# -*- coding: utf-8 -*-
"""Copy sample textures and chroma-key magenta cut-outs into remotion public/images/library_samples."""
from __future__ import annotations

from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

SRC = Path(r"C:\Users\rouma\.cursor\projects\c-Dipankar-Balak-Thakur-AI-Studio\assets")
DST = Path(r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\library_samples")
DST.mkdir(parents=True, exist_ok=True)


def to_png(name_in: str, name_out: str) -> None:
    im = Image.open(SRC / name_in).convert("RGB")
    im.save(DST / name_out, "PNG")
    print("texture", name_out, im.size)


def rgb_hue_sat_val(arr: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    r = arr[:, :, 0].astype(np.float32) / 255.0
    g = arr[:, :, 1].astype(np.float32) / 255.0
    b = arr[:, :, 2].astype(np.float32) / 255.0
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    df = mx - mn + 1e-6
    h = np.zeros_like(mx)
    mask = mx == r
    h[mask] = ((g - b) / df)[mask]
    mask = mx == g
    h[mask] = 2.0 + ((b - r) / df)[mask]
    mask = mx == b
    h[mask] = 4.0 + ((r - g) / df)[mask]
    h = (h / 6.0) % 1.0
    s = (mx - mn) / (mx + 1e-6)
    return h, s, mx


def chroma_magenta(name_in: str, name_out: str) -> None:
    im = Image.open(SRC / name_in).convert("RGBA")
    arr = np.array(im)
    h, s, v = rgb_hue_sat_val(arr)
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)
    lum = 0.3 * r + 0.59 * g + 0.11 * b
    mag_score = (r + b) - 2 * g
    is_mag = (
        ((h > 0.70) | (h < 0.06))
        & (s > 0.28)
        & (v > 0.28)
    ) | ((mag_score > 70) & (r > 80) & (b > 70) & (g < 170))
    # JPEG dirt sitting on the magenta field
    mag_dilated = is_mag.copy()
    mag_dilated[1:, :] |= is_mag[:-1, :]
    mag_dilated[:-1, :] |= is_mag[1:, :]
    mag_dilated[:, 1:] |= is_mag[:, :-1]
    mag_dilated[:, :-1] |= is_mag[:, 1:]
    is_speckle = (lum < 90) & mag_dilated
    bg_seed = is_mag | is_speckle

    hh, ww = bg_seed.shape
    visited = np.zeros((hh, ww), dtype=bool)
    keep_bg = np.zeros((hh, ww), dtype=bool)
    q: deque[tuple[int, int]] = deque()
    for x in range(ww):
        q.append((0, x))
        q.append((hh - 1, x))
    for y in range(hh):
        q.append((y, 0))
        q.append((y, ww - 1))
    while q:
        y, x = q.popleft()
        if y < 0 or y >= hh or x < 0 or x >= ww or visited[y, x]:
            continue
        visited[y, x] = True
        if not bg_seed[y, x]:
            continue
        keep_bg[y, x] = True
        q.append((y - 1, x))
        q.append((y + 1, x))
        q.append((y, x - 1))
        q.append((y, x + 1))

    alpha = arr[:, :, 3].astype(np.float32)
    alpha[keep_bg] = 0
    # Feather: any remaining magenta-ish fringe
    fringe = is_mag & (~keep_bg)
    alpha[fringe] = np.minimum(alpha[fringe], 40)
    # 1px soften against bg
    near = np.zeros_like(keep_bg)
    near[1:, :] |= keep_bg[:-1, :]
    near[:-1, :] |= keep_bg[1:, :]
    near[:, 1:] |= keep_bg[:, :-1]
    near[:, :-1] |= keep_bg[:, 1:]
    edge = near & (~keep_bg)
    alpha[edge] *= 0.35
    arr[:, :, 3] = np.clip(alpha, 0, 255).astype(np.uint8)
    Image.fromarray(arr).save(DST / name_out, "PNG")
    print("cutout", name_out, im.size, "transparent", int((arr[:, :, 3] == 0).mean() * 100), "%")


to_png("tex_grass_lush_bengal.jpg", "tex_grass_lush_bengal.png")
to_png("tex_water_titash.jpg", "tex_water_titash.png")
chroma_magenta("prop_mango_tree.jpg", "prop_mango_tree.png")
chroma_magenta("prop_coconut_palm.jpg", "prop_coconut_palm.png")

# sizes of reused plates
plates = [
    r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep04\banana_clump_pond_sketch.png",
    r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep05\tree_jamun_sketch.png",
    r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep04\tulsi_mancha_ep04_sketch.png",
    r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep04\brick_ghat_steps_sketch.png",
    r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep04\tree_mandar_bloom_sketch.png",
    r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep05\far_trees_sketch.png",
    r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep04\far_trees_ep04_sketch.png",
    r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep03\tree_jaba_sketch.png",
    r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep03\tree_shiuli_sketch.png",
]
for p in plates:
    im = Image.open(p)
    print("plate", Path(p).name, im.size, im.mode)

print("done", DST)
