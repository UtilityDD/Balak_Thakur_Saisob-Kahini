# Shared brief: finish the library places (director, 2026-11-30)

Worktree `E:\Codes\Balak_Thakur_Production`. Remotion project `remotion_studio`. Library `remotion_studio/src/library_samples/`.
The director approved **Sample 1** and asked to finish every other place so it matches: "others still look inconsistent".
You own ONE place. Edit or create ONLY the files your prompt names. Never git commit. Never delete files.
Never touch `src/param_bismoy_ep01`.

## The look to match (open these first)
- Approved quality: `check_lib/s01lookfinal_f0.png` (Sample 1) and `check_lib/s12final_f48.png` (Sample 12). Read both PNGs.
- Today's state of all places: `check_lib/r1/sheet.png` (02-10) and `check_lib/r1b/sheet.png` (11-18, 12, 01).
- Code to learn from: `Sample01_UjancharHouse.tsx`, `FamilyHouseRoom` in `SvgRooms.tsx`, `Sample12_PlayingField.tsx`, `batch2/Field*.tsx`.
- The director's style references (look only; NEVER copy, trace or embed them; contact sheet):
  `C:\Users\USER\AppData\Local\Temp\claude\53ed9d8a6dffad4b\01e76e53-f563-4608-bd16-69be6259e005\scratchpad\refs\refs_sheet.png`
  What we take: layered depth, leafy trees, winding earth paths, small thatch huts far off, haystacks, flowers at the front edge.
  Keep Sample 1's palette (not the references' saturated one). No mountains.

## Frozen shared files (import, never edit)
DepthKit, SvgNature, SvgRooms, SvgMidGround, SvgGrove, SampleNature, SampleLife, VillageYardLife, VillageDistance, YardEdge,
Sample01*, Sample12*, batch2/Field*, redo/PlaceShell, LibrarySamples.tsx, entry.tsx, Root.tsx, anything outside library_samples.

## Ready pieces
- `redo/PlaceShell`: `<PlaceShell index cam f seed sky? huts? mid={...}>floor children</PlaceShell>`: far jungle, birds,
  village distance, haze, ground-locked floor with character filter, near tufts. `huts={false}` over water or in walled places.
  `mid` is the 0.62 parallax layer. Its bases must stay above world y 712 or run below the floor so no gap opens.
- `sampleCam(localF, home, {truck, lift, push, lookUp})` (DepthKit). Do not add roll or shake.
- Plants: `FieldMangoTree` (batch2/FieldTree: x, y, s, f, seed, flip, density, haze), `FieldBanana` (batch2/FieldBanana: x, y, h, f, seed),
  `FieldLeafMass` (batch2/FieldLeafMass), `CoconutPalm` (Sample01Dressing: x, y, h, f, seed, lean), `SvgBambooClump` (SvgMidGround),
  `GrassTuft` (SampleNature), `YardEdge` (grass where a wall meets the ground), `FlowerPatch` (batch2/FieldLife),
  `FarHut`, `HayStack` (batch2/FieldWorldMid), `DoorPath` (Sample01Dressing), `PlayingFieldArch` is a model for a deep floor with soft earth.
- `SvgBambooFence`, `BambooPost`, `BambooBar`, `MudMottle`, `bricks`, `ROOM_GROUND` (930), `ROOM_K` (0.85), `DOOR_H` (SvgRooms).
- `GrassField y={ROOM_GROUND - 6} h={208} path={false}` (DepthKit). `VillageYardLife depthMix y f seed keepClear` for yard life
  (only where flowers along y=930 make sense; in a lane or on water draw your own edge flowers instead).
- People: `Ep05StandingBalak` / `Ep05SeatedBalak`, `Ep05Person` (`../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast`);
  size `EP05R_SCALE.standingBalak.s * ROOM_K` (seated: `seatedBalak`). Never redesign anyone. No jewellery or tilak on Balak.

## Rules
- SVG only. No photos, no complete painted background. Every layer's children are SVG.
- One continuous world: no floating objects, no raised slabs or ribbons, no flat band of nothing, no stage-flat facade.
  Give depth: front, middle, far; things overlap; walls have thickness, wear and eave shade; sun from the right.
- Anything that touches the ground the figures stand on is drawn in the ground-locked floor (else it slides).
- Feet planted, with a soft contact shadow. Faces and key action above y = 820. Figures never overlap each other.
- Draw wide (x -700..2600) so the camera never shows an edge. Camera shows about x -170..1960 at start, 150..1850 at end.
- Plants breathe (1-2 degrees); they do not dance. Every village place has flowers, a butterfly or bird.
- Village houses: mud, bamboo, do-chala thatch, never steel or a modern wing roof. Brick only for the Medinimandal vedic house.
- Water, if any, is on one side of the figure only (not both behind and in front).

## Render (shared lock; one render at a time)
From the worktree root: `bash lib_one.sh <NN> <tag> <frames...>` -> `check_lib/redo/s<NN>_<tag>_f<frame>.png`.
It bundles only your own entry `remotion_studio/src/library_samples/redo/entry_<NN>.tsx`, so others' half-written files cannot break you.
Create that entry yourself, registering composition id `Place<NN>` (96 frames, 24 fps, 1920x1080) with your sample component as
`({}) => <YourSample localF={useCurrentFrame()} />`. Call `ensureBanglaFont()` from `../../cinematic/fonts`.
Render frame 48 while building. LOOK at every still (Read the PNG), compare with Sample 1 and 12, and improve until it truly
matches: usually 3 to 5 rounds. At the end render frames 0 and 95 and check edges and grounding.

## Finish
Type-check: from remotion_studio, `NODE_OPTIONS=--max-old-space-size=4096 node node_modules/typescript/bin/tsc --noEmit | grep <your file names>`
(other files' errors are not yours; run it once, at the end).
Keep the sample's exported component name and `{ localF: number }` props. Report briefly: files, what changed, final still paths,
and honestly what still looks weak.

Tool notes: the Bash tool fails on very long heredocs with apostrophes; write files with the Write tool.

## Wave 2 additions (2026-11-30, read these; they win over older lines above)
- First read `AGENT_LIBRARY_ASSET_STANDARD.md` sections 13 and 14, including **14.0, the director's notes**.
- Best finished examples, look at them: `check_lib/redo/s16_final_f48.png` (depth, brick), `s17_final_f48.png`,
  `s04_final2_f48.png`, `s08_final_f48.png`, `s11_final_f48.png`. Their code is in `library_samples/redo/` (read, never edit).
- **Sky:** clear blue, white cumulus, pale horizon must stay clearly visible. The shared haze was fixed today. If
  `PlaceShell`'s layers still hide the sky in your composition, build your own layer stack (as places 11 and 17 did).
- **No wide brown land.** Green ground; only paths and small worn patches.
- A reviewed failure, do not repeat: a flat green band as the distance, a water polygon with hard straight edges, steps lying in
  the grass without reaching water, flat cardboard-like huts, trees with no base.
- Reuse the series' own designs where one exists (people, sacred objects, known sets). A named character's design (for
  example the dog Bagha) must not stand in for ordinary animals.
- Another tool (Cursor) is working in this folder on other places. Do not edit its files. Render only with `lib_one.sh`,
  in the foreground with a 600000 ms timeout (it waits for its turn); do not end your turn to wait for a render.
