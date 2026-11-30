# AGENT BRIEF: Ghibli Episode 6 rewrite, BUILD PASS (2026-11-29)

Read first: C:\Dipankar\Balak_Thakur_AI_Studio\CLAUDE.md (golden rules), this file, the README at
`remotion_studio/src/ghibli_pipeline/episode06_rewrite/README.md`, and the Episode 5 brief `AGENT_BRIEF_ep5_rewrite.md`
(its "BUILD PASS" and "FINE-TUNE PASS" sections give the acting standard and the Bengal-nature standard; both apply here).

## State
- Composition `Episode06GhibliRewrite` (src/Root.tsx), folder `src/ghibli_pipeline/episode06_rewrite/`. Skeleton scenes exist
  (`scenes/Scene01TwoBrothers.tsx` ... `Scene06FittingLesson.tsx`, `Scene99Outro.tsx`, helper `scenes/Ep06Skel.tsx`).
- All 45 voices exist (Deepgram draft; the director will later replace files with AI Studio takes, same names) and are levelled.
  Timing is REAL: 9,301 frames (6:28), 0 estimated, 118 captions. `timing.ts` and `subtitles.ts` are GENERATED: never hand-edit.
  If a clip changes, the director (or main session) re-runs `python scripts/prepare_ep06g_voices.py && node scripts/build_ep06g_timing.js`.
- Frame map: intro 0-199; source card 200-678; Sc01 679-1628; Sc02 1629-3120; CB1 3121-3149; Sc03 3150-4403; Sc04 4404-5646;
  CB2 5647-5670; Sc05 5671-7129; Sc06 7130-8590; outro 8591-9300.
- Source of truth for story: `C:\Dipankar\Balak_Thakur_AI_Studio\03_Episodes\Episode_06_Rescuing_Brother_and_Playmates\01_Script_and_Storyboard\`
  `Episode_06_FULL_PRODUCTION_BLUEPRINT.md` section 4 (shots, pauses P1-P7, action gaps AG1-AG10, glow beats) and
  `Ep06_Book_Source_Text.md` (the book). Sound map: `02_Audio\Ep06_Ghibli_Rewrite_Audio_Master_Plan.md`. Do not change any line.

## Build rules
- One agent per file; edit only the file(s) named in your prompt. Never edit: `RewriteKit.tsx`, anything under
  `src/ghibli_pipeline/episode05_rewrite/` (paused, unreviewed), `src/episode06/` (the delivered cut), rig files
  (`StandingChild.tsx`, `SeatedChild.tsx`, `ThakurHeadPlate.tsx`, `Hand.tsx`), `src/param_bismoy_ep01/`. You may IMPORT from them.
- Balak: the new Ghibli look: spread `EP05_BALAK_LOOK` (`../../episode05_rewrite/ep05BalakLook.ts`), `inkZoom={cam.zoom}`,
  divine light only via `Ep05BalakDivine` / `ep05GlowBeat` (restrained soft head halo; Glow Beat 1 at the end of Scene 02,
  Glow Beat 2 in the outro). Reuse the cast and props helpers in `episode05_rewrite/` (`Ep05RewriteCast.tsx`, `Ep05RewriteProps.tsx`)
  and the Puppet cast (`CAST.surendra`, `listenerA`, `womanA`, `womanB`, village boys). Known rig weak spots (pointing bunches the
  shawl, shrug tangles the forearms, cross-body offer): stage around them with open-palm gestures and hands near the chest.
- Acting: Episode 4's final pass is the standard: eased pose changes, overlapping action, no frozen pose over ~20 frames outside a
  pause, blinks and breathing on `lifeF`, mouths from the voice envelope (use the scaffold's helpers; closed mouth for the inner
  thought 05e). Pauses (P1-P7) hold the story clock while life continues (CAM-14). Camera grammar: one move per sentence, ~2 s holds,
  keys tied to narration cues, close-ups start 6-8 frames early, faces above y = 820, never show a plate edge.
- Nature and props (the director's standing request): plenty of Bengal village life so the homes never feel poor: flowering
  hibiscus/marigold, tulsi mancha, creepers, banana and areca, sparrows, myna, doel, butterflies (never orbiting Balak, never
  glowing), dappled light, foreground grass/flower occluders at the edges; ground is one continuous receding plane (no flat bands
  with hard edges, every figure and plant grounded with contact shadow and grass tufts). Reuse `core/GhibliLifeKit.tsx`,
  `episode04/Ep04PondLife.tsx` (butterflies, ground cover, edge plants), `core/GhibliWindFlutter.tsx` and the painted cut-outs in
  `public/images/ghibli_ep0*/`. The Episode 5 river kit `episode05_rewrite/Ep05RiverLife.tsx` (`RiverbankLiving`) may be reused.
- Props are interactive SVG pieces drawn in the watercolour/thin warm ink language of GhibliLifeKit (no hard black outlines), built
  inside your scene file (or a new file you own, named in your prompt): khadam sandals, slate, brass thali, stitched ball that bursts,
  glued marble that splits, dheki beam, green mangoes, gamchha treasury, hanging shirt, ten-rupee note, two-anna coins, lozenge jar.
  Never float: a held object has the holding hand's grip computed from the object every frame.
- Stand-in plates stay (see README). The new dheki-ghar courtyard plate does not exist yet: keep the stand-in view swappable.
- Characters keep their ages (CHR-09): Biru about 6, elder brother about 9, playmates 10-11.
- Render only through `cd remotion_studio && bash ../scripts/render_locked.sh still Episode06GhibliRewrite ../ep6g_<yourscene>/f_N.png --frame=N`
  (GPU; the lock queues). Short clips for lip sync and pauses: `render ... --frames=A-B --codec=h264`. Give each round a new
  check folder name. Never render the full episode. Look at every still yourself. Type-check from `remotion_studio`:
  `NODE_OPTIONS=--max-old-space-size=4096 node node_modules/typescript/bin/tsc --noEmit` (judge only your files).
- Report: changes per shot, still/clip paths, anything wrong in the script or timing, and every sound the picture now needs with
  the absolute frame (for the sound pass).
