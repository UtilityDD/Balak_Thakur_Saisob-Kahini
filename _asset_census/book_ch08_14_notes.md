# Book visual-asset census — chapters আট–চৌদ্দ (rows 13–19)

Source: `BOOK_FULL.txt` (from `book.xlsx`). **No art generated. No production code edited.**

Deliverable TSV: `book_ch08_14.tsv`

## Slice

| Book row | Chapter | Title | Episode |
|---|---|---|---|
| 13 | আট | কচ্ছপের সাথে শিশু ঠাকুরের খেলা | **Ep5** |
| 14 | নয় | গাভীকে প্রহার থেকে রাক্ষাকল্পে শিশুর সংকল্প | **Ep5** |
| 15 | দশ | পিতার নিগ্রহ থেকে জ্যেষ্ঠ ভ্রাতাকে উদ্ধার | **Ep6** |
| 16 | এগার | উদাসীন অন্যমনস্ক বালক ঠাকুরের সাথে খেলার সাথীদের ব্যবহার | **Ep6** |
| 17 | বার | খেলার সাথীকে বালক ঠাকুরের উপযুক্ত শিক্ষাদান | **Ep6** |
| 18 | তেরো | লববাবুর পাঠশালা—বালক ঠাকুরের স্বচ্ছ ভাষণ—জন্ম তারিখ | **Ep7** |
| 19 | চৌদ্দ | আনন্দ মাষ্টার—শিশু ঠাকুরের তন্ময়তা | **Ep8** (this slice only) |

**Held for the next slice:** row 20 / ch পনের *অন্তর্যামী বালকের মাতৃপ্রীতি* (sapeta, datura/kalki, mother-heart). Episode 8's production title folds that chapter in; this census does **not**.

## Counts

- **TSV data rows: 220** (plus header)
- **Unique PLACE rows: 26** (listed below)
- All 220 rows have 12 tab-separated columns.

## Pathshala canon quote

The building Labababu keeps is **not** the broken village school of common imagination. The book first paints that cliché, then denies it:

> পাঠশালা বলতেই চোখের সামনে ভেসে ওঠে ভাঙ্গা ঘর, বেড়াগুলো তার খসে পড়েছে, চালের অবস্থাও তথৈবচ―ঘরটা এক দিকে হেলে পড়ছে, কোনক্রমে দুতিনটা বাঁশ দিয়ে ঠেকা দিয়ে রাখা হয়েছে। **কিন্তু লববাবুর পাঠশালা সেরকম ছিল না।**

**Canon sentence (encode everywhere this school appears):**

> **বেশ নূতন টিনের বাংলো প্যাটার্ণের চৌচালা ঘর, বেড়ায় রং দেওয়া, বেশ গুছানো ঘরটি।**

Interior, same paragraph:

> ঘরের ভেতর তিন রকমের বসবার ব্যবস্থা রয়েছে। প্রথম শ্রেণী মেঝেতে চাটাই পেতে বসত, দ্বিতীয় শ্রেণী মাটিতে গাছা পোতা রয়েছে, তাতে বসত। তাঁর তৃতীয় শ্রেণীর জন্য বাঁশের মাচা বা বেঞ্চের মত সারি সারি মঞ্চ তৈরী করা হয়েছে। একটি ঘরেই তিনটি শ্রেণী। পরস্পর পরস্পরের দিকে পেছন ফিরে বসে পিঠে পিঠে পার্টিশন তৈরী করেছে।

- Mango tree **beside** this tin school (punishment `গাছতলা`; series canon for the set).
- Debdaru **leaves** dress the school on inspector day (not the field-end debdaru of Ep5).
- **Ep6 ch.10** “পাঠশালা থেকে ফিরে” is **this same tin school**, not a generic thatched hut.
- `ghibli_ep06/glimpse_ep07_pathshala.png` currently matches the **rejected** cliché (open thatched shed under a banyan). Replace.
- AGENT_PLAYBOOK 5P P1 “no tin sheets” is overridden **for this building only**.

`BOOK_FULL.txt` transcribes চৌচালা as `চেচালা` in this paragraph; the TSV uses **চৌচালা** (bible / Ep7 source / director quote).

## Critical canon already known (also in `later_canon_note`)

1. **Krishnanagar kachari** — kept lime-washed estate office, **not** a poor tin hut (director 2026-11-28). STO-20: tortoise + cow both here, not the Vedic house.
2. **Family Ujanchar house** — humble thatch, high brick plinth, kept, not ruined. STO-10 / STO-21.
3. **Dheki-ghar** — rice-pounding shed with a mango over the roof; **distinct** from the family veranda. Never pound chira on the porch.
4. **Pathshala** — as above. One school for Ep6 homecoming, Ep7, and Ep8’s “other boys go to pathshala”.

## Unique PLACEs (26)

**Ep5 (rows 13–14)**  
কৃষ্ণনগর কাছারি · পাশের বাড়ী (বিনয়) · কোণের ঘর · কলাবাগিচা · মাঠের শেষ · দেবদারু-তলা · নদীর ধার · জামগাছতলা · সেরেস্তা

**Ep6 (rows 15–17)**  
পারিবারিক উজানচর বাড়ী · গুপ্তস্থান · লববাবুর পাঠশালা (first mention: boys returning) · খেলার মাঠ · ঢেকী ঘর · গ্রামের গলি · খেলার সাথীর বাড়ী

**Ep7 (row 18)**  
পাঠশালার ভিতর (তিন শ্রেণী) · ভাঙ্গা পাঠশালার কল্পচিত্র (contrast only) · গাছতলা-শাস্তি · পার্শ্ববর্তী মাঠ · নন্দা মালীর ঘর · হরিশ নমর বাড়ী · বসন্তের বাড়ী · মড়ার ঘর · রান্নাঘর

**Ep8 this slice (row 19)**  
বাড়ীর মাষ্টার-পাঠ (Ananda Master at **home**, not at the pathshala)

## Category mix (220)

PLACE 26 · PERSON 50 · PROP 45 · ARCHITECTURE 14 · COSTUME 13 · OTHER 12 · FOOD 9 · LIGHT 9 · GROUND 8 · SKY 6 · PLANT 6 · TREE 5 · FAUNA 4 · WATER 4 · GRASS 3 · RITUAL 3 · WEATHER 2 · VEHICLE 1 (on foot)

No FLOWER / INSECT in this slice (datura is row 20).

## Book vs later staging (flagged in TSV, not invented as book-fact)

| TSV id | Book | Later staging |
|---|---|---|
| `ch08_other_child_prone_among_tortoises` | `উপুড় হয়ে দাঁড়িয়ে` | STO-20b: sits cross-legged |
| `ch08_prop_tipped_jhanka` | tortoises “কালকের কেনা”; no basket named | tipped jhanka |
| `ch08_person_charu_running` / `binoy_mother` | “সবাই দৌড়ে” | named in STO-20 |
| `ch09_fauna_cow` end | boy will not tell | cow comes to him; he strokes her |
| `ch10_costume_elder_printed_shirt` | আদুরে / নয়নের মণি | printed shirt ~9 |
| `ch12_prop_haystack` | “আস্তে আস্তে তাদের বাড়ী” | STO-22a L1 haystack duck — director kept |
| `ch12_prop_gamchha_treasury` | treasurer & store-keeper | spread gamchha of valuables |
| `ch12_person_gini_ma` | unnamed chira-women | caption গিন্নি মা |
| `ch12_water_roof_droplets` | urine runs off the roof into the shed | a few eave droplets on Gini Ma; never crude |
| fish count | এক কুড়ি → এক গণ্ডা | **20 → 4**, never 1 (STO-24) |

## ID pattern

`chNN_<category>_<slug>` where NN is the **defining** chapter (08=আট … 14=চৌদ্দ). Shared assets keep the first-defining id and list every `book_row` / `episodes` they touch in this slice.

`layer_recommendation`: SVG_SET | SVG_PROP | SVG_NATURE | SVG_CHARACTER | IMAGE_PROP | IMAGE_TEXTURE | SHARED.
