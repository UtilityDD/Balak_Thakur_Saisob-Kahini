# -*- coding: utf-8 -*-
"""Flood-fill remaining magenta around library-sample cut-outs."""
from __future__ import annotations

from collections import deque
from pathlib import Path

from PIL import Image

DST = Path(r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\library_samples")


def is_magenta(r: int, g: int, b: int) -> bool:
    mag = (r + b) - 2 * g
    return r > 140 and b > 120 and g < 140 and mag > 70


def clean(name: str) -> None:
    path = DST / name
    im = Image.open(path).convert("RGBA")
    pix = im.load()
    w, h = im.size
    seen = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()

    def push(x: int, y: int) -> None:
        if x < 0 or y < 0 or x >= w or y >= h or seen[y][x]:
            return
        r, g, b, a = pix[x, y]
        if a == 0 or is_magenta(r, g, b):
            seen[y][x] = True
            q.append((x, y))

    for x in range(w):
        push(x, 0)
        push(x, h - 1)
    for y in range(h):
        push(0, y)
        push(w - 1, y)

    while q:
        x, y = q.popleft()
        pix[x, y] = (0, 0, 0, 0)
        push(x - 1, y)
        push(x + 1, y)
        push(x, y - 1)
        push(x, y + 1)

    # leftover interior magenta blobs
    for y in range(h):
        for x in range(w):
            r, g, b, a = pix[x, y]
            if a and is_magenta(r, g, b):
                pix[x, y] = (r, g, b, 0)

    im.save(path, "PNG")
    zeros = sum(1 for y in range(h) for x in range(w) if pix[x, y][3] == 0)
    print(name, "transparent", zeros, "/", w * h)


clean("prop_mango_tree.png")
clean("prop_coconut_palm.png")
print("ok")
