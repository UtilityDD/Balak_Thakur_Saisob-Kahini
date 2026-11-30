# Agent brief: five library depth samples (STO-25 / GHB-PLATE-02)

**SUPERSEDED for generation technique.** Read `AGENT_LIBRARY_ASSET_STANDARD.md` (LIB-ASSET-01) first.
This brief is historical (photo props, “no people”, high brick plinth). Sample 1 is now an SVG room at character scale. Do not generate Samples 2–5 until the director asks.

You are one of 10 agents. Each owns ONE file. Read this whole brief first.

## Where
Production worktree: `C:\Dipankar\Balak_Thakur_Production` (branch `feat/ep01-polish-and-rules`).
Code lives in `remotion_studio/src/library_samples/`.
Do **not** edit `src/param_bismoy_ep01/`. Do **not** commit. Do **not** edit `Root.tsx` or `DepthKit.tsx` (main session owns them).

## What this is
Director asked for **5 sample camera-worlds** for review, with **detailed visual depth**. New rule: **no complete painted background as the camera world**. Camera worlds are:

1. **SVG architecture and nature** (buildings, plinths, roofs, fences, reeds) — zoom stays sharp.
2. **IMAGE PROPS** (alpha cut-outs: trees, banana, tulsi, ghat, mango, palm).
3. **IMAGE TEXTURES** (sky wash, lush grass, river/pond water, paper grain).

Quality bar = Ghibli Episode 4 stills: multiplane, aerial perspective, haze, foreground bokeh, paper grain, thick Bengal green (not dry orange dirt). Houses of early-1900s East Bengal are **beautiful and kept**, not ruined poverty-porn.

## Shared kit (import, do not rewrite)
`src/library_samples/DepthKit.tsx` already exports:

- `F` file paths, `A` cutout anchors, `PRELOAD`, `SAMPLES`, `SAMPLE_LEN` (96)
- `sampleCam(localF, home)` — slow push ~1.0 → 1.34 over 78f, zoom-proportional DOF
- `Prop`, `Tex`, `SkyWash`, `FarJungle`, `GrassField`, `WaterBand`, `BambooFence`
- SVG buildings: `FamilyThatchHouse`, `LimeKachari`, `TinPathshala`, `VedicWing`, `BrickPlinth`, `ThatchRoof`
- `SampleShell` — GhibliStage + sky 0.10 + your children + FG bokeh 1.22 + grade + label. Pass `lifeF={f}`.
- Re-exports: `GhibliLayer`, `GhibliAtmosphericHaze`, `GhibliBirdFlock`, `GhibliGroundCover`, `GhibliWaterLight`

Image props on disk (already keyed):
- `public/images/library_samples/prop_mango_tree.png`, `prop_coconut_palm.png`
- `tex_grass_lush_bengal.png`, `tex_water_titash.png`
- Existing Ghibli cutouts under `public/images/ghibli_ep03|04|05/` (banana, jamun, mandar, tulsi, ghat, far trees, skies)

Also import extras from `DepthKitAdditions.tsx` if you need pots/reeds/hyacinth/lilies (that file is being filled by another agent — keep the import names listed below; if a symbol is missing, inline a small SVG and report).

## Depth grammar (every sample)
Use **at least these planes** (GhibliLayer depths):

| depth | content |
|------|---------|
| 0.10 | sky texture (SampleShell already) |
| 0.22 | far jungle / distant canopy (`FarJungle`), extraBlur ~1.2 |
| 0.40 | distant palms / village hint (image props, smaller, slightly desaturated) |
| 0.55 | main SVG architecture |
| 0.68 | `GhibliAtmosphericHaze` + optional sun shafts |
| 0.82 | mid trees / tulsi / banana (`groundLocked`) |
| 1.00 | grass or water texture + ground cover + fence + near props (`groundLocked`) |
| 1.15 | extra near grass tufts overlapping the bottom (keep faces above y=820; no people required) |
| 1.22 | FG bokeh (SampleShell already) |

Camera must **not show a background edge**. Overscan textures (x -800..2800). Ground contact: tree bases sit on the grass/bank, with a soft contact ellipse. Life (leaf sway via `Prop` `f`, birds, water light, grass) runs on `f`.

**No people in these samples** (the director is judging place + depth). No tilak/jewellery on anyone if you sneak a figure. No complete painted house plate (`courtyard_back_*`, `kachari_front_*`, `ujanchar_veranda_back`, `village_field_edge`, `glimpse_ep07_pathshala`) as the world.

## Canon (locked)
- **Pathshala** = NEW neat tin bungalow **chouchala**, painted bera, teal frames, three seating tiers visible through the door. Not a broken thatch shed.
- **Two tin roofs**: school is neat/new; Balak's later age-10 hut is poor (do **not** show that hut in these 5).
- **Kachari** = kept lime-washed estate office, tiled roof, square pillars. Not a ruined shed.
- **Family house** eps 2–8 = humble **kept thatch** on a **high brick plinth**. Smooth plaster. Thick green yard.
- **Vedic house** = Medinimandal ancestral orange-brick + cream mouldings. Pond + ghat. Not Ujanchar.
- **Rivers**: Titash at Ujanchar; Padma at Medinimandal. Do not paint one generic river.
- Bengal default ground = **lush grass**, not dry dirt.

## File ownership
| Agent | File | Export |
|------|------|--------|
| 1 | `Sample01_Ujanchar.tsx` | `Sample01World`, `SAMPLE01_HOME` |
| 2 | `Sample02_Kachari.tsx` | `Sample02World`, `SAMPLE02_HOME` |
| 3 | `Sample03_Pathshala.tsx` | `Sample03World`, `SAMPLE03_HOME` |
| 4 | `Sample04_VedicPond.tsx` | `Sample04World`, `SAMPLE04_HOME` |
| 5 | `Sample05_Titash.tsx` | `Sample05World`, `SAMPLE05_HOME` |
| 6 | `DepthKitAdditions.tsx` | `ClayPots`, `KashReeds`, `WaterHyacinth`, `LilyCluster`, `WildflowerPatch`, `ClayKolshi` |
| 7 | `LibrarySamples.tsx` | `LibrarySamples`, `LibrarySample01`…`05`, re-export totals |
| 8 | `SampleSheet.tsx` | `LibrarySampleSheet` |
| 9 | `SampleLifeKit.tsx` | `SampleBirds`, `SampleSunShafts`, `SampleMotes` |
| 10 | `SampleGroundFx.tsx` | `SoftContact`, `BankLip`, `DappleFloor` |

World signature (keep exactly):
```tsx
export const SAMPLE0N_HOME = { x: number, y: number, zoom: number };
export const Sample0NWorld: React.FC<{ f: number }> = ({ f }) => { ... };
```
Each world: `const cam = sampleCam(f, SAMPLE0N_HOME); return <SampleShell index={N-1} cam={cam} lifeF={f} sky={...} bg={...}>{layers}</SampleShell>;`

## Renders
Do **not** full-render. You may take **one** still of your own composition if it is already registered; otherwise skip stills — main session will bundle `LibrarySamples` after all files compile. If you still: `--gl=angle`, own folder `../check_libsample_N/`, concurrency 2. Type-check once when done:
`NODE_OPTIONS=--max-old-space-size=4096 node node_modules/typescript/bin/tsc --noEmit`
Ignore errors in `src/param_bismoy_ep01` and in **other agents' files**. Keep your file compiling between saves.

## Finish report
What you drew (planes), camera home, files used, anything missing. No commit.
