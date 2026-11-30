# Shared brief — library batch 3 (6 places, 30 files)

Production tree: `E:\Codes\Balak_Thakur_Production`. You own ONE file. Do not edit any other file. Do not render. Do not commit. Do not touch `src/param_bismoy_ep01`.

Progress this batch aims at: **18 out of 26** drawn. Sample 1 stays the only finalized place. Places 1–12 already exist. Do not redraw them.

## Do not touch
`Sample01_UjancharHouse.tsx`, `SvgRooms.tsx`, `SvgNature.tsx`, `DepthKit.tsx`, `VillageYardLife.tsx`, `LibrarySamples.tsx`, `entry.tsx`, `Root.tsx`, `index.ts`, anything in `batch1/` or `batch2/`, any other agent’s file.

## How to draw
Copy the layer stack in `src/library_samples/Sample12_PlayingField.tsx` and the room craft in `src/library_samples/batch2/BinoyArch.tsx`. Read those two files. SVG architecture. No complete painted background. No photo of a house. No `tex_grass` rectangle. Grass is `GrassField` in the sample, not a hedge.

- Door about 400px (`DOOR_H` from `SvgRooms`). Ground `ROOM_GROUND` (930). Adult scale `ROOM_K` (0.85).
- Files in `batch3/` import `bricks`, `BambooPost`, `BambooBar`, `MudMottle`, `ROOM_GROUND`, `ROOM_K`, `DOOR_H` from `../SvgRooms`, and `SvgFarCanopy` from `../SvgNature`. Sample files import rooms from `./SvgRooms` and pieces from `./batch3/...`.
- Far jungle: `SvgFarCanopy`. Ridge `y={176} ridgeOnly`, pale `y={236} buryTrunks`, dense `y={318} dense buryTrunks`. Pass `f` and the seed in the table. No buildings on the far planes.
- Flowers in a life file: import `JuiShrub`, `ShiuliShrub`, `AparajitaVine`, `TagarBush` from `../VillageYardLife`. Mix them. Do not plant only one kind. Sway 1–2° from the root. `VillageYardLife` itself is added by the sample, not redrawn here.
- Faces and key action above y = 820. Draw wide (x about −200…2100) so a zoom shows no edge.
- The subject sits in the middle of the frame with sky above and yard in front. A wall that runs from the left edge to the right edge and fills the picture is wrong. Leave sky.
- No steel frame, no wing roof, no modern bungalow, no palace, no plastic, no glass windows.
- People only in the sample file. Arch and life files export the standing spots and draw no people.
- Export the standing spots as named consts (`as const`), local to the arch origin. The sample imports those consts. Use the numbers in the table. Do not invent a second pair.
- Balak: `Ep05StandingBalak` from `../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast`. No tilak, jewellery, bangles, anklets, sacred thread. Do not redesign him.
- Adults: `Ep05Person` with cast `charu` only, unless the table names another existing cast (`surendra`, `binoy`, `binoyMother`). Pass `lifeF`. Do not invent a new person.
- `GhibliLayer` children must be SVG. No HTML inside a layer.
- One sheet of water only, and only if the table says this place has water. Never water both in front of and behind the figure.

## File roles
World-far exports `PrefixRidge`, `PrefixPale`, `PrefixDense`, each `React.FC<{ f: number }>`, each one `SvgFarCanopy`. Seeds in the table, ridge then pale then dense.

World-mid exports `PrefixMid`: `React.FC<{ y: number; f: number }>`. Trees and the far edge of THIS place. Not ground-locked. Not a second copy of the building.

Arch exports `PrefixArch`: `React.FC<{ x?: number; y?: number; f?: number }>`. Origin `(x, y)` is the ground the table gives. Elaborate: thickness, shade, wear, a real opening a figure can occupy. `ContactShadow` from `../../ghibli_pipeline/GhibliStage`. Export the stand consts.

Life exports `PrefixLife`: `React.FC<{ y: number; f: number; seed?: number }>`. Props and creatures only. No people. Nothing inside the keepClear world-x band. The arch origin’s world x is in the table, so world x = arch world x + local x.

Sample is a new file. Export the name in the table. Props `{ localF: number }`. `SampleShell` index from the table. Do not edit `DepthKit` to add the label; the parent does that. Layer order:
- depth 0.11 Ridge, extraBlur 2.8, parallaxDrift 0.06
- 0.18 Pale, extraBlur 2.0, parallaxDrift 0.045
- 0.28 Dense, extraBlur 1.15, parallaxDrift 0.03
- 0.32 `GhibliBirdFlock`
- 0.40 Mid, extraBlur 0.7, parallaxDrift 0.02, NOT groundLocked
- 0.68 `GhibliAtmosphericHaze` with this place’s first seed
- depth 1 groundLocked: `GrassField`, Arch at the table’s world x and `y={ROOM_GROUND}`, Life, `VillageYardLife` with keepClear, the figures on the exported spots, `GhibliGroundCover`
- depth 1.32 a few `GrassTuft`s at the corners

Figure world position = arch world x + exported local x, and `ROOM_GROUND + exported local y`.

## Places

| n | Place | Sample file / export | index | sky | seeds | arch world x | keepClear (world x) |
|---|---|---|---|---|---|---|---|
| 13 | Dheki shed | `Sample13_DhekiShed.tsx` / `Sample13_DhekiShed` | 11 | morning | 151 152 153 | 160 | 560–1260 |
| 14 | Friend’s house | `Sample14_FriendHouse.tsx` / `Sample14_FriendHouse` | 12 | afternoon | 161 162 163 | 80 | 860–1360 |
| 15 | Birth room | `Sample15_BirthRoom.tsx` / `Sample15_BirthRoom` | 13 | morning | 171 172 173 | 240 | 540–1240 |
| 16 | Medinimandal lane | `Sample16_MediniLane.tsx` / `Sample16_MediniLane` | 14 | morning | 181 182 183 | 0 | 800–1200 |
| 17 | Ujanchar lane | `Sample17_UjancharLane.tsx` / `Sample17_UjancharLane` | 15 | afternoon | 191 192 193 | 0 | 860–1220 |
| 18 | Gayali haat | `Sample18_GayaliHaat.tsx` / `Sample18_GayaliHaat` | 16 | afternoon | 201 202 203 | 40 | 700–1200 |

### Files and exports
| Place | Arch file / exports | Life | Far | Mid |
|---|---|---|---|---|
| Dheki | `batch3/DhekiArch.tsx` — `DhekiShedArch`, `DHEKI_STAND`, `DHEKI_WORKER` | `batch3/DhekiLife.tsx` — `DhekiShedLife` | `batch3/DhekiWorldFar.tsx` — `DhekiShedRidge/Pale/Dense` | `batch3/DhekiWorldMid.tsx` — `DhekiShedMid` |
| Friend | `batch3/FriendArch.tsx` — `FriendHouseArch`, `FRIEND_DOOR`, `FRIEND_YARD` | `batch3/FriendLife.tsx` — `FriendHouseLife` | `batch3/FriendWorldFar.tsx` — `FriendHouseRidge/Pale/Dense` | `batch3/FriendWorldMid.tsx` — `FriendHouseMid` |
| Birth | `batch3/BirthArch.tsx` — `BirthRoomArch`, `BIRTH_DOOR`, `BIRTH_FLOOR` | `batch3/BirthLife.tsx` — `BirthRoomLife` | `batch3/BirthWorldFar.tsx` — `BirthRoomRidge/Pale/Dense` | `batch3/BirthWorldMid.tsx` — `BirthRoomMid` |
| Medini | `batch3/MediniArch.tsx` — `MediniLaneArch`, `MEDINI_STAND` | `batch3/MediniLife.tsx` — `MediniLaneLife` | `batch3/MediniWorldFar.tsx` — `MediniLaneRidge/Pale/Dense` | `batch3/MediniWorldMid.tsx` — `MediniLaneMid` |
| Ujan lane | `batch3/UjanLaneArch.tsx` — `UjanLaneArch`, `UJAN_LANE_STAND` | `batch3/UjanLaneLife.tsx` — `UjanLaneLife` | `batch3/UjanLaneWorldFar.tsx` — `UjanLaneRidge/Pale/Dense` | `batch3/UjanLaneWorldMid.tsx` — `UjanLaneMid` |
| Haat | `batch3/HaatArch.tsx` — `GayaliHaatArch`, `HAAT_STAND` | `batch3/HaatLife.tsx` — `GayaliHaatLife` | `batch3/HaatWorldFar.tsx` — `GayaliHaatRidge/Pale/Dense` | `batch3/HaatWorldMid.tsx` — `GayaliHaatMid` |

Spots are `{ x, y }` local to the arch. y = 0 is the yard. A negative y is a sill above the yard.

- **Dheki:** `DHEKI_WORKER = { x: 620, y: 0 }` (Charu at the lever). `DHEKI_STAND = { x: 980, y: 0 }` (Balak on the earth, clear of the pestle).
- **Friend:** `FRIEND_DOOR = { x: 900, y: -36 }` (Charu, centre of the opening). `FRIEND_YARD = { x: 1180, y: 0 }` (Balak).
- **Birth:** `BIRTH_DOOR = { x: 420, y: -28 }` (Balak in the doorway). `BIRTH_FLOOR = { x: 760, y: -28 }` (Charu on the same floor, beside the bed, not on the bed).
- **Medini:** `MEDINI_STAND = { x: 980, y: 0 }` (Balak on the lane).
- **Ujan lane:** `UJAN_LANE_STAND = { x: 1040, y: 0 }` (Balak on the path).
- **Haat:** `HAAT_STAND = { x: 900, y: 0 }` (Balak on the market earth, in front of the main stall).

### Canon
- **Dheki shed:** the pounding shed under a mango. Open sides, bamboo posts, a low split-bamboo or thatch roof, earth floor. One wooden dheki: a long lever, a pestle, a sunken mortar. Not the family veranda, not a closed house front, not Sample 1. The mango is in the mid file, not a second shed.
- **Friend’s house:** the friend’s family home from the ten-rupees story. Mud, round bamboo, do-chala thatch, a low mud plinth, a side stack of firewood. Narrower than Sample 1 and not Binoy’s house, not the kachari, not the age-10 tin hut. One door a person can stand in.
- **Birth room:** the quiet inner room of the Ujanchar house. Mud, one small barred window, a wooden charpai, a clay lamp, a water kolshi. This card is the room. Not a hospital, not graphic, no blood, no instruments. The lamp is a small warm glow.
- **Medinimandal lane:** an earth lane beside the ancestral brick-and-cream house. One stretch of wall and one wooden gate. Not a palace front, not the shrine wall across the whole frame, not a pond.
- **Ujanchar lane:** a humble village lane. Mud wall, bamboo fence, a glimpse of do-chala, an earth path. Not the brick Medinimandal lane, not a paved road, not a copy of Sample 1 as the subject.
- **Gayali haat:** the riverbank market. Two or three bamboo stalls, cane baskets, cloth awnings. Not steel, not plastic, not a brick cliff. ONE canal along the far edge, drawn only in the mid file, with one or two small country boats. No water in the foreground.

## Finish
The file must parse as TSX. Save the complete file. Report the path, the export names, and the stand (local x and y).
