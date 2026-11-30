# Library asset standard (LIB-ASSET-01)

How to generate SVG camera-worlds and shared place assets for “Stories of Balak Thakur”.
Locked 2026-11-30 from Sample 1 (Ujanchar family house). The director makes every creative decision.

**Do not generate Samples 2–5 or new library art until the director names the next place.**
This file is the brief. Sample 1 is the gold picture.

Read order: this file → `CLAUDE.md` → `01_Series_Bible/DIRECTOR_DECISIONS.md` (STO-10, STO-25) → `docs/PIPELINE_DECISIONS.md` (GHB-PLATE-02) → gold source listed below. Where this file and an old agent brief disagree, **this file wins**.

Canonical copy: `C:\Dipankar\Balak_Thakur_AI_Studio\docs\LIBRARY_ASSET_STANDARD.md`.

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
| sky (SampleShell ~0.10) | — | tiny | `SvgSky` (sun + drifting puffs). Pass `f`. | Not five flat ellipses |
| 0.11 | ~2.8 | 0.06 | Farthest jungle **ridge only** (`SvgFarCanopy ridgeOnly`) | Atmosphere, almost no individual trees |
| 0.18 | ~2.0 | 0.045 | Far canopy, pale, small unique silhouettes | Must still read as distant |
| 0.28 | ~1.15 | 0.03 | Nearer far-jungle (`dense`) | Wind readable here; still hazy |
| ~0.32 | 0 | 0.04 | Distant bird flock | |
| 0.40 | ~0.7 | 0.02 | Mid palms / banana **beside** the house, not covering the room | |
| **0.55** | 0 | 0.008 | **SVG room / architecture** | Character scale; this is the set |
| 0.68 | — | — | `GhibliAtmosphericHaze` | |
| 0.82 | 0 | **0.012** | Fence, pots, a near palm, mat | **Not** `groundLocked` (or it dies vs the figures) |
| **1.0** | 0 | `groundLocked` | Grass, tulsi, figures, `VillageYardLife` | Feet on `ROOM_GROUND` |
| 1.32 | ~2.4 | 0.06 | Foreground grass tufts at the corners | Faces stay above y = 820 |

**`groundLocked`:** forces `effDepth = 1` so that layer does **not** parallax with zoom. Use it only for the floor the characters stand on. Never lock the 0.82 yard dressing or the far jungle.

**`GhibliLayer` wraps an `<svg>`.** Children must be SVG. Do not put HTML DOM puppets in a far layer. Shared Ghibli/SVG puppets that already draw into SVG are fine on the ground layer (as Sample 1 does).

**Camera (`sampleCam`):** slow truck + push + a little look-up + a little roll (`cam.rot`). Every move has a story reason. Overscan drawing (x about −500…2200) so a zoom never shows a background edge. DOF from `zoomProportionalDof(zoom)`.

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
Every village scene: jaba, marigold, banana sucker, grass tufts, butterflies that land and drift, hopping sparrows, a second bird pass. Pass `keepClear={[lo, hi]}` so plants do not sit on the figures. **Plants only sway 1–2°.** Creatures move. (Episode 6 lesson: no dancing foliage.)

---

## 8. Procedure: generating the next place

One place at a time. Architecture first. The director signs Keep / Improve / Drop before you move on.

1. **Name the place** from the director (or stop). Open the review-desk row. Write the canon in the file header (what it is, what it is not).
2. **One agent per file.** Shared files (`SvgRooms.tsx`, `SvgNature.tsx`, `DepthKit.tsx`, `VillageYardLife.tsx`) have one owner. Do not touch `src/param_bismoy_ep01/`.
3. **Copy Sample 1’s stack** into a new `Sample0N_<Place>.tsx`. New architecture goes in `SvgRooms.tsx` (or a new file you own), using `BambooPost` / thatch language where the place is village timber. The kachari and pathshala are **not** mud do-chalas — follow the canon table.
4. **Scale first:** door ~400 px, a figure in the doorway / on a tier / on the ghat. Render a still. If the figure does not fit, fix scale before dressing.
5. **Materials second:** bamboo nodes, খড় courses, mud or lime as canon. Render. Ask the director before adding more life.
6. **World around it:** `SvgFarCanopy` with a **new seed**, `SvgSky`, `GrassField`, `VillageYardLife` with `keepClear` around figures. Far jungle stays hazy.
7. **Camera:** `sampleCam` with a modest truck/push so parallax reads. Do not `groundLock` mid-ground plants.
8. **Verify** (section 9). Show the director. Do not start the next place.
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
- 0.82 not `groundLocked`.
- `@remotion/noise` version = `remotion` version.
- Do not restyle Balak (BAL-26). No jewellery, no tilak.

---

## 12. Rule IDs

STO-10, STO-25 / GHB-PLATE-02, LIB-REVIEW-01, **LIB-ASSET-01** (this file), CAM-08/11, MOT-20 (plants breathe), BAL-01..14.
Full text: `01_Series_Bible/DIRECTOR_DECISIONS.md`, `docs/PIPELINE_DECISIONS.md`.
