#!/bin/bash
# usage: bash lib_all.sh <outdir> <sample numbers...>   (frame 48, 40% scale, one bundle)
cd "$(dirname "$0")/remotion_studio"
npx remotion bundle src/library_samples/entry.tsx --out-dir=../bundle_lib --log=error 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -E "rror" | head -5
out=$1; shift; mkdir -p ../check_lib/$out
for n in "$@"; do npx remotion still ../bundle_lib LibrarySample$n ../check_lib/$out/s$n.png --frame=48 --scale=0.4 --gl=angle --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe" --log=error 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -iE "error" | head -2; done
cd ../check_lib/$out
i=0; in=""; fc=""; v=""; lay=""
for n in "$@"; do in="$in -i s$n.png"; fc="$fc[$i:v]scale=640:360,drawtext=fontfile='C\:/Windows/Fonts/arial.ttf':text='$n':x=560:y=10:fontsize=40:fontcolor=white:box=1:boxcolor=black[v$i];"; v="$v[v$i]"; lay="$lay$((i%3*640))_$((i/3*360))|"; i=$((i+1)); done
if [ $i -gt 1 ]; then ffmpeg -v error -y $in -filter_complex "$fc${v}xstack=inputs=$i:layout=${lay%|}:fill=white" -frames:v 1 sheet.png; fi
ls
