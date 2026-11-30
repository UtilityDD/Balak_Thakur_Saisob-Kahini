# Ghibli image plates — inventory notes

Generated from `EXISTING_IMAGES.txt` + `remotion_studio/src/ghibli_pipeline/` usage. No art created.

## Director policy (encoded in recommended_role)

- **STOP** complete painted BACKGROUND plates for camera zoom (quality breaks).
- **Future sets:** SVG architecture + IMAGE PROPS (alpha cut-outs) + IMAGE TEXTURES (sky wash, grass tile, water wash) only.
- Roles: `KEEP_AS_IMAGE_PROP` | `KEEP_AS_TEXTURE` | `REPLACE_WITH_SVG` | `ARCHIVE` | `STAND_IN_WRONG_PLACE`

## Scope

- Physical folders: `ghibli_ep03`, `ghibli_ep04`, `ghibli_ep05`, `ghibli_ep05r`, `ghibli_ep06`. **No `ghibli_ep07` folder.**
- `s2_ep01` is a different series — ARCHIVE / ignore.
- TSV: `have_images.tsv` (all census ghibli_* + s2_ep01 + missing dheki row).

## Counts by recommended_role

### All catalog rows (incl. raw/archive/s2)
- **ARCHIVE**: 220
- **KEEP_AS_IMAGE_PROP**: 37
- **KEEP_AS_TEXTURE**: 31
- **REPLACE_WITH_SVG**: 17
- **STAND_IN_WRONG_PLACE**: 3

### ACTIVE ghibli plates + missing row only
- **ARCHIVE**: 6
- **KEEP_AS_IMAGE_PROP**: 37
- **KEEP_AS_TEXTURE**: 31
- **REPLACE_WITH_SVG**: 17
- **STAND_IN_WRONG_PLACE**: 3

## KEEP_AS_IMAGE_PROP

- `ghibli_ep03/far_trees_sketch.png` — Far tree strip · eps: ep3,ep5 · _Alpha-friendly far-tree strip; not architecture_
- `ghibli_ep03/prop_dala_basket.png` — Dala offering basket · eps: ep3 · _Cut-out prop with alpha_
- `ghibli_ep03/prop_ground_saji_a.png` — Ground flower tray A · eps: ep3 · _Cut-out prop with alpha_
- `ghibli_ep03/prop_ground_saji_b.png` — Ground flower tray B · eps: ep3 · _Cut-out prop with alpha_
- `ghibli_ep03/prop_pidi_sketch.png` — Low wooden seat (pidi) · eps: ep3 · _Cut-out prop with alpha_
- `ghibli_ep03/tree_jaba_sketch.png` — Jaba (hibiscus) tree · eps: ep3,ep5 · _Alpha tree prop; reused across episodes_
- `ghibli_ep03/tree_jhumko_sketch.png` — Jhumko tree · eps: ep3,ep5 · _Alpha tree prop_
- `ghibli_ep03/tree_shiuli_sketch.png` — Shiuli tree · eps: ep3 · _Alpha tree prop_
- `ghibli_ep03/tulsi_mancha_sketch.png` — Tulsi mancha · eps: ep3 · _Alpha tulsi mancha cut-out_
  - Ep03 variant; Ep04 has newer
- `ghibli_ep04/ants_cutaway_vignette_sketch.png` — Ants cutaway vignette · eps: ep4 · _Inset vignette cut-out; not a set BG_
- `ghibli_ep04/banana_clump_pond_sketch.png` — Pond-side banana clump · eps: ep4,ep5 · _Alpha banana clump; reused Ep05_
- `ghibli_ep04/deity_khat_shrine_sketch.png` — Deity khat shrine · eps: ep4 · _Alpha shrine prop on SVG interior_
- `ghibli_ep04/far_trees_ep04_sketch.png` — Far trees Ep04 · eps: ep4 · _Far-tree strip_
- `ghibli_ep04/madur_mat_veranda_sketch.png` — Madur floor mat · eps: ep4,ep5 · _Alpha mat prop; reused Ep05 veranda_
- `ghibli_ep04/pond_far_bank_baidik_sketch.png` — Pond far bank · eps: ep4 · _Far-bank strip; not full set architecture_
- `ghibli_ep04/tree_mandar_bloom_sketch.png` — Mandar tree in bloom · eps: ep4,ep5 · _Alpha tree; reused Ep05_
- `ghibli_ep04/tulsi_mancha_ep04_sketch.png` — Tulsi mancha Ep04 · eps: ep4,ep5 · _Alpha tulsi mancha; preferred over ep03_
- `ghibli_ep05/banana_clump_sketch.png` — Banana clump · eps: ep5,ep6,ep7 · _Alpha banana; heavy reuse Ep05-07_
- `ghibli_ep05/far_trees_sketch.png` — Far tree strip · eps: ep5 · _Far-tree strip_
- `ghibli_ep05/prop_bamboo_fence.png` — Bamboo fence · eps: ep5 · _Alpha fence prop_
- `ghibli_ep05/prop_clerk_desk.png` — Clerk desk · eps: ep5 · _Alpha desk prop_
- `ghibli_ep05/prop_khadam_sandals.png` — Khadam sandals · eps: ep5 · _Alpha sandals prop_
- `ghibli_ep05/prop_tipped_jhanka.png` — Tipped jhanka basket · eps: ep5 · _Alpha tipped basket_
- `ghibli_ep05/tree_debdaru_sketch.png` — Debdaru tree · eps: ep5 · _Alpha debdaru_
- `ghibli_ep05/tree_jamun_sketch.png` — Jamun tree · eps: ep5 · _Alpha jamun_
- `ghibli_ep05/tree_mango_sketch.png` — Mango tree · eps: ep5,ep6 · _Alpha mango; heavy reuse Ep05-06_
  - Also stand-in on dheki set
- `ghibli_ep06/bamboo_clump.png` — Bamboo clump · eps: ep6,ep7 · _Alpha bamboo clump_
- `ghibli_ep06/fallen_log.png` — Fallen log · eps: ep6 · _Alpha fallen log_
- `ghibli_ep06/haystack_a.png` — Haystack A · eps: ep6 · _Alpha haystack_
- `ghibli_ep06/haystack_b.png` — Haystack B · eps: ep6 · _Alpha haystack_
- `ghibli_ep06/prop_bamboo_basket.png` — Bamboo basket · eps: ep5,ep6,ep7 · _Alpha prop; reused Ep05-07_
- `ghibli_ep06/prop_brass_thali.png` — Brass thali · eps: ep5,ep6 · _Alpha brass thali_
- `ghibli_ep06/prop_clay_kolshi.png` — Clay kolshi · eps: ep5,ep6 · _Alpha kolshi; reused_
- `ghibli_ep06/prop_low_stool.png` — Low stool · eps: ep6 · _Alpha stool_
- `ghibli_ep06/prop_rice_sack.png` — Rice sack · eps: ep6 · _Alpha rice sack_
- `ghibli_ep06/prop_slate.png` — Slate · eps: ep6 · _Alpha slate_
- `ghibli_ep06/tree_banyan_field.png` — Field banyan tree · eps: ep6 · _Alpha banyan_

## KEEP_AS_TEXTURE

- `ghibli_ep03/card_intro_bg_sketch.png` — Intro card background · eps: ep3 · _Soft card wash; not a zoomed set plate_
  - Intro card only
- `ghibli_ep03/card_outro_padma_sketch.png` — Outro Padma card background · eps: ep3,ep5 · _Outro card wash; not architecture_
- `ghibli_ep03/card_source_bg_sketch.png` — Source card background · eps: ep3 · _Source card wash_
- `ghibli_ep03/courtyard_floor_sketch.png` — Courtyard floor wash · eps: ep3 · _Floor/earth wash usable as tile under SVG sets_
- `ghibli_ep03/sky_dawn_sharad.png` — Sharad dawn sky · eps: unused/unknown · _Sky wash texture; likely unused twin of sky_sharad_dawn_
  - ACTIVE but unused twin
- `ghibli_ep03/sky_morning_gold.png` — Morning gold sky · eps: ep3 · _Sky wash — keep for multiplane_
- `ghibli_ep03/sky_sharad_dawn.png` — Sharad dawn sky · eps: ep3 · _Sky wash — keep for multiplane_
- `ghibli_ep03/watercolor_paper_grain.png` — Watercolor paper grain · eps: ep3,shared · _Shared paper-grain overlay_
  - Copied into later ep folders
- `ghibli_ep04/card_intro_bg_sketch.png` — Intro card background · eps: ep4 · _Card wash (copy of ep03)_
- `ghibli_ep04/card_outro_padma_sketch.png` — Outro Padma card background · eps: ep4 · _Card wash_
- `ghibli_ep04/card_source_bg_sketch.png` — Source card background · eps: ep4 · _Card wash_
- `ghibli_ep04/courtyard_floor_ep04_sketch.png` — Courtyard floor Ep04 · eps: ep4 · _Floor wash / tile under SVG architecture_
- `ghibli_ep04/pond_water_emerald_sketch.png` — Emerald pond water wash · eps: ep4 · _Water wash texture under SVG ghat_
- `ghibli_ep04/sky_ep04_afternoon_gold.png` — Afternoon gold sky · eps: ep4 · _Sky wash_
- `ghibli_ep04/sky_ep04_morning_courtyard.png` — Morning courtyard sky · eps: ep4 · _Sky wash_
- `ghibli_ep04/sky_ep04_pond_day.png` — Pond day sky · eps: ep4 · _Sky wash_
- `ghibli_ep04/sky_ep04_purnima_dusk.png` — Purnima dusk sky · eps: ep4 · _Sky wash_
- `ghibli_ep04/watercolor_paper_grain.png` — Watercolor paper grain · eps: ep4 · _Paper grain copy_
- `ghibli_ep05/card_intro_bg_sketch.png` — Intro card background · eps: ep5 · _Card wash_
- `ghibli_ep05/card_outro_padma_sketch.png` — Outro Padma card background · eps: ep5 · _Card wash / river-life plate_
- `ghibli_ep05/card_source_bg_sketch.png` — Source card background · eps: ep5 · _Card wash_
- `ghibli_ep05/grove_floor_sketch.png` — Grove floor / grass · eps: ep5 · _Grass/grove floor wash_
- `ghibli_ep05/sky_grove_afternoon.png` — Grove afternoon sky · eps: ep5 · _Sky wash_
- `ghibli_ep05/sky_kachari_morning.png` — Kachari morning sky · eps: ep5 · _Sky wash_
- `ghibli_ep05/watercolor_paper_grain.png` — Watercolor paper grain · eps: ep5 · _Paper grain copy_
- `ghibli_ep05/yard_earth_floor_sketch.png` — Yard earth floor · eps: ep5 · _Yard earth / grass tile_
- `ghibli_ep06/card_outro_sunset_field.png` — Sunset field outro card · eps: ep6 · _Outro card / sunset wash_
- `ghibli_ep06/field_floor.png` — Field floor / grass · eps: ep6 · _Field grass/earth tile_
- `ghibli_ep06/sky_village_late_morning.png` — Village late-morning sky · eps: ep6 · _Sky wash_
- `ghibli_ep06/sky_village_sunset.png` — Village sunset sky · eps: ep6 · _Sky wash_
- `ghibli_ep06/watercolor_paper_grain.png` — Watercolor paper grain · eps: ep6 · _Paper grain copy_

## REPLACE_WITH_SVG

- `(missing) dheki_ghar_mango_courtyard.png` — Dheki-ghar mango courtyard (MISSING) · eps: ep6 · _Plate never painted; Scene04 uses ujanchar_veranda_back as stand-in_
  - Build SVG dheki shed + mango tree prop; retire veranda stand-in
- `ghibli_ep03/courtyard_back_sketch.png` — Courtyard back wall (complete BG) · eps: ep3 · _Complete painted BG; zoom quality breaks (director policy)_
  - Vedic courtyard back wall — rebuild as SVG architecture
- `ghibli_ep03/glimpse_ep04_shivalinga_sketch.png` — Ep04 glimpse shivalinga · eps: ep3 · _Complete painted glimpse scene; rebuild next-ep set in SVG+props_
  - Outro soft glimpse
- `ghibli_ep04/brick_ghat_steps_sketch.png` — Brick ghat steps · eps: ep4 · _Ghat steps are architecture — SVG set piece_
  - Currently painted plate/cutout
- `ghibli_ep04/courtyard_back_ep04_morning.png` — Courtyard back morning (complete BG) · eps: ep4 · _Complete painted BG; zoom-limited (director policy)_
  - Morning courtyard back
- `ghibli_ep04/courtyard_pillars_ep04.png` — Courtyard pillars cut-out · eps: ep4 · _Pillars are architecture — SVG_
  - Alpha cut-out today
- `ghibli_ep04/glimpse_ep05_cow_grove_sketch.png` — Ep05 glimpse cow grove · eps: ep4 · _Complete painted glimpse; rebuild SVG+props_
- `ghibli_ep04/shrine_arch_frame_sketch.png` — Shrine arch frame · eps: ep4 · _Arch frame is architecture — SVG_
  - Alpha overlay today
- `ghibli_ep04/thakur_ghar_interior_sketch.png` — Thakur-ghar interior (complete BG) · eps: ep4 · _Complete interior BG; zoom-limited_
- `ghibli_ep05/glimpse_ep06_veranda_sketch.png` — Ep06 glimpse veranda · eps: ep5 · _Complete painted glimpse veranda_
- `ghibli_ep05/kachari_back_wall_sketch.png` — Kachari back wall · eps: ep5 · _Complete kachari BG piece; zoom-limited_
  - User-flagged kachari_*
- `ghibli_ep05/kachari_front_sketch.png` — Kachari front · eps: ep5 · _Kachari front used as large plate/cutout; zoom-limited architecture_
  - User-flagged kachari_*; rebuild SVG
- `ghibli_ep05/mud_house_corner_sketch.png` — Mud house corner · eps: ep5 · _Mud-house architecture → SVG_
  - Alpha cut-out today
- `ghibli_ep05/mud_house_main_sketch.png` — Mud house main · eps: ep5,ep7 · _Mud-house architecture → SVG; reused Ep07 vig_
- `ghibli_ep06/sweet_stall.png` — Sweet stall · eps: ep6 · _Stall structure → SVG; keep goods as image props if needed_
  - Alpha facade today
- `ghibli_ep06/village_field_edge_back.png` — Village field edge (complete BG) · eps: ep5,ep6,ep7 · _Complete field-edge BG; zoom-limited_
  - Heavy reuse Ep05-07
- `ghibli_ep06/village_lane_back.png` — Village lane (complete BG) · eps: ep5,ep6,ep7 · _Complete lane BG; zoom-limited_

## STAND_IN_WRONG_PLACE (known mismatches)

- `ghibli_ep06/friend_house_front.png` — Friend house front (floating cut-out) · eps: ep6,ep7 · _Floating cut-out house; not grounded architecture_
  - User-flagged; used Ep06 Scene05 + Ep07 vig — needs SVG house on lane
- `ghibli_ep06/glimpse_ep07_pathshala.png` — Ep07 glimpse pathshala (thatched shed) · eps: ep6,ep7 · _OPEN THATCHED shed; book wants NEW TIN chouchala pathshala_
  - Wrong architecture; used as Ep06 outro + all Ep07 pathshala stand-in
- `ghibli_ep06/ujanchar_veranda_back.png` — Ujanchar veranda back (complete BG) · eps: ep5,ep6,ep7 · _Complete BG + WRONG for dheki_ghar (missing plate) and Ep07 kitchen_
  - User-flagged: family veranda stand-in for dheki; also kitchen/glimpse stand-in. Zoom-limited.

## ARCHIVE (ACTIVE baked portraits)

- `ghibli_ep05r/cu/s01_shot2_charu.png` — Charu CU portrait shot 2 · eps: ep5 · _Baked CU face plate — not a set asset; puppets replace_
  - Ep05 rewrite CU overlays
- `ghibli_ep05r/cu/s01_shot3_suren.png` — Suren CU portrait shot 3 · eps: ep5 · _Baked CU face plate — not a set asset; puppets replace_
  - Ep05 rewrite CU overlays
- `ghibli_ep05r/cu/s01_shot6_charu_cu.png` — Charu CU portrait shot 6 · eps: ep5 · _Baked CU face plate — not a set asset; puppets replace_
  - Ep05 rewrite CU overlays
- `ghibli_ep05r/cu/s01_shot7_suren.png` — Suren CU portrait shot 7 · eps: ep5 · _Baked CU face plate — not a set asset; puppets replace_
  - Ep05 rewrite CU overlays
- `ghibli_ep05r/cu/s03_shot18_suren.png` — Suren CU portrait shot 18 · eps: ep5 · _Baked CU face plate — not a set asset; puppets replace_
  - Ep05 rewrite CU overlays
- `ghibli_ep05r/cu/s03_shot21_charu.png` — Charu CU portrait shot 21 · eps: ep5 · _Baked CU face plate — not a set asset; puppets replace_
  - Ep05 rewrite CU overlays

## ARCHIVE bulk (raw / replaced / before_green / x4 / s2)

- Ghibli ARCHIVE_OR_OTHER files: **153** (raw, raw_original, raw_x4, _replaced, _before_green, borders).
- s2_ep01 files: **61** — different series; ignore.
- ACTIVE ARCHIVE: Ep05r CU baked portraits (6 PNG).

## Known mismatches (flagged)

| Issue | File | Role |
|---|---|---|
| dheki_ghar missing; family veranda used as stand-in | `(missing) dheki…` + `ujanchar_veranda_back.png` | REPLACE_WITH_SVG + STAND_IN_WRONG_PLACE |
| glimpse_ep07_pathshala is OPEN THATCHED shed; book wants NEW TIN chouchala | `glimpse_ep07_pathshala.png` | STAND_IN_WRONG_PLACE |
| friend_house_front floating cut-out | `friend_house_front.png` | STAND_IN_WRONG_PLACE |
| complete BGs zoom-limited | courtyard_back*, ujanchar_veranda_back, village_field_edge_back, village_lane_back, kachari_* | REPLACE_WITH_SVG / STAND_IN |
| CU face plates baked portraits | `ghibli_ep05r/cu/*` | ARCHIVE |
| s2_ep01 other series | `s2_ep01/**` | ARCHIVE |

## Top 20 REPLACE_WITH_SVG (priority)

Includes STAND_IN_WRONG_PLACE items that must become SVG sets.

1. `ghibli_ep06/glimpse_ep07_pathshala.png` — Ep07 glimpse pathshala (thatched shed) (STAND_IN_WRONG_PLACE) — OPEN THATCHED shed; book wants NEW TIN chouchala pathshala
2. `ghibli_ep06/ujanchar_veranda_back.png` — Ujanchar veranda back (complete BG) (STAND_IN_WRONG_PLACE) — Complete BG + WRONG for dheki_ghar (missing plate) and Ep07 kitchen
3. `(missing) dheki_ghar_mango_courtyard.png` — Dheki-ghar mango courtyard (MISSING) (REPLACE_WITH_SVG) — Plate never painted; Scene04 uses ujanchar_veranda_back as stand-in
4. `ghibli_ep06/friend_house_front.png` — Friend house front (floating cut-out) (STAND_IN_WRONG_PLACE) — Floating cut-out house; not grounded architecture
5. `ghibli_ep06/village_field_edge_back.png` — Village field edge (complete BG) (REPLACE_WITH_SVG) — Complete field-edge BG; zoom-limited
6. `ghibli_ep06/village_lane_back.png` — Village lane (complete BG) (REPLACE_WITH_SVG) — Complete lane BG; zoom-limited
7. `ghibli_ep03/courtyard_back_sketch.png` — Courtyard back wall (complete BG) (REPLACE_WITH_SVG) — Complete painted BG; zoom quality breaks (director policy)
8. `ghibli_ep04/courtyard_back_ep04_morning.png` — Courtyard back morning (complete BG) (REPLACE_WITH_SVG) — Complete painted BG; zoom-limited (director policy)
9. `ghibli_ep05/kachari_front_sketch.png` — Kachari front (REPLACE_WITH_SVG) — Kachari front used as large plate/cutout; zoom-limited architecture
10. `ghibli_ep05/kachari_back_wall_sketch.png` — Kachari back wall (REPLACE_WITH_SVG) — Complete kachari BG piece; zoom-limited
11. `ghibli_ep04/thakur_ghar_interior_sketch.png` — Thakur-ghar interior (complete BG) (REPLACE_WITH_SVG) — Complete interior BG; zoom-limited
12. `ghibli_ep05/mud_house_main_sketch.png` — Mud house main (REPLACE_WITH_SVG) — Mud-house architecture → SVG; reused Ep07 vig
13. `ghibli_ep05/mud_house_corner_sketch.png` — Mud house corner (REPLACE_WITH_SVG) — Mud-house architecture → SVG
14. `ghibli_ep04/brick_ghat_steps_sketch.png` — Brick ghat steps (REPLACE_WITH_SVG) — Ghat steps are architecture — SVG set piece
15. `ghibli_ep04/courtyard_pillars_ep04.png` — Courtyard pillars cut-out (REPLACE_WITH_SVG) — Pillars are architecture — SVG
16. `ghibli_ep04/shrine_arch_frame_sketch.png` — Shrine arch frame (REPLACE_WITH_SVG) — Arch frame is architecture — SVG
17. `ghibli_ep06/sweet_stall.png` — Sweet stall (REPLACE_WITH_SVG) — Stall structure → SVG; keep goods as image props if needed
18. `ghibli_ep03/glimpse_ep04_shivalinga_sketch.png` — Ep04 glimpse shivalinga (REPLACE_WITH_SVG) — Complete painted glimpse scene; rebuild next-ep set in SVG+props
19. `ghibli_ep04/glimpse_ep05_cow_grove_sketch.png` — Ep05 glimpse cow grove (REPLACE_WITH_SVG) — Complete painted glimpse; rebuild SVG+props
20. `ghibli_ep05/glimpse_ep06_veranda_sketch.png` — Ep06 glimpse veranda (REPLACE_WITH_SVG) — Complete painted glimpse veranda

## Usage notes

- Ep03–04 original Ghibli scenes still composite complete courtyard / pond / thakur-ghar plates.
- Ep05–07 rewrite heavily reuses Ep06 complete backs (`ujanchar_veranda_back`, `village_lane_back`, `village_field_edge_back`) as stand-ins.
- No `ghibli_ep07` image folder exists; Ep07 borrows Ep05/Ep06 plates.

