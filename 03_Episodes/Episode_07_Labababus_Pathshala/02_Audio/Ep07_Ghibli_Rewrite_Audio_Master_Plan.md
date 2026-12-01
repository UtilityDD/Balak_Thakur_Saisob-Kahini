# Episode 7 (Ghibli Standard) — Audio & Music Master Plan
## পর্ব ৭: লববাবুর পাঠশালা — অডিও আর্কিটেকচার

> **Companion to:** [Episode_07_FULL_PRODUCTION_BLUEPRINT.md](file:///c:/Dipankar/Balak_Thakur_AI_Studio/03_Episodes/Episode_07_Labababus_Pathshala/01_Script_and_Storyboard/Episode_07_FULL_PRODUCTION_BLUEPRINT.md) and [Episode_07_AI_Studio_Voice_Script.md](file:///c:/Dipankar/Balak_Thakur_AI_Studio/03_Episodes/Episode_07_Labababus_Pathshala/01_Script_and_Storyboard/Episode_07_AI_Studio_Voice_Script.md).
> **Non-destructive:** Preserves `02_Audio/Voice_WAVs/` (legacy 5 clips). New 36-clip Ghibli voices save to `02_Audio/Voice_WAVs_Full_Rewrite/` and normalize (`-16 LUFS / -1.5 dBTP`) into `remotion_studio/public/audio/ep07_ghibli/`.

---

## 1. Voice Production Matrix (7 Distinct AI Studio Voices, 36 Clips)

| AI Studio Voice | Character | Speaker ID | Count | Clip Filenames |
|---|---|---|---|---|
| **`Enzo`** | Narrator (`কথক`) | `01_Narrator_Kathak` | **7** | `00_Intro`, `01b`, `01e`, `02g`, `03a`, `03c`, `99_Outro` |
| **`Sola`** | Balak Thakur (`বীরু`, age ~7) | `12_Balak_Thakur_Child` | **7** | `02c`, `02f`, `02m`, `03e`, `03g`, `03i`, `03k` |
| **`Orus`** | Labababu (`লববাবু / পোন মশায়`) | `24_Labababu_Pandit` | **6** | `01d`, `02a`, `02e`, `02i`, `02k`, `02l` |
| **`Charon`** | Inspector Babu (`ইন্সপেক্টর সাহেব`) | `25_Inspector_Babu` | **6** | `03d`, `03f`, `03h`, `03j`, `03l`, `03n`, `03p` *(Wait: 7! Let's check exact list: `03d`, `03f`, `03h`, `03j`, `03l`, `03n`, `03p` = 7! `Enzo` 7 + `Sola` 7 + `Orus` 6 + `Charon` 7 + `Arlo` 4 + `Puck` 3 + `Finn` 2 = **36 clips**!)* |
| **`Arlo`** | Student 1 / Jailor (`পড়ুয়া ১`) | `21_Playmate_Boy2` | **4** | `01a`, `01c`, `02d`, `02b` |
| **`Puck`** | Student 2 (`পড়ুয়া ২`) | `20_Culprit_Playmate` | **3** | `02h`, `02j`, `03m` |
| **`Finn`** | Student 3 (`পড়ুয়া ৩`) | `19_Elder_Brother_Child` | **2** | `03b`, `03o` |
| **TOTAL** | **7 Voices** | | **36** | `7 + 7 + 6 + 7 + 4 + 3 + 2 = 36` exact |

---

## 2. Three-Scene Bed, SFX & Indian Instrument Cue Map (`AUD-01`–`AUD-09`)

| Scene | Ambient Bed (`≤ 0.25`) | Score Cues (`music/ep05/` + `Theme_Intro_Bansuri`) | Spot SFX (`0.12–0.32`) |
|---|---|---|---|
| **Intro** | `NONE` | `Theme_Intro_Bansuri` + `tanpura_drone` | `chime_pop` (`0.30`) |
| **Scene 01** | `ep02/birds_village` (`0.10`/`0.18`) + `ep07/boys_chorus_chant_loop` (fades after `01a`) | `play_plucks` (charity vignettes) → `drum_hit_low` (strict schoolroom contrast) → `cheeky_pluck_2` (`01c` Jailor joke) → **`bansuri_compassion`** on **Glow Beat 1** (`01e` tears) | `ep07/cane_whack_wood` (`0.22`), `ep06/child_sniff` (`0.16`), `soft_magical_shimmer` (`0.12`) |
| **Scene 02** | `birds_village` (`0.08`/`0.16`) + `ep07/chulha_fire_crackle` (kitchen beats only) | `tabla_soft` (boys sent to kitchen) → `cheeky_pluck_3` (copycat excuse) → `drum_hit_low` + `cheeky_pluck_4` (`02k` *"ঠাকুমা তো খুনখুনে বুড়ি!"*) → **`bansuri_relief`** (`02m` innocent reply) | `ep07/ladle_pot_clink` (`0.18`), `ep02/footsteps_mud` (`0.20`) |
| **Scene 03** | `birds_village` (`0.08`/`0.16`) + `ep02/wind_soft` (`0.06`/`0.12`) | `cheeky_pluck_1` (`03b` *"হাড়টা একটু জুড়াত"*) → `tanpura_drone` (`03d`–`03j`) → **clean 3 f C-to-C# gap → `tanpura_drone_cs` + `bansuri_compassion` on Glow Beat 2 (`03k` birth date)** → 3 f gap back to C: `cheeky_pluck_3` (`03m` stammer) & `cheeky_pluck_4` (`03o` *"ভূমিদাস!"*) → `bansuri_relief` (`03p` parting praise) | `ep02/paper_rustle` (`0.14`), `soft_magical_shimmer` (`0.12`) |
| **Outro 99** | `ep02/wind_soft` (`0.10`) | `Theme_Intro_Bansuri` (`AUD-09`) | `soft_magical_shimmer` (`0.12`, `AUD-08a`) |
