# Titash bank, place 05 — ten agents, one file each

Working copy: `E:\Codes\Balak_Thakur_Production` only. Do not commit or push. Do not render. Do not run `lib_one.sh`, a bundle, or Remotion Studio. The parent renders after you finish.

You own exactly one file, named in your prompt. Create it if it is not there. Do not edit any other file. In particular do not edit:

- `remotion_studio/src/library_samples/redo/titash05/geometry.ts` (import it)
- `remotion_studio/src/library_samples/redo/Place05Titash.tsx` (the parent wires this)
- `redo/PlaceShell.tsx`, `DepthKit.tsx`, `SvgNature.tsx`, `SampleNature.tsx`, `Sample01*`, `Sample12*`
- places 04, 08, 11, 16, 17 and anything under `param_bismoy_ep01`

## What is wrong now

The still `check_lib/redo/s05_r6_f48.png` shows four faults. Fix only the one your file owns:

1. The water is a smooth sheet. Ripples are almost invisible. The far palms and the far hut do not reflect.
2. The opposite shore is a flat green field. It needs an uneven bank with a mud face, and the palms and the far hut must stand on that face.
3. The steps look like four boards lying on the path. They must be packed earth, held by side cheeks, and the upper treads must enter the water.
4. The wet earth is a long brown strip across the frame. Grass comes to the water except for two short mud aprons: one under the steps, one under the boat.

## Shared geometry

Import from `./geometry` (same folder). Use these numbers. Do not invent a second river edge.

- `shoreY(x)` is the far waterline. Earth face sits just above it. Water starts on it.
- `nearLip(u)` is the near waterline, u from 0 to 1. Grass is below it (larger y).
- `waterPoint(t, u)` is a point on the river. t = 0 near, t = 1 far.
- `TITASH` holds the landing, boat, boy, hut, mango, palms.

Paint order, owned by the parent, so you do not draw other layers:

1. Far shore (land only, no water)
2. Water sheet
3. Reflections
4. Ripples
5. Near ground (grass, thin wet line, two mud aprons)
6. Hut, trees, flowers, boy
7. Landing
8. Reeds
9. Boat

## Rules that stay

- SVG only. No image props, no `Math.random`. Use `hash` from `../../cinematic/core/anim` and `noise2D` from `@remotion/noise`. Gradient ids via `React.useId()`.
- The boy stands on the grass. Water stays behind him. Not the Padma. Not a concrete ghat. Not a wooden staircase.
- Sky, Sample 1 and Sample 12 are not yours.
- Save a compiling file. A broken export breaks the parent's render.
- No commit.

## Report

When done, reply with the export name, what you drew, and any number you were unsure of. Do not say the place is approved.
