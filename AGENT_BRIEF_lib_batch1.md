# Shared brief — library batch 1 (5 places, 20 files)

You are one of 20 agents. You own ONE file listed in your prompt. Do not open any other agent’s file to edit it. Do not edit shared files.

Working copy: `E:\Codes\Balak_Thakur_Production`
Gold picture (read it, do not edit it): `remotion_studio/src/library_samples/Sample01_UjancharHouse.tsx`
Standard (read it): `E:\Codes\Balak_Thakur_Saisob-Kahini\docs\LIBRARY_ASSET_STANDARD.md`
Rooms helpers you MAY import: `BambooPost`, `BambooBar`, `MudMottle`, `bricks`, `ROOM_GROUND`, `ROOM_K`, `DOOR_H`, `DOOR_W`, `THRESHOLD_H`, `VERANDA_STAND_H` from `./SvgRooms` or `../SvgRooms`.

## What this batch is
Sample 1 (Ujanchar family house) is finalized. These five places are the next camera-worlds, same stack, more elaborate, professional, at character scale. Progress after this batch: **6 out of 26** (Sample 1 plus these five).

| Place | Sample file (one owner) | Arch | Life | World |
|---|---|---|---|---|
| Krishnanagar kachari | `Sample02_Kachari.tsx` | `batch1/KachariArch.tsx` | `batch1/KachariLife.tsx` | `batch1/KachariWorld.tsx` |
| Lababu pathshala | `Sample03_Pathshala.tsx` | `batch1/PathshalaArch.tsx` | `batch1/PathshalaLife.tsx` | `batch1/PathshalaWorld.tsx` |
| Vedic house | `Sample06_VedicHouse.tsx` (new) | `batch1/VedicHouseArch.tsx` | `batch1/VedicHouseLife.tsx` | `batch1/VedicHouseWorld.tsx` |
| Vedic pond | `Sample04_VedicPond.tsx` | `batch1/VedicPondArch.tsx` | `batch1/VedicPondLife.tsx` | `batch1/VedicPondWorld.tsx` |
| Titash bank | `Sample05_TitashBank.tsx` | `batch1/TitashArch.tsx` | `batch1/TitashLife.tsx` | `batch1/TitashWorld.tsx` |

All paths are under `E:\Codes\Balak_Thakur_Production\remotion_studio\src\library_samples\`.

## Do not touch
`Sample01_UjancharHouse.tsx`, `SvgRooms.tsx`, `SvgNature.tsx`, `DepthKit.tsx`, `VillageYardLife.tsx`, `LibrarySamples.tsx`, `Root.tsx`, `index.ts`, `src/param_bismoy_ep01/**`, any other agent’s file.
Do not run Remotion bundle, still, or render. Do not commit.

## Protected (keep; do not undo)
- Balak: no tilak, jewellery, bangles, anklets, sacred thread. Use the existing `Ep05StandingBalak` / `Ep05SeatedBalak` only. Do not redesign him.
- No complete painted background. No photo of a house or room. No `tex_grass` rectangle. Grass is `GrassField` (receding yard).
- Door about 400 px (`DOOR_H`). Adult scale `ROOM_K` (0.85). Figures stand on the same ground line as the architecture (`y={ROOM_GROUND}` minus a sill or a step you document).
- Far jungle is three hazy planes via `SvgFarCanopy` (ridge / pale / dense), unique seeds, `f` passed in. Plants breathe; they do not dance.
- `VillageYardLife` on village ground with `keepClear` around the people.
- Faces and key action above y = 820. Draw wide (x about −500…2200) so a zoom shows no edge.
- Family house is NOT redrawn here. Do not restyle Sample 1.

## Frozen exports (import these exact names)

World file exports:
`KachariRidge`, `KachariPale`, `KachariDense`, `KachariMid` (and the same pattern with the place prefix: `PathshalaRidge`, `VedicHouseRidge`, `VedicPondRidge`, `TitashRidge`, plus Pale, Dense, Mid).

Each Ridge/Pale/Dense is `React.FC<{ f: number }>` and returns SVG (`<g>` or a `SvgFarCanopy`).
Each Mid is `React.FC<{ y: number; f: number }>`: palms, banana, mango, bamboo clump beside the building, not covering the door. Pass `f` into `SvgPalm`, `SvgBanana`, `SvgCanopyTree`.

Arch file exports one component `React.FC<{ x?: number; y?: number; f?: number }>`:
`KachariArch`, `PathshalaArch`, `VedicHouseArch`, `VedicPondArch`, `TitashArch`.
Return a `<g>` whose origin is the ground at `(x, y)`. Elaborate: shade, thickness, wear, interior cutaway. A figure must be able to stand in the opening. Contact shadow under the building. This is the professional picture — match the density of `FamilyHouseRoom` in `SvgRooms.tsx` (read it), do not ship a few flat rectangles.

Life file exports `React.FC<{ y: number; f: number; seed?: number }>`:
`KachariLife`, `PathshalaLife`, `VedicHouseLife`, `VedicPondLife`, `TitashLife`.
Props and small creatures only. No people. SVG `<g>` only. Flowers, pots, mats, tools that belong to THAT place. Plants sway 1–2° only.

Seeds: Kachari 41/42/43, Pathshala 51/52/53, Vedic house 61/62/63, Vedic pond 71/72/73, Titash 81/82/83. Use ridge/pale/dense in that order.

## Place canon
- **Kachari:** kept lime-washed estate office. Deep veranda, plastered brick columns (round or chamfered, not steel I-beams), terracotta or flat country tiles, desk and papers visible through a 400 px door. Not the family mud hut. Not a ruined shed.
- **Pathshala:** NEW tin chouchala, painted bera, teal frames, THREE seating tiers inside a cutaway. Corrugated tin as SVG ridges. Not broken thatch. Not the later poor tin hut. Not glass curtain walls.
- **Vedic house:** Medinimandal ancestral house. Terracotta walls, cream bands, round brick arches, a cutaway veranda and room, high brick plinth. Not the Ujanchar mud do-chala. Not a palace. Not a steel frame.
- **Vedic pond:** brick ghat a child can sit on, pond water (`SvgWater`), mandar or a flowering canopy tree, far ancestral wings small and hazy. Bank grass is `GrassField` in the sample, not in the arch. Not the Ujanchar house.
- **Titash:** Ujanchar river bank. SVG water, palms, reeds, one country dinghy, ONE humble mud/bamboo/do-chala hut (smaller than Sample 1, draw it in TitashArch with `BambooPost` and thatch courses). Not the Padma. Not a modern concrete ghat. Not the family house component itself.

## Sample file (the composition owner)
Replace the whole sample file. Keep the export name:
`Sample02_Kachari`, `Sample03_Pathshala`, `Sample04_VedicPond`, `Sample05_TitashBank`, `Sample06_VedicHouse`.
Props: `{ localF: number }`.

Copy the layer order from Sample 1:
- `SampleShell` with `sampleCam` (truck, lift, push, lookUp). index: Kachari 1, Pathshala 2, Vedic pond 3, Titash 4, Vedic house 5.
- depth 0.11 Ridge extraBlur 2.8 parallaxDrift 0.06
- depth 0.18 Pale extraBlur 2.0 parallaxDrift 0.045
- depth 0.28 Dense extraBlur 1.15 parallaxDrift 0.03
- depth 0.32 a `GhibliBirdFlock`
- depth 0.40 Mid extraBlur ~0.7 parallaxDrift 0.02 — NOT groundLocked
- depth 0.68 `GhibliAtmosphericHaze`
- depth 1 `groundLocked`: `GrassField`, the Arch, the Life, `VillageYardLife` with keepClear, the figures, `GhibliGroundCover`
- depth 1.32 foreground `GrassTuft`s at the corners

People (read `Ep05RewriteCast.tsx` and copy Sample 1’s call shape):
- Kachari: `Ep05StandingBalak` in the doorway; `Ep05Person` cast `EP05R_CAST.seniorClerk` or `surendra` at the desk inside. keepClear `[780, 1240]`. Arch placed at x={80}.
- Pathshala: `Ep05SeatedBalak` on the front tier, world x≈980, y=`ROOM_GROUND`. keepClear `[820, 1160]`. Arch at x={40}.
- Vedic house: `Ep05StandingBalak` in the main arch, world x≈1000; `Ep05Person` cast `surendra` on the veranda. keepClear `[860, 1320]`. Arch at x={60}. skyKind morning.
- Vedic pond: `Ep05SeatedBalak` on the ghat step. Water from the arch/world, not a photo. skyKind `pond`. keepClear around the child, about `[1100, 1460]`.
- Titash: `Ep05StandingBalak` on the bank, world x≈1180, y=`ROOM_GROUND`. keepClear `[1040, 1360]`. skyKind morning.

`GhibliLayer` children must be SVG. Do not put HTML divs inside a layer. Pass `lifeF={localF}` and `zoom={cam.zoom}` into Balak. No new character designs.

## Finish
File compiles. Save the complete file once. Report: path, export names, where the door or the sitting step is (local x, y above ground), and anything you could not draw.
