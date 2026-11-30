#!/bin/bash
# Temporary: removes a render lock left behind by copies of the old lib_one.sh (no remotion bundle/still running for 3 checks).
cd /e/Codes/Balak_Thakur_Production || exit 1
idle=0; cleared=0; end=$((SECONDS+2400))
while [ $SECONDS -lt $end ]; do
  sleep 10
  [ -d .lib_render_lock ] || { idle=0; continue; }
  n=$(powershell.exe -NoProfile -Command "@(Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object { \$_.CommandLine -match 'remotion.*\s(bundle|still|render)\s' }).Count" | tr -d '\r')
  if [ "$n" = "0" ]; then idle=$((idle+1)); else idle=0; fi
  if [ $idle -ge 3 ]; then rmdir .lib_render_lock 2>/dev/null && cleared=$((cleared+1)); idle=0; fi
done
echo "watchdog finished, cleared $cleared stale locks"
