# Episode place/asset usage notes (Ep 1–7)

Census of places and set assets **actually on screen** in SVG cinematic and/or Ghibli rewrites. No art brief beyond what must be rebuilt as **SVG + image-prop** (not a full painted background). Source: scene headers, set imports, blueprints Ep04–07, DIRECTOR_DECISIONS shared sets (STO-02/03/10/18–21).

TSV: `_asset_census/episode_usage.tsv`

---

## Shared sets (bible)

| place_id | Decision | Canonical code |
|---|---|---|
| `baidik_bari_exterior` | STO-02 | `BaidikBariDay` in `cinematic/sets/S01_DaySets.tsx` |
| `vedic_inner_courtyard` | STO-03 | `CourtyardBack` / `CourtyardFloor` in `Interiors.tsx`; Ep4 also `VedicCourtyardDay` |
| `ujanchar_house_courtyard` | STO-10/11 | `UjancharHouse.tsx` (morning/dawn light API) |

Do not redraw these as full BGs for continuity; dress with props/cutouts.

---

## Per episode — rebuild as SVG + image-prop (not full BG)

### Episode 1 (SVG only — `cinematic/scenes`)
**Places used:** Padma night, Baidik Bari exterior + village fields, Vedic courtyard, Kali mandap, sutika room, thakurma room, lane.

**Rebuild as prop (not full BG):**
- Kali mandap dressings, dhak, offerings, petals (already SVG props; keep modular).
- Rain/lightning overlays stay FX, not plates.
- No Ghibli plates for Ep1 yet; if a Ghibli pass comes later, reuse Ep3/4 courtyard plates for the Vedic house, not new full Medinimandal panoramas.

### Episode 2 (SVG — `episode02`)
**Places used:** Baidik Bari (Shashthi rain/farewell), journey riverside, Ujanchar aerial, night kitchen (fox), Ujanchar house go-saap courtyard, rice-pot courtyard.

**Rebuild as prop:**
- Shashthi altar / ghot / covered sweets (inline in `Scene01dRain` / hands-miracle) → extractable SVG props if Ghibli.
- Journey: cart, bullock bell, boats as props over a simple path plate if rewritten.
- Night kitchen hearth + pot: already SVG; do **not** replace whole kitchen with a full BG until Ep7 kitchen plate exists (see Ep7).
- Go-saap: lemon tree, bamboo fence, go-saap animal — props on shared `UjancharHouse`.

### Episode 3 (SVG + Ghibli `ghibli_pipeline/episode03`)
**Places used:** Vedic inner courtyard only (STO-18). Dawn garden = same courtyard with dawn sky + flower trees. Tulsi mancha central.

**Rebuild as prop:**
- Tulsi mancha, jaba / jhumko / shiuli trees, dala baskets, sajis, pidi — already cutouts in `ghibli_ep03/`.
- Keep courtyard_back/floor as shared plates; do not paint a separate “garden” BG.

### Episode 4 (SVG + Ghibli `episode04`)
**Places used:** Vedic courtyard (clay Shiva), Vedic pond (Gobinda), Thakur Ghar shrine (coconut / priest).

**Rebuild as prop (already mostly done in Ghibli):**
- Clay Shiva / doll / brass Gobinda / coconut / dhup-dani / stone bowl — ink SVG props (`Ep04GhibliProps`).
- Pond: mandar tree, ghat steps, banana clump cutouts — keep as props over water plate.
- Shrine: deity khat + arch frame cutouts over interior plate.
- **No missing place plates** for Ep4 delivered cut; props are the interactive layer.

### Episode 5 SVG (`episode05`) + rewrite (`episode05_rewrite`)
**Places used:** Krishnanagar kachari compound, Binoy corner room, banana grove, family veranda, village lane, field-end debdaru, riverbank jamun, kachari veranda office (gossip).

**Must rebuild as SVG + image-prop (not full BG):**
1. **`riverbank_jamun`** — `riverbank_jam_back.png` / `riverbank_floor_sketch.png` still **MISSING**. On screen: `Ep05RiverLife` re-grades the **Padma** plate + `tree_jamun_sketch` cutout + living water/birds. Need: riverbank panorama + floor plates; keep jamun/geese/cormorant as props/SVG life.
2. **`kachari_veranda_office`** — `kachari_veranda_inside_sketch.png` **MISSING**. On screen: oversized `kachari_front_sketch` as floor + `prop_clerk_desk` + SVG ledger/inkpot. Need: interior veranda plate; desk/ledgers/fan stay props.
3. Tortoise, cow, cucumber trellis, bamboo pole, pebbles, tipped jhanka — props/animals (already SVG or cutouts).
4. Debdaru / jamun trees — cutouts exist (`tree_debdaru_sketch`, `tree_jamun_sketch`); do not bake into a new full field/river BG if the field plate already works.
5. Family veranda uses Ep6 `ujanchar_veranda_back` (kept-house). CU soft plates in `ghibli_ep05r/cu/` are acting aids, not places.

### Episode 6 SVG (`episode06`) + rewrite (`episode06_rewrite`)
**Places used:** Ujanchar house, lane, playing field / friend’s house, dheki-ghar (wrong), mango-tree confrontation, pathshala outro glimpse.

**Must rebuild as SVG + image-prop:**
1. **`dheki_ghar_mango` — WRONG_PLACE.** On screen: family `ujanchar_veranda_back` + mango cutout + **SVG thatch shed / dheki beam / mortar**. Blueprint plate `dheki_ghar_mango_courtyard.png` does not exist. Rebuild: one courtyard plate of the dheki shed under a mango; keep **WoodenDhekiBeam, mortar, tray, green mangoes** as SVG props (already sketched in Scene04).
2. Mango-tree playground (Scene 06 fitting lesson): field plate + `tree_mango_sketch` cutout — acceptable; optional dedicated mango-gachtala prop cluster only.
3. Treasurer heaps / note / marble lozenges / khadam / slates — SVG props (`Ep06Props` / Ghibli props).
4. Ep6 SVG outro uses correct **tin** `LababuPathshala.tsx`; Ghibli outro/Ep7 reuse thatch `glimpse_ep07_pathshala.png` — see Ep7.

### Episode 7 rewrite STARTED (`episode07_rewrite`)
**Places used:** Pathshala (stand-in), charity lane/field vignettes, kitchen hearth stand-in, Ep8 glimpse stand-in.

**Must rebuild as SVG + image-prop:**
1. **`lababu_pathshala` — STAND_IN (thatch, not tin).** Plate `ghibli_ep06/glimpse_ep07_pathshala.png` is an open **thatched** shed. Scene01 draws SVG `TinRoof` + painted bamboo wall over it. Book / blueprint want new tin চৌচালা. Missing plates: `pathshala_chouchala_exterior.png`, `pathshala_interior_3tiers.png`. Keep mats / গাছা / মাচা / cane / slates / debdaru garland as SVG props (`Ep07` props plan).
2. **`ujanchar_kitchen` — STAND_IN.** Veranda plate + ink-SVG chulha. Missing: `ujanchar_kitchen_hearth_interior.png`. Chulha/handi/ladle stay props.
3. Ep8 glimpse: veranda stand-in; missing `glimpse_ep08_ananda_master.png`.
4. No `ghibli_ep07/` image folder yet — all reuse Ep5/Ep6 plates.

---

## Status legend (TSV)

| status | meaning |
|---|---|
| `BUILT_SVG` | Shared or episode SVG set on screen |
| `BUILT_PLATE` | Painted Ghibli plate/cutout used as intended place |
| `STAND_IN` | Wrong or borrowed plate/composition; real plate missing or overpainted |
| `MISSING` | Named in blueprint, not on disk / not wired |
| `WRONG_PLACE` | On-screen plate is a different story place (Ep6 dheki) |

---

## 19 places used so far (rollup)

See final response table. IDs match `place_id` in the TSV.
