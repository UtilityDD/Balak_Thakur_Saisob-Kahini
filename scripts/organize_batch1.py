import os
import shutil
import json
import subprocess
from pathlib import Path

dl = Path(r'C:\Users\rouma\Downloads')
target_dir = Path(r'C:\Dipankar\Balak_Thakur_AI_Studio\03_Episodes\Episode_05_Tortoise_and_Gentle_Cow\02_Audio\Voice_WAVs_Full_Rewrite')
target_dir.mkdir(parents=True, exist_ok=True)

# List of clips 16 to 24
clips_map = [
    (16, '02h_Balak_Tortoise.wav'),
    (17, '02i_Binoy_Shouted.wav'),
    (18, '03a_Narrator_Six.wav'),
    (19, '03b_Surendra_Scold.wav'),
    (20, '03c_Narrator_Alone.wav'),
    (21, '03d_Narrator_Places.wav'),
    (22, '03e_Charu_Relief.wav'),
    (23, '04a_Narrator_ThatDay.wav'),
    (24, '04b_Haricharan_Q1.wav')
]

# Find the 9 files generated today in Downloads
dl_files = sorted([f for f in dl.glob('Generated Audio November 28*.wav')], key=lambda p: p.stat().st_mtime)

print(f"Found {len(dl_files)} files generated today in Downloads.")
if len(dl_files) >= len(clips_map):
    for (num, dest_name), src in zip(clips_map, dl_files[:len(clips_map)]):
        dest = target_dir / dest_name
        shutil.copy2(src, dest)
        # get duration
        cmd = ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', str(dest)]
        res = subprocess.run(cmd, capture_output=True, text=True)
        dur = float(json.loads(res.stdout)['format']['duration'])
        print(f"  [Clip {num}] Saved -> {dest_name:25s} ({dur:.2f}s, {dest.stat().st_size} bytes)")
else:
    print("Not enough files to map all 9 clips.")
