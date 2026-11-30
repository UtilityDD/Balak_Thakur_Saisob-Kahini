# Grove props — banana plants only

You are one of two agents. You own ONE file. Do not edit any other file.
Working copy: `E:\Codes\Balak_Thakur_Production`.
Do not render. Do not commit. Do not touch `remotion_studio/src/param_bismoy_ep01`.
Keep the file compiling. Save only in a compiling state.

The director (2026-11-30): the কলা গাছ in the banana grove are bad. Mimic the কলাবাগান image props. Do not draw a new banana.

## The props
- Mass of a grove (many stems, broad leaves): `F.banana` / `A.banana` in `remotion_studio/src/library_samples/DepthKit.tsx`.
  File `images/ghibli_ep04/banana_clump_pond_sketch.png`. Anchor width 1488, height 1150, anchorX 0.474, anchorY 0.9835.
- One tall plant with a bunch and a purple flower, plus suckers: `images/ghibli_ep05/banana_clump_sketch.png`.
  Anchor is `GHIBLI_ANCHORS.banana_clump_sketch` in `remotion_studio/src/ghibli_pipeline/episode05/plateAnchors.ts`
  (width 1021, height 1240, anchorX 0.4788, anchorY 0.9831).

Place them with `Prop` from `../DepthKit`:

```tsx
<Prop file={F.banana} a={A.banana} x={x} y={y} h={h} f={f} seed={seed} flip={flip} />
```

`Prop` already sways about 1° from the root and draws a contact shadow. Do not add a second rotation.
`h` is the picture height. The ep04 clump is wide: width ≈ h * 1488/1150. The ep05 plant is narrower: width ≈ h * 1021/1240.
Feet sit on `y` (the anchor is at the base).

Use the ep04 clump for the mass of the bagan. Use the ep05 plant for two or three nearer plants so a bunch and a flower show. Vary `h` and `flip`. Do not stamp the same size in a row.

## Protected
- `BANANA_GROVE_STAND` stays `{ x: 1176, y: 0 }`. The path, banks and prints stay. Balak stands on that path.
- No crown, stem or leaf enters local/world x about 960–1320 on the near ground (the boy). The clear body in the arch is local x 1068–1284, y −240 to 24.
- No house, no pond, no new people, no new animal.
- Far jungle (`GroveWorldFar.tsx`) is not yours.
