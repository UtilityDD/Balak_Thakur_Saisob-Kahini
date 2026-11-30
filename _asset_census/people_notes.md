# People / costume / hand-prop census notes

Sources: `BOOK_FULL.txt` (19 story chapters), `01_Series_Bible/characters.json`, `cast.ts`, `Puppet.tsx` variants, `Ep05RewriteCast.tsx`, `Ep07Cast.tsx`, Episode 6 dheki/Gini Ma blueprint, DIRECTOR_DECISIONS BAL-01..14 / BAL-26.

TSV: `_asset_census/people_costume_props.tsv`

No art in this pass — inventory only.

---

## Counts (from TSV)

| kind | rows |
|---|---|
| CHARACTER (named or recurring people / pools) | **81** |
| COSTUME | 17 |
| FOOTWEAR | 4 |
| HAIR | 11 |
| HAND_PROP | 38 |
| HELD_FOOD | 6 |
| ANIMAL_COMPANION | 9 |
| **Total rows** | **166** |

**Distinct story characters to cast on screen (principals + named secondaries, excluding anonymous crowd pools):** about **58–60** people.

Of those, **~38 already have a Puppet / Balak / animal rig** (shared `CAST`, Ep05/Ep07 episode casts, or special Balak/animal rigs).  
**~12–15 must-build NEW puppets** (P0–P1 below); another ~12 are `already_have=no` but intended as **re-tints** (`NEW_or_re_tint_*`).  
The rest are **re-tints / pool reuse** of `womanA/B`, `listenerA/B`, `villageBoyA–E`, clerks, Haricharan-type labour.

---

## Balak rules (do not violate)

- BAL-01..03: never tilak, bangles, anklets, jewellery, sacred thread.
- Hair: babies may be soft curly; from age ~5 (BAL-26 / plate) short straight side-part — not Krishna locks.
- Dress: plain white dhoti + white chadar both shoulders; barefoot.
- Divine light his alone: soft warm-white halo behind head, faint rim + ground glow, few motes; no hard rings/rays; does not pulse with breath.

---

## Shared Puppet variants already available

From `Puppet.tsx` / `cast.ts`:

- **Ages:** child / adult / elder  
- **Outfits:** kurta, vest, bare, frock, blouse  
- **Lower:** dhoti (calf / knee / hitched), saree, none  
- **Hair:** parted, tousled, balding, cropped, veil, pigtails, wrap  
- **Extras:** scarf (drape / neck / shawl / check / gamchha / waist), `print` (block shirt), `bag` (jhola), glasses, tilak, sindoor, bindi, mustache, `footwear: khadam`  
- **Hand prop slots:** bamboo (built-in), plus episode `props` maps (reedPen, palmFan, cane, umbrella, note, ladle, slate…)

**Promote to shared `CAST.ts` when Ep7/Ep5 rewrite land in main cast sheet:** Labababu, Inspector, Pandit A/B, Student3, SeniorClerk, JuniorClerk.

---

## NEW puppets still needed (vs shared variants)

Priority = first episode that needs a distinct readable face (not a silent crowd tint).

| Priority | Id | Why a new puppet (not a re-tint) |
|---|---|---|
| P0 | `ananda_master` | Ep8 lead; glasses + gentle tutor; only in characters.json |
| P0 | `fakir_mainamati` | Ep10 lead; white beard + patched ochre robe + beads |
| P0 | `nasiruddin_haji` | Ep15 lead; white beard + embroidered **cap** + tasbih (cap/beard not in HairStyle) |
| P0 | `shodashi` | Ep13 lead; child-widow; emaciated; plain white sari **without** sindoor/border of Thakurma |
| P1 | `barada_chakraborty` | Ep14 lead devotee (manifest wrongly lists Sundar) |
| P1 | `gerua_baba` | Ep19 antagonist; full gerua robe |
| P1 | `shikhadhvaj_pandit` | Ep19 pair; **shikha** + chati-chadar |
| P1 | `youth_dandy_president` | Ep19 Liberal club; silk panjabi + green lapeta (skip cigarette for kids) |
| P2 | `ajit` | Ep9 + Ep17 cousin; recurring enough to keep one face |
| P2 | `herambanath` / `shashibhushan` | Ep16–17 maternal uncles (or one strong elder + one re-tint) |
| P2 | `sudhanshu` | Ep16–17 young adult cousin + new-marriage beat |
| P2 | Full **beard** flag + **cap/fez** headgear + optional **ochre robe** silhouette | Unlocks Fakir/Haji/Gerua without one-off drawings |

### Prefer re-tint / pool (do NOT new-puppet)

| Role | Reuse |
|---|---|
| Surendra / Charu / Thakurma / Manorama / Bhagabati / Sundar | same CAST forever |
| Gini Ma (ধেকিঘর) | `CAST.womanA` (Ep6 blueprint); not Manorama |
| Women at dheki, Binoy's mother, Kamala, Sarala, dream bride, new bride, Matangini | `womanA/B` / `boudi` / `jyethi` tints |
| Village boys, pathshala pupils, Ep18 cousins | `villageBoyA–E`, `culpritFriend`, `elderBrother` (do **not** reuse elderBrother as Ep7 Student3 — already a separate face) |
| Labababu / Inspector / pandits / Student3 / clerks | already in Ep05R / Ep07 casts → promote |
| Haricharan / Kunj / fishermen / Aditya | `haricharan` / `listenerA` |
| Barada's nayeb + kachari crowd | seniorClerk + listener pool |
| Ep19 idealist youths | young adult re-tints of `friendDada` / `listenerA` + lathi |
| Crowds at haat, Durga house, boat | filler rows / PupilFillers pattern |

---

## Hand-prop list (held / fist-following)

### Already in code (reuse)

sparkler · brass bell · atap rice · flower saaji · tulsi · coconut/shell · stone bati · bamboo pole · reed pen · palm fan · jhola bag · note/paper · ten-rupee note · stitched ball · sweets · cane (whole/snapped/raised) · umbrella · slate · ladle · ledger/register · inkpot · kaviraj fish plate + milk bowl · gur-muri

### NEW hand props still needed

| Prop | First ep | Notes |
|---|---|---|
| Forehead chara (চাড়া) | 7 | Punishment; confirm look with director |
| Cloth charity bundle | 7 | Labababu → Nanda Mali's wife |
| Sapota fruit (সপেটা) | 8 | Balak → Charu |
| Datura flowers (ধুতুরা) | 8 | Called "kalki" by Balak |
| Palm-leaf manuscript | 8 | Ananda Master |
| Fakir japa-mala | 10 | Ochre sadhu |
| Tasbih | 15 | Haji continuous |
| Copper gomutra pot (তাম্রঘট) | 16 | Ep16 signature |
| Makaradhwaj vial | 13 | Hem Kaviraj gag |
| Pot + snake | 19 | Assassination attempt |
| Thread bundles (haat) | 9 | Optional atmosphere |
| Peacock-boat (dream) | 11 | Prop/set hybrid |
| Deer-skin asana | 15 | Under seated Balak in hut |

Footwear note: **khadam** (Surendra Ep6) and **leather shoes** (Inspector Ep7) exist; Balak always barefoot.

---

## Episode → first-appearance map (principals)

| Ep | Chapter(s) | New people / costume beats |
|---|---|---|
| 1 | জন্ম / কালীপূজা | Family, priests, Pagol, dhaki, goat; ghomta; gamchha waist; pattavastra |
| 2 | ষষ্ঠী / গোসাপ | Surendra+Charu+baby; cow, go-shaap, dog/jackal |
| 3 | পাঁচ বছরের তত্ত্ব | Girls + saaji; Balak plate age 5 |
| 4 | মূর্তি / নারিকেলোদক | Harendra, Jyethi, purohit; coconut |
| 5 | কচ্ছপ / গাভী | Binoy, Haricharan, clerks; bamboo, reed pen, fan; gamchha |
| 6 | দাদা / খেলার সাথী | Elder brother printed shirt; village boys; Gini Ma; boudi; khadam; ball/money |
| 7 | লববাবু | Labababu, Inspector (+shoes+umbrella), pandits, cane, chara, fish plate |
| 8 | আনন্দ মাষ্টার / মাতৃপ্রীতি | **Ananda Master**; sapota; datura |
| 9 | গয়ালী হাট | Ajit, Ambikanath, Kamala, Aditya, haat crowd |
| 10 | ময়নামতীর ফকির | **Fakir** (ochre, beads, beard) |
| 11 | ময়ূরপঙ্খী স্বপ্ন | Dream bride; peacock boat |
| 12 | একই মন্ত্র | Chinibhai; seeker; Matangini |
| 13 | ষোড়শী | **Shodashi** widow white; Hem Kaviraj |
| 14 | বরদা | **Barada**; nayeb; kachari staff |
| 15 | নাসিরুদ্দিন হাজী | **Haji** (cap, tasbih); fishermen; foxes+cobra |
| 16 | শারদীয়া দুর্গা | Maternal house uncles; copper pot; crowds |
| 17 | বিজয়া নৌকা | Kunj majhi; Sudhanshu + bride; Ajit again |
| 18 | খেলায় বিভূতি | Cousin boys; mad bull |
| 19 | অপবাদ / ক্ষমা | Youth clubs; **gerua baba**; **shikhadhvaj**; pot-snake |

---

## Reuse flags (same face across episodes)

- **Surendra** = Babukaka = Surenbabu → one Puppet  
- **Charu** = Nani = Ma → one Puppet  
- **Gini Ma** ≠ Manorama → womanA stand-in  
- **Dada** = elderBrother only in Ep6 (not Ep7 Student3)  
- **Labababu / Inspector** Ep7 only as principals (Inspector does not return)  
- **Ananda Master** Ep8 (glimpse from Ep7 outro)  
- **Village boys** pool feeds Ep6 play, Ep7 pupils, Ep18 cousins  
- **Purohit** = Bhagabati type (tilak OK) — never on Balak  
- **Clerks** Ep5 can tint for Ep14 kachari  
- **Haricharan** labour type → fishermen / majhi  
