#!/bin/bash
# usage: bash lib_nature.sh <scene> <tag> <frames...>
# scenes: peepal | trees | plants | water | creatures | particles | all
cd "$(dirname "$0")" || exit 1
scene=$1; tag=$2; shift 2
lock="$PWD/.lib_render_lock"
for i in $(seq 1 900); do
  mkdir "$lock" 2>/dev/null && break
  if [ -n "$(find "$lock" -maxdepth 0 -mmin +10 2>/dev/null)" ]; then rmdir "$lock" 2>/dev/null; fi
  sleep 2
done
trap 'rmdir "$lock" 2>/dev/null' EXIT
cd remotion_studio || exit 1
mkdir -p ../check_lib/nature
# bundle the library entry so SampleShell / DepthKit resolve
npx remotion bundle "src/library_samples/entry.tsx" --out-dir="../bundle_nature" --log=error 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -iE "error|resolve" | head -8
comps=()
case "$scene" in
  peepal) comps=(Nature-peepal) ;;
  trees) comps=(Nature-trees) ;;
  plants) comps=(Nature-plants) ;;
  water) comps=(Nature-water) ;;
  creatures) comps=(Nature-creatures) ;;
  particles) comps=(Nature-particles) ;;
  all) comps=(Nature-peepal Nature-trees Nature-plants Nature-water Nature-creatures Nature-particles) ;;
  *) echo "unknown scene $scene"; exit 1 ;;
esac
for comp in "${comps[@]}"; do
  short=${comp#Nature-}
  for fr in "$@"; do
    out="../check_lib/nature/${short}_${tag}_f$fr.png"
    rm -f "$out"
    npx remotion still "../bundle_nature" "$comp" "$out" --frame="$fr" --gl=angle --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --log=error 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -iE "error" | head -6
    [ -f "$out" ] && echo "ok $out" || echo "FAILED $comp frame $fr"
  done
done
