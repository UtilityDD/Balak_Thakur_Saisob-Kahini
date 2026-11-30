"""Draft voices for the Ghibli Episode 6 rewrite from Deepgram Flux TTS (Bengali, early access).

Reads the 45 clips from the AI Studio voice script, maps the nine characters onto Deepgram's six Bengali voices
(child voices are pitch-shifted with ffmpeg, duration kept), synthesizes each phrase, joins phrases with silence at
every <short pause>, and writes 48 kHz mono 16-bit WAVs named exactly like the AI Studio clips, so the director can
replace any file later with an AI Studio take (the normalise and timing scripts do not care where a clip came from).

The API key is read from %USERPROFILE%\\.secrets\\deepgram.key (never printed, never written anywhere, never passed
on a command line). Usage: python scripts/generate_ep06g_voices_deepgram.py [--only 01a,02e] [--force]
Output: <main repo>/03_Episodes/Episode_06_.../02_Audio/Voice_WAVs_Deepgram_Draft/ (kept) and a copy into
Voice_WAVs_Full_Rewrite/ for files that are not already there (an existing AI Studio take is never overwritten).
"""
import io, json, os, re, shutil, subprocess, sys, wave, pathlib, urllib.request, urllib.error

MAIN = pathlib.Path(r"C:/Dipankar/Balak_Thakur_AI_Studio/03_Episodes/Episode_06_Rescuing_Brother_and_Playmates")
SCRIPT = MAIN / "01_Script_and_Storyboard" / "Episode_06_AI_Studio_Voice_Script.md"
DRAFT = MAIN / "02_Audio" / "Voice_WAVs_Deepgram_Draft"
FINAL = MAIN / "02_Audio" / "Voice_WAVs_Full_Rewrite"
KEY = open(os.path.join(os.environ["USERPROFILE"], ".secrets", "deepgram.key"), encoding="utf-8").read().strip()

# AI Studio voice -> (Deepgram voice, speed, pitch shift in semitones, silence between phrases in s)
VOICES = {
    "Enzo":   ("mamun",   0.95,  0.0, 0.50),   # narrator
    "Achird": ("sabbir",  1.00, -1.0, 0.45),   # Surendra, the father
    "Koda":   ("shuvo",   1.00,  0.0, 0.40),   # the friend's elder brother (~22)
    "Tova":   ("ishrat",  0.95, -1.5, 0.45),   # dheki-ghar elder woman
    "Lumi":   ("sumaiya", 1.00,  0.0, 0.40),   # the friend's boudi
    "Sola":   ("afsana",  1.00, +3.0, 0.45),   # Balak, age 6 (soft, high)
    "Finn":   ("shuvo",   1.05, +4.0, 0.35),   # elder brother, age 9 (bossy)
    "Puck":   ("sabbir",  1.05, +4.5, 0.35),   # sly culprit friend, age 10
    "Arlo":   ("shuvo",   1.05, +3.5, 0.35),   # playmate 2, age 10
}


def clips():
    out = []
    for b in re.split(r"\n### \d+\. `", SCRIPT.read_text(encoding="utf-8"))[1:]:
        name = b.split(".wav")[0]
        voice = re.search(r"AI Studio Voice:\*\* \*\*`(\w+)`", b).group(1)
        speech = re.search(r"\*\*Speech Box:\*\*\s*```text\n(.*?)```", b, re.S).group(1).strip()
        out.append((name, voice, speech))
    return out


def synth(dg_voice, text, speed):
    url = ("https://api.deepgram.com/v2/speak?model=flux-%s-bn&encoding=linear16&container=wav&sample_rate=24000"
           "&speed=%s" % (dg_voice, speed))
    body = json.dumps({"text": text}, ensure_ascii=False).encode("utf-8")
    for attempt in range(5):
        req = urllib.request.Request(url, data=body, method="POST", headers={
            "Authorization": "Token " + KEY, "Content-Type": "application/json", "User-Agent": "balak-thakur-studio"})
        try:
            return urllib.request.urlopen(req, timeout=90).read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503):
                continue
            raise RuntimeError("HTTP %s %s" % (e.code, e.read()[:160].decode("utf-8", "replace")))
        except Exception:
            continue
    raise RuntimeError("network failed after retries")


def build(name, voice, speech):
    dg, speed, semis, gap = VOICES[voice]
    phrases = [p.strip() for p in speech.split("<short pause>") if p.strip()]
    pcm, params = [], None
    for p in phrases:
        w = wave.open(io.BytesIO(synth(dg, p, speed)))
        params = w.getparams()
        pcm.append(w.readframes(w.getnframes()))
    silence = bytes(2 * int(params.framerate * gap))
    raw = io.BytesIO()
    o = wave.open(raw, "wb"); o.setparams(params); o.writeframes(silence.join(pcm)); o.close()
    af = "aresample=48000"
    if semis:
        r = 2 ** (semis / 12.0)       # pitch up by resampling, then restore tempo so the duration is unchanged
        af = "asetrate=%d,aresample=48000,atempo=%.5f" % (round(24000 * r), 1 / r)
    p = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "pipe:0", "-af", af, "-ac", "1", "-ar", "48000",
                        "-c:a", "pcm_s16le", "-f", "wav", "pipe:1"], input=raw.getvalue(), capture_output=True)
    if p.returncode:
        raise RuntimeError("ffmpeg: " + p.stderr.decode()[:200])
    return p.stdout


def main():
    only = None
    if "--only" in sys.argv:
        only = sys.argv[sys.argv.index("--only") + 1].split(",")
    force = "--force" in sys.argv
    DRAFT.mkdir(parents=True, exist_ok=True)
    FINAL.mkdir(parents=True, exist_ok=True)
    allc = clips()
    bad = [n for n, v, s in allc if v not in VOICES or re.search(r"[0-9\u09e6-\u09ef]", s)]
    if bad:
        print("WARNING digits or unmapped voice (write numbers as words):", bad)
    done = failed = 0
    for name, voice, speech in allc:
        if only and not any(name.startswith(o) for o in only):
            continue
        dst = DRAFT / (name + ".wav")
        if dst.exists() and not force:
            continue
        try:
            dst.write_bytes(build(name, voice, speech))
            done += 1
            print("ok", name, voice, "->", VOICES[voice][0], flush=True)
        except Exception as e:
            failed += 1
            print("FAILED", name, e, flush=True)
    copied = 0
    for f in DRAFT.glob("*.wav"):
        if not (FINAL / f.name).exists():
            shutil.copy2(f, FINAL / f.name)
            copied += 1
    print("done %d, failed %d, copied %d new files into Voice_WAVs_Full_Rewrite" % (done, failed, copied))


if __name__ == "__main__":
    main()
