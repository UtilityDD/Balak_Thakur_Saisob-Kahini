# SVG asset census notes — Balak Thakur Production

Generated 2026-11-30 from `remotion_studio/src` focus folders. No art created; inventory only.

Source TSV: [`have_svg.tsv`](have_svg.tsv)

## Counts

| Bucket | Count |
|--------|------:|
| Total TSV rows (SVG + hybrids + plates) | **284** |
| SVG / reusable React pieces (`reusable=yes` or `partial`) | **255** |
| Image plates catalogued (`reusable=plate`) | **29** |
| Place-level sets (`category=place_set`) | **35** |
| Nature pieces SVG (`category=nature`, not plate) | **28** |

Ep04 also ships **22 PNG plates** under `public/images/ghibli_ep04/` (plus Ep07 banana/bamboo plates). Those are listed in the TSV so hybrids are not mistaken for SVG.

## PLACE-level sets (what can host a scene)

### Shared cinematic sets (full SVG multiplane)
- **UjancharHouse** — family mud-thatch courtyard (STO-10/17); morning / dawn
- **UjancharVillageField** — playing field / friend house / village lane (STO-21); lateMorning / afternoon / sunset
- **KrishnanagarKachari** — compound / corner / banana grove (STO-20)
- **LababuPathshala** — tin-roof village school (book ch. তেরো; Ep6 glimpse / Ep7)
- **VedicCourtyardDay**, **VedicShrineVeranda**, **ThakurGhar**, **VedicPondDay** — Vedic house daylight places (STO-02/03/19)
- **BaidikBariDay** — Vedic house exterior day
- **CourtyardBack** / **CourtyardFloor** — inner courtyard (Ep1 night grammar, reused Ep2–3)
- **KaliMandap** — Kali puja mandap (goddess never drawn as a figure)
- Ep1 day/night establishers: **VillageFields**, **PadmaDay** / **PadmaNight**, **NearVillage**, **Station**, **Bazaar**, **GreatKitchen**, **Maktab**, **SutikaRoom**, **BaithakWall**, **RoomWall**/**RoomFloor**, **LaneBackdrop**/**LaneWall**

### Ghibli hybrids (plates + SVG life)
- **GhibliCourtyardBackdrop**, **GhibliPondBackdrop**, **GhibliShrineBackdrop** (Ep4)
- **VigLane** + school/lane/field **view plates** (Ep7 rewrite)

## Nature pieces SVG can already draw

### Trees / large plants
| Piece | Notes |
|-------|--------|
| **Palm** (coconut) | S01; reused across Ujanchar / kachari / pathshala |
| **Banana** (simple) + **BananaPlant** (detailed) | Detailed has tears, suckers, flower |
| **MangoTree** | Parametric big mango (Ep5–7) |
| **Banyan** | Ep1 establish only |
| **LemonTree** (Ujanchar) | Courtyard corner |
| **MandarTree** | Inside VedicPondDay (SVG); Ep4 also has mandar **plate** |
| **JabaShrub** / hibiscus | Pickable flowers |
| **GourdVine** | Bottle gourd on thatch |
| **CucumberTrellis** | Shasha machan, tearable |
| **NeemSprig** | Small prop, not a tree |
| **Bamboo** | Fence / machan / cane / pole pieces — **no standalone bamboo clump SVG** (Ep7 uses plate) |

### Ground / bank / water flora
- Foreground grass, near leaves, verge weeds, ground cover, reeds, lily pads, pond lilies/lotus, pond edge plants, floating petals, mandar petals

### Skies / water (SVG)
- DaySky, Ujanchar/Village/Kachari sky layers, AmavasyaSky
- Padma day/night water bands, VedicPondDay water, PondWaterSurface (animated), NearBank / FarBank
- **GhibliPondGhat** — full brick bathing ghat SVG (+ lota / gamchha dressing)

## Animals / life
- **GentleCow** (zebu), **Tortoise** (4 variants)
- Hen / Chick / HenFamily, Crow, Sparrow, Goat, Kite
- Pond: ducks, dragonflies, water striders, kingfisher, butterflies, fish rings
- VillageLife header: dog is **sound only** (no SVG dog)

## Props SVG can draw (high reuse)
Mats (madur / chatai / PalmMat), thali, diya / brass lamps / hurricane lantern, kolshi, broom, pots / handi / chulha / ladle, slate / chalk / cane / gachha / machan / teacher desk, khadam, ball / marbles / top / coins / note / lozenge jar / ঠোঙা, bamboo basket / pole, rite set (Gobinda, Gopal, shalagram, stone bowl, coconut, conch, bell, kosha-kushi, flower plate, mangal ghot, dhoop-dani), boats / steamer, haystack, fallen log, sweet stall + jars / sacks, clothes line, shirt on peg, umbrella, meal tray, register, letter, palm fan, reed pen, ledger

## Costume / body variants (Puppet — not full cast dump)
- Hair: parted | tousled | balding | cropped | veil | pigtails | wrap (+ Head baby)
- Outfit: kurta | vest | bare | frock | blouse
- Lower: dhoti | saree | none (dhotiLength knee | calf | hitched; optional waist gamchha)
- Footwear: barefoot default | **khadam**
- Hand shapes + ThakurHeadPlate (BAL-26)

---

## Gaps vs a full Bengal village

What a complete rural Bengal world would need, vs what this codebase actually has as **drawable SVG**.

### Missing as SVG (comment / plate / sound / absent)

| Need | Status |
|------|--------|
| Standalone **বাঁশঝাড়** (bamboo clump tree) | Ep7 plate only; poles/fence/machan exist |
| **তাল** / date palm distinct from coconut Palm | Not separate |
| **পাকুড় / শিমুল / কদম / জাম / কাঁঠাল** | Absent |
| Full **ধানের ক্ষেত** crop rows | VillageFields is establish sketch, not crop beds |
| **পুকুর-ঘাট** outside Vedic/Ep4 ghat | No generic village-pond set (Ujanchar has no pond SVG set) |
| **নৌকা** beyond Ep1 Padma boats | No village-pond boat; Ep4 outro boat is plate crop |
| **জেলে / মাছের চাষ** gear | Absent |
| **গোয়ালঘর / গোবর** cow shed | Absent (cow exists) |
| **ধান ভাঙা ঢেঁকি** / dheki house | Scenes may reference; no shared SVG set in focus folders |
| **কুয়ো / নলকূপ** | Absent |
| **মসজিদ / মন্দির** village shrine beyond KaliMandap / ThakurGhar | Maktab exists; no village Shiva temple set |
| **হাঁস-মুরগির খোপ** coop | Hens free; no coop |
| **কুকুর / বিড়াল / শেয়াল / সাপ** | Dog sound-only; fox was Ep2 scene-local not in these folders |
| **রিকশা / গরুর গাড়ি / লাঙ্গল** | Absent |
| **বাজারের শাকসবজি স্টল** detail | Bazaar/Stall Ep1 sketch level |
| **ইটের পাকা বাড়ি** village brick house | Kachari is lime-washed brick; village homes are mud/thatch SVG |
| **পাকা রাস্তা / পুল** | Beaten-earth lanes only |
| **বজ্রপাত tree strike / বন্যা** set pieces | Rain/Bolt FX only |
| Lababu **character design** | Pathshala header: “No people drawn here (Lababu still needs a design)” |

### SVG already strong enough to reuse without new art
Ujanchar world grammar (sky, jungle silhouette, palms, bananas, mango, bamboo fence, mud hut, tulsi, grass), kachari + banana grove, pathshala interior furniture, Vedic rite props, cow + tortoise, hen flock + crow/sparrow, pond life kit (water, lilies, ducks, insects), Ep6 toys/money/sweets props, school slate/cane/mats.

### Plate vs SVG (Ep4) — do not double-count
Ep4 **place backdrops** are mostly painted plates (courtyard back/floor, skies, tulsi, mandar, banana clump, shrine interior). SVG owns: animated water, ghat geometry, pond life, petals, beams/smoke, diya flames over plates, Balak divine overlays. Ep7 banana/bamboo similarly plate-wrapped.

### Internal (non-export) pieces worth knowing
UjancharHouse exports many internals via `export { FenceRun as UjancharFenceRun, … }`. KrishnanagarKachari keeps `BananaLeaf` / `FenceAt` private. VedicHouseDay keeps `MandarRaceme` / `MandarLeaf` private inside `VedicPondDay`. S01 `Boat` / `Stall` are private helpers under `Boats` / `Bazaar`.

---

## How to use this census
1. Prefer **shared cinematic exports** over scene-local duplicates (e.g. `MangoTree` / `BananaPlant` / `PalmMat` over redrawing).
2. For Ghibli episodes, check whether a need is already a **plate** before commissioning SVG.
3. Gaps above are the shortlist for new reusable SVG — especially bamboo clump, village pond, dheki house, dog, plough/cart if story asks.
