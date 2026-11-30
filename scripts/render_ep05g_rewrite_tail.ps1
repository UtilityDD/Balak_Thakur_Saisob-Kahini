# Resume GPU publish render after Chrome crash on Scene 04 (frames 6080+).
# Parts 00-18 already cover 0-6079. Remaining pieces are 160 frames, concurrency 1 (REN-GPU-01).
$ErrorActionPreference = "Continue"
$ROOT = "C:\Dipankar\Balak_Thakur_Production"
$STUDIO = Join-Path $ROOT "remotion_studio"
$R = Join-Path $ROOT "render_final_ep05g_rewrite"
$COMP = "Episode05GhibliRewrite"
$TOTAL = 9891
$FROM = 6080
$CHUNK = 160
$B = Join-Path $R "bundle"
$NAME = "Episode05GhibliRewrite_2026-11-29"
$env:TMP = Join-Path $R "tmp"
$env:TEMP = $env:TMP
$env:TMPDIR = $env:TMP
$env:NODE_OPTIONS = "--max-old-space-size=6144"
Set-Location $STUDIO
$cli = Join-Path $STUDIO "node_modules\@remotion\cli\remotion-cli.js"
function Stamp { param($m) $line = "{0}  {1}" -f (Get-Date -Format "HH:mm:ss"), $m; Write-Host $line; Add-Content (Join-Path $R "status.txt") $line }

if (-not (Test-Path (Join-Path $B "index.html"))) { Stamp "BUNDLE MISSING"; exit 1 }
Stamp ("tail FROM={0} CHUNK={1} conc=1 gl=angle" -f $FROM, $CHUNK)

for ($s = $FROM; $s -lt $TOTAL; $s += $CHUNK) {
  $e = [Math]::Min($s + $CHUNK - 1, $TOTAL - 1)
  $out = Join-Path $R ("{0}_{1:d4}-{2:d4}.mp4" -f $COMP, $s, $e)
  $log = Join-Path $R ("log_{0:d4}-{1:d4}.txt" -f $s, $e)
  if ((Test-Path $out) -and ((Get-Item $out).Length -gt 50000)) {
    Stamp ("skip {0}-{1}" -f $s, $e)
    continue
  }
  $ok = $false
  foreach ($try in 1, 2, 3) {
    Stamp ("piece {0}-{1} try {2}" -f $s, $e, $try)
    Remove-Item $out -ErrorAction SilentlyContinue
    $arg = @(
      "`"$cli`"", "render", "`"$B`"", $COMP, "`"$out`"",
      "--codec=h264", "--crf=16", "--audio-codec=aac", "--audio-bitrate=320k",
      "--concurrency=1", "--gl=angle", "--timeout=180000", "--frames=$s-$e"
    ) -join " "
    cmd /c "node $arg > `"$log`" 2>&1"
    if ($LASTEXITCODE -eq 0 -and (Test-Path $out) -and ((Get-Item $out).Length -gt 50000)) {
      $ok = $true
      break
    }
    Stamp ("piece {0}-{1} try {2} FAILED exit={3}" -f $s, $e, $try, $LASTEXITCODE)
    Start-Sleep -Seconds 8
  }
  if (-not $ok) { Stamp ("PIECE {0}-{1} FAILED — see {2}" -f $s, $e, $log); exit 1 }
  Stamp ("piece {0}-{1} OK {2:n1} MB" -f $s, $e, ((Get-Item $out).Length / 1MB))
}

$list = Join-Path $R "list.txt"
$lines = @()
Get-ChildItem $R -Filter "${COMP}_part_*.mp4" | Sort-Object Name | ForEach-Object {
  $lines += "file '$($_.FullName.Replace('\', '/'))'"
}
Get-ChildItem $R -Filter "${COMP}_*.mp4" | Where-Object { $_.Name -match '_\d{4}-\d{4}\.mp4$' } | Sort-Object Name | ForEach-Object {
  $lines += "file '$($_.FullName.Replace('\', '/'))'"
}
$lines | Set-Content -Path $list -Encoding ascii
$joined = Join-Path $R "$NAME.mp4"
Stamp "joining $($lines.Count) files"
cmd /c "ffmpeg -y -loglevel error -f concat -safe 0 -i `"$list`" -c copy -movflags +faststart `"$joined`""
if ($LASTEXITCODE -ne 0) { Stamp "JOIN FAILED"; exit 1 }
Stamp "ALL DONE $joined"
exit 0
