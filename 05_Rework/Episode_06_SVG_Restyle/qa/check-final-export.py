import json
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parent.parent
video = root / (sys.argv[1] if len(sys.argv) > 1 else "Episode_06_SVG_Restyle.mp4")
master = root / "public" / "audio" / (sys.argv[2] if len(sys.argv) > 2 else "ep06_svg_master.m4a")

def probe(*args):
    return json.loads(subprocess.check_output(["ffprobe", "-v", "error", *args, "-of", "json", str(video)]))

streams = probe("-show_streams")["streams"]
assert len(streams) == 2
picture, audio = streams
assert (picture["codec_name"], picture["width"], picture["height"], picture["r_frame_rate"]) == ("h264", 1920, 1080, "24/1")
assert int(picture["nb_frames"]) == 10894
assert audio["codec_name"] == "aac" and audio["sample_rate"] == "48000" and audio["channels"] == 2
assert abs(float(picture["duration"]) - float(audio["duration"])) < 0.01

packets = probe("-select_streams", "v:0", "-show_packets", "-show_entries", "packet=pts,duration")["packets"]
step = int(packets[0]["duration"])
assert step > 0 and all(int(p["duration"]) == step for p in packets)
assert sorted(int(p["pts"]) for p in packets) == list(range(0, 10894 * step, step))

def audio_hash(path):
    return subprocess.check_output([
        "ffmpeg", "-hide_banner", "-v", "error", "-i", str(path), "-map", "0:a:0", "-c:a", "copy",
        "-f", "hash", "-hash", "sha256", "-"
    ]).decode().strip()

assert audio_hash(video) == audio_hash(master)
subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-xerror", "-i", str(video), "-f", "null", "NUL"], check=True)
print(f"Decoded all 10,894 frames. Continuous 24 fps timestamps. 1080p + 48 kHz stereo. Duration {float(picture['duration']):.3f} s.")
print(f"Final audio packet hash matches the shared-effects master. File size {video.stat().st_size/1024/1024:.1f} MiB.")
