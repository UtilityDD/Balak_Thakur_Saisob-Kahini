# AGENT BRIEF: Ghibli Episode 6 rewrite, SOUND PASS (2026-11-29)

Read first: C:\Dipankar\Balak_Thakur_AI_Studio\CLAUDE.md, `AGENT_BRIEF_ep6_rewrite.md`, the audio plan
`C:\Dipankar\Balak_Thakur_AI_Studio\03_Episodes\Episode_06_Rescuing_Brother_and_Playmates\02_Audio\Ep06_Ghibli_Rewrite_Audio_Master_Plan.md`
(scene-by-scene music, beds and SFX), `docs/PIPELINE_DECISIONS.md` (AUD-07, AUD-09) and the Episode 5 sound section of
`remotion_studio/src/ghibli_pipeline/episode05_rewrite/Episode05Rewrite.tsx` and the Episode 4 Ghibli sound (levels: voices -16 LUFS;
SFX 0.15 to 0.45; loops 0.25 or below; the `public/audio/music/ep05/` library at about -22 LUFS in wordless moments and about
-16 LUFS in dialogue is the series score, AUD-09).

You own: `remotion_studio/src/ghibli_pipeline/episode06_rewrite/Episode06Rewrite.tsx` (add the SOUND layer only; keep the scene
sequencing, fades, voices and captions exactly as they are), a NEW `episode06_rewrite/Ep06Sound.tsx` (cue tables and the audio layer),
new files under `remotion_studio/public/audio/sfx/ep06_rewrite/` (+ its README with credits), and a new
`scripts/synthesize_ep06g_sfx.js` for any sound with no recording. Do not edit the scene files, `timing.ts`, `subtitles.ts`, other
episodes or any rig. Generated timing is real (9,301 frames); absolute frames below are final for this build.

## Existing sounds (public/audio)
- `sfx/ep06/`: ball_thump, child_sniff(_1), children_far_loop, coins_palm, crow_caw, crow_takeoff, dog_bark, goat_bleat,
  heartbeat_soft, hens_cluck_loop, hens_scatter, jar_lid(_up/_down), khadam_earth/floor/step_1..3, marbles_click, paper_twist,
  plate_clink(_1), slate_tap, sparrow_chirp.
- `music/ep06/`: bansuri_field, bansuri_pastoral, bansuri_question, heartbeat_soft, khadam_pulse, pluck_bright, pluck_duck,
  pluck_jolt, tabla_tag.   `music/ep05/`: bansuri_compassion, bansuri_relief, cheeky_pluck_1..4, drum_hit_low, drum_pulse*,
  play_plucks, tabla_run, tabla_soft, tanpura_drone(_cs/_low/_low_hot), tension_rise.   `sfx/ep02/`: birds_village, wind_soft,
  footsteps_mud, clay_thud, water_splash, cloth_rustle, dog_bark, etc.   `sfx/ep05/`: banana_leaves, bamboo_thump, vine_tear.
- MISSING (record from Wikimedia Commons per the sfx-from-commons skill, credit them, else synthesize with
  scripts/synthesize_ep06g_sfx.js, model on scripts/synthesize_ep02_sfx.js): `slap_back_cloth` (the swat), `ball_seam_pop`,
  `dheki_pedal_thud` (loopable beam thud), `water_splash_tiny`, `soft_magical_shimmer`, `chime_pop`, `leaf_fall_tick`,
  `lozenge_tick`, a soft `stamp_thump`, `boy_land_thud`. Anything else the plan names that does not exist.

## Cue tables (ABSOLUTE frames; scene starts: Sc01 679, Sc02 1629, CB1 3121, Sc03 3150, Sc04 4404, CB2 5647, Sc05 5671, Sc06 7130, outro 8591)
Scene 01: slate tap 782; plate clink 791, 800; AG1 `bansuri_pastoral` under the lane walk then `play_plucks` at the 01b scold;
swat 1221 = `slap_back_cloth`, MUSIC STOPS DEAD (2 f cut to near silence) + `child_sniff` over the crying; khadam steps 1479,
1497, 1513 paired 1:1 with `khadam_pulse` + `tanpura_drone_low_hot` + `crow_takeoff` and `hens_scatter` (hens scatter at DART+26,
read it from Scene01TwoBrothers.tsx exports if present), elder's run footsteps from the bolt.
Scene 02: `khadam_pulse` stops when the father halts (02a); choice P2: one pulse at 2049, `heartbeat_soft` at 2063 and 2085, then
-12 dB near-silence through P2; classmates' run 2113 (`footsteps_mud`); `tanpura_drone` opens bright at 02f; `bansuri_relief` as the
father leaves (NO drum on the khadam); father's clacks via the `walkPlantFrames` in the scene (read the export `S02_SOUND` in
Scene02SavingBrother.tsx for all Scene 02 cue frames); Dada's walk-out 2579; Glow Beat 1 shimmer 3047 (`soft_magical_shimmer` 0.12)
with `bansuri_compassion` + `sparrow_chirp`; CB1 `chime_pop`.
Scene 03: kite flutter 3150-3210 (`wind_soft` bed lifts); bed `birds_village` + `wind_soft` + `children_far_loop`; `bansuri_field`
under the kite tilt; ball drop on grass 3248; first step 3262; palm strikes 3661, 3691, 3721 (`ball_thump`); `ball_seam_pop` 3724
+ soft `drum_hit_low`; ball tossed 3879; marble crack/split 3938 (`marbles_click`); marble halves hit grass 3976; coins into palm 4000
(`coins_palm`); `cheeky_pluck_1` as the boys blink at about 4356.
Scene 04: bed `birds_village` + `dheki_pedal_thud` (0.18) from local 8, every 28 frames until local 535 (absolute 4412 to 4939; exports
`DHEKI_THUDS` in Scene04DhekiGhar.tsx has the exact frames) with a pedal creak; `tabla_soft` light rhythm with the dheki; eave droplets
4999-5044 with `water_splash_tiny`; the dheki STOPS DEAD on 04b; boughs rustle and leaves fall 5244-5304 (`banana_leaves`),
boy landing thuds and `footsteps_mud` from AG8 (local 808 on, absolute 5212 on), sparrows scatter; scolding murmur local 870-1035
(absolute 5274-5439) very low; `bansuri_question` soft tail after 04e; CB2 `chime_pop`.
Scene 05: `tabla_soft` + `marbles_click` and `coins_palm` at 5859, 5889, 5919 and again at about 6009, 6025, 6041 as each boy takes
his things; AG9 `dog_bark` + `pluck_jolt` at 6103, note slides about 6123, pressed into Biru's hands 6141-6161; `bansuri_question`
hanging on 05e; culprit leaves 6459 (footsteps, dust); AG10 haystack walk footsteps 6675-6757 with `pluck_duck`; house ambience
and sparrows; warm `bansuri_relief` as the note is returned to Boudi (about l5h.from + 96 local; find it in lines.json/timing).
Scene 06: `cheeky_pluck_1` 7200; `cheeky_pluck_4` 7489; stamp thump about 7526; Dada's footsteps arriving 7770-7860; beckon 7980-8020;
`tanpura_drone_low_hot` 06h to 06j (about 7800-8110); soft `drum_hit_low` on "বানর কোথাকার!" at 8154; P7 = DEAD SILENCE 8425-8473
(optional single `leaf_fall_tick`); no music in P7.
Outro: Boudi's footsteps 8599-8670; `tabla_tag` 8700-8730 across the stunned faces; `coins_palm` 8785; `pluck_bright` 8958 on the
jar match cut; `jar_lid_up` 8972-8996; 3-frame clean fade; `tanpura_drone_cs` + `bansuri_compassion` begin about 9034; Glow Beat 2
shimmer 9048-9095; each lozenge flight 9060, 9090, 9120, 9150 with `paper_twist`/`lozenge_tick`; birds flying home; the outro theme
and Episode 7 glimpse like Episode 5's outro sound (read it). Fade the bed at the very end.

## Rules
- Levels: voices untouched at -16 LUFS; beds 0.06-0.2; SFX 0.15-0.45; music under dialogue about -22 LUFS and up only in wordless
  moments; hard stops as listed are part of the storytelling (the swat, the dheki stop, P7). Duck beds and music under every voice.
- Every sound must match the picture: read the scene files (cue exports) and, where a cue frame above is approximate, find the exact
  frame by rendering one still or reading the scene's own timing constants; report any mismatch.
- Verify audio by audio-only checks: render short windows (e.g. `--frames=1200-1300 --codec=aac`/wav via render_locked.sh) and measure with
  ffmpeg ebur128, look for clipping (true peak at most -1.5 dBTP in the final mix) and silence where it must be silent. Check the
  whole-episode loudness by rendering ONLY the audio (`--codec=mp3`/`wav` with `--muted=false` and no video is not supported: use a
  low-cost render of the full duration with a tiny `--scale` if needed, never the full-quality video).
- Record sources and licences of any recording in `docs/AUDIO_CREDITS.md` format (add rows) and the sfx README. Keep the generated
  synthesis script re-runnable. Do not commit.
- Report: files, the cue table as built (cue, file, absolute frame, volume), levels measured, what is synthesized vs recorded.
