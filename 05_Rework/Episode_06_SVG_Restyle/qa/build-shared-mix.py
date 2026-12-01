"""Build the Episode 6 restyle mix from the delivered master and selected library cues."""
from dataclasses import dataclass
from pathlib import Path
import subprocess

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
PROJECT = ROOT.parent.parent
SHARED = PROJECT / "02_Shared_Assets"
WORK = ROOT / "qa" / "full-render"
OUTPUT = ROOT / "public" / "audio" / "ep06_svg_master.m4a"
ORIGINAL = (
    PROJECT / "03_Episodes" / "Episode_06_Rescuing_Brother_and_Playmates"
    / "04_Video_Assembly" / "Ghibli_Test_Render"
    / "Episode_06_Ghibli_Rewrite_2026-11-30.mp4"
)
RATE = 48_000
FRAME = RATE // 24
SAMPLES = 10_894 * FRAME


@dataclass(frozen=True)
class Cue:
    file: str
    frame: int
    offset: float
    length: float
    rms_db: float
    fade_in: float
    fade_out: float
    highpass: int
    lowpass: int


CUES = [
    Cue("SFX_Pack/Foley_and_Events/sfx_footsteps_grass_walk.wav",
        695, 0.08, 3.25, -32.5, 0.08, 0.35, 125, 5900),
    Cue("SFX_Pack/Ambient_Beds/amb_kids_playing_outdoors.wav",
        3540, 18.0, 4.1, -37.0, 0.55, 1.35, 250, 2400),
    Cue("Music_Loops/Bansuri_Sample_E_Bass.wav",
        3634, 1.2, 8.0, -34.0, 0.42, 1.2, 110, 5200),
    # Retain the wooden pedal thuds from the original mix. Add grain texture
    # just after selected on-screen strikes and stop it before the outcry.
    *[
        Cue("SFX_Pack/Foley_and_Events/sfx_dheki_mortar_pestle_grain.wav",
            strike + 2, offset, 0.23, -37.5, 0.013, 0.10, 1400, 6300)
        for strike, offset in zip((5169, 5253, 5365, 5477, 5589, 5701, 5785),
                                  (1.62, 3.44, 4.80, 6.28, 1.62, 4.80, 3.44))
    ],
]


def run(*args):
    subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-y", *map(str, args)], check=True)


def decode_cue(cue):
    raw = subprocess.check_output(
        ["ffmpeg", "-hide_banner", "-v", "error", "-ss", str(cue.offset),
         "-i", str(SHARED / cue.file), "-t", str(cue.length),
         "-af", f"highpass=f={cue.highpass},lowpass=f={cue.lowpass}",
         "-ac", "2", "-ar", str(RATE), "-f", "f32le", "-"]
    )
    clip = np.frombuffer(raw, dtype="<f4").reshape(-1, 2).copy()
    if len(clip) != round(RATE * cue.length):
        raise ValueError(f"Unexpected clip duration for {cue.file}")
    rms = float(np.sqrt(np.mean(clip ** 2)))
    if rms < 0.0001:
        raise ValueError(f"Cue excerpt is too quiet in {cue.file} at {cue.offset}s")
    gain = min(10 ** (cue.rms_db / 20) / rms, 10 ** (-21 / 20) / float(np.max(np.abs(clip))))
    clip *= gain
    for seconds, samples in ((cue.fade_in, clip), (cue.fade_out, clip[::-1])):
        count = round(seconds * RATE)
        samples[:count] *= np.sin(np.linspace(0, np.pi / 2, count))[:, None] ** 2
    return clip


def main():
    WORK.mkdir(parents=True, exist_ok=True)
    base_path, mix_path = [WORK / name for name in ("original-audio.wav", "shared-mix.wav")]
    run("-i", ORIGINAL, "-map", "0:a:0", "-ac", 2, "-ar", RATE, "-c:a", "pcm_f32le", base_path)
    clips = [(cue.frame * FRAME, decode_cue(cue)) for cue in CUES]
    peak = 0.0
    with sf.SoundFile(base_path) as base, sf.SoundFile(
        mix_path, "w", samplerate=RATE, channels=2, subtype="FLOAT"
    ) as master:
        if len(base) < SAMPLES:
            raise ValueError("Source audio ends before the final picture")
        for start in range(0, SAMPLES, RATE * 3):
            block = base.read(min(RATE * 3, SAMPLES - start), dtype="float32", always_2d=True)
            for offset, clip in clips:
                first, last = max(offset, start), min(offset + len(clip), start + len(block))
                if first < last:
                    block[first - start:last - start] += clip[first - offset:last - offset]
            peak = max(peak, float(np.max(np.abs(block))))
            master.write(block)
    if peak > 0.95:
        raise ValueError(f"Mix exceeds -0.45 dBFS sample peak ({peak:.3f})")
    temp = WORK / "shared-master.working.m4a"
    run("-i", mix_path, "-map", "0:a:0", "-c:a", "aac", "-b:a", "256k", temp)
    temp.replace(OUTPUT)
    print(f"Built {OUTPUT.name}: {SAMPLES} samples, {len(clips)} placements, peak {20*np.log10(peak):.2f} dBFS")


if __name__ == "__main__":
    main()
