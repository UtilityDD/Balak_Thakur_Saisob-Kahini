#!/bin/bash
# usage: bash lib_one.sh <NN> <tag> <frames...>
# Bundles one place's own entry and renders stills, one render at a time across all agents (mkdir lock).
cd "$(dirname "$0")" || exit 1
nn=$1; tag=$2; shift 2
lock="$PWD/.lib_render_lock"   # absolute: the script changes folder before the lock is released
for i in $(seq 1 900); do
  mkdir "$lock" 2>/dev/null && break
  # a lock older than 10 minutes is stale
  if [ -n "$(find "$lock" -maxdepth 0 -mmin +10 2>/dev/null)" ]; then rmdir "$lock" 2>/dev/null; fi
  sleep 2
done
trap 'rmdir "$lock" 2>/dev/null' EXIT
cd remotion_studio || exit 1
mkdir -p ../check_lib/redo
npx remotion bundle "src/library_samples/redo/entry_$nn.tsx" --out-dir="../bundle_redo_$nn" --log=error 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -iE "error|resolve" | head -8
for f in "$@"; do
  out="../check_lib/redo/s${nn}_${tag}_f$f.png"
  rm -f "$out"
  npx remotion still "../bundle_redo_$nn" "Place$nn" "$out" --frame="$f" --gl=angle --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --log=error 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -iE "error" | head -6
  [ -f "$out" ] && echo "ok $out" || echo "FAILED frame $f"
done
