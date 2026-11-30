# Nature / ground / sky / water / life — production kit

Census: `nature_life.tsv`. Early-1900s rural East Bengal only, as required by *Sri Sri Balak Brahmachari's Childhood Stories* and by already-animated episodes. No Himalayan dream landscape (Manas Sarovar, Kamrup hills). No Rajasthani flora. No art in this pass.

Source tags:

- **BOOK** — named or clearly implied in the book (wins even if also drawn).
- **EXISTING** — already drawn or plated, not named in the book.
- **AMBIENT_REQUIRED** — neither, but needed as village life on a BOOK place (STO-22b; director: Bengal was full of green, waters, sky, flowers).

`already_have`: **yes** = SVG or painted plate; **partial** = SFX, generic stand-in, or wrong state; **no** = missing.

---

## How to build it (SVG vs painted)

### Painted plates / cutouts (texture, mass, species silhouette)

Use the Ghibli plates. Do not redraw a known tree or sky.

| Piece | Where | Use as |
|---|---|---|
| Far tree masses | `images/ghibli_ep03–06/far_trees_sketch` | Far plane 0.3. Species unreadable. |
| Sky plates | `images/ghibli_ep03–06/sky_*.png` | Time-of-day grade. Pair with `GhibliSunrise` / moonbeam. |
| Jaba / jhumko / shiuli trees | `ghibli_ep03/tree_*` | Courtyard flower-picking. |
| Tulsi mancha | `ghibli_ep03/tulsi_mancha` | Shared with cinematic `TulsiMancha`. |
| Mandar in bloom | `ghibli_ep04/tree_mandar_bloom` | Pond mid-tree. Petals stay SVG. |
| Brick ghat | `ghibli_ep04/brick_ghat` | Pond lip. |
| Ants cutaway | `ghibli_ep04/ants_cutaway_vignette_sketch` | Insert, not a looping yard line. |
| Banana clumps | `ghibli_ep04` + `ep05/banana_clump` | Grove mass. Near leaves can be SVG FG. |
| Grove floor | `ghibli_ep05/grove_floor` | Banana-grove ground. |
| Jamun / debdaru / mango | `ghibli_ep05/tree_*` | Named trees in front of far masses. |
| Padma plate | Ep05 river backdrop | Living water via `Ep05RiverLife`, not a still. |
| Bamboo clump, field floor, haystacks, banyan | `ghibli_ep06` | Field episode. Banyan is EXISTING, not book-named. |

New painted work (when asked): hijal and shimul on a river plate; palash in jungle/field spring; peepal as a courtyard/path fig; khejur (date palm) beside the Vedic house; jackfruit in a courtyard; a far **kashbon** thicket (white autumn plumes, not green reeds).

### SVG pieces (reuse, do not fork)

**Kit (shared):** `src/ghibli_pipeline/core/GhibliLifeKit.tsx`

Already real: sunrise/mist/sun-rays, shadows, dapple, cloud-shadows, water-light, moonbeam, `GhibliBirdFlock`, `GhibliGroundCover` (garden/pond/courtyard/grove), `GhibliReeds`, `GhibliLilyPads`, `GhibliDustPuff`.

Header-only (documented, **not implemented**): Butterflies, Pigeons, SparrowFlight, Squirrel, Ducks, FishRings, Kingfisher, Frog, Fireflies, Moth, Gecko, FallingFlowers. Those lives currently sit in episode files. Lift them into the kit before Ep7+ so each episode does not invent a second hen, myna, or butterfly.

**Episode-local lives (lift later):**

- Pond: `episode04/Ep04PondLife.tsx` — water surface, lilies, lotus, hyacinth, kalmi, reeds, ducks, dragonflies, striders, kingfisher, butterflies (yellow/white/tiger), fish rings, floating mandar, bank ferns/weeds/litter.
- River: `episode05_rewrite/.../Ep05RiverLife.tsx` — Padma flow, geese, cormorant, kash, wildflower clumps, hyacinth/kalmi/shapla, floating leaves, jamun cutout.
- Yard birds/goats: `cinematic/life/VillageLife.tsx` — Hen, Chick, HenFamily, Crow, Sparrow, Goat. Ghi5 **Myna** and **Doel** are still scene-local: copy into VillageLife.
- Animals: `GentleCow`, `Tortoise`, `episode02/rig/Animals.tsx` (GoSaap, BaghaDog, Fox-as-sheyal).
- Trees/sets: `S01_DaySets` Palm, Banana, DaySky, VillageFields, PadmaDay, NearBank; `UjancharHouse` jungle, palms, banana, lemon, tulsi, jaba, FG grass kinds 0/1/2.

**Still SVG-missing (book or director):** durba around the tulsi; rice-stubble rows; moss on plinth/ghat; cow-path mud; pond algal mats; calf; khepa shand; porcupine; generic snake; cobra; frog body; squirrel body; gecko body; koel; rooster body; bobbing pigeon; falling shiuli; mosquito specks; moth at lamp; cooking smoke; Athar-benki as a labelled snake-canal; Titas and Dhaleshwari as Padma-kit variants; doba; Gayali Mandra khal; sthalapadma, datura, madhabilata, betel baraj, turmeric patch.

---

## Kit groups (what a scene actually stacks)

1. **Sky** — painted plate or `DaySky` / `DawnSky` / `AmavasyaSky`, then `GhibliSunrise` or moonbeam. One time-of-day. Clouds calmer than the people.
2. **Far green** — far_trees plate + optional hijal/shimul/palash/kashbon when the place is a river or jungle.
3. **Named trees** — one plate or SVG per named tree (banana, mango, jamun, debdaru, mandar, shiuli, jaba, lemon, palm, bamboo, banyan). Never a second banana.
4. **Water** — pond kit **or** river kit, not both in one shot. Pond: surface 0.45, life 0.72, lip 1.0 (`Ep04PondLife` header). River: Padma plate + flow + kash + one bird species.
5. **Ground** — beaten yard / grove_floor / field_floor / paddy bund / ghat brick. Then grass tufts, moss, dung smear, contact shadows.
6. **Grass** — pick from the grass list; do not use paddy in a courtyard or kash in a tulsi yard.
7. **Life overlay** — 2–5 living things, not a zoo. Breathing/blinks/walks on `lifeF`. One bird species per plane.
8. **Particles** — one family: motes **or** falling flowers **or** dust puffs **or** fireflies.

STO-22b: the story waits; this layer keeps moving.

---

## Grasses (production rule)

Courtyard: **durba** (fine, bright, around tulsi) over **thick lawn** (`GhibliGroundCover courtyard`).  
Pond ghat: **pond-edge tufts** + reeds, not paddy.  
River: **kash** (white plumes) + **nals** (green reeds). They are not the same plant.  
Fields: **standing paddy** (ripe) or **stubble** (cut) or **open-field grass** (Ghi6) or **paddy-bund grass**.  
FG: Ujanchar/Ghi5 tufts (blades / yellow / white daisy), depth 1.14, out of focus.  
Winter (row 06): ochre dry grass, not snow.

---

## Trees (production rule)

Reuse Palm for coconut; do not use it for khejur. Khejur is a missing BOOK tree (ekho-gur).  
Banana SVG + painted clump = one grove.  
Lemon is Ujanchar only; pomelo is the mama's house.  
Far canopy (`UjancharJungleLayer`) is mass, not a species. Put go-saap jungle life in front of it.  
Skip apple/pear/grape as trees (puja imports). Skip Himalayan deodar; **debdaru** here is the East-Bengal homestead fir already plated.

---

## Water bodies (production rule)

Named rivers: **Padma** (built), **Titas** (reuse Padma kit, calmer), **Dhaleshwari** (Padma kit + kashbon).  
Canals: **Athar-benki** (snake into Padma), **Kalirkhil** (path to Vedic house), **Gayali Mandra khal**, generic village khal (Bijoya boat).  
Still water: **pukur + ghat** (built), **doba** (missing, smaller/dirtier).  
Season water: **flooded fields** (houses as islands) — still only partial.  
Dream Himalaya / Manas Sarovar: do not add to this kit.

---

## Exclusions

- Himalayan / Manas Sarovar / Kamrup dream landscape (row 23 vision is boats-on-a-Bengal-river + moonlight, not alpine flora).
- Rajasthani desert plants, Himalayan pine, apple orchards.
- Paper kite (`VillageLife.Kite`) is not the bird **chil**.
- `param_bismoy_ep01` fireflies are another series; do not copy.
- Beautiful men, women, children belong in the character census, not here.

---

## Suggested lift order (when the director asks to draw)

1. Lift Ghi5 Myna + Doel + Egret into `VillageLife`; lift pond butterflies/ducks/kingfisher/frog API into `GhibliLifeKit`.
2. Durba + moss + cow-path mud + rice stubble (ground/grass pass — the director's "even grasses").
3. Falling shiuli; squirrel; gecko; frog body; pigeon bob; rooster.
4. Hijal + kashbon on Titas/Dhaleshwari/Padma banks; peepal; khejur.
5. Athar-benki as a readable snake-canal; flooded-field state; monsoon sky.
