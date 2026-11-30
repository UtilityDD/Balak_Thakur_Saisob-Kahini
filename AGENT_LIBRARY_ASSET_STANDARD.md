# Library asset standard (LIB-ASSET-01)

How to generate SVG camera-worlds and shared place assets for “Stories of Balak Thakur”.
Locked 2026-11-30 from Sample 1 (Ujanchar family house). The director makes every creative decision.

**Status (2026-11-30):** the director asked to finish every place that was started and is not yet final. Section 14 says
which places are open and which are taken. Do not invent new places.
**Start here:** sections 13 (working method) and 14 (remaining places). Where an older line disagrees with them, they win.
This file is the brief. Sample 1 is the gold picture.

Read order: this file → `CLAUDE.md` → `01_Series_Bible/DIRECTOR_DECISIONS.md` (STO-10, STO-25) → `docs/PIPELINE_DECISIONS.md` (GHB-PLATE-02) → gold source listed below. Where this file and an old agent brief disagree, **this file wins**.

Copy of the main repo's `docs/LIBRARY_ASSET_STANDARD.md`, kept in the production worktree. Keep the two the same.

---

## 0. What “generate an asset” means here

A **camera-world** is the place the camera flies through: architecture, ground, far jungle, sky, yard life, and figures for scale. It is **code** (Remotion React + SVG, 1920×1080, 24 fps), not a painted plate behind the camera.

| Allowed | Forbidden |
|---|---|
| SVG walls, roofs, posts, plinths, doors, windows, fences, rooms | A complete painted house / yard / jungle as the world |
| SVG trees, palms, banana, canopy, grass blades, flowers | Close-up grass **photograph** used as a rectangular hedge |
| Image **props** (alpha cut-outs of a basket, mat, pot) when SVG cannot hold the detail | Photo cut-outs of houses or rooms |
| Image **textures** only as a wash (paper grain, optional sky) under SVG | Zooming a full Ghibli plate |
| Shared puppets for scale (Balak, one adult) | New character designs; jewellery / tilak on Balak |

Delivered Ghibli Episodes 3–5 stay as rendered until a rebuild is asked. This standard is for **new** worlds.

---

## 1. Gold reference (copy this, do not invent a new stack)

| What | Path |
|---|---|
| Gold scene | `remotion_studio/src/library_samples/Sample01_UjancharHouse.tsx` |
| Composition | `LibrarySample01` (96 frames). Studio: http://localhost:3100 |
| Rooms / bamboo / খড় | `SvgRooms.tsx` (`FamilyHouseRoom`, `BambooPost`, `SvgBambooFence`) |
| Sky, far jungle, mid palms | `SvgNature.tsx` (`SvgSky`, `SvgFarCanopy`, `SvgPalm`, `SvgBanana`) |
| Receding yard | `GrassField` in `DepthKit.tsx` |
| Yard life | `VillageYardLife.tsx` |
| Tulsi | `UjancharTulsiMancha` from `src/cinematic/sets/UjancharHouse.tsx` (canonical). **Not** the tiny `SvgTulsi` pot. |
| Camera / shell | `sampleCam`, `SampleShell`, `GhibliLayer` in `DepthKit.tsx` |
| Stage | `src/ghibli_pipeline/GhibliStage.tsx` |
| Review desk | `02_Shared_Assets/SVG_ImageProp_Library_REVIEW.html` (port 3200) |

Sample 1 is a **cutaway room at character scale**: mud do-chala, bamboo posts, খড়ের ছাদ, Balak in the doorway, Charu on the veranda, tulsi mancha in the yard, hazy jungle behind.

Older files `Sample01_Ujanchar.tsx`, `SvgBuildings.tsx` toy houses, and photo `PRELOAD` in `DepthKit` are leftovers. Do not extend them.

---

## 2. Place canon (never mix)

Read the review desk row before drawing. Later-revelation facts stay later.

| Place | Look | Not |
|---|---|---|
| **Ujanchar family house** (eps 2–8, Sample 1, STO-10) | Humble **mud** walls, round **bamboo** posts with jute, low **mud** plinth, **do-chala খড়** roof, barred windows without glass, timber door. Kept, not ruined. | Lime bungalow, high machine brick plinth, steel / square posts, glass, ski-jump or wing roof |
| **Krishnanagar kachari** | Kept lime-washed estate office, deeper veranda, desk visible through the door | Family mud hut; ruined shed |
| **Lababu's pathshala** | **New tin chouchala**, painted bera, teal frames, **three seating tiers** inside | Broken thatch shed; the age-10 poor tin hut |
| **Vedic house / pond** | Medinimandal ancestral brick + cream; pond and ghat | Ujanchar mud house |
| **Titash bank** | Ujanchar river; village mud/bamboo/thatch on the bank | Padma / generic river; modern ghats |

Two tin roofs exist in the series: the **school** is neat and new; Balak’s **age-10 hut** is poor. Do not show the poor hut in the five library samples.

---

## 3. Logic of a camera-world (layer stack)

Build **back to front**. Every village world uses this stack. Depth numbers are from Sample 1; keep the *order* even if you nudge a value.

| Depth | `extraBlur` | `parallaxDrift` | Contents | Notes |
|---|---|---|---|---|
| sky (SampleShell ~0.10) | — | tiny | `SvgSky` (sun + drifting puffs). Pass `f`. | Add `CumulusBanks` for fuller clouds |
| 0.11 | ~2.8 | 0.06 | Farthest jungle **ridge only** (`SvgFarCanopy ridgeOnly`) | Atmosphere, almost no individual trees |
| 0.18 | ~2.0 | 0.045 | Far canopy, pale, small unique silhouettes | Must still read as distant |
| 0.28 | ~1.15 | 0.03 | Nearer far-jungle (`dense`) | Still hazy |
| ~0.32 | 0 | 0.04 | Distant bird flock | |
| 0.40 | ~0.7 | 0.02 | `VillageDistance`: fields, tree lines, small huts | No flat empty band |
| 0.62 | ~0.4 | 0.008 | Large trees and palms behind and beside the structure | Bases hidden or run below the floor |
| 0.68 | — | — | `GhibliAtmosphericHaze` | |
| **1.0** | 0 | `groundLocked` | Ground, **architecture**, path, fence, pots, props, figures, yard life | Everything standing on the floor |
| 1.32 | ~2.4 | 0.06 | Foreground grass tufts at the corners | Faces stay above y = 820 |

**`groundLocked`:** forces `effDepth = 1`. The house and floor props must be in this layer: when they sat in 0.55 and 0.82
layers they slid against the people's feet and hid pots and mats. Never lock the far jungle or the distance.
`redo/PlaceShell.tsx` already builds this stack.

**`GhibliLayer` wraps an `<svg>`.** Children must be SVG. Do not put HTML DOM puppets in a far layer. Shared Ghibli/SVG puppets that already draw into SVG are fine on the ground layer (as Sample 1 does).

**Camera (`sampleCam`):** a slow truck, push and small look-up, all driven by **one** eased progress value; no roll and no
handheld shake (`SampleShell` sets `stable`). Separate eases per axis and added shake looked "not smooth" to the director.
Pass only `truck`, `lift`, `push`, `lookUp`. Draw from x -700 to 2600 so no edge shows.

Play the 4 s loop in Studio to judge parallax and wind. A still cannot prove motion.

---

## 4. Character scale (rooms you can stand in)

Constants in `SvgRooms.tsx` (do not invent new ones):

```
ROOM_GROUND = 930
ROOM_K      = 0.85     // adult Puppet scale
DOOR_H      = 400
DOOR_W      = 150
```

An adult at `ROOM_K` is about 319 px; standing Balak about 225 px. The doorway must fit both. Interiors are **cutaways** (veranda + room, office, pathshala tiers, ghat steps) so a figure can stand on the same ground line as the architecture.

Place the room with `y={ROOM_GROUND}` (origin = ground). Figures use the same `y`. Contact shadow under the building and under feet.

---

## 5. Architecture technique

### 5.1 Structure
- Village houses: **wood / bamboo / খড়**, never a steel frame, never a modern wing roof.
- Family house: **do-chala** (two slopes meeting at a ridge, eave stays level).
- Wall runs **behind** the whole veranda (a pavilion with no back wall reads as a modern shelter).
- Windows: dark holes, bamboo bars, **no glass**.
- Plinth for the family house: **low mud**, a few worn bricks showing through — not a machine-laid brick grid.

### 5.2 Bamboo (`BambooPost` in `SvgRooms.tsx`)
Every culm must show:
1. Slight taper, round section (not a square column).
2. **Nodes (গাঁট):** irregular spacing, a bulge, a dark ring, a thin highlight.
3. Vertical grain + a light strip (not a flat tan tube).
4. Hollow top (end grain ellipse).
5. **Jute lashing** where the eave beam sits (wrapped strokes, not a dark tape rectangle).

Reuse `BambooPost` / `BambooBar` for fence uprights, window bars, rafters and eave beams. Same language everywhere.

### 5.3 খড়ের ছাদ (thatch)
Not a smooth gold slab. A do-chala of straw:
1. Base fill + a **straw pattern** (`khor`) clipped to the front chala.
2. **Courses:** overlapping lips along the slope (horizontal bundle edges), irregular, not a comb.
3. Unique longer straw strokes on top of the pattern so it does not tile like wallpaper.
4. **Hanging fringe** at the eave (many wisps, clumped, mixed gold/tan/brown).
5. **Ridge cap:** extra খড়, bamboo pole, jute ties, small tufts.
6. Thickness visible at the cutaway end (straw ends, not a flat polygon).
7. Far slope darker and more weathered.

### 5.4 Mud
Mottle + cracks (`MudMottle`). Ochre / brown, not lime plaster on the family house. The kachari may be lime; the family house may not.

---

## 6. Far greenery and sky

### 6.1 Far jungle (`SvgFarCanopy`)
Must do **three** things at once:

1. **Far-away feeling** — paler, smaller, overlapping **mass**, extraBlur, a cool haze wash. Isolated sharp trees of character scale read as nearby. The farthest plane is a ridge (`ridgeOnly`); unique plants poke the skyline on the nearer far planes.
2. **Not a copy** — no regular grid, no one shared palm path. Mixed palm / mango / banana / bush; irregular spacing, height and lean; clusters and sky gaps. Each plant’s `seed` is unique.
3. **Alive** — travelling breeze (`@remotion/noise` `noise2D`). Trunks planted; crowns and fronds move. Amplitude **smaller on the farthest plane** (`amp` ~0.38 pale, ~0.9 dense) so distance still reads. Plants breathe; they do not dance.

Wind helper (keep this idea, do not replace with a metronome `sin` for the whole skyline):

```ts
breeze(f, seed, x) =
  noise2D(`w-${seed}`, f * 0.055, 0.2) +
  noise2D(`g-${seed}`, f * 0.09 + x * 0.0024, 0) * 0.7
```

`@remotion/noise` **must be the same version as `remotion`** (pinned 4.0.544 on this machine). A mismatch breaks the bundle.

### 6.2 Sky (`SvgSky`)
Sun + layered drifting puffs with shade, driven by `f`. Kind: `morning` | `pond` | `afternoon`.

---

## 7. Ground, tulsi, village life

### 7.1 Grass
`GrassField`: receding SVG yard / bank, short blades, mottled wash, irregular lip, tiny grass flowers that bob ~1 px. **Never** `tex_grass_lush_bengal.png` as a rectangle across the lower frame.

### 7.2 Tulsi
Canonical mancha: `UjancharTulsiMancha` at about `s={0.88}` on the courtyard ground (Sample 1 at x=680). The tiny potted `SvgTulsi` is not the household tulsi.

### 7.3 Living yard (`VillageYardLife`)
Every village scene mixes Bengal flowers — joba, jui, shiuli, tagar, aparajita, and marigold — plus a banana sucker, grass tufts, butterflies that land and drift, hopping sparrows, and a second bird pass. Do not repeat only joba and marigold. Pass `keepClear={[lo, hi]}` so plants do not sit on the figures. **Plants only sway 1–2°.** Creatures move. (Episode 6 lesson: no dancing foliage.)

---

## 8. Procedure: generating the next place

Finish one place completely before starting the next. Architecture or subject first. The director gives the verdict on
each place (Keep / Improve / Drop); report them as awaiting review.

1. **Name the place** from the director (or stop). Open the review-desk row. Write the canon in the file header (what it is, what it is not).
2. **One agent per file.** Shared files (`SvgRooms.tsx`, `SvgNature.tsx`, `DepthKit.tsx`, `VillageYardLife.tsx`) have one owner. Do not touch `src/param_bismoy_ep01/`.
3. **Copy Sample 1’s stack** into a new `Sample0N_<Place>.tsx`. New architecture goes in `SvgRooms.tsx` (or a new file you own), using `BambooPost` / thatch language where the place is village timber. The kachari and pathshala are **not** mud do-chalas — follow the canon table.
4. **Scale first:** door ~400 px, a figure in the doorway / on a tier / on the ghat. Render a still. If the figure does not fit, fix scale before dressing.
5. **Materials second:** bamboo nodes, খড় courses, mud or lime as canon. Render. Ask the director before adding more life.
6. **World around it:** `SvgFarCanopy` with a **new seed**, `SvgSky`, `GrassField`, `VillageYardLife` with `keepClear` around figures. Far jungle stays hazy.
7. **Camera:** `sampleCam` with a modest truck/push so parallax reads. Do not `groundLock` mid-ground plants.
8. **Verify** (sections 9 and 13). Report it as awaiting the director's review.
9. **Record** any new decision in `DIRECTOR_DECISIONS.md` or `PIPELINE_DECISIONS.md` plus a CHANGELOG line. Commit only when asked.

Compositions stay `LibrarySample0N`. `SAMPLE_LEN = 96`.

---

## 9. Verification (nothing is done without this)

From `remotion_studio` (PowerShell on this laptop; `bash` hits WSL):

```
$env:NODE_OPTIONS="--max-old-space-size=6144"
node node_modules/@remotion/cli/remotion-cli.js bundle src/index.ts --out-dir=../bundle_qa
node node_modules/@remotion/cli/remotion-cli.js still ../bundle_qa LibrarySample0N ../check_libsamples_vN/f008.png --frame=8 --gl=angle
node node_modules/@remotion/cli/remotion-cli.js still ../bundle_qa LibrarySample0N ../check_libsamples_vN/f070.png --frame=70 --gl=angle
```

Then a short clip (`--frames=0-47 --codec=h264 --concurrency=2 --gl=angle`) for wind and parallax.

**Open the PNGs and look.** Check:

- [ ] Figure fits the door / tier / ghat (wide + a crop).
- [ ] Architecture matches canon (family mud vs kachari lime vs pathshala tin).
- [ ] Bamboo has nodes and jute; খড় has courses and a fringe (not a gold slab).
- [ ] No steel, no glass, no wing roof, no photo-grass hedge.
- [ ] Far jungle is a hazy **mass** with unique poking silhouettes — not a stamp grid, not nearby isolated trees.
- [ ] Clip: far plane lags the house; fronds move; plants do not dance.
- [ ] Tulsi is the mancha, visible in the yard.
- [ ] Yard has flowers, tiny blooms, a butterfly, a bird; `keepClear` around people.
- [ ] Faces and key action above y = 820; no background edge on the tightest camera key.
- [ ] Type-check your files (`NODE_OPTIONS=--max-old-space-size=4096 node node_modules/typescript/bin/tsc --noEmit`). Ignore errors only in `param_bismoy_ep01`.

Studio: `npx remotion studio src/index.ts --port=3100 --no-open` (heap 6144). LAN http://192.168.1.8:3100. Click once before audio.

---

## 10. Failures already paid for (do not repeat)

| Director said | Cause | Fix |
|---|---|---|
| Odd green leaf block at the bottom | Photo grass as a hedge | `GrassField` receding SVG yard |
| Too imagy | Photo cut-outs as the world | SVG rooms and nature |
| Need to place characters in rooms | Toy-scale doors | `DOOR_H=400`, cutaway interiors |
| Buildings look modern / steel / wing roof | Square posts, ski-jump bezier, lime on a poor house | Mud, round bamboo, do-chala খড় |
| Where is tulsi? | Tiny pot against a wall | `UjancharTulsiMancha` in the yard |
| No parallax | `groundLocked` on 0.82 | Unlock; truck/push the camera |
| Far plants same copy, no animation | Grid + one palm path + motion hidden by blur | Unique seeds; `breeze`; quieter on the farthest plane |
| Loses the far-away feeling | Sharp, large, isolated trees | Hazy overlapping ridge; small pale silhouettes |
| Improve bamboo and খড়ের ছাদ | Flat tubes and a gold slab | Nodes, grain, jute; straw courses and fringe |

---

## 11. Protected fixes (Sample 1 — keep these)

When editing `Sample01_UjancharHouse.tsx`, `SvgRooms.tsx`, `SvgNature.tsx`, `VillageYardLife.tsx` or `DepthKit.tsx`:

- Family house stays humble mud / bamboo / do-chala (STO-10).
- `ROOM_*` constants and door 400 px.
- Far jungle: three planes (ridge / pale / dense), haze, unique seeds, `breeze`.
- Tulsi mancha at courtyard scale, not `SvgTulsi`.
- `VillageYardLife` + `keepClear` around Balak and Charu.
- House, floor props, fence, path and figures stay in the `groundLocked` layer.
- The smooth single-ease camera with no roll or shake.
- Balak on the door sill, Charu on the veranda floor, both clear of posts.
- `@remotion/noise` version = `remotion` version.
- Do not restyle Balak (BAL-26). No jewellery, no tilak.

---

## 12. Rule IDs

STO-10, STO-25 / GHB-PLATE-02, LIB-REVIEW-01, **LIB-ASSET-01** (this file), CAM-08/11, MOT-20 (plants breathe), BAL-01..14.
Full text: `01_Series_Bible/DIRECTOR_DECISIONS.md`, `docs/PIPELINE_DECISIONS.md`.

---

## 13. The working method (follow it exactly; added 2026-11-30)

The quality comes from the loop, not from the first draft. Expect 3 to 5 rounds for a place.

### 13.1 Before writing code
1. Open and **look at** the two quality bars: `LibrarySample01` (Sample 1, approved base, with the 2026-11-30 look added) and
   `LibrarySample12` (playing field). Render them yourself (13.6); do not work from memory or from the text alone.
2. Render the place you are about to fix and **write down every fault you see** before touching code. Ask of the picture:
   - Is it a real place with depth, or a flat front-on panel with a lawn under it?
   - Does anything float, slide, overlap wrongly, or end in a hard straight edge?
   - Is there a flat empty band? A repeated stamp? A ruled row of identical plants? Perfect symmetry?
   - Can a child name every object? A "blob", "triangle" or "white rectangle" is a fault.
   - Does the subject of the place (pond, lemon trees, lane) fill the frame, or is a wall the subject?
   - Are the people the right size for the doors, planted, and clear of each other and of posts?
3. Read the place canon (section 2), its note in `SAMPLES` (`DepthKit.tsx`), and the header comments of its old files.

### 13.2 Build order (render and look after each step)
1. **Composition:** big shapes only: ground, the main structure or subject, where the people stand, sky gap. Break the
   symmetry: one heavy side, one light side, something rising behind the main structure.
2. **Ground:** one continuous surface. Paths and banks in perspective (narrow far, wide near), soft edges, pebbles, and short
   grass breaking the edge. Walls meet the ground through `YardEdge`, never on a bare ruled line.
3. **Materials:** thickness, a shaded side, eave shadow, wear, irregular courses. Sun from the right.
4. **World around it:** trees and houses behind and beside, overlapping each other and the structure.
5. **Life:** props that belong to the place, flowers in clusters at two or three depths, one bird or butterfly.
6. **Camera check:** frames 0, 48 and 95.

### 13.3 Drawing recipes that worked
- **Trees:** never circles, pinwheels or lollipops. Trunk with a flared base and limbs, then many crown clusters, each drawn
  leaf by leaf in 3 greens (dark inside, light on the sun side). Reuse `FieldMangoTree`.
- **Bananas:** a thick layered stem, then broad paddle leaves with a midrib and torn edges (`FieldBanana`).
- **Palms:** a ringed, curving trunk and fronds made of separate leaflets (`CoconutPalm` in `Sample01Dressing.tsx`).
- **Distance:** `VillageDistance` (fields, tree lines, small huts). Far things are paler, smaller and softer.
- **Clouds:** overlapping circles with a lit top and a soft cool base (`CumulusBanks`).
- **Footpath:** `DoorPath`: soft grass-coloured outer stroke, earth body, lighter worn centre, pebbles, grass at the edges.
- **Irregularity:** use `hash(seed + i)` and `noise2D`. Never `Math.random()` (every frame would differ).
- **IDs:** gradients, patterns and clips need `useId()`-based ids.

### 13.4 Layout numbers
- World coordinates: ground line `ROOM_GROUND` = 930, `ROOM_K` = 0.85, door height 400.
- The camera sees about x -170..1960 at frame 0 and 150..1850 at frame 95. Draw from x -700 to 2600.
- Faces and key action above y = 820. Front flowers sit near y 1060..1090; most leave the frame as the camera pushes in.
- **Whatever touches the floor the people stand on goes in the `groundLocked` layer**: house, plinth, pots, mat, fence,
  haystack, path. In a parallax layer it slides against the feet.
- Parallax (`mid`) objects need their bases hidden behind nearer things, or they will open a gap.
- A figure on a raised floor uses `ROOM_GROUND - THRESHOLD_H` (door sill) or `ROOM_GROUND - VERANDA_STAND_H` (veranda).
- Keep the sample's existing `index={...}` on `SampleShell`. It is the position in `SAMPLES`, **not** the file number
  (file 12 is `index={6}`, label "7 of 18"). Do not "correct" it.

### 13.5 Shared kit
| Piece | File (under `library_samples/`) |
|---|---|
| `PlaceShell` (whole layer stack; start a redo from this) | `redo/PlaceShell.tsx` |
| `VillageDistance` | `VillageDistance.tsx` |
| `CoconutPalm`, `CumulusBanks`, `DoorPath` | `Sample01Dressing.tsx` |
| `FieldMangoTree`, `FieldBanana`, `FieldLeafMass` | `batch2/FieldTree.tsx`, `FieldBanana.tsx`, `FieldLeafMass.tsx` |
| `FlowerPatch` / `FarHut`, `HayStack` | `batch2/FieldLife.tsx` / `batch2/FieldWorldMid.tsx` |
| `YardEdge` / `SvgBambooClump` | `YardEdge.tsx` / `SvgMidGround.tsx` |
| `VillageYardLife depthMix` (staggers the plants) | `VillageYardLife.tsx` |
| `GrassField path={false}` (when you draw your own path) | `DepthKit.tsx` |

`SvgPalm`, `SvgBanana` and `SvgCanopyTree` now draw the detailed designs. Shared files change **every** place: if you
must edit one, add an optional prop, then re-render all places (`lib_all.sh`) and look.

### 13.6 Render and look (from the production worktree root, Git Bash)
```bash
# one place, its own entry (other half-written files cannot break it); renders are locked one at a time
bash lib_one.sh 07 r1 48            # -> check_lib/redo/s07_r1_f48.png
# many places at 40% scale with a numbered contact sheet
bash lib_all.sh r2 02 03 05 06 07   # -> check_lib/r2/sheet.png
```
`lib_one.sh` needs `remotion_studio/src/library_samples/redo/entry_<NN>.tsx` registering composition `Place<NN>`
(96 frames, 24 fps, 1920x1080; the sample gets `localF={useCurrentFrame()}`; call `ensureBanglaFont()`).
Copy another `entry_<NN>.tsx` in that folder.

Both scripts use Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe` and `--gl=angle`.
Preview: `npx remotion studio src/library_samples/entry.tsx` (the full `Root.tsx` does not bundle on a machine without the
unpushed `episode06_rewrite/`, `episode07_rewrite/` and `rig_lab/` folders; do not edit `Root.tsx` to hide that).

**You must open every PNG you render and judge it.** A command that succeeds proves nothing about the picture. If you cannot
view images, stop and say so; do not report visual work as done.

### 13.7 The critique loop
After each render: put the still beside Sample 1 and Sample 12, list the three worst faults, fix them, render again.
Crop and enlarge doors, hands, feet and animals (`ffmpeg -i in.png -vf "crop=600:500:700:450,scale=1200:1000" crop.png`).
Stop only when you cannot find a fault that a child or the director would see at a glance.

### 13.8 Safety
- Before changing files, copy `library_samples/` to `_backups_<what>_<date>/`. Keep
  `_backups_sample01_approved_2026-11-30/` (the director's approved Sample 1) untouched.
- Check for edits by others first (`git status`, file times). Never revert work you did not make.
- Never touch `src/param_bismoy_ep01/`. Never delete the old `batch*/` files; stop importing them.
- No commit or push unless the director asks. Never redesign Balak or other people.
- No stock art or photo from a reference is traced, copied or embedded. References give the **look** only.

### 13.9 Finish and report
1. Render and look at frames 0, 48 and 95. Render the clip:
   `npx remotion render <bundle> <CompId> ../check_lib/<name>.mp4 --codec=h264 --crf=18 --concurrency=2 --gl=angle`
2. Type-check (section 9). Errors in your files must be zero.
3. Add a dated note to `PENDING_WORK.md`.
4. Report: what changed, the still and clip paths, **what still looks weak**, anything you added that the story does not ask
   for, and what you did not check (for example "stills checked; clip not watched in motion"). Never call a place approved:
   only the director approves.

---

## 14. Remaining places (state on 2026-11-30)

### 14.0 The director's notes of 2026-11-30 (read before any place; full text: CHANGELOG and STO-25)
- **Everything is SVG, no image props** for plants and trees. Where older lines here allow image props, this wins for them.
- **Plates:** village trees, ponds, roads, houses **and sky** follow the cartoon village plates the director supplied (look only).
- **Sky:** clear blue, a few white cumulus clouds, a pale horizon. Never a gold or green wash.
- **Ground:** a Bengal village has no long wide brown land. The gap between near grass and far trees is **green**; only a
  small worn-earth patch under the feet (a real road or path is fine). Check Sample 12's beaten-earth patch against this.
- **Flowers:** mix joba, jui, shiuli, tagar, aparajita and marigold. Never the same two kinds in every yard.
- **Vedic pond (04):** steps go **down into** the water; kochuripana, a pankouri, a rajhans; reflective water, ripples only here and there.
- **Banana grove (11):** a wall of tall plants, each with a hanging bunch and a purple flower; a dirt path in front; one shade
  tree at the side. The plants follow the library banana props (watercolour কলাবাগান clumps), drawn in SVG.
- **Ujanchar lane (17):** an আঁকাবাঁকা গলি seen from a little above; it goes away and meets in the distance and looks like a real
  road; detailed খড় and bamboo houses with some tin, small and a little bigger; dogs, cows and other animals on the road.
  (The left-to-right lane of Episode 6 is **not** this layout.)

**Director, 2026-11-30:** "proceed with all works to finish the list that are started to build not yet finalized."

- **Sample 1:** the director approved the earlier version. The new look (palms, mango, clouds, path, haystack) awaits review.
- **Sample 12:** rebuilt, awaiting review.
- **Taken: 04, 08, 11, 16, 17.** Claude agents were redoing these when this was written. **Do not edit them** until
  `PENDING_WORK.md` or the director says they are finished or released. Their brief is `AGENT_BRIEF_lib_redo.md`.
- **Open for the next agent:** the eleven below. All already have the new `VillageDistance` and staggered yard plants.
  The faults were seen on 40% scale stills (`check_lib/r1/`, `check_lib/r1b/`); check each again at full size.
  Files are `Sample<NN>_*.tsx`; their parts are in `batch1/`, `batch2/`, `batch3/` or `Svg*.tsx`.

Do them in this order, one at a time, finishing the whole loop for one before starting the next.

| Order | NN | Place | Faults seen | What it needs (keep section 2 canon) |
|---|---|---|---|---|
| 1 | 05 | Titash bank | Water is a flat wall of stripes; hut pasted beside it; tiny boat | A river in perspective with a far bank, an earth bank with thickness and wet edge, a ghat or landing, a country boat in scale, reeds, reflections; water behind the boy only |
| 2 | 07 | Shrine | A flat wall fills the frame edge to edge | A verandah with depth: pillars casting shade, floor in perspective, the shrine room set back with lamp light, a side of the courtyard open to trees |
| 3 | 13 | Dheki shed | Back panel looks like a hanging mat; the dheki reads as loose sticks; people do not relate to it | A readable dheki (beam, pivot posts, pestle over a mortar set in the floor), Charu's foot or hand placed on it, a shed with real posts and floor, the mango over it |
| 4 | 18 | Haat | Three evenly spaced matching stalls; canal is a flat stripe | Stalls at different depths, angles and heights, overlapping; full baskets, sacks, pots; worn market earth; the river or canal in perspective |
| 5 | 06 | Vedic house | Stage-flat facade; a dark panel with a triangle at right reads as a play button; empty lawn | Match the series house (`BaidikBariDay`, `src/cinematic/sets/S01_DaySets.tsx`): arch depth, shadow, weathering, a courtyard with a path, trees behind and beside |
| 6 | 09 | Kitchen | Brick block with a dark hole at left; a dark translucent blob over the stove | Remove unreadable shapes; soft rising smoke wisps; soot on the wall; firewood, pots, grinding stone; trees beside the wing |
| 7 | 15 | Birth room | Reads as a yard hut; the bed looks unsupported | A quiet room seen close: bed with legs and shadows on the floor, lamp light with a warm pool, kolshi; keep only a little of the outside |
| 8 | 02 | Kachari | People and chair overlap; flat front | Separate the figures, give the verandah and office real depth, keep the lime-washed estate office canon |
| 9 | 03 | Pathshala | Symmetrical flat front | Keep the **new tin chouchala** and three tiers; add depth to the opening, a side face to the building, trees, a worn path, school things |
| 10 | 10 | Binoy's house | Polish only | Overlap trees with the house, a footpath, household props; check figure spacing |
| 11 | 14 | Friend's house | Polish only; plain yard | As for 10, but keep it narrower than the family house and clearly different from 1 and 10 |

No two houses may look like copies: change the width, roof line, tree placement and props.
When all are done, render `bash lib_all.sh final 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18`
(two sheets of nine are easier to read) and compare all places side by side for consistency.
