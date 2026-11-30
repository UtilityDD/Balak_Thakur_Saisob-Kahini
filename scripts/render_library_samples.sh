#!/usr/bin/env bash
# QA stills for the five library depth samples. Bundle once, then still each composition.
# Run from the worktree root:  bash scripts/render_library_samples.sh
# (bundles and stills run with cwd = remotion_studio; output under check_libsamples/)
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
STUDIO="$ROOT/remotion_studio"
OUT="$ROOT/check_libsamples"
B="$ROOT/bundle_libsamples"
mkdir -p "$OUT"
cd "$STUDIO"
export NODE_OPTIONS=--max-old-space-size=6144

rm -rf "$B"
node node_modules/@remotion/cli/remotion-cli.js bundle src/index.ts --out-dir="$B" || exit 1
[ -f "$B/index.html" ] || { echo "bundle failed: missing $B/index.html" >&2; exit 1; }

still() {
  local comp="$1" frame="$2" dest="$3"
  node node_modules/@remotion/cli/remotion-cli.js still "$B" "$comp" "$dest" \
    --frame="$frame" --gl=angle --concurrency=1
}

for n in 1 2 3 4 5; do
  comp=$(printf "LibrarySample%02d" "$n")
  still "$comp" 8 "$OUT/s${n}_f008.png"
  still "$comp" 72 "$OUT/s${n}_f072.png"
done

still LibrarySampleSheet 0 "$OUT/sheet_f000.png"

for f in 8 104 200 296 392; do
  still LibrarySamples "$f" "$OUT/all_f$(printf %03d "$f").png"
done

echo "library sample stills -> $OUT"