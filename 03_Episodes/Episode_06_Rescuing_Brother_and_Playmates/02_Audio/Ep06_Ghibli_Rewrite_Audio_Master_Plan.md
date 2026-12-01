# Episode 6 (Ghibli Full Rewrite) — Complete 6-Scene Audio & Music Master Plan
## পর্ব ৬: জ্যেষ্ঠ ভ্রাতাকে উদ্ধার ও খেলার সাথী — অডিও আর্কিটেকচার (Strict `book.xlsx` Serial)

> **Companion to:** [Episode_06_FULL_PRODUCTION_BLUEPRINT.md](file:///c:/Dipankar/Balak_Thakur_AI_Studio/03_Episodes/Episode_06_Rescuing_Brother_and_Playmates/01_Script_and_Storyboard/Episode_06_FULL_PRODUCTION_BLUEPRINT.md) and [Episode_06_AI_Studio_Voice_Script.md](file:///c:/Dipankar/Balak_Thakur_AI_Studio/03_Episodes/Episode_06_Rescuing_Brother_and_Playmates/01_Script_and_Storyboard/Episode_06_AI_Studio_Voice_Script.md).
> **Non-destructive:** Preserves `Ep06_Music_Cue_Sheet.md` and `02_Audio/Voice_WAVs/`. All 45 rewrite WAVs save to `02_Audio/Voice_WAVs_Full_Rewrite/` and normalize to `remotion_studio/public/audio/ep06_ghibli_rewrite/`.

---

## 1. Voice Matrix (9 AI Studio Preset Voices, 45 Clips)

| AI Studio Voice | Character | Speaker ID | Clips | Clip Filenames |
|---|---|---|---|---|
| **`Enzo`** | Narrator (`কথক`) | `01_Narrator_Kathak` | **15** | `00_Intro`, `01a`, `01c`, `02b`, `02i`, `03a`, `03b`, `03d`, `04a`, `04d`, `05a`, `05b`, `05h`, `06h`, `99_Outro` |
| **`Sola`** | Balak Thakur (`বীরু`, age 6) | `12_Balak_Thakur_Child` | **13** | `02e`, `02f`, `02h`, `03e`, `04e`, `05c`, `05e` *(inner)*, `05f`, `06b`, `06d`, `06f`, `06j`, `06l` |
| **`Puck`** | Culprit Friend (`খেলার সাথী`) | `20_Culprit_Playmate` | **5** | `05d`, `06a`, `06c`, `06e`, `06g` |
| **`Achird`** | Surendra (`বাবা সুরেনবাবু`) | `04_Babukaka` | **4** | `02a`, `02c`, `02d`, `02g` |
| **`Koda`** | Friend's Dada (`পাড়ার দাদা`) | `23_Friends_Dada` | **3** | `06i`, `06k`, `06m` |
| **`Arlo`** | Playmate 2 (`সঙ্গী ছেলে`) | `21_Playmate_Boy2` | **2** | `03c`, `04c` |
| **`Finn`** | Elder Brother (`দাদা`, age 9) | `19_Elder_Brother_Child` | **1** | `01b` |
| **`Tova`** | Dheki-Ghar Woman (`গিন্নি মা`) | `06_Manorama_Devi` | **1** | `04b` |
| **`Lumi`** | Friend's Boudi (`বৌদি`) | `22_Friends_Boudi` | **1** | `05g` |
| **TOTAL** | **9 Voices** | | **45** | `15 + 13 + 5 + 4 + 3 + 2 + 1 + 1 + 1 = 45` (checked against the voice script, 2026-11-29) |

---

## 2. Six-Scene Music, Bed & Foley Map (`AUD-01`–`AUD-09`)

1. **Scene 01 (Ch. 10 Part 1 — Two Brothers & Khadam):**
   - Bed: `ep02/birds_village` (`0.10`/`0.18`) + `ep06/hens_cluck_loop` (`0.06`/`0.12`).
   - Score & SFX: `ep06/bansuri_pastoral` (`AG1` walk) → `ep05/play_plucks` + `ep06/plate_clink` (`01b`) → **hard 2 f cut to silence** on `slap_back_cloth` + `ep06/child_sniff` → `ep06/khadam_step_1..3` paired 1:1 with `ep06/khadam_pulse` + `ep05/tanpura_drone_low_hot` + `ep06/crow_takeoff` & `hens_scatter`.
2. **Scene 02 (Ch. 10 Part 2 — Saving Elder Brother):**
   - Score & SFX: `khadam_pulse` stops when Father halts (`02a`); `C1` choice (`P2`): 1 `khadam_pulse` → 2 `ep06/heartbeat_soft` → **-12 dB near-silence** → bright `ep05/tanpura_drone` (`02f`) → `ep05/bansuri_relief` as Father leaves (`AG3`, no drum on khadam!) → bare drone as Dada steps out → **`ep05/bansuri_compassion`** + `ep06/sparrow_chirp` + `soft_magical_shimmer` (`0.12`) on **Glow Beat 1** → `CB1` `chime_pop`.
3. **Scene 03 (Ch. 11 — Detached Boy & Stitched Ball):**
   - Bed: `birds_village` + `wind_soft` + `ep06/children_far_loop`.
   - Score & SFX: `ep06/bansuri_field` (kite tilt-down) → `play_plucks` → `ep06/ball_thump` ×2 + **`ep06_rewrite/ball_seam_pop`** + soft `drum_hit_low` → `ep06/marbles_click` → `cheeky_pluck_1` after Biru's calm `"শয়তানি না করে, বলে নিলেই তো ভালো হয়!"`.
4. **Scene 04 (Ch. 12 Part 1 — Dheki-Ghar & `"হায় রে, এখানেও পূজো!"`):**
   - Bed: `birds_village` + rhythmic wooden *dheki* pedal thud (`dheki_pedal_thud.wav`, `0.18`, stopping abruptly on `04b`!).
   - Score & SFX: `tabla_soft` light rhythm with the dheki → stops dead on `04b` water splash (`water_splash_tiny.wav`, `0.20`) → `footsteps_mud` as boys bolt (`04c`) → soft wistful **`ep06/bansuri_question`** tail after `"হায় রে, এখানেও পূজো!"` (`04e`) → `CB2` `chime_pop`.
5. **Scene 05 (Ch. 12 Part 2a — Field Treasurer & Stolen 10 Rupees):**
   - Score & SFX: `tabla_soft` + `marbles_click` & `coins_palm` (`GamchhaTreasury`) → `ep06/dog_bark` + `ep06/pluck_jolt` (pocket theft) → `ep06/bansuri_question` hanging on `Re` (`05e` inner thought) → `ep06/pluck_duck` (`Pa Ga Re Re` haystack walk) → warm `bansuri_relief` as note is returned to Boudi (`05h`).
6. **Scene 06 + Block 99 (Ch. 12 Part 2b — Fitting Lesson & Marble-Lozenges):**
   - Score & SFX: `cheeky_pluck_1` on hand-to-head (`06b`) → `cheeky_pluck_4` (`06e`) → `tanpura_drone_low_hot` (`06h`–`06j`) → soft `drum_hit_low` (`06k` *"বানর কোথাকার!"*) → **complete comedic silence** after `"সে টাকা তো আমি বৌদিকে দিয়ে দিয়েছি"` (`06l`) → **`ep06/tabla_tag`** across stunned reactions + `ep06/coins_palm` + **`ep06/pluck_bright`** lozenge-jar match cut + `ep06/jar_lid_up` & `paper_twist` → 3-frame clean C fade-out → **`ep05/tanpura_drone_cs` (C#) + `ep05/bansuri_compassion`** on **Glow Beat 2** → Outro theme.
