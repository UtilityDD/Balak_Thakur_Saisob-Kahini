#!/usr/bin/env python3
"""Self-QA toolkit for the Balak Thakur Remotion episodes (see docs/AGENT_QA_GUIDE.md in the main repo).

Run from the production worktree root (Git Bash). Use isolated mode so no stray module is imported:

  python -X utf8 -I scripts/qa/qa_tools.py <command> ...

Commands
  sheet  IMG...  --out sheet.png [--cols 4] [--w 640]        contact sheet (no text overlay: ffmpeg drawtext crashes here)
  green  IMG...                                               green share, warm (orange/brown) share, dark share above the caption band
  edges  IMG...  [--bottom]                                   possible plate edge / black bar on the left, right, top (and bottom) border
  diff   A.png B.png --out d.png [--thr 12]                   amplified difference image + changed-area box (regression: did only the intended area change?)
  blank  VIDEO                                                black frames and frozen stretches (ffmpeg blackdetect / freezedetect)
  motion VIDEO --box x,y,w,h [--box ...] [--start N] [--thr 0.35] [--run 20] [--stabilize]
                                                              motion energy in 1920x1080 boxes per frame: longest frozen run (statues),
                                                              mean/p95 energy (dancing background if a "should be still" box moves)
  lint   [PATH...]                                            static checks of scene/sound code (determinism, generated files, forbidden dirs, assets)

Exit code: 0 = no ERROR findings, 1 = at least one ERROR. WARN and INFO never fail the run: a human must read them.
Boxes are in the 1920x1080 frame. Frame numbers printed by `motion` are clip-relative plus --start.
"""
import argparse
import os
import re
import subprocess
import sys

import numpy as np
from PIL import Image

W, H = 1920, 1080
CAPTION_Y = 820  # faces and key action stay above this line (CAM-07)


# ----------------------------------------------------------------------------- helpers
def load(path):
    return Image.open(path).convert("RGB")


def hsv_array(im, size=(960, 540)):
    return np.asarray(im.resize(size).convert("HSV"))


# ----------------------------------------------------------------------------- sheet
def cmd_sheet(a):
    ims = [load(p) for p in a.images]
    cw = a.w
    ch = round(cw * 9 / 16)
    cols = min(a.cols, len(ims))
    rows = (len(ims) + cols - 1) // cols
    sheet = Image.new("RGB", (cw * cols, ch * rows), (18, 14, 10))
    for i, im in enumerate(ims):
        sheet.paste(im.resize((cw, ch), Image.LANCZOS), ((i % cols) * cw, (i // cols) * ch))
    sheet.save(a.out)
    print(f"wrote {a.out}  ({len(ims)} frames, {cols} columns, cell {cw}x{ch}; order = left to right, top to bottom)")
    for i, p in enumerate(a.images):
        print(f"  cell {i + 1}: {p}")
    return 0


# ----------------------------------------------------------------------------- green
def cmd_green(a):
    print("file | green%  warm%(yellow/orange/brown)  dark%   (area above y=820; hue test: green/yellow-green 55..170 deg; warm = yellow-orange-brown 10..51 deg, so a golden paddy also counts as warm)")
    for p in a.images:
        hsv = hsv_array(load(p))[: round(540 * CAPTION_Y / H)]
        h, s, v = hsv[..., 0].astype(int), hsv[..., 1].astype(int), hsv[..., 2].astype(int)
        n = h.size
        green = ((h >= 39) & (h <= 120) & (s >= 60) & (v >= 50)).sum() / n * 100
        warm = ((h >= 7) & (h <= 36) & (s >= 70) & (v >= 70)).sum() / n * 100
        dark = (v < 35).sum() / n * 100
        flag = ""
        if dark > 60:
            flag = "  <- mostly dark (fade? black frame?)"
        elif green < 12 and warm > 35:
            flag = "  <- reads brown/orange: add greens or cool the wash (playbook 5P)"
        print(f"{p} | {green:5.1f}  {warm:5.1f}  {dark:5.1f}{flag}")
    return 0


# ----------------------------------------------------------------------------- edges
def cmd_edges(a):
    err = 0
    for p in a.images:
        g = np.asarray(load(p).convert("L"), dtype=float)
        sides = {
            "left": (g[:, :8], g[:, 8:48]),
            "right": (g[:, -8:], g[:, -48:-8]),
            "top": (g[:8, :], g[8:48, :]),
        }
        if a.bottom:
            sides["bottom"] = (g[-8:, :], g[-48:-8, :])
        found = []
        for name, (edge, inner) in sides.items():
            m, sd = edge.mean(), edge.std()
            if m < 14 and sd < 6:
                found.append(f"{name}: near-black strip (mean {m:.0f}, std {sd:.1f})")
            elif sd < 1.5 and abs(m - inner.mean()) > 12:
                found.append(f"{name}: flat strip differs from the picture inside (mean {m:.0f} vs {inner.mean():.0f})")
        if found:
            err += 1
            print(f"WARN {p}: possible plate edge or bar -> " + "; ".join(found))
        else:
            print(f"ok   {p}")
    print("Note: fades to black and the caption gradient legitimately darken edges; a flag is a prompt to LOOK at the frame, not a verdict.")
    return 0


# ----------------------------------------------------------------------------- diff
def cmd_diff(a):
    x, y = load(a.a), load(a.b)
    d = np.abs(np.asarray(x, dtype=int) - np.asarray(y, dtype=int)).max(axis=2)
    mask = d > a.thr
    pct = mask.mean() * 100
    print(f"changed pixels above threshold {a.thr}: {pct:.2f}% of the frame")
    if mask.any():
        ys, xs = np.where(mask)
        print(f"changed area bounding box: x {xs.min()}..{xs.max()}, y {ys.min()}..{ys.max()}")
        # coarse 4x4 grid map of where the change is
        gy, gx = 4, 4
        print("change share per region (rows top to bottom, columns left to right):")
        for r in range(gy):
            row = []
            for c in range(gx):
                blk = mask[r * mask.shape[0] // gy:(r + 1) * mask.shape[0] // gy, c * mask.shape[1] // gx:(c + 1) * mask.shape[1] // gx]
                row.append(f"{blk.mean() * 100:5.1f}%")
            print("  " + "  ".join(row))
    amp = np.clip(d * 6, 0, 255).astype(np.uint8)
    Image.fromarray(amp).convert("RGB").save(a.out)
    print(f"wrote {a.out} (difference x6). A regression check passes when ONLY the intended region lights up.")
    return 0


# ----------------------------------------------------------------------------- blank
def _ffmpeg_filter(video, vf):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", video, "-an", "-vf", vf, "-f", "null", "-"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    return r.stderr


def cmd_blank(a):
    out = _ffmpeg_filter(a.video, "blackdetect=d=0.04:pix_th=0.10")
    blacks = re.findall(r"black_start:([\d.]+) black_end:([\d.]+) black_duration:([\d.]+)", out)
    print(f"black stretches: {len(blacks)}")
    for s, e, d in blacks:
        print(f"  {float(s) * 24:.0f}..{float(e) * 24:.0f} frames ({d}s)  <- expected only at fades/chapter breaks/title; anything else is a join bug")
    out = _ffmpeg_filter(a.video, "freezedetect=n=-60dB:d=0.8")
    starts = re.findall(r"freeze_start: ([\d.]+)", out)
    ends = re.findall(r"freeze_end: ([\d.]+)", out)
    print(f"frozen full-frame stretches over 0.8 s: {len(starts)}")
    for i, s in enumerate(starts):
        e = ends[i] if i < len(ends) else "end"
        print(f"  {float(s) * 24:.0f}..{(float(e) * 24 if e != 'end' else float('nan')):.0f} frames  <- fine in a PAUSE (life continues, so a perfectly frozen frame is suspect there too)")
    return 0


# ----------------------------------------------------------------------------- motion
def _read_gray_frames(video, w=480, h=270):
    cmd = ["ffmpeg", "-v", "error", "-i", video, "-vf", f"scale={w}:{h}:flags=area,format=gray", "-f", "rawvideo", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    size = w * h
    prev = None
    while True:
        buf = p.stdout.read(size)
        if len(buf) < size:
            break
        cur = np.frombuffer(buf, dtype=np.uint8).reshape(h, w).astype(np.int16)
        if prev is not None:
            yield cur, prev
        prev = cur
    p.wait()


def _global_shift(prev, cur):
    """Integer (dy, dx) such that rolling `prev` by it best matches `cur` (phase correlation): camera pan estimate."""
    f1 = np.fft.fft2(prev - prev.mean())
    f2 = np.fft.fft2(cur - cur.mean())
    r = f2 * np.conj(f1)
    r /= np.abs(r) + 1e-9
    corr = np.fft.ifft2(r).real
    dy, dx = np.unravel_index(np.argmax(corr), corr.shape)
    h, w = corr.shape
    if dy > h // 2:
        dy -= h
    if dx > w // 2:
        dx -= w
    return int(dy), int(dx)


def cmd_motion(a):
    sx, sy = 480 / W, 270 / H
    boxes = []
    for b in a.box:
        x, y, bw, bh = [float(v) for v in b.split(",")]
        boxes.append((b, int(x * sx), int(y * sy), max(1, int(bw * sx)), max(1, int(bh * sy))))
    series = {b[0]: [] for b in boxes}
    glob = []
    for cur, prev in _read_gray_frames(a.video):
        if a.stabilize:
            dy, dx = _global_shift(prev.astype(float), cur.astype(float))
            prev = np.roll(prev, (dy, dx), axis=(0, 1))
        d = np.abs(cur - prev)
        glob.append(d.mean())
        for key, x, y, bw, bh in boxes:
            series[key].append(d[y:y + bh, x:x + bw].mean())
    n = len(glob)
    if n == 0:
        print("no frames read (check the video path)")
        return 1
    print(f"{n} frame-pairs analysed. Whole-frame energy: mean {np.mean(glob):.2f} (camera moves raise it for every box)")
    for key, _, _, _, _ in boxes:
        s = np.array(series[key])
        still = s < a.thr
        runs, start = [], None
        for i, v in enumerate(still):
            if v and start is None:
                start = i
            if (not v) and start is not None:
                runs.append((start, i - start))
                start = None
        if start is not None:
            runs.append((start, len(still) - start))
        longest = max(runs, key=lambda r: r[1]) if runs else (0, 0)
        print(f"box {key}: mean {s.mean():.2f}  p95 {np.percentile(s, 95):.2f}  longest still run {longest[1]} frames "
              f"(starts at frame {a.start + longest[0]})")
        long_runs = [r for r in runs if r[1] >= a.run]
        for st, ln in long_runs[:8]:
            print(f"   FROZEN {ln} frames from {a.start + st} to {a.start + st + ln}  <- a figure that does not move this long outside a pause is a statue (MOT-13)")
        if s.mean() > a.thr * 4 and not long_runs:
            print("   alive")
    print("Reading it: a figure box should show energy with no still run over about 20 frames; a plant/background box that should be still\n"
          "must stay near 0 on a held camera (energy there = dancing foliage or a stray animated layer).")
    return 0


# ----------------------------------------------------------------------------- lint
ROOT = os.getcwd()
SRC = os.path.join("remotion_studio", "src")
PUBLIC = os.path.join("remotion_studio", "public")
RIG_TAG = re.compile(r"<(Puppet|StandingChild|SeatedChild|BabyThakur)\b")


def _git_status():
    r = subprocess.run(["git", "status", "--porcelain"], capture_output=True, text=True, encoding="utf-8", errors="replace")
    return [ln[3:].strip().strip('"') for ln in r.stdout.splitlines()]


def cmd_lint(a):
    paths = a.paths or [os.path.join(SRC, "ghibli_pipeline")]
    files = []
    for p in paths:
        if os.path.isfile(p):
            files.append(p)
            continue
        for d, _, fs in os.walk(p):
            files += [os.path.join(d, f) for f in fs if f.endswith((".ts", ".tsx"))]
    findings = []

    def add(level, code, f, ln, msg):
        findings.append((level, code, f, ln, msg))

    for f in files:
        base = os.path.basename(f)
        generated = base in ("timing.ts", "subtitles.ts")
        try:
            text = open(f, encoding="utf-8").read()
        except Exception:
            continue
        lines = text.splitlines()
        if generated:
            if "GENERATED" not in "\n".join(lines[:3]):
                add("ERROR", "LNT-03", f, 1, "generated file lost its GENERATED header: it was hand-edited. Restore it and re-run the generator.")
            continue
        for i, line in enumerate(lines, 1):
            code = line.split("//")[0]
            if re.search(r"Math\.random\(|Date\.now\(|new Date\(|performance\.now\(", code):
                add("ERROR", "LNT-09", f, i, "non-deterministic call: renders in chunks will not match. Use a seeded hash/noise.")
            if re.search(r"setTimeout|setInterval|requestAnimationFrame", code):
                add("WARN", "LNT-10", f, i, "timer/animation-frame API is not Remotion-safe: drive everything from the frame number.")
            if "Sound" in base and re.search(r"\b(from|to):\s*\d{3,}\b", code):
                add("WARN", "LNT-01", f, i, "literal absolute frame in a sound cue: goes stale at the next timing change. Anchor to a scene start/span/export.")
            if re.search(r"Math\.sin\(\s*(f|lf|lifeF|fr)\b", code) and re.search(r"sw\b|sway|[Ll]eaf|[Ll]eaves|bush|banana|areca|grass|flower|bloom|tuft|fern", code) \
                    and not re.search(r"breath|blink|mouth|jaw|talk", code):
                add("WARN", "LNT-02", f, i, "foliage motion driven by the clock: plants stand still unless a story cause moves them (playbook 5F).")
        for m in RIG_TAG.finditer(text):
            seg = text[m.start(): m.start() + 900]
            cut = seg.find("/>")
            tag = seg[: cut if cut != -1 else 600]
            if "lifeF" not in tag and "{...props}" not in tag:
                ln = text.count("\n", 0, m.start()) + 1
                add("WARN", "LNT-06", f, ln, f"<{m.group(1)}> without a lifeF prop: blinks/breath will freeze in pauses (PIT-03).")
        for m in re.finditer(r'"(images/[^"\s]+\.(?:png|jpg|jpeg|webp|svg))"', text):
            if not os.path.exists(os.path.join(PUBLIC, m.group(1))):
                add("ERROR", "LNT-14", f, text.count("\n", 0, m.start()) + 1, f"missing image asset: public/{m.group(1)}")
        if "Sound" in base:
            for m in re.finditer(r'["\']((?:sfx|music|ambient)/[^"\']+\.(?:wav|mp3|ogg))["\']', text):
                if not os.path.exists(os.path.join(PUBLIC, "audio", m.group(1))):
                    add("ERROR", "LNT-14", f, text.count("\n", 0, m.start()) + 1, f"missing audio asset: public/audio/{m.group(1)}")
    st = _git_status()
    for p in st:
        if "param_bismoy_ep01" in p or "public/audio/s2_ep01" in p:
            add("ERROR", "LNT-04", p, 0, "the director's separate series was touched: revert it.")
        if "src/cinematic/rig/" in p.replace("\\", "/"):
            add("WARN", "LNT-05", p, 0, "shared rig edited: only with the director's explicit request.")
        if p.endswith(("timing.ts", "subtitles.ts")):
            add("INFO", "LNT-03", p, 0, "generated file changed: make sure it was re-generated by the generator, not edited.")
    order = {"ERROR": 0, "WARN": 1, "INFO": 2}
    findings.sort(key=lambda x: (order[x[0]], x[2], x[3]))
    for lv, code, f, ln, msg in findings:
        print(f"{lv:5} {code} {f}:{ln}  {msg}")
    errs = sum(1 for x in findings if x[0] == "ERROR")
    print(f"\n{len(files)} files scanned: {errs} ERROR, {sum(1 for x in findings if x[0] == 'WARN')} WARN, {sum(1 for x in findings if x[0] == 'INFO')} INFO")
    print("WARN lines are prompts for a human to look, not verdicts (for example a tree bough that SHOULD sway on a story cause).")
    return 1 if errs else 0


# ----------------------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    s = sp.add_parser("sheet"); s.add_argument("images", nargs="+"); s.add_argument("--out", required=True)
    s.add_argument("--cols", type=int, default=4); s.add_argument("--w", type=int, default=640); s.set_defaults(fn=cmd_sheet)
    s = sp.add_parser("green"); s.add_argument("images", nargs="+"); s.set_defaults(fn=cmd_green)
    s = sp.add_parser("edges"); s.add_argument("images", nargs="+"); s.add_argument("--bottom", action="store_true"); s.set_defaults(fn=cmd_edges)
    s = sp.add_parser("diff"); s.add_argument("a"); s.add_argument("b"); s.add_argument("--out", required=True)
    s.add_argument("--thr", type=int, default=12); s.set_defaults(fn=cmd_diff)
    s = sp.add_parser("blank"); s.add_argument("video"); s.set_defaults(fn=cmd_blank)
    s = sp.add_parser("motion"); s.add_argument("video"); s.add_argument("--box", action="append", required=True)
    s.add_argument("--start", type=int, default=0); s.add_argument("--thr", type=float, default=0.35)
    s.add_argument("--run", type=int, default=20)
    s.add_argument("--stabilize", action="store_true", help="remove the camera's global pan before measuring (use when the camera moves)")
    s.set_defaults(fn=cmd_motion)
    s = sp.add_parser("lint"); s.add_argument("paths", nargs="*"); s.set_defaults(fn=cmd_lint)
    a = ap.parse_args()
    sys.exit(a.fn(a))


if __name__ == "__main__":
    main()
