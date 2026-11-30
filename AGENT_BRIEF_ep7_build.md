# AGENT BRIEF: Ghibli Episode 7 BUILD (2026-11-30) — "লববাবুর পাঠশালা"

READ FIRST, in order: `C:\Dipankar\Balak_Thakur_AI_Studio\docs\AGENT_PLAYBOOK.md` (ALL of it: completion contract, 5B/5O natural acting, 5D/5P green Bengal village and grounding,
5J sound, section 7 checklist, section 9 report format), `C:\Dipankar\Balak_Thakur_AI_Studio\CLAUDE.md`, this file, then
`C:\Dipankar\Balak_Thakur_AI_Studio\03_Episodes\Episode_07_Labababus_Pathshala\01_Script_and_Storyboard\Ep07_Census_and_Gaps.md` (cast, props, sets, 44 narrated events E1..E44,
sounds, the line-by-line check) and `Episode_07_FULL_PRODUCTION_BLUEPRINT.md` section 4 (storyboard, P pauses, AG gaps, glow beats), `Ep07_Book_Source_Text.md` (the book: source of truth),
and the Episode 6 build as the model: `AGENT_BRIEF_ep6_rewrite.md` and `remotion_studio/src/ghibli_pipeline/episode06_rewrite/` (scenes, `Ep06Skel.tsx`, `Ep06Calm.tsx`).

## State
- Composition `Episode07GhibliRewrite` (registered in src/Root.tsx), code in `remotion_studio/src/ghibli_pipeline/episode07_rewrite/`. Shell `Episode07Rewrite.tsx`, skeleton scenes
  `scenes/Scene01PathshalaRules.tsx`, `Scene02MaChhuteParenNa.tsx`, `Scene03InspectorBirthDate.tsx`, `Scene99Outro.tsx`, helper `scenes/Ep07Skel.tsx`. 36 voices levelled in `public/audio/ep07_ghibli_rewrite/`.
- `timing.ts` / `subtitles.ts` are GENERATED (`python -X utf8 scripts/prepare_ep07g_voices.py && node scripts/build_ep07g_timing.js && node scripts/check_ep07g_lines.js`). Never hand-edit. Scene start frames
  and clip spans: read `timing.ts` (EP07R_SCENES, EP07R_AUDIO, span helpers); pauses and gaps are in `lines.json`. Briefs and chat numbers go stale: timing.ts is the only truth.
- Decisions (STO-24 in DIRECTOR_DECISIONS.md and the director's "use best judgment"): reuse the Ep5 source card; AG4 before 03c; every scene 2 or 3 pauses; 01c, 02a, outro lines are [implied]; both chapter breaks stay;
  clip 02k keeps "বুড়ি"; follow the BOOK for the school: a new tin চৌচালা with painted bamboo walls, set in GREEN (the "no tin" line in playbook 5P has this one exception); fish go 20 -> 4 (not 1);
  show all 4 charity acts in quick silent beats (smallpox, blocked cremation, cloth for Nanda Mali's wife, rice for Harish Nama's household; the sick and dead only as a doorway and a distant covered bier, no faces);
  classroom wide shot = about 12 pupils (6 animated principals + painted/filler rows of the rest), 3 to 4 pandits (1 to 2 visible, silent); চাড়া = a small flat clay shard balanced on the forehead, head tilted back;
  Student 1 = village boy A (Arlo), Student 2 = culprit-friend type (Puck), Student 3 = a NEW face (not the Ep6 elder brother); Labababu: late 50s, white dhoti, chadar, plain kurta, grey short hair, moustache,
  thin tilak, bamboo cane; Inspector: 1920s Bengali babu, dhoti, long buttoned half-sleeve coat, chadar on the shoulder, spectacles, black umbrella, leather shoes (no chapkan, no pocket watch);
  Ep8 glimpse = the Ujanchar veranda at dawn with the master beside an absorbed Biru (soft boxless, TTL-10a).
- STAND-INS (the director will paint the real plates later): no new plates exist yet. Use `ghibli_ep06/glimpse_ep07_pathshala.png` (open thatched shed with mats, desk, slates) as the classroom back plate,
  `ghibli_ep06/village_lane_back.png`, `village_field_edge_back.png`, `ujanchar_veranda_back.png`, `tree_banyan_field.png`, `yard_earth_floor_sketch.png`, `kachari_back_wall_sketch.png`, cut-outs in
  `public/images/ghibli_ep0*/`. Keep EVERY stand-in plate path in ONE constant per scene (`EP07_VIEWS`) so a real plate drops in; name each stand-in in the scene header. Missing plates to be requested:
  `pathshala_interior_3tiers` (+ tier rows), `pathshala_chouchala_exterior`, `ujanchar_kitchen_hearth_interior`. Stand-in rule: never fake a prop that a hand touches as a painted image; draw it as an ink-style SVG.

## Build rules (same as Ep6; the playbook explains each)
- ONE agent per file; edit only the files named in your prompt. Never edit: `src/Root.tsx` (main session only), `RewriteKit.tsx`, anything under `episode05_rewrite/`, `episode06_rewrite/`, `src/episode0*/`, rig files
  (`StandingChild.tsx`, `SeatedChild.tsx`, `ThakurHeadPlate.tsx`, `Hand.tsx`, `Puppet.tsx`, `cast.ts`), `src/param_bismoy_ep01/`. You may IMPORT from them. New files in `episode07_rewrite/` named in your prompt are yours.
- Balak (~7 years old): `{...EP05_BALAK_LOOK}` on every Balak rig, `inkZoom={cam.zoom}`, divine light only via `Ep05BalakDivine` / `ep05GlowBeat` (Glow Beat 1 = P1 in scene 01, Biru's silent tears; Glow Beat 2 = P3 in scene 03 on the exact birth-date recitation). Calm eye-smile, never a grin; no tilak, jewellery, thread.
- Acting = playbook 5O. Every visible figure alive on every shot; listeners react; large readable motion at wide shot; mouths from the voice envelope (`audio_durations.json`), only the speaker; blinks/breath on `lifeF`; pauses hold the story clock `f` while `lifeF` continues; no pose frozen over ~20 frames outside a pause.
- Nature and place = playbook 5P (green Bengal village, grounding checklist 5D). Plants STAND STILL (use `CalmGroundCover` from `../../episode06_rewrite/scenes/Ep06Calm.tsx` or a copy `Ep07Calm.tsx` with the rate 0; no `Math.sin(f` on foliage); creatures move. Green check on every outdoor wide.
- Camera = 5G: one move per sentence, ~2 s holds, keys from narration cues (`ep07rPhraseLocal` or the equivalent helper in the Ep7 timing; no hard-coded frames), close-ups start 6 to 8 frames early, faces above y = 820, never a plate edge.
- Export, from each scene file, a constant for every sound-worthy event (like Ep6 `HIT`, `S02_SOUND`) so the sound pass can anchor to the picture, not to frame numbers.
- Renders ONLY through `cd remotion_studio && bash ../scripts/render_locked.sh still Episode07GhibliRewrite ../ep7_<scene>_<round>/f_N.png --frame=N` (it adds --gl=angle itself: never pass it again; one render at a time; 4-minute still limit; no full or chunk render).
  Short clips (24 to 96 frames) the same way with `render ... --frames=A-B --codec=h264` for lip sync, walks, gestures, gags. A new folder name per round. Open every still and clip yourself.
- Self-QA toolkit: `python -X utf8 -I scripts/qa/qa_tools.py <sheet|green|edges|diff|blank|motion|lint>` (see `AGENT_QA_GUIDE.md` when it exists in docs/). Run `lint` on your folder before you report and `green` on outdoor wides.
- Keep the file compiling between saves; type-check from `remotion_studio` when done: `NODE_OPTIONS=--max-old-space-size=4096 node node_modules/typescript/bin/tsc --noEmit` (ignore src/param_bismoy_ep01 and src/cinematic/thakur/qa). No commits. Never run taskkill on node.
- Report in playbook section 9 format, and list every sound the picture now needs with the exported constant name (for the sound pass), and what you did NOT verify.
