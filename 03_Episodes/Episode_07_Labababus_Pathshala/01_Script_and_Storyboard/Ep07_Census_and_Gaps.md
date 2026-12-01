# Episode 7 (Ghibli) - Census, Fidelity Check and Gaps
## পর্ব ৭: লববাবুর পাঠশালা (Chapter তেরো, `book.xlsx` row 19)

Report only (2026-11-30). Nothing was edited or rendered. Sources read: `Ep07_Book_Source_Text.md` (cited as BOOK line N), `Episode_07_AI_Studio_Voice_Script.md` (VS line N), `Episode_07_FULL_PRODUCTION_BLUEPRINT.md` (BP line N, DRAFT), `scenes_manifest.json`, `02_Audio/Ep07_Ghibli_Rewrite_Audio_Master_Plan.md` (AMP), the 36 WAVs, the Episode 6 blueprint, AGENT_PLAYBOOK sections 3, 4 and 5P, DIRECTOR_DECISIONS (BAL-26, CHR-08/09, STO-22/23, TTL-14, AUD-07..09), the Ghibli plates in `C:\Dipankar\Balak_Thakur_Production\remotion_studio\public\images\ghibli_ep03..ep06` and `src\cinematic\rig\cast.ts`.

---------------------------------------------------------------------------------------------------------------------

## 0. Headline findings

1. **The runtime in the blueprint is wrong.** The 36 real WAVs alone are 295.45 s = 7,091 frames. The blueprint's total is ~7,560 f (BP line 6), which leaves only 469 f (19.5 s) for gaps, pauses, action gaps, title, source card and glimpse. Computed need: about 8,600 to 8,960 f (about 6:00 to 6:13), recommended target about 8,800 f (6:07). Section 2.5.
2. **The Episode 6 outro glimpse the blueprint reuses (`ghibli_ep06/glimpse_ep07_pathshala.png`) contradicts the book.** It is an open-sided THATCHED bamboo shed under a banyan. The book (BOOK 14) says the opposite on purpose: not a broken old shed, but "বেশ নূতন টিনের বাংলো প্যাটার্ণের চৌচালা ঘর, বেড়ায় রং দেওয়া". The blueprint lists it as a "Reused Plate" (BP line 38) and as the architecture source (BP line 18). Also AGENT_PLAYBOOK 5P P1 says "no tin sheets"; the book requires a tin roof. Needs a director decision (Q1).
3. **Fish arithmetic bug in the blueprint.** BP line 44 and line 68: "20 tiny fish shrinking to 1". The book and VS 307 say এক কুড়ি (20) to এক গণ্ডা, and one গণ্ডা is 4 (the chant itself ends "চার কড়া এক গণ্ডা"). The prop must go 20 to 4.
4. **Narration is 43% of the audio by duration** (127.8 s of 295.5 s) although BP line 6 sells "81% character clips" (that is by clip count). Four narrator clips run 21 to 27 s (01b 25.7 s, 01e 21.5 s, 03a 23.5 s, 99 26.6 s). This sits uneasily with STO-23 ("mostly conversation, less narration"). Not a blocker; worth the director knowing.
5. **Missing or inconsistent pieces:** `00a_Source_Attribution.wav` is referenced (BP line 51) but not in the voice script or folder (Episode 6 has one); `scenes_manifest.json` is still the legacy 4-scene/5-clip file and names none of the 36 clips; voice-script header says 43 clips but lists 36; BP counts Charon 6 / Finn 3 but the real split is Charon 7 / Finn 2; the Episode 8 glimpse plate described as "pathshala veranda with Ananda Master" disagrees with the Episode 8 script (he tutors Biru at home); several spoken lines are reworded or invented (section 2.1); the pandit-in-the-book detail "three or four pandits" is missing from the cast.

---------------------------------------------------------------------------------------------------------------------

## 1. CENSUS (AGENT_PLAYBOOK 3, Phase 1)

### 1.1 Cast

Age context: Biru was born Kartik 1327 (BOOK 48); the chapter is about age 7 (VS 17). Episode 6 built him at ~6. Rig = Balak plate design (BAL-26e/f, BAL-26c/d healthy build), `SeatedChild design="plate" age={7}` and `StandingChild`. No tilak, jewellery or thread (BAL-01); halo restrained (BAL-05..14).

| # | Character | Age, outfit | Rig | Scenes (S1 pathshala rules, S2 mother-can't-touch, S3 inspector, O outro) | Book basis |
|---|---|---|---|---|---|
| C1 | Biru / Balak Thakur (the book calls him "বালক", Inspector says "বীরেন") | ~7, white dhoti + chadar over both shoulders, bare feet | EXISTING: `SeatedChild` plate (on the chatai), `StandingChild` healthy (kitchen, standing to answer). Look `EP05_BALAK_LOOK`/BAL-26f. | S1 (first day), S2 (kitchen, return), S3 (answers), O (petted) | BOOK 18, 20, 32, 40-48, 58 |
| C2 | Labababu (লববাবু, "পোন মশায়") | 50s, head pandit, stern and strict yet a charitable "কঠোর সাধক" | NEW Puppet cast entry needed (`CAST.labababu` + `FACE_LOOKS.labababu`). Base on elder body (`kedarkaka` / `harendra` / `bhagabati` are the nearest: heavy brows, mustache, grey). Needs acting range: thundering, shocked wide eyes (02i), squint (02l), softening, beaming (end), plus a fast walk. | all | BOOK 12, 14, 16, 18-34, 58 |
| C3 | Inspector Babu (ইন্সপেক্টর সাহেব/বাবু) | 40s-50s, educated Bengali officer of the 1920s | NEW Puppet cast entry (`CAST.inspector`). `CastMember.glasses` exists (Puppet.tsx line 67); `outfit` only has kurta/vest/bare/frock/blouse, so a long coat is a kurta with `sleeve:"full"` and trim, a real coat silhouette would be new rig work. | S3, O | BOOK 34-58 |
| C4 | Student 1 / jailor boy (Arlo) | ~9-10, village boy | Stand-in: EXISTING `CAST.villageBoyA` (Episode 6 "playmate 2", also Arlo's voice there, so continuity is free), CHR-08 head scale 0.8, CHR-09 older than Biru | S1, S2 | BOOK 14, 20 |
| C5 | Student 2 / motherless boy (Puck) | ~8-9, nervous | Stand-in: EXISTING `CAST.culpritFriend` (Episode 6 culprit, Puck's voice there) | S2, S3 | BOOK 24-28, 52 |
| C6 | Student 3 / cheeky boy (Finn) | ~9 | NEW look advised. Finn voiced Biru's elder brother in Episode 6 (`19_Elder_Brother_Child`, `CAST.elderBrother`). Re-using that Puppet would make viewers read him as Biru's Dada. Use `villageBoyC/D/E` re-tinted instead. | S3 | BOOK 34, 56 |
| C7 | Detained boy + 2-3 punished boys (forehead chara, kneeling) | 8-11 | EXISTING `villageBoyB..E` (5 variants), seated/kneeling poses | S1 | BOOK 14, 18 |
| C8 | 3-4 boys sent to fetch Biru | 9-10 | EXISTING `villageBoyA..E` walking | S2 | BOOK 20 |
| C9 | The rest of the classroom, 8 to 12 pupils on three tiers | 6-11 | See risk R1. Principal rigs for 5-6; the rest painted-row fillers or cheap seated Puppets. | S1, S3 | BOOK 12, 14 |
| C10 | Assistant pandits (BOOK 14: "তিন চার জন পণ্ডিত আছেন, লববাবু প্রধান") | 30s-60s | MISSING from the blueprint. 1-2 background figures, existing elders re-tinted (`harendra`, `listenerB`, `haricharan`), mostly seated or silent | S1 (wide), S3 (decorated hall) | BOOK 14 |
| C11 | Surendra (father) | adult, `CAST.surendra` (Episode 6 look, `FACE_LOOKS.surendra`) | EXISTING | S1 (enrols Biru) | BOOK 18 |
| C12 | Charity vignette people: the hungry household of Harish Nama (a family, "সবাই কাল থেকে উপোষ"), Nanda Mali's wife (inside the house, cannot come out for want of cloth), a sick household (smallpox, "বসন্ত"), a dead villager whose cremation is held back over a social quarrel, and the "দলবল" who go with him | various | Mostly unseen or distant silhouettes. Reuse `womanA/B`, `listenerA/B`, village boys; Nanda Mali's wife only as a hand at a door. | S1 | BOOK 12 |
| C13 | Biru's mother (Charu) | adult | NOT in the book scene (the mother "can't touch", offstage). Do not show; confirm in Q2. | S2 | BOOK 20 |
| C14 | Narrator, Enzo | voice only | no rig | all | - |
| C15 | Birds, hens, goat, dog, cow in the village life layer (5P P5) | - | EXISTING life kit (`GhibliLifeKit`) | all outdoors | - |

Outfit and period notes: Labababu in a white dhoti and chadar with a plain kurta (the book does not mention a tilak: the blueprint's tilak, BP line 28, is its own addition; a thin tilak is fine for non-Balak figures but should be approved). Inspector: Bengali babu of about 1927: dhoti, buttoned long half-sleeve coat or plain panjabi, a chadar over the shoulder, leather shoes (so the shoe sound on mud, BP line 69), spectacles, a black cloth umbrella. BP line 29 says "chapkan" and "pocket watch": chapkan reads north Indian and the watch is not in the book; both are cosmetic, flagged in Q4.

### 1.2 Props and their beats (what changes state)

| # | Prop | Beats | Existing? |
|---|---|---|---|
| P1 | Bamboo cane (কঞ্চি) | carried by Labababu; BREAKS on a boy's back on Biru's first day (BOOK 18); hung up out of reach during inspection prep ("বেত ছোঁয়া তো দূর", VS 307); stays hung at the visit | NEW SVG (whole and two snapped halves) |
| P2 | চাড়া (the shard or clod balanced on the forehead, head tilted up, BOOK 14, 18) | placed on forehead, must stay up; wobbles. (Exact object is unclear in the book: "চাড়া" = a piece or clod. Confirm the look, Q9.) | NEW SVG (BP line 44 `ForeheadShard`) |
| P3 | Rice, dal, sack, cloth bundle (charity) | carried on his shoulder or by boys; handed over at the threshold | `prop_rice_sack.png`, `prop_bamboo_basket.png` (ghibli_ep06); cloth bundle NEW |
| P4 | Mats (চাটাই), posts (গাছা, stakes set in the ground as seats), bamboo bench-platforms (বাঁশের মাচা, raised rows) | the three tiers; back to back = the pupils face opposite ways as a partition (BOOK 14) | `madur_mat_veranda_sketch.png` (ep04) for mats; posts and macha NEW |
| P5 | Slates and the pandit's low desk | children recite; the desk is where Labababu sits. `prop_slate.png` and `prop_clerk_desk.png` exist. | yes (reuse) |
| P6 | Cooking set: clay chulha, rice pot (handi), ladle, wood, steam | Biru is cooking at the hearth when the boys arrive (BOOK 20) | NEW (no Ghibli kitchen); Episode 2 sfx has ladle and fire sounds |
| P7 | Kaviraj fish plate and milk bowl | 20 fish become 4 (VS 307, BOOK 34); milk stays in the bowl; the "banana and radish asked from pupils" (BOOK 34) is forgotten | NEW SVG (plate + 20/4 fish, brass bati). Fish count: 20 to 4, not 1. |
| P8 | Debdaru (deodar) leaf garlands and "other things" decorating the pathshala | go up before the visit, BOOK 34; appear in 03c | tree cut-out `tree_debdaru_sketch.png` exists (321x1014, small); garlands NEW |
| P9 | Inspector's umbrella and notebook/register | arrives with them; writes | NEW SVG (small) |
| P10 | Pupils' slates held up, brass inkpot, palm-leaf or paper | recitation | partly existing |

### 1.3 Sets and plates

Existing plate vocabulary (checked on disk): ep03/ep04 courtyard sets, ep05 kachari front/back wall, mud house, grove floor, `yard_earth_floor_sketch.png` (5440x1200), `tree_debdaru_sketch.png`, `tree_mango_sketch.png`, `tree_jamun_sketch.png`, `banana_clump_sketch.png`, prop bamboo fence; ep06 `ujanchar_veranda_back.png` (2880x1620), `village_lane_back.png`, `village_field_edge_back.png`, `friend_house_front.png`, `field_floor.png`, `tree_banyan_field.png`, `haystack_a/b`, `bamboo_clump`, skies (`sky_village_late_morning`, `sky_village_sunset`), `card_outro_sunset_field.png`, `glimpse_ep07_pathshala.png`. Note: `sky_village_afternoon.png` (BP line 38) DOES NOT EXIST in any ghibli folder; use `sky_grove_afternoon.png` (ep05) or `sky_village_late_morning.png`.

| # | Place | Scenes | Reuse | NEW plate needed |
|---|---|---|---|---|
| L1 | Pathshala exterior: new tin চৌচালা, painted bamboo walls, big tree, earthen yard, deodar garlands in S3 | S1 open, S1 tree punishments, S3 arrival, O | Stand-in only: `glimpse_ep07_pathshala.png` (wrong, thatch); the yard floor `yard_earth_floor_sketch.png`, `tree_banyan_field.png` for the punishment tree | YES, `pathshala_chouchala_exterior` |
| L2 | Pathshala interior with three tiers back to back, desk | most of S1, S2 open, all of S3 | stand-in: open shed plate | YES, `pathshala_interior_3tiers` (largest unknown, see R1, R4) |
| L3 | Biru's home kitchen (chulha) | S2 | `ujanchar_veranda_back.png` for the veranda approach only | YES, `ujanchar_kitchen_hearth_interior` |
| L4 | Village lanes for the boys' walk and Labababu's charity trips | S1 vignettes, S2 | `village_lane_back.png`, `village_field_edge_back.png`, `mud_house_main_sketch.png` (ep05), `friend_house_front.png` | none (reuse; vary which houses) |
| L5 | Title, source card, chapter breaks, outro field | intro, 00b, O | `card_intro_bg_sketch.png`, `card_source_bg_sketch.png`, `card_outro_sunset_field.png` | none |
| L6 | Episode 8 glimpse | O | none | YES, but see Q10 (BP line 43 says pathshala veranda; Episode 8 script has the master teaching at home, so the Ujanchar veranda is the right place and `ujanchar_veranda_back.png` may be nearly enough) |

### 1.4 Narrated events (every one must be shown, STO-22). Numbered E1..E44

"V" = in a recorded line; "B" = in the book only (unvoiced; allowed as STO-22 "why from the book's unnarrated details", mark for approval).

| E | Event | Clip | Source |
|---|---|---|---|
| E1 | Boys chant the cowrie table, lead voice then all in chorus | V 01a | BOOK 12 |
| E2 | The chant carries far over the fields and tells the village school will soon be out | B | BOOK 12 |
| E3 | Labababu's school and he himself are famous in the district | V 01b | BOOK 12 |
| E4 | B: people respect him as a stern sadhak | B | BOOK 12 |
| E5 | A house with smallpox sends word; he rushes there with his band (সদলবলে) | B | BOOK 12 |
| E6 | A death with a social tangle blocks the cremation; he goes | B | BOOK 12 |
| E7 | Nanda Mali's wife cannot leave the house for want of cloth; he brings cloth | V 01b ("বস্ত্রহীনের ঘরে কাপড়") | BOOK 12 |
| E8 | Harish Nama's whole house has fasted since yesterday; he brings rice and dal | V 01b | BOOK 12 |
| E9 | Contrast: in school he is another man; pupils shake (chatai, gachha, macha rows) | V 01b | BOOK 12 |
| E10 | The school is new tin, painted walls, three tiers back to back; three or four pandits | V 01e partly ("নতুন টিনের চৌচালা") | BOOK 14 |
| E11 | Punishment: boys stand under the tree with chara on the forehead, looking up | V 01e | BOOK 14, 18 |
| E12 | Punishment: kneel-down ("নিলডাউন") | B | BOOK 14, 18 |
| E13 | Detention 2-3 hours after school, a guard boy kept too | V 01c | BOOK 14 |
| E14 | The jailor boy's "জেল রক্ষক..." | V 01c | BOOK 14 |
| E15 | The no-leave rule (aśauca only) | V 01d | BOOK 16 |
| E16 | Absentees are fetched by a party of boys | B (set up) then E21 | BOOK 16 |
| E17 | Surendra enrols his indifferent son | V 01e | BOOK 18 |
| E18 | On the first day Biru sees the tree boys, goggles ("চক্ষু চড়কগাছ") | V 01e | BOOK 18 |
| E19 | Inside, 3-4 boys kneeling | B | BOOK 18 |
| E20 | Labababu breaks a cane on a boy's back; the boy writhes like a slaughtered goat | V 01e | BOOK 18 |
| E21 | Biru feels the pain and tears roll down | V 01e | BOOK 18 |
| E22 | A day Biru is absent; Labababu sees the empty place | V 02a | BOOK 20 |
| E23 | He sends 3-4 boys with the order to fetch him if nothing is wrong at home | V 02a | BOOK 20 |
| E24 | Boys find Biru in the kitchen busy | B / V 02b | BOOK 20 |
| E25 | Exchange: "কী হয়েছে?" / "ভীষণ ব্যাপার... মা ছুঁতে পারেন না" | V 02b, 02c | BOOK 20 |
| E26 | The boys report to Labababu | V 02d | BOOK 20 |
| E27 | Three days later Biru is back; Labababu asks; Biru answers | V 02e, 02f | BOOK 22-24 |
| E28 | Labababu says nothing more | B | BOOK 24 |
| E29 | The pupils copy the excuse; every absentee says "মা ছুঁতে পারেন না" | V 02g | BOOK 24 |
| E30 | The motherless boy says "ঠাকুমা ছুঁতে পারেন না" | V 02h | BOOK 24, 26 |
| E31 | Labababu: "কী বললি, কে?" boy: "ঠাকুমা" | V 02i, 02j | BOOK 26-28 |
| E32 | Labababu explodes, calls boys one by one "আয়, এদিকে আয়" | V 02k | BOOK 30 |
| E33 | Biru's turn; Labababu asks if his mother too | V 02l | BOOK 30 |
| E34 | Biru's innocent reply | V 02m | BOOK 32 |
| E35 | Labababu sees through it and lets him off | VS 03a ("মুচকি হেসে" is the script's, not the book's) | BOOK 34 |
| E36 | Inspector's visit announced; Labababu sleepless; indigestion signs | V 03a | BOOK 34 |
| E37 | Kaviraj fish 20 down to 4; milk left; banana-radish asked of pupils forgotten | V 03a (fish, milk) / B (banana-radish) | BOOK 34 |
| E38 | He drops the cane test and teaches earnestly, 7-8 days of the Buddha lesson | V 03a, 03c | BOOK 34 |
| E39 | Pupils whisper "if only the inspector came often, our bones would rest" | V 03b | BOOK 34 |
| E40 | Inspector arrives; pathshala decked with deodar leaves | V 03c | BOOK 34 |
| E41 | Labababu is teaching the Buddha lesson | V 03c | BOOK 34 |
| E42 | Inspector asks Biru the Buddha/birth-year question; "আমি? আমি স্যার?"; name, father, birth date (1327, 23 Kartik, Tuesday, Kali Puja) | V 03d-03k | BOOK 34-48 |
| E43 | "বেশ বেশ, তুমি বস"; asks another boy the paternal grandfather: he stammers; asks a third the maternal grandfather: "ঈশ্বর হরেকৃষ্ণ ভূমিদাস" | V 03l-03o | BOOK 50-56 |
| E44 | Inspector ends the inspection; on leaving tells Labababu of Biru's talent and future; leaves; Labababu, delighted, pets Biru; days go by in the pathshala | V 03p, 99 (the last sentence "দিন কাটতে লাগল" is unvoiced: show it) | BOOK 58 |

### 1.5 Sounds the story implies

Listed with what the repo has (checked under `public/audio/sfx/*` and `music/ep05`):
- Boys' chorus chant (loop, many young voices, rhythmic): MISSING (`ep07/boys_chorus_chant_loop` is "to source", BP line 80). Lead voice is 01a only. A real CC choir recording is needed, or the director records a group.
- Cane snap on a back (`cane_whack_wood` MISSING, to source), comic yelp (`ep06_rewrite/comic_ow_muffled` yes), sniff and tears (`cry_hiccup`, `cry_onset` yes), gasp (`gasp_soft` yes).
- Kitchen: fire crackle (`ep02/fire_crackle` yes; the plan's `chulha_fire_crackle` is not needed), ladle and pot (`ep02/ladle_stir`, `pot_clatter` yes), simmering rice (MISSING, optional).
- Barefoot boys running to fetch Biru (`ep05_rewrite/run_barefoot_pair` yes), footsteps on mud (`ep02/footsteps_mud` yes), cloth rustle (yes), slate or quill scratch (`quill_scratch` yes), paper rustle (yes), the inspector's shoes (footsteps_mud; leather on earth is not quite it).
- Village ambience: `ep02/birds_village`, `ep05_rewrite/afternoon_birds_loop`, `ghibli_life/cow_bell_distant`, `wind_soft`; a tin roof ticking in the sun or rain (optional, MISSING).
- Whispers (Student 3 behind the slate), giggles (`giggle_soft` yes), class murmur (`adults_murmur_laugh` yes, not for kids; a kid murmur is MISSING).
- Music (AUD-07/09, `music/ep05` library exists): cues in AMP lines 29-32 map to existing files (`play_plucks`, `drum_hit_low`, `cheeky_pluck_1..4`, `tabla_soft`, `bansuri_compassion`, `bansuri_relief`, `tanpura_drone`, `tanpura_drone_cs`). `Theme_Intro_Bansuri.wav` is an older synthetic loop that AUD-09 says to replace with the ep05 library; AMP line 28 still uses it.
- Outro sparkle `soft_magical_shimmer` at 0.12 (AUD-08a). Fine.

---------------------------------------------------------------------------------------------------------------------

## 2. CHECK: blueprint and voice script against the book

### 2.1 Line by line (word for word, implied, speaker)

Legend: OK = word for word from the book (punctuation and a added "!" aside); IMPLIED = reworded, extra or invented, STO-23 says each must be marked `[implied]` (NONE of the 36 blocks in the voice script is marked, so all flags below are open). Speaker is checked against the book, not the voice ID (STO-17a).

| Clip | Text vs book | Speaker per book | Verdict |
|---|---|---|---|
| 00_Intro (VS 49) | series intro | narrator | OK (template) |
| 01a MathChant (VS 66) | BOOK 12 verbatim, one lead voice; "প্রথম একজন বলছে, পরে সবাই সমস্বরে" so the chorus must come from the sound bed | lead pupil | OK; chorus is a sound gap (1.5) |
| 01b Narrator (VS 79) | paraphrase; "উজানচরে" (place is not in this chapter's text, BOOK says "ঐ তল্লাটে"), "দেবতুল্য" not in the book; "চাল-ডাল" = Harish Nama; "কাপড়" = Nanda Mali's wife; omits the smallpox and cremation acts; "চাটাই থেকে বাঁশের মাচা-সব ছাত্র ভয়ে কাঁপত" = BOOK 12, "গাছা" dropped | narrator | IMPLIED (narration summary). Unvoiced events E5, E6 stay visual-only |
| 01c JailorJoke (VS 92) | second sentence = BOOK 14 verbatim; first sentence "আমাকে আবার কয়েদী বলিস কেন?" invented | the guard boy ("সে") | second sentence OK; first IMPLIED |
| 01d NoHolidayRule (VS 105) | BOOK 16 "আমার পাঠশালায় বাড়ীতে অশৌচ না হলে অনধ্যায় নেই": script adds "কোনো" and the dash | Labababu | OK with one added word (IMPLIED) |
| 01e Narrator (VS 118) | BOOK 18 summarised; "বীরু" is the script's name (book: বালক); omits the kneeling boys (E19) | narrator | IMPLIED (summary); OK on facts |
| 02a SendBoys (VS 135) | BOOK 20: "দেখে আয় কি ব্যাপার—মা, বাপ, ভাই, বোনের তো কিছু হয়নি। আর যদি দেখিস কারো কিছু হয়নি তবে সবাই মিলে ওকে ধরে নিয়ে আসবি।" Script: first sentence "সুরেনবাবুর ছেলে আজ আসেনি কেন?" is invented; the list "মা, বাপ, ভাই, বোন" is dropped and turned into a question ("কারও কিছু হয়নি তো!"); and that list is exactly what sets up the "ঠাকুমা" joke | Labababu | IMPLIED, and worth restoring the book's list (Q6) |
| 02b AskCooking (VS 148) | BOOK 20 "কি হয়েছে রে তোর? পাঠশালায় যাস নি কেন?" | "ছেলের দল" (the group); script gives it to Student 1 | OK; speaker = one of the group, acceptable |
| 02c Balak (VS 160) | BOOK 20 verbatim | Biru | OK. (VS line 152 "Save As" field is wrongly `Balak Thakur (বীরু) (Sola)` instead of the filename; WAV is correctly named.) |
| 02d Report (VS 173) | BOOK 20 verbatim | the group | OK |
| 02e AskReturn (VS 186) | BOOK 22 verbatim | Labababu | OK |
| 02f Balak (VS 199) | BOOK 24 verbatim | Biru | OK |
| 02g Narrator (VS 212) | BOOK 24 paraphrase: "বুঝ দেয়" became "পার পায়" | narrator | IMPLIED (light) |
| 02h Student2 (VS 225) | BOOK 24: "ঠাকুমা ছুঁতে পারেন না।" (without "পোন মশায়,", which appears only in the repeat at BOOK 28) | the motherless boy | near-OK (adds "পোন মশায়,") |
| 02i WhoRepeat (VS 238) | BOOK 26 "এ্যাঁ, কি বললি, কে ছুঁতে পারেন না।" | Labababu | OK |
| 02j Again (VS 251) | BOOK 28 "পোন মশায়, ঠাকুমা।" | the boy | OK |
| 02k Explode (VS 264) | BOOK 30: "এ্যাঁ কে, ঠাকুমা? আরে তোর ঠাকুমা তো খুনখুনে বুড়ো—ওরে, এই বুঝি তোদের 'ছুঁতে পারে না'! হারামজাদারা―আমার সাথে চালাকি? আয়, এদিকে আয়।" Script drops "এ্যাঁ কে, ঠাকুমা?", changes "বুড়ো" to "বুড়ি" (grammatically right for a grandmother; a deliberate fix, flag), keeps the strong word "হারামজাদারা" | Labababu | OK with two flagged edits; the strong word is the book's own (Q6) |
| 02l AskBiruToo (VS 277) | BOOK 30 | Labababu | OK |
| 02m Innocent (VS 290) | BOOK 32 | Biru | OK |
| 03a InspectorPanic (VS 307) | First sentence "লববাবু মুচকি হেসে বীরুকে ছেড়ে দিলেন" = BOOK 34 "পণ্ডিত মশায় বুঝতে পেরে ওকে ছেড়ে দিলেন" plus an invented smile; it also belongs at the END of scene 02, not scene 03. "ক'দিন পর খবর এল" invented time link. Fish and milk, "সদ্য শেখানো", the 7-8 days: from the book. "এ ক'দিন বেত ছোঁয়া তো দূর" paraphrases BOOK 34. | narrator | IMPLIED (smile, timing); facts OK |
| 03b WishInspector (VS 320) | BOOK 34 "কেন যে ইন্সপেক্টার সাহেব মাঝে মাঝেই আসে না, তা হলে তো হাড়টা একটু জুড়াত।" Script adds "হ্যাঁ রে," and turns it into a question; also text says "আসে না কেন?" | "ছেলেরা" (boys, plural) | OK (one added "হ্যাঁ রে" IMPLIED) |
| 03c Arrives (VS 333) | BOOK 34 summarised; "হঠাৎ বীরুকে" is not in the book (it only says "খোকা", later "ঐ ছোট ছেলেটি") | narrator | IMPLIED (light) |
| 03d BuddhaQ (VS 346) | BOOK 34 verbatim, "বৎসর" spoken as "বছর" | Inspector | OK |
| 03e MeSir (VS 359) | BOOK 36 | Biru | OK |
| 03f AskName (VS 372) | BOOK 38 | Inspector | OK |
| 03g Name (VS 385) | BOOK 40 | Biru | OK |
| 03h AskFather (VS 398) | BOOK 42 | Inspector | OK |
| 03i Father (VS 411) | BOOK 44 | Biru | OK |
| 03j AskBirth (VS 424) | BOOK 46 | Inspector | OK |
| 03k BirthDate (VS 437) | BOOK 48 verbatim with two pauses | Biru | OK |
| 03l Grandfather (VS 450) | BOOK 50 (with "বেশ বেশ, তুমি বস" from BOOK 50) | Inspector | OK |
| 03m Stammer (VS 463) | BOOK 52 | "আর একজন" (another boy, unnamed); script assigns Student 2 | OK; casting is the director's |
| 03n AskMaternal (VS 476) | BOOK 54 | Inspector | OK |
| 03o Bhumidash (VS 489) | BOOK 56 | a third boy (unnamed in the book); script assigns Student 3 | OK |
| 03p Praise (VS 502) | BOOK 58 ("একটা" became "এক") | Inspector, said to Labababu at leaving | OK |
| 99 Outro (VS 519) | First sentence = BOOK 58 ("ইন্সপেক্টারবাবু চলে গেলেন। লববাবু খুব খুশী হয়ে ওকে আদর করলেন") paraphrased. "সরল সত্য আর সহজ প্রাণের, প্রকাশই তো আসল প্রতিভা!" is the narrator's own moral, not in the book. Then the Episode 8 teaser (title matches Episode 8 script heading). Book's last sentence "এভাবে বালকের পাঠশালায় দিন কাটতে লাগল" is not voiced | narrator | IMPLIED (moral line); teaser template |

Count: 24 of 36 are word for word (OK); 12 carry a reworded or invented element (01b, 01c, 01d, 01e, 02a, 02g, 02h, 02k, 03a, 03b, 03c, 99). The only invented spoken facts that change the story: the smile in 03a and the moral in 99; everything else is summary or small additions.

### 2.2 Book events missing from the blueprint, and invented events in the blueprint

Missing from the blueprint (add as wordless STO-22 moments or confirm drop):
1. Chant carries across the fields to announce close of school (E2). BP AG1 has "chanting echoes across the village fields" (BP line 54): covered.
2. Two of the four charity acts: smallpox sickbed and the unburied dead are only named in BP line 17 ("sickbed, shroud/cremation") but BP line 56 says "3 quick vignettes" while it lists 4 acts and the narration voices 2. Reconcile: show 4 (rice-dal, cloth, sickbed, cremation party), keep the dead and the pox discreet (Q2).
3. Three or four pandits (BOOK 14) and the head pandit among them (C10).
4. Kneel-down punishment ("নিলডাউন") and the kneeling boys Biru sees inside on arriving (E12, E19); BP has "kneeling boys" in AG2 (BP line 57) but not as Biru's first-day POV.
5. Banana and radish no longer requested from pupils (E37). Optional prop gag.
6. The cane breaks on a boy's back and the boy wriggles (E20): BP line 17 chooses silhouette/wide, no close-up. Acceptable under STO-01 if the sound and the reaction carry it; the director should see the stills.
7. "দিন কাটতে লাগল" (days passing) at the very end (E44): add a wordless closing montage (the mat in different light, rain on tin, Biru writing).
8. The seat-tier detail: chatai = first class (youngest, on the floor), gachha = second, macha = third (BOOK 14). Biru, "ঐ ছোট ছেলেটি", sits in the youngest tier: BP puts him on the chatai: consistent. BP puts Student 3 "on chatai" and Student 1 "on macha/gachha": fine.
9. The Ep8 teaser sentence in 99 is not in the book (series template, fine).

Invented or reworded in the blueprint (not in the book):
1. "Labababu's stern face melts into an amused smile, waving him back to his mat" (BP line 65): the book says only that he understood and let him go. Mark `[implied]`.
2. "Labababu ... hugs/pats Biru" (BP line 72): book says "আদর করলেন" (affection). Pat or stroke is safer than a hug.
3. "Student 2 trembles" etc. are acting, fine.
4. "Father Surendra brings Biru" (BP line 58): the book says Surendra enrols him ("ভর্ত্তি করে দিলেন"); on the first day the book does not say he stays. OK as staging.
5. "tilak" and "pocket watch", "chapkan" (BP lines 28-29): cosmetic, not in the book.
6. "Biru ... compassionate ... looks on" in the legacy manifest (not used).
7. BP line 38 names `sky_village_afternoon.png` that does not exist.
8. Kitchen "chulha_fire_crackle" and "ladle_pot_clink" are listed as 4 new foley files to source (BP line 80) but `ep02/fire_crackle`, `ep02/ladle_stir`, `ep02/pot_clatter` exist.
9. Fish 20 to 1 (BP line 44, 68): wrong, 20 to 4.
10. The three Glow Beat placements: Beat 1 at the tears is good (book: his pity); Beat 2 at the birth-date recital plus the prophecy is a stretch of the book but within BAL rules (restrained, key beats only).

### 2.3 Voice file names vs blueprint clip names

All 36 files in `Voice_WAVs_Full_Rewrite` match the 36 names in VS and in AMP line 13-19: no missing or extra WAV against the voice script. Against the blueprint:
- BP line 51 names `00a_Source_Attribution.wav` (`অধ্যায় তেরো`): NOT in the folder and NOT in the voice script. Needed (Episode 6 has it: `ep06_ghibli_rewrite/00a_Source_Attribution.wav`). So the episode needs 37 clips; the generator `lines.json` must not run without it or a placeholder.
- The legacy `02_Audio/Voice_WAVs/` holds 5 older clips (`00_Intro, 01a_Narrator_Pathshala, 02a_Labababu, 02b_Thakur_Honest, 99_Outro_Sequential`); `scenes_manifest.json` still points at them and at a 4-scene layout (intro, 01_pathshala_chanting, 02_cooking_for_mother, 99) with characters `gopal, rama, bhagabati_thakur`. It matches nothing in the 36-clip rewrite. Rebuild the manifest from `lines.json` (the Episode 6 pattern).
- Counts disagree: VS line 1 says "(43 Clips)" but 36 are listed (1 + 5 + 13 + 16 + 1). BP line 78 and 6: Charon 6, Finn 3. Real: Charon 7 (03d,f,h,j,l,n,p), Finn 2 (03b, 03o). AMP line 16 contains a stray self-correction "(Wait: 7! Let's check...)" inside the table. Voice totals: Enzo 7, Sola 7, Orus 6, Charon 7, Arlo 4, Puck 3, Finn 2 = 36.
- Technical: the raw WAVs are 24 kHz mono 16-bit (the plan says 48 kHz); `normalize_audio.py` / `prepare_ep07g_voices.py` (to be written as in Episode 6) resamples and levels them.
- Naming oddity: `02c` header (VS 152) has no filename.

### 2.4 Captions: over 44 characters

TTL-14: one line, at most about 44 characters, split at natural breaks. Counting code points with spaces (as `scripts/lib/ttl14.js` does), splitting at `<short pause>` first, then at commas, dashes, "!" and "?": 24 whole phrases (between pauses) are over 44 (the longest 64: 03d "আচ্ছা খোকা, বুদ্ধদেব তো খৃষ্টের জন্মের, সাড়ে পাঁচশত বছর পূর্বে—", 03a "এ ক'দিন বেত ছোঁয়া তো দূর—আন্তরিক ভাবে বুদ্ধদেবের কথা শেখাচ্ছেন!"). After the natural-break split, only ONE piece stays over 44: 01e "প্রথম দিনই গাছতলায় চাড়া-দেওয়া শাস্তি দেখে," (45 with the comma): the generator will either accept 45 or break at a space; harmless but note it. Everything else fits (longest remaining pieces 41, 40, 39). Phrases between pauses that must be split by the generator: 01b (2), 01d, 01e (3), 02a (2), 02c, 02d (45, one char over), 02f, 02g, 02m, 03a (3), 03b, 03c (2), 03d, 03j, 03p, 99 (2). Run `check_ep07g_lines.js` once the generator exists.

### 2.5 Voice length vs scene length (blueprint says ~7,560 f)

Real WAV durations (36 clips, 295.45 s, 24 fps): Intro 5.53 s (133 f); Scene 01 (01a-01e) 71.49 s (1,716 f); Scene 02 (02a-02m) 79.91 s (1,918 f); Scene 03 (03a-03p) 111.89 s (2,685 f); Outro 26.63 s (639 f). Total 7,091 f. By clip: 00 133f; 01a 325; 01b 617; 01c 105; 01d 153; 01e 516; 02a 241; 02b 80; 02c 188; 02d 177; 02e 53; 02f 138; 02g 302; 02h 68; 02i 83; 02j 70; 02k 295; 02l 93; 02m 129; 03a 564; 03b 154; 03c 296; 03d 180; 03e 61; 03f 65; 03g 82; 03h 32; 03i 70; 03j 110; 03k 215; 03l 130; 03m 151; 03n 136; 03o 71; 03p 366; 99 639.

Blueprint scene budgets: intro ~624, S1 ~1,824, S2 ~2,352, S3 ~2,760, (outro within S3's "+ Block 99 ~30 s"): 7,560. Check:
- S1: 1,716 voice + 5 line gaps (about 5x11 f = 55) + open/tail 24 + P1 2.5 s (60) + CB1 1.2 s (29) + AG1 2.5 s (60) + AG2 (about 2 s, 48) = about 2,000 f. BP gives 1,824: short by ~175 f.
- S2: 1,918 + 12 gaps (130) + 24 + AG3 2.0 s (48) + P2 2.0 s (48) + CB2 (29) = about 2,200 f. BP 2,352: fine.
- S3: 2,685 + 15 gaps (165) + 24 + AG4 2.0 s (48) + P3 2.5 s (60) = about 2,980 f. BP 2,760: short by ~220 f.
- Intro: 133 voice + source card (00a about 130-150 f + 36 f dissolve) + title hold (BP's 624 f = 26 s intro is generous).
- Outro: 639 + glimpse hold and fades about 100 f.
Episode 6 reference (real numbers): 366.55 s voices = 8,797 f, final `EP06R_TOTAL_FRAMES` = 10,894: overhead ratio 1.24. Same ratio on 7,091 f gives about 8,780 f. Bottom-up sum above: 7,091 + gaps/tails about 520 + pauses/AG/CB about 430 + source card and title about 190 + outro glimpse about 100 = about 8,330; STO-22 growth 10 to 25 s (240 to 600 f) gives 8,570 to 8,930. **Recommended target about 8,800 f (6:07)**, versus 7,560 in the blueprint (5:15).

Speech-rate sanity: narrators read slowly (01b 25.7 s for about 40 words, 03a 23.5 s, 99 26.6 s); 03p (15.3 s for four sentences) and 03k (9.0 s) are long for single replies; consider the generator trimming leading and trailing silence (as Episode 6 did). Character lines are crisp (02e 2.2 s, 03h 1.4 s).

Narration share by duration: 127.8 s narrator (43.2%), 167.7 s characters (56.8%).

---------------------------------------------------------------------------------------------------------------------

## 3. NEW ASSETS the director must paint or approve (priority order)

Sizes follow `README_GHIBLI_PIPELINE.md` lines 27-29: back plates 5040x1320 (zoom 3x-4x) or the 2880x1620 used for ep06 plates, floors 5440x1200, hero cut-outs 1200-1400 px tall, full-frame cards 2560x1440. The blueprint's own sizes (3840x2160 for L1 and L2, 2560x1440 for L3 and L6) are single-image sizes; the Episode 4 interior (`thakur_ghar_interior_sketch.png`) used 3840x2160. Style prompt prefix: README line 35. Cut-outs on pure white `#FFFFFF`.

Priority order:
1. **`pathshala_interior_3tiers`** (L2). The episode lives here: S1 (about 75%), S2 start and end, and all of S3. Best built as parts: (a) back wall and tin roof underside with painted bamboo walls, doorway, window light (5040x1320 or 2880x1620 if zoom stays at or under 2x), (b) earth floor strip (5440x1200), (c) cut-out rows: chatai mat row, gachha posts row, raised bamboo macha bench row (each about 1500x600, with transparent tops so figures sit in them), (d) pandit's low desk and brass inkpot (reuse `prop_clerk_desk.png` first). A single 3840x2160 image (BP line 41) cannot hold figures on three tiers with correct occlusion.
2. **`pathshala_chouchala_exterior`** (L1): tin roof painted cream-and-ochre with a rusty silver sheen, painted bamboo wall, a big shady tree (the punishment tree), earth yard, GREEN around it (5P). 3840x2160 (BP) or 2880x1620 plus a separate tree cut-out (1200-1400 px) so the punished boys can stand under it.
3. **New Puppets: Labababu and the Inspector** (cast entries and face looks), plus 1-2 re-tinted assistant pandits. A QA lineup is needed (`Cast07QA`) before scene work (CHR-08/09).
4. **`ujanchar_kitchen_hearth_interior`** (L3): 2560x1440 or 2880x1620: clay chulha, soot-dark wall, brass and clay pots, a window and doorway for the boys, plus a separate chulha and pot cut-out so steam and the ladle can be animated.
5. **SVG props** (ink style, zero-float): cane (whole and snapped), chara, fish plate 20-to-4, milk bowl, deodar garland (long, tileable), cloth bundle, cooking ladle and pot, inspector's umbrella and register. About 9 small props; scene agents can build them.
6. **`glimpse_ep08_...`** (L6): see Q10; 2560x1440. The Episode 8 script has Ananda Master teaching Biru at home, so use the Ujanchar veranda; a repaint of `ujanchar_veranda_back.png` with the master seated beside a pensive Biru would do.
7. **Sound sources**: boys' chorus chant loop, cane snap, rice simmer (optional), tin roof tick (optional), kid murmur. Credits go into `docs/AUDIO_CREDITS.md`.
8. Optional painted fillers: back-of-heads rows or seated-boy silhouettes for tiers 2 and 3 (see R1).

What can be built RIGHT NOW with stand-ins:
- Intro, source card, chapter breaks, outro field: ready (reuse `card_*` of ep05/ep06 and `card_outro_sunset_field`). Missing only the `00a` voice.
- Charity vignettes (S1): `village_lane_back`, `village_field_edge_back`, `mud_house_main_sketch`, `friend_house_front`, `prop_rice_sack`, `prop_bamboo_basket`, `womanA/B` and `listenerA/B`: buildable now.
- Boys' walk to Biru's house (S2): `village_lane_back` plus `ujanchar_veranda_back`: buildable now; the kitchen interior with a stand-in (veranda back with a chulha SVG at its edge) is possible but weak.
- Schoolyard punishments (S1 outdoors): the banyan cut-out (`tree_banyan_field.png`) plus `yard_earth_floor_sketch.png`: buildable now.
- Classroom scenes (S1 inside, S2 return and "ঠাকুমা" comedy, all S3): only with the stand-in `glimpse_ep07_pathshala.png` (open thatched shed with mats, desk and slates, which is also a decent open-sided classroom) or `kachari_back_wall_sketch.png` (ep05): block them in for timing and acting, but expect a re-do when plate 1 arrives; tier occlusion cannot be tested without the real rows.
- Timing: the generator can run now (all 36 WAVs exist; add the 00a placeholder or `--estimate`).

---------------------------------------------------------------------------------------------------------------------

## 4. RISKS specific to this episode

R1. **Crowd performance and depth.** Three tiers of seated children back to back (BOOK 14) means 12 or more figures in one wide shot. Every Puppet carries an SVG ink filter (`ghibli-char-ink`), and Episode 6's busiest frames held at most 6-7 figures. Render cost is the risk (16 GB laptop, `--concurrency=2`). Plan: 5-6 principal rigs animated (Biru, Student 1-3, Labababu, Inspector), the rest as lighter seated figures sharing one filter group, or painted rows with 2-3 idle bobs; keep closeups on the principals; check a 30-frame wide clip for render time before building scenes. Back-to-back means half the pupils face away from the camera: draw backs of heads and use the `flip`/rear view; the Puppet has no true back view, so those figures must be painted fillers (a new asset). Depth order (gachha below mats, macha above) needs three separately layered cut-out rows so the camera can pass between them without edges (rule 8, captions band y = 820).
R2. **Green Bengal rules (5P).** A mostly interior episode lowers the green share; interiors are exempt from the 20% guide only if the doorway and windows show the lush village (banana, bamboo, banyan, paddy). Exterior wide shots (S1 open, S3 arrival, outro) must pass the green check; the pathshala plate must NOT be the dry orange look the director rejected. Use green and dappled light around the tin roof, plus the life layer (hens, sparrows, butterflies).
R3. **Period correctness.** 5P P1 says "No tin sheets"; the book requires a NEW tin bungalow-pattern four-slope (চৌচালা) roof and painted bamboo walls. Corrugated iron roofs were common in Bengal by the 1920s, so the book is right and the rule needs a one-line exception (the rule is aimed at poor or old-time scenes). Treat it as a director decision (Q1). Inspector's clothes: avoid anything post-1930s; spectacles, long coat, dhoti and umbrella are safe; chapkan and pocket watch are cosmetic. Schoolbooks: slates and perhaps palm-leaf or paper; no ballpoint pens, no printed modern textbooks, no blackboard (a blackboard was not typical in a village pathshala of that kind; the book mentions none).
R4. **Plate conflict with Episode 6 outro.** The Episode 6 glimpse of this pathshala (thatch, open sides, banyan) is already delivered (see 0.2). Either accept that the Episode 6 glimpse was dreamlike and let Episode 7 open on the book-true tin school (a visible mismatch), or repaint the glimpse and re-render Episode 6's outro (cost, and Episode 6 was just delivered).
R5. **Biru's age and proportions (CHR-08, CHR-09, BAL-26c/d).** He is about 7, one year older than Episode 6. Standing healthy Balak is already "as tall as the boys of his age" (`EP06_CHILD_SCALE`: standing Balak s 0.525, head 1.45; boys 0.8 head scale). Classmates are 8-11 and must read clearly taller (CHR-09 size order: Balak, boys, adults). When Biru stands to answer the inspector among seated children and tall adults, check he is not tiny against a Puppet adult; keep the plate head narrower than the round Puppet heads as accepted in CHR-08a; verify with the lineup QA.
R6. **Visual identity confusion.** Finn voiced Biru's elder brother in Episode 6 and now voices Student 3; Puck voiced the culprit friend and now a motherless boy; Arlo a playmate and now the jailor. Reusing the same Puppets is good continuity for Arlo/Puck, risky for Finn (viewers may read Student 3 as Biru's Dada). Decide in Q8.
R7. **Cane and child tone.** The book has a cane broken on a boy's back; the blueprint stays in silhouette. Keep the child unhurt-looking, comic (like Episode 6's single swat in a wide shot), no blood, no close-up (STO-01 vs taste). Also "মুতেই দিত" (BOOK 12) must stay out of the picture, and "হারামজাদারা" is in a recorded line (Q6).
R8. **Cremation and smallpox vignettes.** A child audience: show rice and cloth in full, show the sick and the dead only as a quiet doorway and a covered bier in the distance (Q2).
R9. **Glow beats.** Two beats (BP line 15-16) are fine; keep Beat 2 tied to the birth-date line only, no pulsing, no breathing sync (rule 1).
R10. **Chorus and sound.** The class chant is the episode's signature sound and the chorus clip is not in the repo; without it S1's opening is weak. Source it early (Q-assets 7).
R11. **Caption chip and name.** The book never calls him "বীরু" in this chapter ("বালক", "বীরেন্দ্রচন্দ্র", "বীরেন"). The series uses Biru elsewhere, so keep the chip; check that 03p's "বীরেন" is kept (it is).
R12. **Pause and gap counting.** The blueprint's pause plan has 3 P (P1-P3) and 4 AG, fewer than the 2-3 pauses per scene rule (CAM-14): scene 02 has only P2, scene 03 has only P3. Add at least one more settled pause per scene (candidates: after 02f "Labababu says nothing more" E28; after 03k, after 03o's "ভূমিদাস").

---------------------------------------------------------------------------------------------------------------------

## 5. QUESTIONS FOR THE DIRECTOR (10 max, each with a recommended answer)

1. **Tin roof against rule 5P and the Episode 6 glimpse.** The book says a new tin চৌচালা with painted walls; 5P says no tin; the Episode 6 outro glimpse (thatch, open sides) shows another building. *Recommended:* follow the book (tin, painted bamboo walls, set in green), add a one-line exception to 5P, accept the Episode 6 glimpse as a dreamlike teaser (no Episode 6 re-render), and paint the new exterior plate first.
2. **Charity vignettes: how many and how plain?** The narration voices 2 acts (rice-dal, cloth); the book has 4 (smallpox, a blocked cremation, cloth for Nanda Mali's wife, rice for Harish Nama's household). *Recommended:* show all 4 in quick silent beats under the 25.7 s narration (01b), the dead and the sick only as a doorway and a distant covered bier, no faces; Biru's mother is not shown in S2.
3. **Classroom size and the three tiers.** *Recommended:* 12 pupils in the wide shot: 6 animated principals plus 6 painted rows (backs of heads); 3-4 background pandits, 1-2 visible (silent); check a 30-frame render time before building every scene.
4. **Labababu and Inspector look.** *Recommended:* Labababu: late 50s, white dhoti, chadar, plain kurta, grey short hair, mustache, a thin tilak (the book is silent, tilak is the blueprint's), bamboo cane. Inspector: Bengali babu of the 1920s, dhoti, long buttoned half-sleeve coat, chadar on the shoulder, spectacles, black umbrella, leather shoes; drop "chapkan" and the pocket watch.
5. **Fix the fish arithmetic.** *Recommended:* 20 fish becomes 4 (the book's গণ্ডা), not 1; correct BP lines 44 and 68.
6. **Spoken lines that differ from the book (STO-23).** Mark in the voice script `[implied]` the 12 flagged clips (section 2.1). Specific decisions: restore the book's list "মা, বাপ, ভাই, বোনের তো কিছু হয়নি" in 02a (re-record), keep 02k's "বুড়ি" and the book's own "হারামজাদারা" (already recorded), keep 03a's "মুচকি হেসে" and the 99 moral line (they carry the chapter title's "স্বচ্ছ ভাষণ" idea) but mark them `[implied]`, move 03a's first sentence to the end of scene 02 if you want the smile seen where it happens, and generate `00a_Source_Attribution.wav` (Enzo, "অধ্যায় তেরো...") as in Episode 6. *Recommended:* yes to all of the above except the 02a re-record, which is optional.
7. **Runtime.** *Recommended:* accept about 8,800 f (6:07) as the target, because the voices alone are 7,091 f; add 1 or 2 more pauses per scene (CAM-14) and keep STO-22 inserts to about 15 s.
8. **Who plays the three named pupils.** *Recommended:* Student 1 = `villageBoyA` (Arlo, as in Episode 6), Student 2 = `culpritFriend` (Puck, as in Episode 6), Student 3 = a NEW face (not `elderBrother`) so he is not read as Biru's Dada.
9. **The "চাড়া" prop.** The book says boys stand under the tree with a চাড়া on the forehead looking up; this is probably a small clod or shard. *Recommended:* a small flat clay shard balanced on the forehead, head tilted back, plus the comic risk that it will fall when the head drops.
10. **Episode 8 glimpse content.** BP line 43 puts Ananda Master in a "pathshala veranda"; the Episode 8 script has him tutoring Biru at home. *Recommended:* the Ujanchar veranda (reuse `ujanchar_veranda_back.png`, dawn or morning light) with the master beside a quiet, absorbed Biru, soft boxless glimpse per TTL-10a, no new full plate if the existing one can be repainted lightly.

---------------------------------------------------------------------------------------------------------------------

## 6. Housekeeping list (for whoever edits the plan next)

- Blueprint: fix the voice counts (Charon 7, Finn 2), the fish count, the plate names (`sky_village_afternoon` does not exist), the "3 vignettes" line, the glimpse plate source, and the "Reused plates" list; add `00a_Source_Attribution`; add the assistant pandits; add the days-passing ending.
- Voice script: header "43 clips" to 37 (after `00a`), fix 02c's Save As line (VS 152), mark `[implied]`.
- AMP: delete the stray "(Wait: 7!...)" text at AMP line 16; AMP line 28 and BP line 79 still use `Theme_Intro_Bansuri` (AUD-09 replaces it with the ep05 library; confirm).
- `scenes_manifest.json`: regenerate from the new `lines.json`.
- Technical: create `lines.json`, `scripts/check_ep07g_lines.js`, `build_ep07g_timing.js`, `prepare_ep07g_voices.py` modelled on the ep06g scripts; WAVs are 24 kHz as delivered.
