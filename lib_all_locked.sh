#!/bin/bash
# lib_all.sh behind the same render lock as lib_one.sh
cd "$(dirname "$0")" || exit 1
lock="$PWD/.lib_render_lock"
for i in $(seq 1 280); do mkdir "$lock" 2>/dev/null && { got=1; break; }; sleep 2; done
[ -n "$got" ] || { echo "no lock"; exit 1; }
trap 'rmdir "$lock" 2>/dev/null' EXIT
bash lib_all.sh "$@"
