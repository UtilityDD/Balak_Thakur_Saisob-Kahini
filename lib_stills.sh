#!/bin/bash
# usage: bash ../lib_stills.sh <tag> <frames...>
cd "$(dirname "$0")/remotion_studio"
npx remotion bundle src/library_samples/entry.tsx --out-dir=../bundle_lib --log=error 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -E "rror" | head -5
tag=$1; shift
for f in "$@"; do npx remotion still ../bundle_lib ${COMP:-LibrarySample01} ../check_lib/${tag}_f$f.png --frame=$f --gl=angle --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --log=error 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -E "rror" | head -5; done
ls ../check_lib | grep "^$tag"
