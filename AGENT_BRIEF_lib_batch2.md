# Shared brief — library batch 2 (6 places, 30 files)

Production tree: `E:\Codes\Balak_Thakur_Production`. You own ONE file. Do not edit any other file. Do not render. Do not commit. Do not touch `src/param_bismoy_ep01`.

Progress this batch aims at: **12 out of 26** drawn (Sample 1 finalized, batch 1 is places 2–6, these are places 7–12). Sample 1 stays the only finalized place.

## Do not touch
`Sample01_UjancharHouse.tsx`, `SvgRooms.tsx`, `SvgNature.tsx`, `DepthKit.tsx`, `VillageYardLife.tsx`, `LibrarySamples.tsx`, `entry.tsx`, `Root.tsx`, `index.ts`, anything in `batch1/`, any other agent’s file.

## How to draw
Same stack as Sample 1 (`src/library_samples/Sample01_UjancharHouse.tsx`) and `FamilyHouseRoom` in `SvgRooms.tsx`. Read those. SVG architecture plus image props only if a helper already exists. No complete painted background. No photo of a house. No `tex_grass` rectangle. Grass is `GrassField` in the sample, not a hedge.

- Door about 400px (`DOOR_H` from `SvgRooms`). Ground `ROOM_GROUND` (930). Adult scale `ROOM_K` (0.85).
- Import `bricks`, `BambooPost`, `BambooBar`, `MudMottle`, `ROOM_GROUND`, `ROOM_K` from `../SvgRooms` when the file is in `batch2/`. Sample files import from `./SvgRooms`.
- Far jungle: `SvgFarCanopy` from `../SvgNature` (ridge / pale / dense). Pass `f`. Plants sway 1–2° only. They do not dance.
- Flowers are mixed Bengal kinds (joba, jui, shiuli, tagar, aparajita, marigold). Do not plant only joba and marigold. `VillageYardLife` is added by the sample, not redrawn.
- Faces and key action above y = 820. Draw wide (x about −500…2200) so a zoom shows no edge.
- No steel frame, no wing roof, no modern bungalow, no palace. Village houses are mud, bamboo, do-chala thatch, or (only where the canon says) limewash or tin.
- Balak: use `Ep05StandingBalak` or `Ep05SeatedBalak` from `ghibli_pipeline/episode05_rewrite/Ep05RewriteCast`. No tilak, jewellery, bangles, anklets, sacred thread. Do not redesign him.
- Other people: `Ep05Person` with cast `surendra`, `charu`, `binoy`, `binoyMother`. Pass `lifeF` and `zoom`.
- `GhibliLayer` children must be SVG. No HTML inside a layer.
- One pond only if the place is not a pond. Do not draw water both in front of and behind the figure.

## File roles
World-far file exports `React.FC<{ f: number }>`: `PrefixRidge`, `PrefixPale`, `PrefixDense`. Each returns `<SvgFarCanopy>`. Seeds in the table, ridge then pale then dense.

World-mid file exports `PrefixMid`: `React.FC<{ y: number; f: number }>`. Trees and the far edge of THIS place. Not ground-locked. Not a second copy of the building.

Arch file exports `PrefixArch`: `React.FC<{ x?: number; y?: number; f?: number }>`. Origin `(x, y)` is the ground. Elaborate: thickness, shade, wear, a real opening a figure can occupy. `ContactShadow`. Document the door or the seat in a comment: local x, local y.

Life file exports `PrefixLife`: `React.FC<{ y: number; f: number; seed?: number }>`. Props and creatures only. No people. SVG `<g>` only.

Sample file replaces nothing existing. New file. Export the name in the table. Props `{ localF: number }`. Layer order:
- `SampleShell` index from the table, `sampleCam`, skyKind from the table
- depth 0.11 Ridge, extraBlur 2.8, parallaxDrift 0.06
- 0.18 Pale, extraBlur 2.0, parallaxDrift 0.045
- 0.28 Dense, extraBlur 1.15, parallaxDrift 0.03
- 0.32 `GhibliBirdFlock`
- 0.40 Mid, extraBlur 0.7, parallaxDrift 0.02, NOT groundLocked
- 0.68 `GhibliAtmosphericHaze`
- depth 1 groundLocked: `GrassField`, Arch, Life, `VillageYardLife` with the keepClear in the table, the figures, `GhibliGroundCover`
- depth 1.32 a few `GrassTuft`s at the corners

Imports for a sample: DepthKit pieces from `./DepthKit`, arch/life/world from `./batch2/...`.

## Places

| n | Place | Sample export | index | sky | seeds | keepClear | Arch / Life / Far / Mid |
|---|---|---|---|---|---|---|---|
| 7 | Vedic shrine | `Sample07_VedicShrine` | 6 | morning | 91 92 93 | 860–1280 | `VedicShrineArch` `VedicShrineLife` `VedicShrineRidge/Pale/Dense` `VedicShrineMid` |
| 8 | Lemon courtyard | `Sample08_LemonCourt` | 7 | morning | 101 102 103 | 900–1240 | `LemonCourtArch` `LemonCourtLife` `LemonCourtRidge/Pale/Dense` `LemonCourtMid` |
| 9 | Kitchen | `Sample09_Kitchen` | 8 | afternoon | 111 112 113 | 820–1300 | `KitchenArch` `KitchenLife` `KitchenRidge/Pale/Dense` `KitchenMid` |
| 10 | Binoy house | `Sample10_BinoyHouse` | 9 | morning | 121 122 123 | 880–1280 | `BinoyHouseArch` `BinoyHouseLife` `BinoyHouseRidge/Pale/Dense` `BinoyHouseMid` |
| 11 | Banana grove | `Sample11_BananaGrove` | 10 | afternoon | 131 132 133 | 960–1320 | `BananaGroveArch` `BananaGroveLife` `BananaGroveRidge/Pale/Dense` `BananaGroveMid` |
| 12 | Playing field | `Sample12_PlayingField` | 11 | afternoon | 141 142 143 | 900–1300 | `PlayingFieldArch` `PlayingFieldLife` `PlayingFieldRidge/Pale/Dense` `PlayingFieldMid` |

### Canon
- **Vedic shrine:** the inner-quarter shrine of the twelve brothers’ Medinimandal house. A dark brick room off a verandah, one restrained murti niche, red cloth, two oil lamps. Not a public temple, not a palace, not graphic, not the Ujanchar mud house. Balak seated just inside the opening. Charu stands on the verandah.
- **Lemon courtyard:** open yard of that same house. Two or three lemon trees in fruit, a low brick edge, earth under the trees, flower plants. Not an orchard photograph. Balak standing in the shade. No second house.
- **Kitchen:** the vedic-house cook-room. Mud walls, a clay chulha with a pot, smoke going out under the eave, baskets, a water kolshi. Fire is a small warm glow, not a bonfire. Charu at the stove. Balak in the doorway. Not a steel kitchen.
- **Binoy house:** a smaller village house than Sample 1. Mud, round bamboo posts, do-chala thatch, low mud plinth. Binoy’s family home, not the Ujanchar family house, not the kachari, not the age-10 tin hut. Binoy in the door. Balak on the yard.
- **Banana grove:** the grove by the Krishnanagar kachari (the cow episode). Many banana plants, a trodden earth path, shade. No house as the subject. A tied cow may be a simple SVG, calm, feet on the ground. Balak standing on the path. Not a photo of leaves.
- **Playing field:** the Ujanchar field. Open receding grass, two trees at the sides, nothing like a stadium, no steel goal, no painted pitch. Room for a boy to stand. Balak standing, mid-field.

## Finish
The file must parse as TSX. Save the complete file. Report the path, the export names, and the door or standing spot (local x and y).
