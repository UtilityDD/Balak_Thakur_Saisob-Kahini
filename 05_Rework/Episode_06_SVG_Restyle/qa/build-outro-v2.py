"""Rebuild the Episode 6 outro from clean stems and join it to the existing mix."""
import json
from pathlib import Path
import subprocess

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
QA = ROOT / "qa"
RATE = 48_000
FRAME = RATE // 24
AUDIO = ROOT / "public"
OUTPUT = AUDIO / "audio" / "ep06_svg_master_outro_v2.m4a"


def pcm(path, rate=1):
    command = ["ffmpeg", "-v", "error", "-i", str(path), "-ac", "2", "-ar", str(RATE)]
    if rate != 1:
        command += ["-af", f"aresample={RATE},asetrate={round(RATE * rate)},aresample={RATE}"]
    raw = subprocess.check_output([*command, "-f", "f32le", "-"])
    return np.frombuffer(raw, dtype="<f4").reshape(-1, 2)


def main():
    plan = json.loads((QA / "outro-audio-plan.json").read_text(encoding="utf-8-sig"))
    start = plan["first"] * FRAME
    total = plan["total"] * FRAME
    tail = np.zeros((total - start, 2), dtype=np.float32)
    for cue in plan["tracks"]:
        clip = pcm(AUDIO / cue["file"], cue["rate"])
        if len(clip) == 0:
            raise ValueError(f'Empty stem {cue["file"]}')
        cue_from = cue["from"] * FRAME
        begin = max(cue_from, start)
        end = min(total, cue_from + cue["frames"] * FRAME)
        positions = np.arange(begin - cue_from, end - cue_from)
        if not cue["loop"]:
            positions = positions[positions < len(clip)]
        gain = np.interp((positions + 0.5) / FRAME, np.arange(cue["frames"]), cue["gain"])
        tail[begin - start:begin - start + len(positions)] += clip[positions % len(clip)] * gain[:, None]

    voice = plan["voice"]
    voice_pcm = pcm(AUDIO / "audio" / "ep06_ghibli_rewrite" / voice["file"])
    if abs(len(voice_pcm) - voice["frames"] * FRAME) > FRAME:
        raise ValueError("Voice WAV and the measured timeline disagree")
    voice_from = voice["startFrame"] * FRAME - start
    tail[voice_from:voice_from + len(voice_pcm)] += voice_pcm

    base = QA / "full-render" / "shared-mix.wav"
    joined = QA / "outro-v2-mix.wav"
    with sf.SoundFile(base) as src, sf.SoundFile(joined, "w", RATE, 2, subtype="FLOAT") as dst:
        if src.samplerate != RATE or src.channels != 2 or len(src) != total:
            raise ValueError("Prior mix is not the expected full-length stereo timeline")
        while src.tell() < start:
            dst.write(src.read(min(start - src.tell(), RATE * 8), dtype="float32"))
        transition = 16 * FRAME
        prior = src.read(transition, dtype="float32")
        curve = (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, transition)))[:, None]
        tail[:transition] = prior * (1 - curve) + tail[:transition] * curve
        peak = float(np.max(np.abs(tail)))
        if peak >= 0.95:
            raise ValueError(f"Outro mix peak too high: {peak:.3f}")
        dst.write(tail)

    temp = QA / "outro-v2.working.m4a"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(joined), "-c:a", "aac",
                    "-b:a", "256k", str(temp)], check=True)
    temp.replace(OUTPUT)
    print(f"{OUTPUT.name}: voice {len(voice_pcm) / RATE:.3f}s, {len(plan['tracks'])} sound cues, {total} total samples.")


if __name__ == "__main__":
    main()
