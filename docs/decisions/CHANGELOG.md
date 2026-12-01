# Decisions Changelog

A dated log of the director's decisions. Newest entry first. Each entry points to the rule IDs in
`01_Series_Bible/DIRECTOR_DECISIONS.md` (BAL, CHR, MOT, CAM, STO, ANI, TTL, AUD) and
`docs/PIPELINE_DECISIONS.md` (LOC, AGT, QA, REN, STU, PAU, SFX, WEB, GIT).

**How to add an entry:** in the same session as the decision, add a dated line under a new or existing date heading, name the episode, and list the rule IDs added or superseded. Do not rewrite past entries.

---

## 2026-11-30: SVG + image-prop library (no complete backgrounds)
- Director (latest): finish every started, not yet final library place, using several agents; document the working method so a Cursor agent can do the rest in the same way. This lifts the one-place-at-a-time hold. `LIBRARY_ASSET_STANDARD.md`: outdated layer, camera and status rules corrected; sections 13 (method) and 14 (open and taken places) added. Recorded on LIB-ASSET-01.
- Director: do not use image props for these village plants. The banana plants and the shade trees are drawn in SVG. Recorded on STO-25.
- Director: the banana grove follows the supplied কলাবাগান plate — a wall of tall plants, each with a hanging bunch and a purple flower, a dirt path in front, one shade tree at the side. Recorded on STO-25.
- Director: copy the sky from the village plates as well — clear blue, a few white cumulus clouds, a pale horizon. Not a gold or green wash. Trees, ponds, roads and houses follow those same plates. Recorded on STO-25.
- Director: the Ujanchar lane houses were not detailed enough, and the road looked unreal. The gali must go away and meet in the distance. The banana grove plants must follow the library banana props. Recorded on STO-25.
- Director: the Ujanchar lane is an আঁকাবাঁকা গলি, camera a little above, with খড়, bamboo and some tin houses (small and a little bigger), and dogs, cows and other animals on the road. Recorded on STO-25.
- Director: a Bengal village does not have a long wide brown land. The empty afternoon sky was reading as that brown field in many library places. The sky stays blue, and the gap is green ground. A small worn-earth patch under the feet may stay. Recorded on STO-25.
- Director: flower plants must not be the same two kinds in every yard. Mix Bengal flowers — joba, jui, shiuli, tagar, aparajita, marigold. Recorded on STO-25 / LIB-ASSET-01.
- Director: the Vedic pond steps must go down into the water, not rise as a high stair above it. The pond carries kochuripana, a pankouri, a rajhans, and reflective water with ripples only here and there.
- Director: Sample 1 only is finalized. Samples 2–5 and every other new library place are not started. Do not begin the next place until it is named. Recorded on LIB-ASSET-01 / STO-25. The review-desk family-house line (CAN-05) now follows the finalized Sample 1: low mud plinth, not a high brick plinth.
- Director: zoom on full painted backgrounds is restricted; future work is SVG-created assets plus image props, no complete image background. Inventory first from `book.xlsx`, already-have SVG/plates, and already-animated episodes 1–7, with later-revelation canon (tin pathshala, kept kachari, family thatch vs age-10 tin hut). Review HTML: `02_Shared_Assets/SVG_ImageProp_Library_REVIEW.html` is the review desk (all 28 chapters, 1,666 pieces, 30 places, 284 made SVG pieces in 55 files, click-to-comment, Open SVG / Open in Cursor). Serve with `python _asset_census/review_server.py` on port 3200. Comments: `library_review_comments.json`. No generation yet. Recorded as STO-25 / GHB-PLATE-02 / LIB-REVIEW-01.
- Director on the five library samples: the lower part of every scene had an odd green-leaves block that looked unnatural. The close-up grass photograph (`tex_grass_lush_bengal.png`) must not be used as a rectangular hedge. Ground is a receding SVG yard/bank (STO-25).
- Director: samples still “too imagy”; each to be improved with more detailed SVG shapes so they look real, using shade, blur, haze and natural texture. Photo cut-outs get a paper wash; houses get volume, eave shade and recessed openings.
- Director: still not good; make everything with SVG; rooms must be at character-placement scale (door ~400 px, figures in the doorway / on the veranda / on a pathshala tier / on the ghat). Samples rebuilt as SVG cutaways with Balak and an adult as scale.
- Director on Sample 1: buildings look too modern (steel frame, modern roof); not a poor look where needed; far greenery and clouds also weak. Scene 1 only: Ujanchar house redrawn as mud-walled do-chala with bamboo posts and a low mud plinth (STO-10); sky gets a sun and drifting puffs; far canopy is a hazy jungle treeline, not equal bubbles. Other samples untouched until scene 1 is signed off.
- Director: every village scene should have flower plants, tiny grass flowers, butterflies, birds, plants, all animating naturally. Shared `VillageYardLife` (jaba, marigold, banana sucker, grass tufts, landing butterflies, hopping sparrows, a second bird pass) plus tiny blooms in `GrassField`; plants only sway 1–2°, they do not dance. On all five library samples.
- Director on Sample 1 far jungle: plants looked symmetrical, the same copy, and they did not animate. Then: uniqueness without haze made them lose the far-away feeling (too sharp, too large, sitting as isolated near trees). Far jungle is a receding hazy mass (irregular ridge + atmospheric wash + extraBlur) with small unique silhouettes poking the skyline; wind stays, quieter on the farthest plane. Recorded in STO-25.
- Director: improve bamboo and খড়ের ছাদ texture on Sample 1. Posts get nodes, grain, hollow tops and jute lashings; the do-chala is layered straw courses with a hanging fringe and a bound ridge cap, not a smooth gold slab.
- Director: finalize the standard, logic and technique for generating other assets; write a detailed agent guide; do not create the other samples now. Recorded as LIB-ASSET-01 (`docs/LIBRARY_ASSET_STANDARD.md`). Sample 1 is the gold picture.

## 2026-11-30: Episode 6 render and Episode 7 start
- Director asked for the Episode 6 GPU render (`scripts/render_ep06g_rewrite_final.ps1`: 10,894 frames, 320-frame pieces, `--gl=angle`, concurrency 2) and for Episode 7 production to start; Episode 5 stays paused. Episode 7 pipeline built (36 voices levelled, 8,558 frames before extra pauses, composition `Episode07GhibliRewrite`, skeleton scenes); decisions recorded as STO-24. Added `scripts/qa/qa_tools.py` (self-QA toolkit: sheet, green, edges, diff, blank, motion, lint) for the QA guide.

## 2026-11-29: Agent playbook
- Added `docs/AGENT_PLAYBOOK.md`, a detailed guide for any coding agent (Cursor, Claude Code) building or updating episodes: completion contract, phase workflow, activity recipes (acting, grounding, props, nature, camera, pauses, sound, joins, updates, renders), technical-issue catalogue, verification checklist, report template. Lessons from Episode 6 recorded in it: plants stand still (no dancing foliage), grounding checks (road not wall, rooted tree), readable gags, sound for every visible event (Biru's crying), sound cues anchored to scene exports not absolute frames, fade between Scene 06 and the outro. Linked from `CLAUDE.md`.

## 2026-11-29: Ghibli Episode 5 rewrite GPU render delivered
- Director asked for the publish render (`Episode05GhibliRewrite`). GPU path (`--gl=angle`, REN-GPU-01): 320-frame pieces until Scene 04 Chrome crashes, then 160- then 80-frame pieces at concurrency 1. Joined 56 files, 9,891 frames, 6:52.7, -16.8 LUFS, peak -3.2 dBFS, no decode errors, no black runs at joins; 104 one-line captions. Path: `03_Episodes/Episode_05_Tortoise_and_Gentle_Cow/04_Video_Assembly/Ghibli_Test_Render/Episode05GhibliRewrite_2026-11-29.mp4` + `_bn.srt`. Previous chunks kept in the worktree folder `render_final_ep05g_rewrite/`.

## 2026-11-28: Episode 5 Ghibli rewrite, Bengal ground and the kachari
- Director: the soil and surroundings must look like Bengal, which is thick and green, and the poor ruined houses must match the script.
- The kachari is a kept lime-washed estate office (front veranda and the back wall onto the banana grove). Yards, the grove floor and the field's end are living green, with a damp earth path.
- The director said the houses still looked too poor. The book’s poor tin hut is a later chapter (about age ten). In this episode the family is at Krishnanagar kachari, and the village houses sit high. The family veranda, Binoy’s house and the lane houses are now kept homes: smooth plaster, sound thatch, a high brick plinth.

## 2026-11-21: decision documents created

Rules gathered from the director's sessions for Episodes 1 to 3 were recorded as 87 creative rules and 35 pipeline rules, with `docs/QA_CHECKLIST.md` derived from them. Conflicts with the older bible files are listed at the end of each decisions file.

### Episode 1
- Set the title and caption look the series keeps: the Episode 1 intro layout with no narration captions on the title page (TTL-02 to TTL-04), the Episode 1 subtitle style (TTL-07, TTL-08), and the sunset outro with a framed preview of the next episode (TTL-09 to TTL-12).
- Episode 1's outro previewed Episode 2; every episode now previews the next (TTL-11).

### Episode 2
- Balak shown as newborn and infant; crawling infant of about 8 to 10 months in the go-saap scene, with a real hands-and-knees crawl; the level, animal-like torso was rejected (BAL-15, MOT-16 to MOT-18).
- Infant langot: loose, knotted, trailing the hips, never a solid band (BAL-19, BAL-20).
- Visuals follow the narration literally; worked examples: the rain-blocked Shashthi puja, the move to Ujanchar, the fox's entry and exit, the rice pot covering the smiling baby, the jungle around Ujanchar (STO-01, STO-05 to STO-09).
- Fox rim light and the frightening go-saap with tongue flicks (ANI-03, ANI-05, ANI-06).
- Generated SFX come from `scripts/synthesize_ep02_sfx.js`; a placeholder is replaced by a recording under the same file name (SFX-05, SFX-06).

### Episode 3 (in progress)
- Balak is about five; the visual age may differ slightly from the narration (BAL-16).
- Five-year-old costume: white or cream dhoti with an uttariya worn like a young Brahmin boy, cloth following every pose (BAL-17, BAL-18).
- Decision documents and the QA checklist were set up so every episode is reviewed the same way (QA-05).

### Decided during the Episode 1 to 3 sessions (exact episode not recorded)
- Balak's non-Krishna likeness, restrained divine light and serene face (BAL-01 to BAL-14).
- Charu, Thakurma, alta and sari walking (CHR-01 to CHR-07); held-baby, contact, idle and timing rules (MOT-01 to MOT-15).
- Cinematic camera, face close-ups, caption-safe staging, cross-dissolves and chapter breaks (CAM-01 to CAM-10); set reuse (STO-02 to STO-04); Bagha and the zebu cow (ANI-01, ANI-02, ANI-04).
- Font, source card, no place-name boards (TTL-01, TTL-05, TTL-06, TTL-13); SFX and loop levels (AUD-01 to AUD-04).
- Pipeline: code location and the open action to commit the ep01run worktree (LOC-01 to LOC-04), agent workflow (AGT-01 to AGT-04), review by stills and contact sheets before any full render (QA-01 to QA-04), chunked renders (REN-01 to REN-05), studio on port 3100 (STU-01 to STU-03), -16 LUFS voice loudness (PAU-01 to PAU-04), Wikimedia sourcing and credits (SFX-01 to SFX-04, WEB-01, WEB-02), commit rules (GIT-01, GIT-02).

## 2026-11-21: Episode 2 final render delivered
- Director approved and asked for the final render. `03_Episodes/Episode_02_Shashthi_and_GoShaap/04_Video_Assembly/Final_Render/Episode_02_Shashthi_and_GoShaap.mp4`: 7,307 frames, 5:04.5, h264 CRF 16, four chunks joined with no fault at the joins; audio -16.7 LUFS integrated, peak -2.4 dBFS. The previous cut is kept outside the repo in the session scratchpad (`render_Episode02/Episode_02_Shashthi_and_GoShaap_previous.mp4`).
- This cut includes: the hands-and-rain interior scene (STO-14), the peon handover and the TV-paced news, farewell and music-led journey to Ujanchar (STO-13, STO-15), the approved shot list and 23 pauses inside scenes (STO-16, CAM-13, CAM-14), the rebuilt hands (MOT-19), natural breathing and a steady halo (MOT-20), the restored newborn look, the soft boxless outro glimpse (TTL-10a), and the re-synced sound.
- Final subtitles: `Episode_02_Shashthi_and_GoShaap_bn_final.srt` beside the source SRT (re-exported from `subtitles.ts`).

## 2026-11-21 (later): Episode 2 re-render and Episode 3 final delivered
- Episode 2 re-rendered with the hands without outline or wrist seam (MOT-19), one baby face across newborn, go-saap and matka (BAL-25), and Balak awake through the hands miracle: 7,307 frames, 5:04.5, -16.7 LUFS, peak -2.4 dBFS. Previous cut kept in the scratchpad (`render_final2/..._previous.mp4`).
- Episode 3 final (STO-17): the dawn flower gathering and the main scene at the shared Ujanchar village house, 12 pauses, Charu's on-screen scolding, new sound beds and the divine-motif ending; voices levelled to -16 LUFS / -1.5 dBTP (they were -24.4 to -14.4): 3,259 frames, 2:15.8, -16.4 LUFS, peak -3.4 dBFS. Previous cut kept in the scratchpad (`render_ep3_v2/..._previous.mp4`).
- Code committed on `feat/ep01-polish-and-rules` (3f1bf72); docs on `feat/cinematic-animation` (fdc37e8); audio backed up to `_backups/2026-11-21_worktree_public/` (checksums verified).

## 2026-11-22: book check, production worktree recreated, Episode 4 approved
- The temp production worktree was deleted by a cleanup; recreated at `C:\Dipankar\Balak_Thakur_Production` from commit 3f1bf72, `npm ci`, audio restored from `_backups/` (LOC-04 closed). All guides and skills repointed.
- Checked against the source book (`book.xlsx`): Episode 3's scold is by the girls of the house, not Charu (STO-17a), and Episode 3 happens at the Vedic house, not Ujanchar (STO-18); Babukaka is the father Surendra (the rice-pot father now uses Surendra's look).
- Episode 4 timing generator built (`scripts/build_ep04_timing.js`, voices levelled); Episode 4 plan approved (STO-19): the Vedic house, the priest Bhagabati captioned পুরোহিত ঠাকুর, scene 3 wordless, chapter breaks. Build started.
- episode-polish-pass skill: who speaks and where come from the book, not the voice ID.

## 2026-11-22 (evening): Episodes 2, 3 and 4 final renders delivered
- Episode 2 (7,307 frames, 5:04.5, -16.7 LUFS): the rice-pot father now uses Surendra's look (Babukaka is Surendra).
- Episode 3 (3,259 frames, 2:15.8, -16.4 LUFS): moved to the Vedic house courtyard (STO-18); the girls of the house scold Balak, Charu absent (STO-17a); serene open eyes at the end.
- Episode 4 (3,335 frames, 2:19.0, -16.4 LUFS), new: the clay Shiva and the doll, the Gobinda at the pond and Thakurma's prophecy, the coconut water (STO-19); chapter breaks; the big stone bowl as in the book.
- All joins seamless, zero decode errors; previous cuts kept in `C:\Dipankar\Balak_Thakur_Production\render_final_2026-11-22\`. Final SRTs re-exported. Audio backed up to `_backups/2026-11-22_worktree_public/`.
- Process: orphaned renders after stopped scripts caused memory exhaustion (PIT-04); render scripts now write chunks to .tmp, skip done chunks, and join with Windows paths.

## 2026-11-22 (later)
- BAL-26: the director’s reference plates (age 6 to 22) set Balak’s face and body from Episode 5 on, adapted to age; short straight black hair replaces curls for these ages. Plates copied to `01_Series_Bible/Thakur_Reference_Plates/`.
- STO-20: Episode 5 shot-and-pause plan approved on the recommended answers (kachari in Ujanchar, Balak six in the BAL-26 design, standing rig, tortoises, cow walk, six pauses, two action gaps, one chapter break).
- Episode 5 build (STO-20, BAL-26): plate-design Balak (seated and standing, shared head), tortoises, Gentle cow, Krishnanagar kachari set, Binoy and Haricharan, timing 2,849 frames (6 pauses, 2 action gaps, 1 chapter break), CC sound effects in sfx/ep05; review stills and clips prepared for the director (not yet approved).
- STO-20a: director review of Episode 5 scene 01: smile and push-in during the tortoise play; remove the hump and stiff chadar panel from the standing child’s back in bends.
- STO-20b: Balak sits on the ground for the whole Episode 5 tortoise scene (director override of the book’s standing posture).
- AUD-07: cinematic, situation-led scoring with Indian instruments from Episode 5 (cue sheet Ep05_Music_Cue_Sheet.md); tension and fear at the tortoise bite.
- BAL-26a: Episode 3 switches to the reference-plate Balak (age 5); re-render after approval.
- Director approved the reference-plate Balak in Episode 3 (BAL-26a) and asked for the new cinematic music (AUD-07) in Episode 3 too (cue sheet Ep03_Music_Cue_Sheet.md); Episode 3 to be re-rendered after approval.
- BAL-26b: Episode 4 switches to the reference-plate Balak (age 5; age 6 in the outro glimpse); re-render after approval.
- Director: proceed with the suggestions: the new score in Episode 4 too (AUD-07), and Episode 2 re-rendered in the same final session so its outro glimpse of Episode 3 shows the reference-plate Balak; final renders of Episodes 5, 3, 4 and 2 after the main session's check (render_final_set3.sh).
- Deliveries 2026-11-22 (second set, render_final_set3.sh): Episode 5 new (2,849 frames, 1:58.8, -16.7 LUFS); Episode 3 (3,259 frames, -16.2 LUFS) and Episode 4 (3,335 frames, -16.3 LUFS) re-delivered with the reference-plate Balak and the cinematic score. All zero decode errors, black only at designed fades and chapter breaks; final SRTs re-exported; previous Episode 3/4 cuts kept in the worktree folder render_final_2026-11-22/. Episode 2 re-render paused by the director at 2 of 4 chunks.
- STO-21: Episode 6 plan approved on the recommended answers (Ujanchar house and a new Ujanchar playing field; elder brother, village boys, khadam; six pauses, three action gaps, one chapter break, about 2,970 frames). Build pass started.
- CHR-08: children together meet halfway (smaller heads for the new Puppet children, Balak as tall as boys of his age with a slightly bigger head).
- RIG-EP06-01 (plate head turn clamped to ±1.3), RIG-EP06-02 (Episode 6 child scale and opt-in Puppet additions), TIM-EP06-01 (caption phrase anchors).
- 2026-11-23: new 05_Rework/ folder; plan for the Balak painted-look library written (not started, awaiting approval after Episode 6).
- 2026-11-23: director approved Episode 6 for the full render; AUD-08 (outro shimmer 0.2 from Episode 6 on); CHR-08a (Episode 6 accepted with the CHR-08 proportions).
- 2026-11-23: Episode 6 final render delivered: `03_Episodes/Episode_06_Rescuing_Brother_and_Playmates/04_Video_Assembly/Final_Render/Episode_06_Rescuing_Brother_and_Playmates.mp4` (2,978 frames, 2:04.1, h264 CRF 16, 2 chunks; joined with video copy and AAC 192k audio re-encode after a 37 ms audio gap at the copy-join; zero decode errors; black only at the template dip after the title, the chapter break and the outro end; -16.4 LUFS, peak -3.6 dBFS). Final SRT `_bn_final.srt` (30 cues). No previous cut existed. Includes STO-21, CHR-08/08a, AUD-07/08, RIG-EP06-01/02, TIM-EP06-01. Episode 6 audio backed up to `_backups/2026-11-23_worktree_public_ep06/`.
- 2026-11-23: STO-22 faithful story, cinematic telling (widens STO-01); Episode 6 to be re-cut as its pilot (plan Ep06_Immersive_Recut_PLAN.md, awaiting approval).
- 2026-11-23: STO-22a Episode 6 immersive re-cut plan approved; build round 1 started.
- 2026-11-23: BAL-26c standing Balak healthy and lively (proportions, posture, costume, face, hands), opt-in for the Episode 6 re-cut on.
- 2026-11-23: BAL-26d (healthy look approved: chadar over the upper arms, head 1.45, seated palette matched, +3% standing scale); PROC-OWN-01 (painted-look work paused while this session owns the Balak rig files).
- 2026-11-23: Episode 6 re-cut sound pass done; K1 sounds thinned, l1_steps re-keyed after P2, AUD-08a (outro sparkle 0.12, to confirm).
- 2026-11-24: GHB-PLATE-01 (Ghibli plates as layered painted rasters plus SVG overlays); new Vedic courtyard wall and floor plates for Ghibli Episode 4 from the director's images.
- 2026-11-24: TTL-14 one-line captions only; Ghibli Episode 4 captions split (90 to 113 cues, max 44 characters).
- 2026-11-24: CHR-09 children from earlier episodes grow with the timeline (Rama in Ghibli Episode 4 enlarged to about 10-11).
- 2026-11-24: STO-22b immersive world-and-light layer for the Ghibli episodes (life kit, sunrise opening, ground cover, depth); kit and sounds started.
- 2026-11-24: STO-22c Ghibli Episode 4 television picture pass approved after the 3-second courtyard proof (`Ep04_Feel_3s.mp4`). Characters unchanged. Closer shots, light, ground, depth, hero objects, seen entrances, courtyard title, soft outro. New images and props allowed. No full render until stills are seen.
- 2026-11-24: MOT-21. Pointing shows the index finger only; conversation palms stay together and turned; the dhoti hangs and stirs slowly, with a softer ink line on white cloth. From the director's gesture notes on the Episode 4 Ghibli pictures.
- 2026-11-24: MOT-22. Balak wears the reference chadar: cloth over both shoulders and across the chest, the wrap fixed to the body, a short fall on each shoulder, forearms bare. The plain shirt did not match the plate. From the director's Episode 4 notes.
- 2026-11-24: BAL-26e. The new plate new_ref_thakur.png sets the light golden skin, the dark eyes with a catchlight, the chadar, and the resting hands together in the lap.
- 2026-11-25: BAL-26f new Balak look kept and refined for Ghibli Episode 4 only (opt-in; other episodes untouched); distinct divine look (head halo, no body outline); gesture pass; pond ghat and animated pond with ducks.
- 2026-11-25: BAL-26f amended: Balak's face contour one continuous thin warm-brown line (not thick, not black, not dotted).
- 2026-11-25: AUD-09 the ep05 instrument library (tanpura, bansuri, tabla, plucks) is the series music library; Ghibli Episode 4 re-scored with it; music lifted to about -22 LUFS in wordless moments.
- 2026-11-25: Ghibli Episode 4 final render approved, started and paused by the director at ~09:45 (intro chunk done); resume with C:\Dipankar\Balak_Thakur_Production\RESUME_EP04G_FINAL_RENDER.md.
- 2026-11-25: REN-GPU-01 renders use the GPU (--gl=angle): heaviest Ep4 Ghibli frames 33 s vs >608 s in software; resume script switched.
- 2026-11-26: Ghibli Episode 4 full render done on the GPU (8,594 frames, 5:58.1, -16.5 LUFS, peak -3.2 dBFS, joins clean, 112 one-line captions) -> 03_Episodes/Episode_04_Idols_and_Coconut_Water/04_Video_Assembly/Ghibli_Test_Render/Episode04GhibliFull_2026-11-26.mp4 + _bn.srt. REN-GPU-01 amended: heavy scenes in ~320-frame GPU pieces.
- 2026-11-26: STO-23 conversation-led Ghibli rewrites drafted from the original book (book.xlsx); Episode 5 blueprint started (book chapters 8 and 9 extracted), Episode 6 draft paused.
- 2026-11-26: BAL-26f amended: natural chadar and body gestures for the new look (ref2, new episodes only); BalakRef2PoseQA sheet added.
- 2026-11-26: Episode 5 rewrite prep and Balak ref2 rounds 3-5 committed (worktree 0c6d631); round 5 paused by the director; handoff plan in the worktree's PENDING_WORK.md.
- 2026-11-28: Ghibli Episode 5 rewrite build started: all 40 voices in and levelled, timing rebuilt on real voices (9,870 frames, 6:51); six agents (five scene files + sound); open blueprint questions built to their recommended answers pending the director's review.
- 2026-11-28: Director's commit f703a19 (Episode 5 rewrite: veranda layout editor Ep05RLayoutEditor, JSON porch marks for Scenes 01 and 03, baked close-up plates) is the base for further Episode 5 work; agents must not hard-code over the marks. Agents paused at the usage limit; their scene pass is in 4d69217.
- 2026-11-28: Episode 5 rewrite fine-tune pass started at the director's request (Bengal nature and props, Charu's veranda chore, banana grove and grass ground staging, living river with cormorants, geese and butterflies via new Ep05RiverLife.tsx); five agents, picture only, sound after approval. Repository evaluation report (animeStudio, posecraft, two template libraries, template-three) in docs/research/2026-11-28_animation_repo_evaluation.md, awaiting approval.
- 2026-11-28: RIG-LAB-01: the director approved the own-rig-layer recommendation (no external engine); proof of concept in src/rig_lab/ with the Ghibli Episode 4 Balak look.
- 2026-11-29: Episode 5 fine-tune paused by the director (river kit and outro done; Scenes 01-05 passes unreviewed). Episode 6 Ghibli rewrite docs checked: 45 clips confirmed, voice counts corrected (Enzo 15, Sola 13, Puck 5), unfinished working notes removed, five clips with non-book lines (01b, 02g, 04b, 05e, 05f) listed in the blueprint's open questions for the director.
- 2026-11-29: Episode 6 (Ghibli rewrite) made the priority by the director. Deepgram draft voices accepted (45 clips via scripts/generate_ep06g_voices_deepgram.py; to be replaced later by AI Studio takes with the same file names); real timing 9,301 frames (6:28); the five non-book lines (01b, 02g, 04b, 05e, 05f) marked [implied] by default; scene build started with four agents (Sc01+02, Sc03, Sc04+05, Sc06+outro); brief AGENT_BRIEF_ep6_rewrite.md.
- 2026-11-29: Episode 6 picture pass complete (six scenes + outro acted, one fix round); sound pass started (AGENT_BRIEF_ep6_sound.md).
