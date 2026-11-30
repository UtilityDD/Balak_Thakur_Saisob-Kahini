# AGENT BRIEF: Ghibli Episode 6 outro rebuild (2026-11-29, director feedback)

Read first: C:\Dipankar\Balak_Thakur_AI_Studio\CLAUDE.md, `AGENT_BRIEF_ep6_rewrite.md` (build rules, Bengal-nature standard), and
`remotion_studio/src/ghibli_pipeline/episode06_rewrite/scenes/Scene99Outro.tsx` and `Scene06FittingLesson.tsx` (read-only reference).
You own ONE file: `remotion_studio/src/ghibli_pipeline/episode06_rewrite/scenes/Scene99Outro.tsx` (new helper files named `Ep06Outro*.tsx`
in the same folder are also yours). Do not edit any other file (not Scene06, not Ep06Sound.tsx, not timing.ts/subtitles.ts which are generated,
not RewriteKit, not rigs, not `src/param_bismoy_ep01/`). Never run a full render.

## Director feedback (verbatim meaning)
1. "When Boudi is called to confirm the money story, the background is wrong." Scene 06 ends in the GREEN FIELD with the mango tree
   (Dada: "আচ্ছা, ডাক তো তোর বৌদিকে!"). The outro then cuts to a completely different place: a dry orange sunset banyan/haystack plate.
   FIX: the outro must continue in the SAME place (the green field and mango tree that Scene 06 ends in; reuse its plate, tree and
   character positions so the cut from Scene 06 is a continuous moment: Dada, the culprit and gang standing, Biru seated, Boudi hurrying
   in from the friend's house direction). The orange banyan plate may not be used for the Boudi reveal or the money payoff.
2. "The chocolate (lozenge) feeding scene should be made immersive and enjoyable." Make the marble-lozenge sharing the warm emotional
   payoff of the episode (children's joy, kindness, a little magic), not a quick handout.

## Story beats (do not change any narrated line; timing is generated: read `timing.ts` for the `99_Outro_Sequential` clip, its caption
phrases and the scene length (741 frames starting at 10185); Scene 06's end is at 10185)
Boudi arrives and tells all, the secret is out; the culprit gets his due punishment (Dada deals with his brother: stern, comic, not cruel),
Biru is given two annas by Boudi; the playmates are stunned "থ"; Biru calls everybody and feeds them sweet marble-lozenges; closing
"ছোটদের বালক ঠাকুরের গল্প", teaser for Episode 7 (keep the Episode 7 glimpse and the fade to night exactly as they work now; soft boxless
glimpse, TTL-10a). Glow Beat 2 (restrained soft head halo, `ep05GlowBeat`) stays on Biru at the lozenge moment.

## Making the lozenge scene immersive (the main creative work)
- Light: the field warms into golden hour over the outro (a slow, gentle warm wash and longer dappled light from the mango tree; no plate
  swap). Soft light on faces, a faint warm rim, floating pollen motes only. Keep it natural, not neon.
- Staging: after the payoff the gang sits in a loose circle on the grass under the mango tree around Biru (reuse the seated children rigs;
  the jar of lozenges at Biru's side; the two annas coins). Camera: patient and cinematic (one move per sentence, ~2 s holds): a gentle
  push-in on the jar and Biru's hands, a macro of the coloured lozenges, then one close-up per boy on his first taste, then a slow wide
  pull-back of everyone together as the music swells.
- Acting: each boy gets a distinct reaction on eased poses: eyes widen, then close in delight; cheek bulges and rolls from side to side
  as he chews; a surprised smile; the culprit shy and sheepish, then grinning; Dada (the friend's elder brother) softening with a half smile;
  Boudi laughing behind her hand; Biru calm, gentle, a soft smile, handing out each lozenge with both hands. Mouths move for chewing
  (use the rig mouth/jaw channels; no frozen faces; breathing and blinks on lifeF; no pose frozen over ~20 frames).
- Life (nothing dances without a reason): a couple of butterflies and sparrows that come to rest near the crumbs, a squirrel or crow
  watching from a bough, a mango leaf drifting once or twice, small shared laughter. Use `CalmGroundCover` (scenes/Ep06Calm.tsx) for
  plants; do NOT add swaying foliage anywhere (the director dislikes dancing leaves and flowers).
- Props: the lozenge jar and four-colour lozenges from `src/episode06/props/Ep06Props` (existing); a small sparkle (soft, 2-3 glints,
  never a burst) on each lozenge as it leaves the jar; coloured lozenge halves visible in the cheek bulge is optional.
- Keep faces and key action above y = 820; never show a plate edge; Biru's look via `EP05_BALAK_LOOK`, `inkZoom`, `Ep05BalakDivine`.

## Sound the picture needs (report for the sound pass; absolute frames, scene start 10185)
For every action list: Boudi's footsteps arriving, the note/coins handover, the punishment (muffled, comic), each lozenge from the jar
(`jar_lid_up`, paper twist, lozenge tick), each first taste (a soft "mmm"/happy sound and chewing), shared giggles, birds, and the beat where
the mood lifts; give exact frames.

## Verify
Render stills (and short consecutive-frame clips for lip sync, chewing and the cut from Scene 06) only through
`cd remotion_studio && bash ../scripts/render_locked.sh still Episode06GhibliRewrite ../ep6o_<round>/f_N.png --frame=N` (GPU, queued), or
with your own bundle (`bundle src/index.ts --out-dir=../bundle_ep6o` then `still ../bundle_ep6o Episode06GhibliRewrite ...--gl=angle`).
Look at every still yourself and view at least two clips (cut from Scene 06 into the outro; the chewing close-ups). Type-check from
`remotion_studio`: `NODE_OPTIONS=--max-old-space-size=4096 node node_modules/typescript/bin/tsc --noEmit` (judge only your files).
Report: what changed per shot, still and clip paths, anything wrong in timing, and the sound-cue frame list above.
