# GPU publish render of Episode06GhibliRewrite (REN-GPU-01).
# 10894 frames @ 24 fps, ~320-frame pieces so Chrome does not crash on the river/grove scenes.
# Resumable: existing non-empty part files are skipped. Run from anywhere:
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/render_ep06g_rewrite_final.ps1
# Continue: Remotion writes progress and React warnings to stderr; Stop would abort a good GPU chunk.
$ErrorActionPreference = "Continue"
$ROOT = "C:\Dipankar\Balak_Thakur_Production"
$STUDIO = Join-Path $ROOT "remotion_studio"
$R = Join-Path $ROOT "render_final_ep06g_rewrite"
$COMP = "Episode06GhibliRewrite"
$TOTAL = 10894
$CHUNK = 320
$B = Join-Path $R "bundle"
$NAME = "Episode06GhibliRewrite_2026-11-30"

New-Item -ItemType Directory -Force -Path $R, (Join-Path $R "tmp") | Out-Null
$env:TMP = Join-Path $R "tmp"
$env:TEMP = $env:TMP
$env:TMPDIR = $env:TMP
$env:NODE_OPTIONS = "--max-old-space-size=6144"
Set-Location $STUDIO
$cli = Join-Path $STUDIO "node_modules\@remotion\cli\remotion-cli.js"

function Stamp { param($m) $line = "{0}  {1}" -f (Get-Date -Format "HH:mm:ss"), $m; Write-Host $line; Add-Content (Join-Path $R "status.txt") $line }

Stamp "start TOTAL=$TOTAL CHUNK=$CHUNK gl=angle concurrency=2"

if (-not (Test-Path (Join-Path $B "index.html"))) {
  Stamp "bundling"
  $blog = Join-Path $R "bundle_log.txt"
  & node $cli bundle src/index.ts --out-dir $B 2>&1 | Tee-Object -FilePath $blog | Out-Null
  if (-not (Test-Path (Join-Path $B "index.html"))) { Stamp "BUNDLE FAILED"; exit 1 }
  Stamp "bundled"
} else {
  Stamp "bundle already present"
}

$idx = 0
for ($s = 0; $s -lt $TOTAL; $s += $CHUNK) {
  $e = [Math]::Min($s + $CHUNK - 1, $TOTAL - 1)
  $part = "{0:d2}" -f $idx
  $out = Join-Path $R ("{0}_part_{1}.mp4" -f $COMP, $part)
  $log = Join-Path $R ("log_part_{0}.txt" -f $part)
  if ((Test-Path $out) -and ((Get-Item $out).Length -gt 50000)) {
    Stamp ("skip {0} ({1}-{2})" -f $part, $s, $e)
    $idx++
    continue
  }
  $ok = $false
  foreach ($try in 1, 2) {
    Stamp ("chunk {0} ({1}-{2}) try {3}" -f $part, $s, $e, $try)
    Remove-Item $out -ErrorAction SilentlyContinue
    $arg = @(
      "`"$cli`"", "render", "`"$B`"", $COMP, "`"$out`"",
      "--codec=h264", "--crf=16", "--audio-codec=aac", "--audio-bitrate=320k",
      "--concurrency=2", "--gl=angle", "--timeout=180000", "--frames=$s-$e"
    ) -join " "
    cmd /c "node $arg > `"$log`" 2>&1"
    if ($LASTEXITCODE -eq 0 -and (Test-Path $out) -and ((Get-Item $out).Length -gt 50000)) {
      $ok = $true
      break
    }
    Stamp ("chunk {0} try {1} FAILED exit={2}" -f $part, $try, $LASTEXITCODE)
  }
  if (-not $ok) { Stamp ("CHUNK {0} FAILED — see {1}" -f $part, $log); exit 1 }
  Stamp ("chunk {0} ({1}-{2}) OK {3:n1} MB" -f $part, $s, $e, ((Get-Item $out).Length / 1MB))
  $idx++
}

$list = Join-Path $R "list.txt"
Get-ChildItem $R -Filter "${COMP}_part_*.mp4" | Sort-Object Name | ForEach-Object {
  "file '$($_.FullName.Replace('\', '/'))'"
} | Set-Content -Path $list -Encoding ascii
$joined = Join-Path $R "$NAME.mp4"
Stamp "joining"
& ffmpeg -y -loglevel error -f concat -safe 0 -i $list -c copy -movflags +faststart $joined
if ($LASTEXITCODE -ne 0) { Stamp "JOIN FAILED"; exit 1 }
Stamp "ALL DONE $joined"
exit 0
