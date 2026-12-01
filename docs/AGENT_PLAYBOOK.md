# AGENT PLAYBOOK: how to build and update Balak Thakur episodes to the director's standard

Audience: any coding agent (Cursor, Claude Code, others) that is asked to build a new episode, a scene, an animation,
a background, a sound pass, or to change something that already exists. Written 2026-11-29 from the Episode 1 to 6 work.
Read it fully before touching code. It does not replace the decision files, it tells you how to use them and where
agents have failed before.

Read order every time: this file, then `CLAUDE.md`, then `01_Series_Bible/DIRECTOR_DECISIONS.md`, `docs/PIPELINE_DECISIONS.md`,
`docs/QA_CHECKLIST.md`, then the episode's own blueprint and README (paths in section 2).
**New camera-worlds / library places (from 2026-11-30):** also read `docs/LIBRARY_ASSET_STANDARD.md` (LIB-ASSET-01) before drawing. Sample 1 is finalized. Samples 2–5 are not started. Do not generate them until the director names the next place.

---------------------------------------------------------------------------------------------------------------------

## 0. Why agents have failed here, and the contract that prevents it

The director's recurring complaints, and the cause of each:

| Complaint | Real cause | What you do about it |
|---|---|---|
| "It misses animation / gestures" | The agent staged the first and last pose of a shot and left the middle static, or animated only the speaker | Section 5B: every shot gets a beat sheet with a motion on every visible figure; listeners react; nothing frozen over about 20 frames |
| "It misses characters" | A cast list was never made from the script, so a person named in the book or voice script never appeared | Section 4.1: build a cast and prop census from the book text BEFORE coding; tick every name on screen |
| "No plan for the new episode from the script" | The agent coded from the voice file without a shot list | Section 3: plan-only pass and director approval come first |
| "It is not finished to the level I asked" | The agent said "done" after type-check, without looking at frames | Section 7: nothing is done until you have opened stills AND consecutive-frame clips and read them |
| "The tree looks floating / people walk on the wall / flowers dance / the gag is missed / the crying has no sound" (Episode 6, 2026-11-29) | Grounding was never checked against the plate; a plant clock was left running; a beat was staged at a size nobody could see; a visible event had no sound | Sections 5D, 5F, 5A, 5J and the checklist in section 7 |
| "Character actions are not natural" (director, 2026-11-29) | Poses keyed at the ends only, one shared bob for everyone, no anticipation or settle, no eye-lead, no listener reactions, amplitude too small at wide shot | Section 5O: phases, layers, timing values, emotion recipes, group acting, self-tests |
| "It fails to create a green Bengal village scene" (director, 2026-11-29) | Scene built from one plate with brown or orange wash, flat ground, bare yard, pasted cut-outs, few plants and creatures | Section 5P: layer stack, ground, density, life, light, green check, procedure |
| "It was fine in the stills but wrong in the render" | Stale bundle (old code), or stills at scattered frames | Re-bundle after every change; check consecutive frames; section 6 |

### The completion contract (copy into every task you do)
You may report a task as done only when ALL of these are true, and you state which you did and which you did not:
1. Every item of the request is mapped to a visible or audible change (write the mapping: request line, file, frame range).
2. You rendered full-resolution stills of every changed beat AND short consecutive-frame clips of every moving beat
   (speech, walk, gesture, gag, join), and you opened and looked at each one. Reading code is not verification.
3. You rendered a wide, a medium and the tightest shot of anything you changed. Problems hide at one scale.
4. Type-check shows no new errors in your files.
5. Nothing outside your owned files changed, and every protected fix (section 8) still works.
6. Your report lists what you verified, what you did NOT verify, and anything you were unsure of. Never write "looks good"
   about a frame you did not open. A subagent that says "checked 8 of 96 frames" must say exactly that.
7. If a detail is ambiguous, you ask the director ONE precise question with the options. Do not guess a creative choice.

Exceed the request, do not just meet it: when you fix a thing, also check the neighbouring frames, the sound that goes
with it, and the shot before and after (a join). The director notices what you skipped.

---------------------------------------------------------------------------------------------------------------------

## 1. The project in ten lines
- "Stories of Balak Thakur", 19 Bengali children's episodes about the child saint Balak Thakur, 1920x1080, 24 fps.
- Animation is CODE: Remotion (React 18, remotion ^4.0.220) with SVG character rigs and painted plates, a 2.5D multiplane camera.
- Two looks exist: the original pure-SVG episodes (`src/episode01..06`, delivered, do not touch) and the Ghibli watercolour +
  sepia-ink pipeline (`src/ghibli_pipeline/...`, the standard for all new work).
- The director makes every creative decision. Faithful to the book ("Sri Sri Balak Brahmachari's Childhood Stories"); narrated
  events are shown, plus wordless marked moments around them (STO-22); no new lines, no changed facts.
- Audio and subtitles come from a Python/Node pipeline: voices (Google AI Studio takes), levelled to -16 LUFS / -1.5 dBTP,
  timing and captions are GENERATED files, never hand-edited.
- Machine: Windows 11 laptop, 16 GB RAM, RTX 4060 GPU. Git Bash for scripts. One render at a time.

---------------------------------------------------------------------------------------------------------------------

## 2. Where things live

| What | Path |
|---|---|
| Main repo (bible, scripts, voices, SRTs, final renders, decision files) | `C:\Dipankar\Balak_Thakur_AI_Studio` (branch `feat/cinematic-animation`) |
| Production worktree (newest code, all Remotion work) | `C:\Dipankar\Balak_Thakur_Production` (branch `feat/ep01-polish-and-rules`) |
| Remotion project | `<worktree>\remotion_studio` (all remotion commands run here) |
| Ghibli episode code | `remotion_studio/src/ghibli_pipeline/<episode>/` (e.g. `episode06_rewrite/`) |
| Ghibli shared stage, motion, life kit | `src/ghibli_pipeline/GhibliStage.tsx`, `core/ghibliMotion.ts`, `core/GhibliLifeKit.tsx`, `core/GhibliWindFlutter.tsx`, `README_GHIBLI_PIPELINE.md` |
| Shared rigs (READ ONLY unless the director asks) | `src/cinematic/rig/` (`Puppet`, `StandingChild`, `SeatedChild`, `Hand`, `ThakurHeadPlate`), `cast.ts` |
| Plates and cut-outs | `public/images/ghibli_ep0N/` |
| Audio (gitignored, backed up in `_backups/`) | `public/audio/` (voices, `sfx/epNN/`, `music/ep05/` = the series score) |
| Episode source text, blueprint, voice scripts | `03_Episodes/<Episode>/01_Script_and_Storyboard/` |
| Voice WAVs | `03_Episodes/<Episode>/02_Audio/Voice_WAVs_Full_Rewrite/` (levelled copies go to `public/audio/<ep>_ghibli_rewrite/`) |
| Final renders | `03_Episodes/<Episode>/04_Video_Assembly/Final_Render/` (Ghibli tests: `Ghibli_Test_Render/`) |
| Live handoff | `C:\Dipankar\Balak_Thakur_Production\PENDING_WORK.md` (read first, keep current) |
| FORBIDDEN | `remotion_studio/src/param_bismoy_ep01/` and `public/audio/s2_ep01/`: the director's separate series. Never edit, move or delete. Its type errors may fail `tsc`; judge only your files. |

Skills with step-by-step detail (open them, do not reinvent): `.claude/skills/` = `new-episode`, `episode-polish-pass`,
`agent-dispatch`, `frame-qa`, `render-episode`, `ghibli-pipeline`, `sfx-from-commons`, `studio-run`, `voice-loudness`.

Standing commands (from `remotion_studio`, Git Bash):
```bash
# type-check (always before finishing; ignore src/param_bismoy_ep01)
NODE_OPTIONS=--max-old-space-size=4096 node node_modules/typescript/bin/tsc --noEmit
# Studio (LAN link http://192.168.1.8:3100; --host 0.0.0.0 is REQUIRED for LAN access)
npx remotion studio src/index.ts --port 3100 --host 0.0.0.0
# one still / one clip through the shared render lock (it adds --gl=angle itself; do NOT pass --gl again)
bash ../scripts/render_locked.sh still  <Composition> ../<check_folder>/f_1200.png --frame=1200
bash ../scripts/render_locked.sh render <Composition> ../<check_folder>/clip.mp4 --frames=1200-1260 --codec=h264
```

---------------------------------------------------------------------------------------------------------------------

## 3. Workflow for a NEW episode, phase by phase (each waits for the previous one)

### Phase 1: Understand the story (do not code)
1. Find the chapter in the book (`book.xlsx` or the episode's `EpNN_Book_Source_Text.md`). Read it in Bengali. Quote the text for
   every speaker, place and staging fact. Who speaks comes from the BOOK, not the voice ID (STO-17a).
2. Read `scenes_manifest.json`, the voice script (`EpNN_AI_Studio_Voice_Script.md`) and the SRT.
3. Write a CENSUS (a table in your plan file), because missing characters and props are the most common failure:
   - Cast: every person, animal, spirit named or implied, with age (CHR-09: children grow with the series timeline), outfit, role in each scene.
   - Props: every object a hand touches, with the beats it appears in (what it does: bursts, splits, is handed over).
   - Sets: every location, and whether a shared set already exists (Vedic house, courtyard, Ujanchar house) or a new plate is needed.
   - Narrated events: every one must be SHOWN (STO-22). Number them.
   - Sounds the story implies: footsteps, animals, water, crying, laughter, tools.

### Phase 2: Plan, then the director approves
Produce `03_Episodes/<Episode>/01_Script_and_Storyboard/EpNN_Shots_and_Pauses_DRAFT.md` (or `..._FULL_PRODUCTION_BLUEPRINT.md`) from the
`episode-polish-pass` skill, modelled on Episode 6's blueprint. It must contain:
- Per scene a SHOT LIST table: `# | line/cue | shot (wide/medium/close) | what each visible character does | camera move and why | sound`.
- PAUSES (P1..): 1 to 2 s holds at settled moments, 2 or 3 per scene, never mid-action (CAM-14).
- ACTION GAPS (AG1..): wordless, marked moments between lines that show narrated events (STO-22, TIM-GAP-01).
- GLOW BEATS for Balak (restrained, key beats only).
- Chapter breaks between separate stories (CAM-10), and a dissolve between related scenes (CAM-09).
- Cast, prop and set census (from Phase 1), file names for every voice clip, and a numbered "for the director to decide" list.
Present it, get answers, record them in the plan's Status block, in `DIRECTOR_DECISIONS.md` (a new STO rule) and in
`docs/decisions/CHANGELOG.md` in the same session. No coding before approval.

### Phase 3: Voices and timing
1. The director generates the voices (Google AI Studio TTS, styles in `AI_Studio_Voice_Design_Master.md`,
   `Voice_Settings_and_IDs.csv`). File names follow the blueprint. Clips not word for word from the book are flagged `implied`.
2. Level every voice: `python -X utf8 scripts/prepare_epNNg_voices.py` (two-pass loudnorm, -16 LUFS, -1.5 dBTP, lengths kept;
   `voice-loudness` skill). Narrator and characters must stay on one voice model per speaker across the episode.
3. Edit the SOURCE of timing, never the output: `lines.json` (lines, scene layout, pauses, gaps, caption rules). Then
   `node scripts/check_epNNg_lines.js` (must say OK) and `node scripts/build_epNNg_timing.js`. It writes `timing.ts` and `subtitles.ts`.
   These are GENERATED: do not hand-edit, ever. If a clip changes, re-run the generator and re-bundle.
4. Captions: ONE line, at most about 44 characters, split at natural breaks (TTL-14); font Baloo Da 2 (`BN_FONT`); no captions on the title page.
5. After any timing change, EVERY absolute frame number you or anyone wrote is stale. Read the new numbers from `timing.ts`
   (`EPNNR_SCENES`, `..._AUDIO`, span helpers like `ep06rSpan`, `ep06rAbs`). Briefs and chat messages go stale: `timing.ts` is the only truth.

### Phase 4: Scaffold
Copy the previous episode's folder (`episode06_rewrite` is the latest model): composition shell with fades through chapter breaks,
`scenes/Scene01...Scene06`, `Scene99Outro.tsx`, helper kit, README, `lines.json`. Register the composition in `src/Root.tsx`
(one owner). Reuse, do not redraw: shared sets, plates, cast helpers (`Ep05RewriteCast.tsx`), props helpers, Balak look (`EP05_BALAK_LOOK`).

### Phase 5: Build scenes in parallel (agent-dispatch)
- One agent per file. A shared brief file `AGENT_BRIEF_epN_*.md` in the worktree root holds the common rules; each prompt adds the
  owned file, scene ID, shot-list section, specifics, protected fixes.
- Every agent: story action on the story clock `f`, life (blinks, breathing, glances, creatures) on `lifeF`; camera keys from narration cues; render only through the lock; look at its stills; type-check; report honestly.
- Files must compile between saves: one agent's broken half-edit breaks every other agent's renders.

### Phase 6: Sound pass (after the picture settles, then re-sync after every picture change)
Section 5J. Cue anchors come from scene exports and spans, never raw frames.

### Phase 7: Verification sweep by the main session (section 7)
### Phase 8: Director review, fixes, then approval
Show stills, contact sheets, short clips and the Studio link. Fix what they flag. Only on their explicit approval and a render request:
chunked GPU render, join, checks, final SRT export, backup, copy to the episode folder, changelog entry (`render-episode` skill).
No full render before approval. No commit or push unless asked; commit messages end with the attribution line the session gives.

---------------------------------------------------------------------------------------------------------------------

## 4. Planning habits that make output better than a first pass

4.1 Census before code (cast, props, sets, narrated events, sounds). Tick each item against a frame at the end.
4.2 For each shot write the answer to: what does the viewer SEE, what do they HEAR, what do they FEEL, what does each figure DO.
4.3 Every beat the director must not miss (a gag, a reveal, a gift) gets: a setup shot, a payoff shot, a camera move that points at it,
    a size readable at the wide shot, a sound, and a reaction from another character. If it can only be seen when zoomed in, it will be missed.
4.4 Write the "protected fixes" list for every file you touch (section 8) before you edit.
4.5 Plan the sound with the picture, not after it: list the sound each visible event needs while you stage it.

---------------------------------------------------------------------------------------------------------------------

## 5. Activity recipes (how to do each kind of work properly)

### 5A. A new scene from the script (shot by shot)
1. Open the shot list row for each narration line. Stage exactly that, plus the wordless marked moments (AGs) and pauses (Ps).
2. Build the scene file from the previous episode's scene as the model. Declare shots as a table (name, from, view, camera, note) and
   tie `from` to cues (`cueLocalStory`, `ep06rPhraseLocal`, spans), never to raw frames.
3. For each shot write a beat sheet (frame offsets relative to the clip start): who moves, when, how (pose names, easing).
4. Stage the figures on the plate: positions, scale for depth, ground contact (5D), facing, who looks at whom.
5. Add the life layer (5F), props (5E), camera (5G), then sound hooks (5J: export constants for every sound-worthy event).
6. Verify (section 7). A scene is not done until every shot has been seen at full size and the moving beats as clips.

### 5B. Character acting and body gestures (the part agents most often under-deliver)
(Method and timing tables: section 5O. Read it before you animate anything.)
Acting standard = Ghibli Episode 4's final pass. Read one of its scene files for patterns before writing yours.
- Rig APIs: `Puppet` (adults and village children), `StandingChild`, `SeatedChild`, `Hand`. Balak: spread `EP05_BALAK_LOOK`,
  pass `inkZoom={cam.zoom}`, divine light only through `Ep05BalakDivine` / `ep05GlowBeat`.
- Pose tracks: keyframe poses with eased transitions; nothing snaps (MOT-10). Add anticipation before a big move and a settle after (MOT-12).
  Overlapping action: eyes first, then head, then upper arm, then forearm, cloth trails (MOT-11).
- Gesture timing: start 6 to 8 frames BEFORE the narration cue it matches, return to rest about 20 frames after (MOT-15).
- No pose frozen longer than about 20 frames outside a pause (MOT-13). Between key beats add small continuous life: weight shift, glance
  with the eyes leading, breath, a hand fidget, cloth sway (MOT-08), scaled down during deliberate poses (MOT-09).
- Listeners ALWAYS act: a nod, a glance, a swallow, a smile, a step back. A scene where only the speaker moves is a failed scene.
- Lip sync: mouths come from the voice RMS envelope (`audio_durations.json`), only the speaker's mouth moves, silent figures closed.
  Check on consecutive frames (PIT-02). `cheeks` above 0.3 squeezes the mouth and hides lip sync (PIT-01).
- Blinks and breathing run on `lifeF` so they continue in pauses (PIT-03). Breathing is subtle, irregular, about 3.5 to 5 s, different per
  character, quicker in fright, a sigh for relief, quieter while speaking (MOT-20).
- Laughing, playing, crying, fear: use LARGE amplitude at wide-shot size. Boys "playing" with 2 px sways read as statues. Use 12 to 30 px hops,
  arm swings in opposition, head tilts, open laughing mouths, with different phase per boy, and give each a distinct activity (a marble toss,
  a run, a hop), not one shared bob. A smile only reads at medium and close: at wide, body motion carries the mood.
- Walking: zero-slip foot-locked steps (`ghibliWalkSpot`, `ghibliStrideOf`, `withFootLockedSteps` in `core/ghibliMotion.ts`). Feet planted, hip bob,
  counter-arm swing. Never slide. Never walk on something that is not ground (a wall, a fence, a plinth edge): check the plate (5D).
- Hands (MOT-19, MOT-21): one shared `Hand`, thumb on the correct side, no outline or wrist line. A point is the index finger only. An open hand
  in conversation keeps fingers together. Use "relaxed", not "open" (it reads as a wave), at chest or cheek.
- Holding things: the hand's grip is computed from the object every frame; the object never floats (MOT-01..07). A held baby: both hands touch,
  lift starts after the hands are under him, use `puppetBreath(...)` so contact stays exact when breathing changes.
- Rig weak spots (do not edit rigs; stage around them): standing pointing bunches the shawl at the neck; a shrug tangles the forearms; a standing
  cross-body offer bares the far elbow; seated offering forearms look long. Prefer open-palm gestures, hands near the chest, tucked offers.
- `safeBodyTurn`: keep `|bodyTurn| <= 0.36` when both arms are visible. Above about 0.378 the rear arm turns darker ("far-arm flip"); compensate with `headTurn`.
- Balak rules: no tilak, bangles, anklets, jewellery or sacred thread; looks per BAL-26 reference plates; blinks slower than others; gentle smile, never a
  wide cartoon grin (BAL-22). Divine light is his alone: soft warm-white head halo that fades out, faint ground glow, a few slow motes, brightens
  gently only on key beats, never pulses with breathing, no hard rings, no bursts. Butterflies and sparrows never orbit him and never glow.
- Children's ages (CHR-09) and proportions together with Balak (CHR-08): check the cast lineup (`CastLineup` composition).

### 5C. A new character or cast variant
1. Check `cast.ts` and the existing cast helpers first (`CAST.*`, `Ep05RewriteCast.tsx`). Reuse a Puppet preset with a new outfit/skin/hair if possible.
2. If new: define it in the episode folder (not in shared rigs), add it to a QA sheet composition (`CastLineup`) and render it beside Balak.
3. Faces carry detail (BAL-23): eyes with lids and lashes, brows, nose, lips, shading. Women: sari hem follows the body, alta on married women's feet (CHR-02..07).
4. Never edit `src/cinematic/rig/*` unless the director explicitly asks. If a rig limit blocks you, stage around it and report it.

### 5D. Backgrounds, plates and GROUNDING (the "floating / walking on the wall" failures)
(Green Bengal village recipe: section 5P. Use it for every outdoor or village scene.)
**New camera worlds (STO-25 / LIB-ASSET-01):** do not put a complete painted plate behind the camera. Build the place in SVG at character scale. Follow `docs/LIBRARY_ASSET_STANDARD.md`. Gold file: `remotion_studio/src/library_samples/Sample01_UjancharHouse.tsx`. Delivered Ghibli Episodes 3–5 stay on plates until a rebuild is asked.
- Reuse established sets (STO-02/03/04, `UjancharHouse`). A new location needs a plate; until the director paints it, use a clearly named stand-in
  and keep the plate path in ONE constant so it can be swapped (`DHEKI_VIEW.plate`). For *new* library / rewrite worlds, prefer the SVG room kit in `src/library_samples/` over a new full plate.
- Plate preparation: `scripts/ghibli_pipeline/prepare_episode_plates.py` with a manifest. Close-ups to 3x to 4x need plates at 5040x1320, floors 5440x1200,
  hero cut-outs 1200 to 1400 px tall. Cut-outs on pure #FFFFFF for the flood-fill alpha.
- Layer order (multiplane): sky 0.12, far trees 0.38, back plate 0.55, haze 0.68, mid trees and upstage actors BEHIND trunks 0.82, upstage props 0.93,
  principal actors 1.0, foreground bokeh 1.22. Put at least one background person behind a tree trunk when trees exist (occlusion depth).
- DEPTH OF FIELD: `cam.dof = zoomProportionalDof(cam.zoom)`.
- GROUNDING CHECKLIST (run on every figure, plant, tree, prop, in the WIDE shot):
  1. Where does the plate show walkable ground? A path, lawn or yard. Not a wall, fence, plinth, step edge, verandah brick base or water.
     Measure the plate's ground y at the figure's x from a still, then set the figure's foot y to it. Scene 01 had two boys on a fence line until this was done.
  2. Is there a contact shadow (`ContactShadow`) at the feet and under every prop, in the plate's light direction?
  3. Is the base of every tree, haystack, house cut-out and plant covered by ground cover, earth or a platform? A cut-out pasted on a plate edge with no base floats.
     Episode 6 Scene 04's mango tree trunk ended on the brick veranda plinth: it needed a built tree platform (gachtala bedi), shadow and tufts.
  4. Scale vs depth: size follows the plate's perspective (further up the plate = smaller). Compare to a door or a known figure.
  5. Walking figures stay on the ground band across the whole move, including steps up to a plinth (add the step, do not glide).
  6. No flat colour band with a hard top edge as a "ground". The ground is one receding plane.
- Camera must never reveal a plate edge (CAM-08): use `plateKeep(cam, PLATE_RECT)`; check the extreme camera keys with stills.
- Warm light: golden-hour wash (`WarmWash`), dappled light on ground (`GhibliDappledLight`), haze. Subjects stand out from a calmer, softer, dimmer background (CAM-11).

### 5E. Props
- Anything a hand touches, picks, pours or hands over is an interactive SVG in the watercolour / thin warm ink language of `GhibliLifeKit` (no hard black outlines),
  placed at the IK target every frame. Static furniture can be a painted cut-out.
- A prop that changes state (a ball that bursts, a marble that splits, a jar lid, a note passed hand to hand) needs a state timeline tied to a story span, and
  a sound cue exported from the scene (5J).
- Never leave a prop floating between hands: compute grip from the object; never let a prop pass through a body.
- Props that exist only in the book text still need to be drawn: check the census.

### 5F. Nature, life layer and effects
- Bengal village feels rich, never poor: hibiscus, marigold, tulsi mancha, creepers, banana, areca, sparrows, myna, doel, butterflies, dappled light, foreground grass or
  flower occluders at frame edges. Mid and background life; nothing crossing faces; background calmer than the subjects.
- Reuse before drawing: `core/GhibliLifeKit.tsx` (`GhibliBirdFlock`, `GhibliGroundCover`, `GhibliReeds`, `GhibliCloudShadows`, `GhibliDappledLight`, `GhibliSunRays`, ...),
  `episode04/Ep04PondLife.tsx` (`PondButterflies`, `PondBankGroundCover`, water, reflections), `core/GhibliWindFlutter.tsx`.
- **PLANTS STAND STILL** (director, 2026-11-29, twice): no dancing flowers or leaves anywhere, least of all in paddy fields. Episode 6 uses `CalmGroundCover` with
  `EP06_CALM_RATE = 0` (`scenes/Ep06Calm.tsx`); hand-drawn shrubs, hibiscus, banana and areca use `sw = 0` or `f * EP06_CALM_RATE`. A plant moves only when something
  moves it (wind with a story reason, a creature touching it, boys shaking a bough) and that motion must be driven explicitly by that cause.
  Before you finish a scene, grep it for `Math.sin(f`, `Math.sin(lf`, `sway`, `wind`, `flutter` on plants and neutralise them. Creatures (butterflies, sparrows) keep moving.
- Tree-bough shaking: the bough, its leaves, its mangoes and every child on it share ONE phase, scaled by distance from the trunk. Leaves that shake while the people on the limb do not
  look wrong (Scene 04 feedback).
- Light effects: restrained. Soft sparkles only where the story calls for magic; no bursts. Water is clear pale blue with a highlight, never star-like.
- Wet, dust, droplets, falling leaves: sized for the wide shot, high contrast against the background.

### 5G. Camera (CAM-13, CAM-14)
- Every move has a story reason and starts ON its narration line. At most one move per sentence. About 2 s of hold between moves. Close-ups start 6 to 8 frames BEFORE the line.
- Keys tied to narration cues, not hard-coded frames (use `cueLocalStory`, `ep06rPhraseLocal`). Establishing lines get held wides. Do not invent tension.
- Faces and key action above y = 820 (the caption band). Zooms and pans never show a plate edge. DOF follows zoom.
- End an emotional scene on the witness's face where the story is felt through them (CAM-12). Big events get a short slow-motion beat (CAM-05).
- A gag or discovery: push in on the cause, then follow the effect (stream, drip, reaction). Camera follows the narration literally.

### 5H. Pauses, action gaps, timing
- PAUSE: the story clock `f` holds, `lifeF` continues (breath, blinks, glances, birds, ambient sound). Scene code reads `useStory(sceneId)` or the episode's equivalent and returns `{ f, lifeF, pause }`.
  A pause sits at a TRUE silence in the clip, so the generator cuts the voice file there (`NAME_p1..pN.wav`). Entries live in `lines.json` / the generator's PAUSES, never in `timing.ts`.
- ACTION GAP: wordless picture time between lines that shows a narrated event.
- Changing a pause or line: edit the generator input, re-run the generator, re-bundle, then re-check every scene after the change (frames shift).
- Frame budgets: scene length comes from the generator. Do not add `durationInFrames` by hand.

### 5I. Subtitles and titles
- One line, about 44 characters max, split at dashes, commas, sentence ends (TTL-14). Narrator has no speaker chip; named characters get a gold chip (TTL-08).
- Baloo Da 2 everywhere. Intro, source card and outro follow the Episode 1 template; the outro previews the next episode as a soft, boxless glimpse (TTL-10a); no empty end hold.
- After the last timing change export the final SRT: `node scripts/export_ep02_srt.js <episodeNumber>`.

### 5J. Sound (beds, music, SFX, voice mix)
- EVERY visible event gets a sound, and every silent emotional beat is a defect. Episode 6 Scene 01 had a child being slapped and crying with only sniffs: the director
  caught it. Walk the shot list and write the sound for each event: footsteps, cloth, hits, laughter, crying, water, animals, tools, door, coin, jar lid, chewing.
- Levels: voices -16 LUFS integrated, -1.5 dBTP; SFX 0.15 to 0.45; loops 0.25 or below; music under dialogue about -22 LUFS, up only in wordless moments; ducking under voices.
  Quiet foley (giggle, rustle) must be measured and raised so it is audible. True peak of the final mix at most -1.5 dBTP.
- Score: the AUD-09 library `public/audio/music/ep05/` (tanpura, bansuri, tabla, plucks); every episode has a cue sheet (AUD-07) following the beats.
- Prefer real CC-licensed recordings (AUD-04, `sfx-from-commons`: check licence and author, trim, 48 kHz mono, level, credit in the SFX README and `docs/AUDIO_CREDITS.md`).
  Synthesize only when no real recording fits, say so, and never claim a synthesized sound sounds natural unless a person has listened.
- ANCHORING: every cue is anchored to a scene start, a clip or pause start, a phrase anchor, or a constant EXPORTED from the scene file (`HIT`, `CLACKS`, `SNIFFS`, `S02_SOUND`,
  `DHEKI_THUDS`). No literal absolute frames: they go stale at the next timing change (they did, twice, in Episode 6). Export the constants from the scene so the sound pass reads the picture's truth.
- Hard stops are storytelling: the swat kills music in 2 frames, the dheki stops dead on the outcry, a dead-silent pause P7. Keep them when re-syncing.
- Re-sync the sound after EVERY picture change. Measure with short sound-only window renders (ebur128, silence checks). Report what you could not measure.
- Mark an approximate cue `[RECHECK]` in code and resolve it before reporting done.

### 5K. Transitions and joins
- Related scenes: slow cross-dissolve 36 to 48 frames (CAM-09). Separate stories: chapter break fade to black, hold, soft chime, fade in (CAM-10).
- A scene that continues the same shot into the next (Scene 06 into the outro) reads as one scene. Separate with a short dip or fade (Episode 6: out 12 frames, in 16 frames) unless the director wants continuity.
- Render frames on both sides of every join and look at them. Check that a caption or voice from the previous scene does not overlap the next.

### 5L. Updating or changing something that already exists (the safest method)
1. Read `git diff -- <file>`, the file header comments, backups (`*.backup.tsx`) and the decision files. Write the protected-fixes list.
2. Make the SMALLEST change that satisfies the request. Do not restyle, rename exports, or move constants others read (sound anchors, camera keys).
3. If you must change a shared constant, search every importer (`grep -rn`) and re-check them.
4. Render BEFORE and AFTER stills of the same frames (new folder per round), compare, and show both.
5. Re-check the sound anchors and the camera framing for the changed shot. Moving a tree moves its boughs, boys, gag origin, leaves and shadows as one unit.
6. Type-check. Report exactly what changed and what you did not touch.

### 5M. Replacing a voice take or changing a line
1. Replace the WAV in `Voice_WAVs_Full_Rewrite` under the same name; for a text change also edit `lines.json` and the voice script.
2. `python -X utf8 scripts/prepare_epNNg_voices.py` then `node scripts/build_epNNg_timing.js` then `node scripts/check_epNNg_lines.js`.
3. All frames shift: re-sync scene anchors (they are span-driven), sound cues, and re-check pauses, mouths and every join. Re-bundle.

### 5N. Rendering (stills, clips, full episode)
- ALWAYS GPU: `--gl=angle`, `--concurrency=2` (REN-GPU-01). `render_locked.sh` already adds `--gl=angle`: passing it again fails with "angle,angle is not a valid GL backend".
- One render at a time (REN-LOCK-01). Never kill all node processes (`taskkill //IM node.exe` killed the Studio and other agents' renders): stop only the process you started.
- For many stills: bundle once (`remotion-cli.js bundle src/index.ts --out-dir=../bundle_x`), render from it (about 4 s a still). Re-bundle after any code change or you review old code (REN-BUNDLE-01).
- Heavy Ghibli scenes can crash Chrome on long chunks with the GPU: render pieces of about 320 frames, one at a time, and join with `ffmpeg -f concat -safe 0 -i list.txt -c copy out.mp4`.
- Full render only after the director approves frames AND asks for it. Check duration, blank frames at every join, loudness (-16 LUFS voices, true peak), then final SRT, backup, copy, changelog.
- Chrome crash exit 139 or "Page crashed": retry once, reduce the clip length, close the Studio, never run parallel renders.

### 5O. NATURAL character animation: the method (read this before animating any person or animal)

The director's repeated complaint: character actions do not look natural. Natural motion is not more motion, it is correctly shaped,
correctly timed, slightly imperfect and differently phrased for each person. Follow the method below for every action.

**O1. Decompose every action into phases, and key each phase.**
Rest -> anticipation (a small opposite move, 4 to 8 frames) -> main action (10 to 16 frames, eased) -> overshoot (1 to 3 frames past the target)
-> settle (6 to 10 frames) -> hold with life -> return to rest (about 20 frames after the line, MOT-15). A pose that jumps from rest to target
with no anticipation or settle reads robotic (MOT-10, MOT-12).

**O2. Use the rig the way it is built.**
- `Pose` fields you animate (`src/cinematic/rig/Puppet.tsx`): body = `lean`, `bodyX`, `bodyY`, `bodyTurn`, `crouch`, `kneel`, `bow`; head = `headTurn`, `headTilt`, `headNod`;
  face = `eyeX`, `eyeY`, `lid`, `brow`, `browTilt`, `smile`, `gasp`, `cheeks`, `flush`, `tears`; arms = `rS`, `rE`, `lS`, `lE` (shoulder and elbow angles);
  hands = `rHand`, `lHand` (shape names), `rProp`, `lProp`; legs = `stride`, `rBack`, `lBack`; gestures solved every frame: `join` (namaskar), `headHands`, and the
  Episode 5 set (read the rest of the interface before inventing a gesture: it may already exist).
- Key poses with `PoseKey` (`{ f, ease?, in?, ...fields }`, `src/cinematic/core/anim.ts`): `in` = how many frames the move takes; it ARRIVES at `f` and holds before that
  (pose-to-pose). Keys inherit earlier values, so list only what changes. Keep key spacing at 8 frames or more except for hits (a slap, a hiccup, a stamp).
- Overlapping action is applied for you per joint (eyes lead by 3 frames, head follows by 2 to 2.5, shoulders by 2, elbows by 4.5). Do not hand-offset the same joints again.
  Eyes MUST lead a head turn: key `eyeX` before `headTurn` for glances.
- Layers, bottom to top: (1) the story pose track, (2) `withGhibliAlive(track, seed, amp)` (`core/ghibliMotion.ts`: breath, micro-sway, head and shoulder noise; use a DIFFERENT seed per
  character, and a lower `amp` for characters with locked feet, since it shifts `bodyX` by about 1 px), (3) blinks and gaze on `lifeF`, (4) breathing per MOT-20, (5) mouth from the
  voice envelope, (6) reaction layer (a listener's nod, glance, swallow). A figure with only layer (1) looks dead.
- Feet: use `withFootLockedSteps` / `ghibliWalkSpot` / `ghibliStrideOf`. Never animate `bodyX` of a planted character without re-solving feet; never let feet slide.

**O3. Timing starting values (24 fps; tune by eye on a clip).**

| Action | Frames | Notes |
|---|---|---|
| Blink | 5 to 7 | every 3 to 5 s, irregular; Balak slower; a long blink on relief or sleepiness |
| Glance (eyes) | 4 to 8 | eyes first, head follows 2 to 3 frames later only for larger angles |
| Head turn | 10 to 16 | ease in-out; a small nod or tilt at the end |
| Nod | 8 to 12 | 2 beats for "yes, I understand", 1 for acknowledgement |
| Child's walk step | 14 to 20 per step | hip bob, counter-arm swing, planted foot fixed |
| Reach / pick up | 10 to 14 | anticipation dip, eyes reach the object first, hand arrives, grip holds |
| Hand to mouth / cheek | 8 to 12 | surprise, giggle, shyness |
| Shrug / sheepish shift | 10 to 14 | shoulders up, head tilt, small foot shuffle |
| Laugh | bursts of 6 to 10 on, 6 to 14 off | shoulders bounce, head back a little, mouth open, eyes crinkle; never one steady loop |
| Sob | cycle 18 to 26 | inhale (shoulders up, gasp), release (shoulders drop, head nod), a wipe of the eye every 2 to 3 cycles, sniff |
| Fright | quick start 4 to 6, then trembling | quicker breathing, wider eyes, step back, hands to chest |
| Sigh of relief | 30 to 40 | shoulders drop, head drops, long exhale |
| Settle after a big move | 6 to 10 | small overshoot back |
| Hold of one pose | at most about 20 | then a micro-move (weight shift, glance, breath) |

These are starting values, not law. The test is how it reads in a clip.

**O4. Every character is a different person.** Different breathing period (3.5 to 5 s), blink rhythm, weight-shift habit, idle fidget, speed and amplitude. Give each child a personality
(shy, bold, giggly, anxious) and make their poses differ. Never copy one track onto several figures: offset the phase by 3 to 9 frames and change amplitude and seed.

**O5. Emotion recipes (start from these and adapt to the line).**
- Playing children: separate activities (marble toss, hop, chase, clap-game), 12 to 30 px body bounces at wide shot, arms swinging in opposition, quick head turns, open laughing mouths,
  runs in short loops with rests. Not synchronised.
- Being scolded / sheepish: eyes down and away, head low, a half-turn of the body, a shift of weight, fingers fidgeting at the dhoti, a quick glance up, then down again.
- Pleading: head tilt, brows up and together, hands joined (`join`) or one hand out, small forward lean, voice-led jaw.
- Anger (the elder brother): chest up, brows down, jaw set, a stamp, a pointing arm that jabs 2 to 3 times with recoil between, never a frozen point (the Scene 06 arm lesson).
- Crying child: shoulders and head drop, sob cycle, hand to the eye, tears, sniff, a hiccup; the crier looks down and away; the sound and picture agree.
- Laughing gag: a stifled snicker first (shoulders shake, hand over the mouth), then release; the culprit grins and goes "oops", the others tip and wobble.
- Surprise "থ": gasp, eyes wide, head back a little, mouth opens, then a held beat, then a slow blink.
- Tasting a sweet: eyes widen, close in delight, cheek bulge rolls, a small smile, a shoulder rise; each child reacts differently.
- Hiding / peeking: body behind an object, only head and eyes visible, eyes dart; hand over mouth when stifling a giggle.
- Walking while talking: slow the stride, add head turns toward the listener, a gesture at a pause in the walk.

**O6. Group acting.** Stagger reactions by 3 to 9 frames; the leader reacts first, followers copy with delay and variation; eye-lines go to the speaker or the object of interest; the speaker's
listeners react to key words; background children are never statues; do not mirror or duplicate.

**O7. Common unnatural results and the fix.**

| Looks wrong | Fix |
|---|---|
| Robotic sine bob / loop | Use noise and irregular periods; vary seed; add settles |
| Snapping pose changes | `in` of at least 8 frames, ease in-out, anticipation |
| Everyone moves together | Phase offsets, different periods and amplitudes |
| Stiff head and eyes | Key `eyeX` / `eyeY` before the head; add tilt and nod |
| Arms hang straight / stiff (MOT-14) | Soft elbows (`rE`, `lE`), shoulder sway, hands near the chest |
| Frozen after the line | Return to rest about 20 frames after the line, plus micro-moves |
| Gliding feet | `ghibliWalkSpot` and foot lock; check consecutive frames |
| Amplitude too small to see at wide shot | Raise body amplitude; mood must read in the silhouette |
| Mouth flapping | Drive from the RMS envelope; closed when silent |
| Only the speaker acts | Add reaction layers to every listener |
| Symmetric arms | Different angles and timing left and right |
| Floating objects | Grip from the object each frame |
| Looks "too busy" | Idle life is scaled down during deliberate poses (MOT-09) |

**O8. Self-tests before you report any animation.** Render a clip of 48 to 96 consecutive frames and a contact sheet of every second frame. Then run:
1. Freeze test: pause on random frames. Does any figure look like a statue, with closed eyes or an identical stance to its neighbour?
2. Twin test: do any two figures move the same way at the same time? Offset them.
3. Stare test: does anyone look at nothing? Give every eye-line a target.
4. Slide and float tests: do feet slide, do objects hover?
5. Rhythm test: is there a hold of more than about 20 frames without a micro-move?
6. Scale test: is the mood readable in the wide-shot silhouette, and not exaggerated in the close-up?
7. Sound test: does every visible action have a matching sound (5J)?
Fix, re-render into a new folder, and compare.

### 5P. Building a GREEN BENGAL VILLAGE scene (the recipe agents keep failing)

The director wants lush, green, living Bengal: rural Bengal in the early 1900s, rich and warm, never poor, dry, orange, empty or flat. A scene that is mostly brown, orange or empty
(the "dry orange sunset banyan" outro plate was rejected as the wrong place) has failed. Follow this recipe.

**P1. What it must contain** (check each against the wide frame):
- Greens: paddy emerald to yellow-green fields, banana clumps, areca and coconut palms, bamboo clumps, mango, jackfruit, jamun, neem, banyan; lawn or courtyard grass; creepers and gourds
  (lau, kumro) on bamboo fences.
- Warm earth: red-brown mud paths and yards through the green, puddles, mud-plastered walls (cream or ochre), golden thatch roofs, brick plinths, clay pots.
- Flowers: hibiscus (jaba), marigold, tulsi on a tulsi mancha, shiuli, mandar; small wildflowers in grass.
- Life: sparrows, myna (shalik), crow, doel, egret, little cormorant (panikauri), ducks and white geese near water, hens, a goat or cow, butterflies, dragonflies; a dog.
- Water where the story allows: pond or river with reflections, lilies, ghat steps (use the pond kit).
- Light: warm golden morning or afternoon, dappled shadows, haze, cloud shadows crossing the paddy.
- Period: thatch, mud, brick, bamboo, clay, brass, cane. No plastic, no electric poles or wires, no tin sheets, no cement, no modern clothes or tools.

**P2. The layer stack (multiplane, back to front).** Use `GhibliStage` / `GhibliLayer` depths: sky 0.12 (`sky_village_late_morning.png`, `sky_grove_afternoon.png`); far tree line 0.38
(`far_trees_sketch.png`); back plate 0.55 (`village_field_edge_back.png`, `village_lane_back.png`, `ujanchar_veranda_back.png`, `kachari_back_wall_sketch.png`); haze 0.68
(`GhibliAtmosphericHaze`, `GhibliMorningMist`); mid-ground trees, banana, bamboo and upstage people behind trunks 0.82 (`tree_mango_sketch.png`, `tree_jamun_sketch.png`,
`tree_banyan_field.png`, `banana_clump_sketch.png`, `bamboo_clump.png`, `haystack_a.png`, `haystack_b.png`); the ground plane (`field_floor.png`, `grove_floor_sketch.png`,
`yard_earth_floor_sketch.png`); principal actors 1.0; foreground occluders and bokeh 1.22 (grass, flower stems at the frame edges, never over a face). Plates live under
`public/images/ghibli_ep0N/`; new ones go in a new `ghibli_epNN/` folder (prepare them with `scripts/ghibli_pipeline/prepare_episode_plates.py`).

**P3. The ground (where most scenes fail).** One continuous receding plane: green paddy or lawn with a red-brown path winding through; no flat colour band with a hard top edge. Every tree,
house, haystack, plant and figure has a base: contact shadow, grass tufts or earth overlapping it, a platform if the plate has a plinth there (Scene 04's tree platform). Scale shrinks with distance
up the plate. Walkable ground only: paths, yards, lawn (never a wall, fence line or step edge). See the grounding checklist in 5D.

**P4. Density rules.**
- Foreground (10 to 15 percent of the frame): grass blades and flower stems at the bottom and side edges, out of focus when the camera is close, never covering a face or key action (keep above y = 820).
- Midground: a plant or prop every 250 to 350 px across the ground band: hibiscus bush, tulsi mancha, banana clump, clay pot, a basket, a hen. Vary species, height, flip and seed so no two neighbours repeat.
- Background: layered tree masses of different greens (lighter far, darker near), roofs among trees, a bamboo grove.
- Props that tell the household's story: clay kolshi, bamboo basket, brass thali, rice sack, low stool, haystack, gamchha on a clothesline, tulsi mancha, dheki, winnow (kula), cow-dung cakes, a hay-stacked shed.
  Many props, high quality, never cluttered across the speaker.

**P5. Life layer (alive, calm).** Creatures move; plants stand still (5F). A wide shot has at least: 2 to 3 butterflies drifting and landing on flowers (never orbiting Balak, never glowing), 1 to 2 birds on a roof
or ground (sparrows, myna) with an occasional flutter, a distant bird flock now and then, and one domestic animal when the place allows (hens, goat, cow). Add one small event per scene that serves the story
(a leaf drifting once, a hen scattering when boys run). Use `GhibliBirdFlock`, `PondButterflies`, the sparrow components, `GhibliDustPuff` for steps and `GhibliCloudShadows` for slow shadows over the paddy.

**P6. Light and colour.** Keep the plate's warm Ghibli light; add a gentle `WarmWash` and `GhibliDappledLight` (long soft patches on the ground) with the light coming from one side; subjects slightly brighter and
more contrasty than the calmer, softer, slightly dimmer background (CAM-11). Time-of-day presets: morning (soft yellow, long shadows), midday (bright, short shadows), afternoon golden (warm orange wash, long dappled
shadows). A warm wash must not turn greens brown: check P7.

**P7. The "green check" (do it on every wide frame).** The frame must read green. This script reports the share of green and yellow-green pixels (hue test, not red-versus-green, because the paddy is yellow-green)
in the area above the caption band. Calibration on Episode 6 frames (2026-11-29): the paddy field wide shot scores about 27 percent, the green field outro about 19 percent, the golden Scene 04 courtyard only about 9 percent.
Aim for at least about 20 percent in outdoor village wide shots; below about 12 percent an outdoor wide shot will read brown or orange: add greens (trees, banana, bamboo, lawn, creepers), reduce the warm wash, or change the plate.
It is a guide, not a law (dusk and interiors are lower): always look at the frame yourself, and check the greens are varied, not one flat tone.
```bash
python -I - <<'PY'
from PIL import Image
im = Image.open("../ep_check/f_1200.png").convert("RGB").resize((960, 540)).crop((0, 0, 960, 410)).convert("HSV")
px = list(im.getdata())            # PIL HSV: H 0..255 = 0..360 degrees
g = sum(1 for h, s, v in px if 39 <= h <= 120 and s >= 60 and v >= 50)   # hue about 55..170 deg
print("green share: %.1f%%" % (100.0 * g / len(px)))
PY
```

**P8. Procedure for a new village scene.**
1. List what the book says about the place (house, yard, pond, fence, trees, animals) and the time of day.
2. Pick the existing plate and cut-outs that fit; if none do, name a stand-in and tell the director which plate to paint; use the style prompt prefix in `README_GHIBLI_PIPELINE.md` when generating a raw plate.
3. Build the layer stack (P2), the ground (P3), the density (P4), the life (P5), the light (P6).
4. Place the figures on real ground (5D) and keep the camera inside the plate (5G).
5. Run the checks: grounding, green check (P7), period check (P1), density, life count, no foliage sway, faces above y = 820, no plate edge, a shot at each camera zoom.
6. Show the director a wide, a medium and a close frame, and say which parts are stand-ins.

**P9. Failures to avoid.**

| Failure | Fix |
|---|---|
| Dry orange or brown scene | Re-balance: add greens and green plates, reduce the orange wash, check P7 |
| Flat green band as the ground | Receding plane with path, verges, ground cover, a soft horizon blend |
| Pasted cut-outs with no base | Contact shadow, tufts, earth or platform |
| Empty yard | Props, plants, creatures at the density in P4 |
| Same plant repeated in a row | Vary species, flip, scale, seed |
| Clutter over faces | Keep dense life in the mid and background and at frame edges |
| Dancing foliage | Plants stand still (5F) |
| Spiky paper-like grass tufts in close shots | Use fewer, softer tufts near the camera and let the painted plate carry the grass; check at a close shot |
| Modern objects | Period check (P1) |
| Flat lighting | Dappled light, haze, a warm wash, one light direction |
| A scene that could be anywhere | Add Bengal markers: tulsi mancha, banana, areca, coconut, bamboo, thatch, clay pot, gamchha, kula, ghat |

---------------------------------------------------------------------------------------------------------------------

## 6. Technical issues catalogue (symptom, cause, fix)

| Symptom | Cause | Fix |
|---|---|---|
| You review old behaviour | Bundle not rebuilt | Re-bundle after every change; for lock renders it rebuilds itself |
| `angle,angle is not a valid GL backend` | `--gl=angle` passed to `render_locked.sh` | Remove the flag; the script adds it |
| Renders crash, Studio dies (exit 139), machine freezes | Parallel renders, 16 GB RAM | One render at a time through the lock; short clips only |
| Bundle fails for everyone | A half-saved, non-compiling file | Save only in a compiling state; type-check after each logical change |
| `tsc` errors in `param_bismoy_ep01` | Director's separate series | Ignore; never edit |
| Timing differs from the brief | Briefs quote frames that went stale | Read `timing.ts`; scene start frames are exports |
| Sound cue off after a change | Literal absolute frames in sound | Anchor to exports and spans (5J) |
| Studio not reachable on LAN | Started without `--host 0.0.0.0` | Restart it with `--host 0.0.0.0`; check `curl http://192.168.1.8:3100` |
| Background shell dies after the session ends | Child processes belong to the session | Restart the Studio in the new session |
| Pause shows a character with closed eyes | Blink on the story clock (PIT-03) | Blinks on `lifeF`; the speaker's `talk` must read silent across the pause |
| Lip sync invisible | `cheeks` above 0.3 (PIT-01) | Keep cheeks at or below 0.3 on speakers |
| Lip sync judged wrong | Scattered stills landed on closed mouths (PIT-02) | Consecutive-frame clip with mouth crops tiled |
| Raised arm looks darker | `|bodyTurn| > 0.378` marks the rear arm "far" | Keep `|bodyTurn| <= 0.36`, compensate with `headTurn` |
| A held object floats, a hand misses it | Holder aims at an old bounce or a copied breathing | Compute targets from the object every frame; use `puppetBreath` |
| Hand reads as a wave or middle finger | Wrong hand shape (MOT-21) | "relaxed" shape at chest; a point is index only |
| A figure stands on a wall or fence | Foot y not checked against the plate | Grounding checklist (5D) |
| A cut-out (tree, house, hay) floats | No base, no shadow, sits on a non-ground plate band | Base platform or ground cover, `ContactShadow`, move to real ground |
| Plants dance | Sway driven by `lifeF` or `Math.sin(f...)` on foliage | Freeze (5F); drive motion only from a cause |
| Boughs shake but people on them do not | Separate sway clocks | One shared phase scaled by distance from trunk |
| A gag is missed | Too small, hidden behind leaves, no reaction, no sound | Section 4.3 |
| Plate edge visible in a zoom or pan | Camera key outside the plate | `plateKeep`, check the extreme keys |
| Caption two lines or too long | Not split (TTL-14) | Split at natural breaks, 44 chars max |
| `timing.ts` hand-edited | Never allowed | Change `lines.json` or the generator, re-run |
| Part files stale after a pause change | Old `_pN.wav` | The generator deletes and recreates them; never hand-edit |
| ffmpeg drawtext crashes | Font path on Windows | Make label-free contact sheets with xstack/hstack |
| Garbled Bengali text in a script output | Console encoding | `python -X utf8`, write UTF-8 files; no BOM |
| Python reads a downloaded file and runs foreign code | Interpreter loads local modules | Run with `python -I`, keep downloads in their own empty folder |
| Fonts or images missing in a still | Not preloaded | Add to the scene's `PRELOAD` list; `staticFile` paths relative to `public/` |
| Black frame at a join | Fade overlaps, or sequence off by one | Render frames each side; check the generator numbers |
| Voice masked by the mix | Bed or music too loud | Duck under voices; measure windows (5J) |
| Narrator sounds different across clips | Clips generated on different TTS models or styles | Regenerate them on one model and style (director's AI Studio) |
| A quota stops voice generation | Daily AI Studio limit | Wait for reset or use the allowed fallback model; never buy a plan or link an API key without the director |
| Deepgram or other API keys | Secrets | Keep in `C:\Users\rouma\.secrets\`, never print or paste, never put the director's email in a User-Agent |

---------------------------------------------------------------------------------------------------------------------

## 7. Verification: what "I looked at it" means

For each scene, in the production worktree, bundle once and render:
1. Scene start, each shot's first, middle and last frame, each pause (first, middle, last), each narrated event, scene end.
2. Wide, medium and close versions of anything you touched.
3. Consecutive-frame clips (24 to 48 frames) for: every speaking line (mouth crops tiled), each walk, each gesture, each gag, each fall, each join.
4. Contact sheets for the overview, then FULL-RESOLUTION frames for decisions. A contact sheet hides floating feet, tiny mouths and dark arms.
5. Face and hand crops at 3x for key close frames.

Per-frame checklist (answer each; if you cannot, you have not looked):
- Grounding: every figure, plant, tree, prop on real ground, shadow present, scale right (5D)
- Edges: no plate edge, no caption-band overlap (faces and action above y = 820)
- Acting: every visible figure alive, listeners reacting, no pose frozen over about 20 frames, mouths only on the speaker
- Hands: correct thumbs, no outline, objects held, nothing floating
- Balak: divine rules (no tilak, jewellery, thread), restrained halo only on key beats, look per BAL-26, no Krishna markers
- Nature: rich but calm, plants STILL, creatures alive, background calmer than subjects
- Story: every narrated event visible; the key beat is readable at wide size
- Camera: move starts on its line, one move per sentence, about 2 s holds
- Captions: one line, correct chip, font Baloo Da 2
- Sound: each visible event has a cue; hard stops kept; levels within limits
- Joins: frames each side of every join and fade; no caption or voice overlap

Do not say a frame passes unless you opened it. Reference sheets: `HandQA`, `HeadQA`, `EyeQA`, `ToddlerQA`, `GhomtaQA`, `CastLineup`, `SourceAttributionQA`.

---------------------------------------------------------------------------------------------------------------------

## 8. Protected fixes: examples to keep when editing
Before editing a file, list its protected fixes and keep them. Known ones for Episode 6 (2026-11-29):
- Plants: `EP06_CALM_RATE = 0`, `CalmGroundCover`, `sw = 0` on Scene 04 `Hibiscus` and Scene 05 `Shrub`. Do not reintroduce foliage sway.
- Scene 01: the brothers walk on the dirt road (plate y 1112), Dada hides on the plinth (shared `plinthY`), the father leaves on grass.
- Scene 03: all three boys play continuously (hops, arm swings, marble toss); calm only for A's demand and B's whisper.
- Scene 04: boughs share one sway; the culprit sits in the open; the stream is plain blue water landing on the thatch; the mango tree stands on the built tree platform.
- Scene 06 to outro: fades Scene 06 out 12 frames and the outro in 16 frames; the outro continues in the same green field.
- Sound: cues anchored on exports and spans; hard stops (swat, dheki stop, P2 near-silence, P7 dead silence); the "khik khik" giggle after Dada runs off laughing.
- Voices: AI Studio takes installed, levelled to -16 LUFS; five `[implied]` lines (01b, 02g, 04b, 05e, 05f) kept.
Add your own to the brief of the next agent whenever you finish a fix.

---------------------------------------------------------------------------------------------------------------------

## 9. Reporting template (copy this)

```
TASK: <the request in the director's words>
MAPPING: <each request item> -> <file> -> <frame range> -> <what the viewer now sees/hears>
CHANGED: <files and what changed>   NOT CHANGED: <files you deliberately left>
VERIFIED (I opened these): <still paths> | <clip paths> | <crops>   Scales checked: wide / medium / close
NOT VERIFIED: <what you did not look at or measure, and why>
SOUND: <cues added or changed with anchors; levels measured; what you could not hear>
RISKS / OPEN QUESTIONS FOR THE DIRECTOR: <numbered, with options>
TYPE-CHECK: <result for your files>      PROTECTED FIXES: <kept / affected>
```

---------------------------------------------------------------------------------------------------------------------

## 10. Making the next brief for an agent (what the director or main session should paste)

```
Read C:\Dipankar\Balak_Thakur_AI_Studio\docs\AGENT_PLAYBOOK.md first, then CLAUDE.md and the episode blueprint.
You own ONLY: <absolute path>. Scene ID: <id>. Shot list section: "<heading>" in <plan path>.
Request (director's words): "<quote>"
Do: <specific changes with the frame range and the reason>
Protected fixes (keep exactly): <list from section 8 and the file's header>
Verify per section 7 of the playbook; render only through render_locked.sh (one at a time, no extra --gl flag);
open every still and clip you cite. No commits. Do not edit other files. Report in the section 9 format.
```

For a whole new episode send phases in order: (1) census and plan, wait for approval, (2) timing, (3) scaffold, (4) scenes in parallel,
(5) sound, (6) verification sweep, (7) director review. Do not send phases 3 to 6 before the plan is approved.

---------------------------------------------------------------------------------------------------------------------

## 11. Ways to exceed the baseline (the director's real goal)
- Secondary action: a hen scatters when boys run, a sparrow hops near the crumbs, a mother glances from a doorway, cloth and hair trail the body.
- Give every child in a group a different personality in motion (shy, bold, giggly, anxious), not copies.
- Emotional beats get a held close-up, a breath, a sound, a reaction shot (crying: face, shoulders, wipe of the eye, a sniff, then the elder's reaction).
- Use light for mood: golden hour warming across a scene, dappled light moving slowly on the ground, a soft warm rim on faces.
- Pair every important prop with a foley sound and a small hand action.
- Layer sound: ambient bed + score cue + foley + voice, with ducking and a hard stop at the dramatic turn.
- Add one memorable touch per scene that serves the story (a droplet trail, a leaf drifting once, a shy glance), never decoration for its own sake, and never anything that makes foliage dance.
- Re-watch the whole scene at speed (render a full scene clip) after your detailed checks: pacing problems only show in motion.
- Before finishing, play devil's advocate as the director: list five things they would object to in this scene, and fix or report them.

---------------------------------------------------------------------------------------------------------------------

## 12. Index of rule IDs to know
BAL-01..26f (Balak), CHR-01..09 (characters), MOT-01..22 (motion), CAM-01..14 (camera), STO-01..25 (story; STO-25 = SVG camera worlds), ANI-01..06 (animals),
TTL-01..14 (titles, captions), AUD-01..09 (audio), REN-01..06, REN-GPU-01, REN-LOCK-01, REN-BUNDLE-01 (rendering), TIM-INS-01,
TIM-PAUSE-01..03, TIM-GAP-01, TIM-EP06-01 (timing), PIT-01..04 (pitfalls), SFX-01 (sound), GHB-PLATE-02, LIB-REVIEW-01, LIB-ASSET-01 (library SVG generation). Full text: `01_Series_Bible/DIRECTOR_DECISIONS.md` and
`docs/PIPELINE_DECISIONS.md`. New director decisions go there in the same session, with the date and reason, plus a `docs/decisions/CHANGELOG.md` line. Guide for new places: `docs/LIBRARY_ASSET_STANDARD.md`.
