# -*- coding: utf-8 -*-
"""Merge census TSVs + canon places into one HTML review page. No art generated."""
from __future__ import annotations

import csv
import html
import json
from collections import Counter
from pathlib import Path

ROOT = Path(r"C:\Dipankar\Balak_Thakur_Production\_asset_census")
PROD = Path(r"C:\Dipankar\Balak_Thakur_Production")
SRC_ROOT = PROD / "remotion_studio" / "src"
IMG_ROOT = PROD / "remotion_studio" / "public" / "images"
OUT_MAIN = Path(r"C:\Dipankar\Balak_Thakur_AI_Studio\02_Shared_Assets\SVG_ImageProp_Library_REVIEW.html")
OUT_PROD = ROOT / "SVG_ImageProp_Library_REVIEW.html"
TEMPLATE = ROOT / "review_template.html"


def read_tsv(name: str) -> list[dict]:
    p = ROOT / name
    if not p.exists():
        return []
    with p.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f, delimiter="\t"))


def esc(s) -> str:
    return html.escape("" if s is None else str(s))


def pick(d: dict, *keys: str) -> str:
    for k in keys:
        if k in d and d[k] not in (None, ""):
            return str(d[k]).strip()
    return ""


def svg_link(rel_file: str, export: str = "") -> dict | None:
    rel = (rel_file or "").replace("\\", "/")
    if not rel:
        return None
    if rel.startswith("src/"):
        rel = "remotion_studio/" + rel
    abs_path = PROD / rel.replace("/", "\\")
    src_rel = ""
    if "/src/" in rel:
        src_rel = rel.split("/src/", 1)[-1]
    elif rel.startswith("src/"):
        src_rel = rel[4:]
    return {
        "file": rel,
        "fileName": Path(rel).name,
        "name": Path(rel).name,
        "export": export,
        "href": ("/svg/" + src_rel) if src_rel else "",
        "cursor": "vscode://file/" + str(abs_path).replace("\\", "/"),
        "exists": abs_path.is_file(),
    }


def img_link(rel_path: str) -> tuple[str, bool]:
    rel = (rel_path or "").replace("\\", "/")
    if not rel or rel.startswith("(missing)"):
        return "", False
    marker = "public/images/"
    web = ""
    if marker in rel:
        web = "/img/" + rel.split(marker, 1)[-1]
        abs_path = IMG_ROOT / rel.split(marker, 1)[-1].replace("/", "\\")
    elif rel.startswith("images/"):
        web = "/img/" + rel.split("images/", 1)[-1]
        abs_path = IMG_ROOT / rel.split("images/", 1)[-1].replace("/", "\\")
    else:
        return "", False
    return web, abs_path.is_file()


# ---------------------------------------------------------------------------
# Canon places (from canon_consistency.md — later description wins)
# ---------------------------------------------------------------------------
PLACES = [
    {"id": "medinimandal_village", "bn": "মেদিনীমণ্ডল", "en": "Medinimandal village", "first": "দুই", "full": "দুই",
     "rule": "Station, post, bazaar; no high school, no thana; tol + maktab. Padma on the south. High plinth houses.",
     "eps": "1, 2", "not": "Ujanchar; Bikrampur natal village", "status": "HAVE_SVG"},
    {"id": "vedic_house", "bn": "বৈদিক বাড়ী", "en": "Vedic house", "first": "এক / দুই", "full": "দুই",
     "rule": "Twelve-brother priest house. Mandap left of gate, baithakkhana opposite, courtyard, kitchen yard, shrine, pond. STO-02/03. Never a village hut.",
     "eps": "1–4", "not": "Matulalaya; Ujanchar house; kachari", "status": "HAVE_SVG + FULL_BG_REPLACE"},
    {"id": "vedic_pond", "bn": "বৈদিক পুকুর (মান্দার)", "en": "Vedic pond + mandar", "first": "ছয়", "full": "ছয়",
     "rule": "House pond, mandar on the bank, brick ghat. STO-19.",
     "eps": "4", "not": "Matulalaya pond; Titash; Padma", "status": "HAVE_FULL_BG_REPLACE"},
    {"id": "vedic_shrine", "bn": "ঠাকুরঘর", "en": "Family shrine room", "first": "ছয়", "full": "ছয়",
     "rule": "Interior shrine for Gobinda / coconut-water. SVG walls + image-prop khat.",
     "eps": "4", "not": "Kali mandap (courtyard)", "status": "HAVE_FULL_BG_REPLACE"},
    {"id": "bikrampur_natal", "bn": "মাতুলালয় / শিরোমণি ঠাকুরবাড়ী", "en": "Charu natal / maternal house", "first": "এক", "full": "এক + চব্বিশ",
     "rule": "Bikrampur. Houses 7–8 hat above road; monsoon islands; duli/palki in winter. Durga Puja later. NOT the Vedic house.",
     "eps": "9, 16–18", "not": "Vedic house; Ujanchar house", "status": "MISSING"},
    {"id": "ujanchar_village", "bn": "উজানচর কৃষ্ণনগর", "en": "Ujanchar / Krishnanagar (one village)", "first": "চার", "full": "চার, সতের",
     "rule": "One place, two names. Dense jungle. Titash, not Padma. Family house, kachari, pathshala, field all here.",
     "eps": "2, 5–8, 10, 12, 14, 15", "not": "Medinimandal; two separate towns", "status": "HAVE_SVG"},
    {"id": "ujanchar_family_house", "bn": "উজানচর সংসার বাড়ী", "en": "Ujanchar family house", "first": "চার", "full": "চার + director 28 Nov",
     "rule": "Humble KEPT thatch, high brick plinth, smooth plaster. STO-10. NOT the later poor tin hut of age 10.",
     "eps": "2, 5–8", "not": "ashram_tin_hut; Labababu pathshala; Vedic house", "status": "HAVE_SVG + FULL_BG_REPLACE"},
    {"id": "ujanchar_courtyard", "bn": "উঠোন (লেবু গাছ)", "en": "Lemon-tree courtyard", "first": "চার", "full": "চার",
     "rule": "Go-saap under lemon; bamboo fence; jungle beyond. STO-11. Not a beach.",
     "eps": "2", "not": "Dheki courtyard", "status": "HAVE_SVG"},
    {"id": "ujanchar_kitchen", "bn": "উজানচর রান্নাঘর", "en": "Family kitchen / hearth", "first": "তেরো", "full": "তেরো",
     "rule": "Biru cooks because মা ছুঁতে পারেন না. Need a real kitchen, not the veranda plate.",
     "eps": "7", "not": "Family veranda", "status": "STAND_IN_WRONG"},
    {"id": "binoy_house", "bn": "বিনয়ের বাড়ী", "en": "Binoy's house", "first": "আট", "full": "আট",
     "rule": "Next door to kachari. Kept humble thatch, high plinth. Corner room for tortoises.",
     "eps": "5", "not": "Family house roof; ashram tin hut", "status": "HAVE_FULL_BG_REPLACE"},
    {"id": "kachari_krishnanagar", "bn": "কৃষ্ণনগর কাছারি / রূপবাবুর কাছারি", "en": "Krishnanagar / Rupbabu kachari", "first": "আট", "full": "বাইশ",
     "rule": "Kept lime-washed estate office. Later the same compound is shown as Rupbabu's rajsik office across the road from the poor tin hut. NEVER ruined brick, NEVER family thatch, NEVER the pathshala.",
     "eps": "5, 6, 10, 14, 15", "not": "ashram_tin_hut; Labababu school; family house", "status": "HAVE_SVG + FULL_BG_REPLACE"},
    {"id": "kachari_banana_grove", "bn": "কাছারির পেছনের কলাবাগিচা", "en": "Banana grove behind kachari", "first": "নয়", "full": "নয়",
     "rule": "Cucumber vine; cow; Haricharan with bamboo from the back door.",
     "eps": "5", "not": "Other banana clumps", "status": "PARTIAL"},
    {"id": "quiet_three", "bn": "কলাবাগিচা / দেবদারু / জাম", "en": "Three quiet places at six", "first": "নয়", "full": "নয়",
     "rule": "Banana grove; debdaru at field's end; jamun on Titash bank. Green grass.",
     "eps": "5", "not": "Padma bank", "status": "PARTIAL (jamun river MISSING plate)"},
    {"id": "playing_field", "bn": "খেলার মাঠ", "en": "Playing field", "first": "বার", "full": "বার",
     "rule": "Games, sweet stall, friend's house, treasurer. Green field, not sunset desert.",
     "eps": "6", "not": "Gayali haat; orange outro plate", "status": "HAVE_SVG + FULL_BG_REPLACE"},
    {"id": "dheki_ghar", "bn": "ঢেকীঘর", "en": "Rice-pounding shed", "first": "বার", "full": "বার",
     "rule": "Open thatch shed, mango over the roof, women pounding chire, purity rule. NEVER the family veranda.",
     "eps": "6", "not": "Ujanchar veranda; pathshala", "status": "STAND_IN_WRONG"},
    {"id": "friend_house", "bn": "বন্ধুর বাড়ী", "en": "Friend's house (boudi)", "first": "বার", "full": "বার",
     "rule": "Ten-rupee note is the friend's elder brother's; boudi lives here.",
     "eps": "6", "not": "Family house", "status": "STAND_IN_WRONG (floating cut-out)"},
    {"id": "lababu_pathshala", "bn": "লববাবুর টিনের চৌচালা পাঠশালা", "en": "Labababu tin chouchala pathshala", "first": "দশ (named)", "full": "তেরো",
     "rule": "NEW tin bungalow-pattern chouchala, painted bera, three tiers (chatAi / gachha / machan), mango beside, debdaru leaves on inspector day. Every earlier 'পাঠশালা' shot is THIS building — including Ep6 return-from-school and outro.",
     "eps": "6, 7, 8", "not": "Broken thatch school; ashram_tin_hut; Ananda home tuition", "status": "STAND_IN_WRONG (thatch glimpse) / SVG set exists"},
    {"id": "ananda_home_tuition", "bn": "আনন্দ মাষ্টার (বাড়িতে)", "en": "Ananda Master home tuition", "first": "শিক্ষকের নিবেদন", "full": "চৌদ্দ",
     "rule": "NOT a school. Master comes to the Ujanchar family house. High school in the preface is later and undescribed.",
     "eps": "8", "not": "Labababu pathshala; high school", "status": "MISSING puppet (reuse family house)"},
    {"id": "gayali_haat", "bn": "গয়ালী মান্দ্রার হাট", "en": "Gayali Mandra haat", "first": "ষোল", "full": "ষোল",
     "rule": "Tuesday only, huge market, canal ringed with boats. Not Medinimandal's tiny bazaar.",
     "eps": "9, 17", "not": "Medinimandal bazaar; playing field", "status": "MISSING"},
    {"id": "mainamati", "bn": "ময়নামতী পাহাড়", "en": "Mainamati hill (establish)", "first": "সতের", "full": "সতের",
     "rule": "Fakir lives at the foot of the hill; diksha happens at Ujanchar, not on the hill.",
     "eps": "10", "not": "Ujanchar itself", "status": "MISSING"},
    {"id": "ashram_tin_hut", "bn": "বালকের ক্ষুদ্র টিন চৌচালা", "en": "Age-10 poor tin teaching hut", "first": "সতের (কুঁড়ে)", "full": "বাইশ",
     "rule": "Homemade bamboo posts, kanchi bera, tin roof, gobar floor, madhavi lata, opposite Rupbabu kachari. NOT Labababu's neat school. NOT the family thatch house of eps 2–8.",
     "eps": "10, 12, 14, 15", "not": "Family house; Labababu pathshala; kachari", "status": "MISSING"},
    {"id": "peacock_boat_dream", "bn": "ময়ূরপঙ্খী নৌকা (স্বপ্ন)", "en": "Peacock-prow boat (dream)", "first": "আঠারো", "full": "আঠারো",
     "rule": "Dream only. Waking visit is a Comilla village house.",
     "eps": "11", "not": "Real Gayali/Bijoya boats", "status": "MISSING"},
    {"id": "comilla_village", "bn": "কুমিল্লা জেলার গ্রাম", "en": "Comilla village house", "first": "আঠারো", "full": "আঠারো",
     "rule": "Ordinary grihastha house. Not Vedic, not kachari.",
     "eps": "11", "not": "Ujanchar; matulalaya", "status": "MISSING"},
    {"id": "shodashi_house", "bn": "ষোড়শীর বাড়ী (মুন্সীগঞ্জ)", "en": "Shodashi house, Munshiganj", "first": "একুশ", "full": "একুশ",
     "rule": "Middle-class sickroom. Palace garden is her dream, not a real set.",
     "eps": "13", "not": "Ashram hut; Vedic house", "status": "MISSING"},
    {"id": "matulalaya_durga", "bn": "মাতুলালয়ে শারদীয়া দুর্গা", "en": "Maternal Durga Puja", "first": "চব্বিশ", "full": "চব্বিশ",
     "rule": "Same Bikrampur maternal house. Mandap, goyal, gomutra, shiuli, sthal-padma, packed baithakkhana.",
     "eps": "16", "not": "Vedic Kali mandap", "status": "MISSING"},
    {"id": "bijoya_canal", "bn": "বিজয়ার খাল / ডুবন্ত নৌকা", "en": "Bijoya canal + sinking boat", "first": "পঁচিশ", "full": "পঁচিশ",
     "rule": "Sharad moon, ripe paddy, full khal, empty Gayali haatkhala, three-malla boat, miraculous rescue.",
     "eps": "17", "not": "Padma; Titash", "status": "MISSING"},
    {"id": "dhaleshwari_village", "bn": "ধলেশ্বরী-তীরের গ্রাম", "en": "Dhaleshwari village (finale)", "first": "আটাশ", "full": "আটাশ",
     "rule": "A NEW village: kash grass, jungle, youth sabha, dawn ghat, gerua boat. Not Ujanchar, not Medinimandal.",
     "eps": "19", "not": "Ujanchar; Medinimandal", "status": "MISSING"},
    {"id": "titash_ujanchar", "bn": "তিতাস নদীর তীর (উজানচর)", "en": "Titash bank at Ujanchar", "first": "সতের", "full": "সতের",
     "rule": "Ujanchar's river is the Titash, not the Padma. Jamun bank, night fishing, walk-on-water, fire-globe from the kachari toward the river.",
     "eps": "5, 10, 15", "not": "Padma at Medinimandal; Gayali canal; Dhaleshwari", "status": "STAND_IN (Padma plate + jamun cut-out)"},
    {"id": "holde", "bn": "হলদে", "en": "Holde (Dashahara landing)", "first": "পঁচিশ", "full": "পঁচিশ",
     "rule": "A PLACE on the Gayali canal, not the colour yellow. Bijoya outing landing.",
     "eps": "17", "not": "Yellow grade / colour; Gayali haat itself", "status": "MISSING"},
    {"id": "sutika_room", "bn": "আঁতুড়ঘর / সুতিকা ঘর", "en": "Lying-in / birth room", "first": "দুই", "full": "দুই",
     "rule": "Inner house of the Vedic compound. Birth of Balak. Fox later enters a related nursery wall in Ep2.",
     "eps": "1, 2", "not": "Baithakkhana; shrine", "status": "HAVE_SVG"},
]

PLACE_FILES = {
    "medinimandal_village": [
        "remotion_studio/src/cinematic/sets/S01_DaySets.tsx",
        "remotion_studio/src/cinematic/sets/Exteriors.tsx",
    ],
    "vedic_house": [
        "remotion_studio/src/cinematic/sets/S01_DaySets.tsx",
        "remotion_studio/src/cinematic/sets/VedicHouseDay.tsx",
        "remotion_studio/src/cinematic/sets/Interiors.tsx",
        "remotion_studio/src/cinematic/sets/Sacred.tsx",
    ],
    "vedic_pond": ["remotion_studio/src/cinematic/sets/VedicHouseDay.tsx"],
    "vedic_shrine": ["remotion_studio/src/cinematic/sets/VedicHouseDay.tsx"],
    "ujanchar_village": [
        "remotion_studio/src/cinematic/sets/UjancharHouse.tsx",
        "remotion_studio/src/cinematic/sets/UjancharVillageField.tsx",
    ],
    "ujanchar_family_house": ["remotion_studio/src/cinematic/sets/UjancharHouse.tsx"],
    "ujanchar_courtyard": ["remotion_studio/src/cinematic/sets/UjancharHouse.tsx"],
    "binoy_house": ["remotion_studio/src/cinematic/sets/KrishnanagarKachari.tsx"],
    "kachari_krishnanagar": ["remotion_studio/src/cinematic/sets/KrishnanagarKachari.tsx"],
    "kachari_banana_grove": ["remotion_studio/src/cinematic/sets/KrishnanagarKachari.tsx"],
    "quiet_three": ["remotion_studio/src/cinematic/sets/KrishnanagarKachari.tsx"],
    "playing_field": ["remotion_studio/src/cinematic/sets/UjancharVillageField.tsx"],
    "friend_house": ["remotion_studio/src/cinematic/sets/UjancharVillageField.tsx"],
    "lababu_pathshala": ["remotion_studio/src/cinematic/sets/LababuPathshala.tsx"],
    "ananda_home_tuition": ["remotion_studio/src/cinematic/sets/UjancharHouse.tsx"],
    "titash_ujanchar": ["remotion_studio/src/cinematic/sets/Exteriors.tsx"],
    "sutika_room": ["remotion_studio/src/cinematic/sets/S05_Sets.tsx"],
}

CANON_RULES = [
    ("CAN-01 Pathshala", "Ep6 names পাঠশালা with no building. Ep7 describes a NEW tin bungalow chouchala. Every pathshala shot, including Ep6's return-from-school and outro, is that tin school — never a broken thatch shed."),
    ("CAN-02 Two tin roofs", "Labababu's school is neat, new, painted. Balak's age-10 teaching hut is poor, homemade, covered in madhavi lata, across the road from Rupbabu's kachari. They are not the same building."),
    ("CAN-03 Kachari", "Father's workplace is a kept lime-washed estate office (director 28 Nov). Later chapters add Rupbabu's staff and power — same compound, never a ruined shed, never the family house."),
    ("CAN-04 Ananda Master", "He comes to the Ujanchar family house. Ep8 is not a second school. The high school in the teacher's preface is later and has no childhood-chapter architecture."),
    ("CAN-05 Family house vs later hut", "Ujanchar home of eps 2–8 is humble KEPT thatch on a high brick plinth. The poor tin hut appears around age 8–10. Do not dress Ep5/6 as that hut."),
    ("CAN-06 Vedic house", "Medinimandal ancestral house for eps 1–4 (Ep3 is here, STO-18 — not Ujanchar). Mandap, courtyard, pond, shrine."),
    ("CAN-07 Dheki-ghar", "A thatched pounding shed under a mango, not the family veranda (current Ep6 Ghibli stand-in is wrong)."),
    ("CAN-08 Haat vs bazaar", "Gayali Mandra haat is a named Tuesday market on a canal. Medinimandal's tiny bazaar in Ep1 is a different place."),
    ("CAN-09 Rivers", "Padma at Medinimandal; Titash at Ujanchar; Gayali canal; Bijoya canal; Dhaleshwari at the finale. Do not paint one generic river."),
    ("CAN-10 Balak", "Never Krishna-like: no tilak, bangles, anklets, jewellery, sacred thread. Restrained halo only."),
    ("CAN-11 Bengal", "Early 1900s East Bengal: thick green, water, beautiful sky, flowers, beautiful people. Default ground is grass, not dry orange dirt."),
    ("CAN-12 No complete BG", "Zoom quality on full painted scenes is restricted. Camera worlds are SVG architecture + IMAGE PROPS (alpha cut-outs) + IMAGE TEXTURES (sky / grass / water / paper washes). Never a complete painted house+horizon as the set."),
]

# ---------------------------------------------------------------------------
# Merge item rows
# ---------------------------------------------------------------------------
items: list[dict] = []


def add_item(**kw):
    items.append({
        "id": kw.get("id", ""),
        "bn": kw.get("bn", ""),
        "en": kw.get("en", ""),
        "cat": kw.get("cat", "OTHER"),
        "layer": kw.get("layer", ""),
        "source": kw.get("source", ""),
        "eps": kw.get("eps", ""),
        "status": kw.get("status", ""),
        "have": kw.get("have", ""),
        "notes": kw.get("notes", ""),
        "group": kw.get("group", "item"),
        "links": kw.get("links") or [],
        "img": kw.get("img", ""),
        "href": kw.get("href", ""),
        "cursor": kw.get("cursor", ""),
        "file": kw.get("file", ""),
        "exists": kw.get("exists", True),
    })


# Book nouns
for row in (
    read_tsv("book_ch01_07.tsv")
    + read_tsv("book_ch08_14.tsv")
    + read_tsv("book_ch15_21.tsv")
    + read_tsv("book_ch22_28.tsv")
):
    add_item(
        id=pick(row, "id"),
        bn=pick(row, "bn_name"),
        en=pick(row, "en_name"),
        cat=pick(row, "category") or "OTHER",
        layer=pick(row, "layer_recommendation"),
        source="BOOK",
        eps=pick(row, "episodes"),
        status="",
        have="",
        notes=" | ".join(x for x in [
            pick(row, "detail_from_book")[:220],
            ("Canon: " + pick(row, "later_canon_note")) if pick(row, "later_canon_note") else "",
            ("“" + pick(row, "quote_bn")[:80] + "”") if pick(row, "quote_bn") else "",
        ] if x),
        group="book",
    )

for row in read_tsv("nature_life.tsv"):
    have = pick(row, "already_have")
    st = {"yes": "HAVE", "partial": "PARTIAL", "no": "MISSING"}.get(have.lower(), have.upper() or "—")
    add_item(
        id=pick(row, "id"),
        bn=pick(row, "bn_name"),
        en=pick(row, "en_name"),
        cat=pick(row, "kind") or "NATURE",
        layer=pick(row, "layer_recommendation"),
        source=pick(row, "source"),
        eps=pick(row, "episodes"),
        status=st,
        have=pick(row, "have_where"),
        notes=pick(row, "notes"),
        group="nature",
    )

for row in read_tsv("people_costume_props.tsv"):
    have = pick(row, "already_have")
    st = {"yes": "HAVE", "partial": "PARTIAL", "no": "MISSING"}.get(have.lower(), have.upper() or "—")
    add_item(
        id=pick(row, "id"),
        bn=pick(row, "bn_name"),
        en=pick(row, "en_name"),
        cat=pick(row, "kind") or "PERSON",
        layer=pick(row, "layer_recommendation"),
        source="BOOK+EXISTING",
        eps=pick(row, "episodes"),
        status=st,
        have=pick(row, "have_where"),
        notes=pick(row, "notes"),
        group="people",
    )

svg_rows = [
    row for row in read_tsv("have_svg.tsv")
    if pick(row, "file").lower().endswith((".tsx", ".ts", ".jsx", ".js"))
]
svg_by_export: dict[str, dict] = {}
svg_by_file: dict[str, dict] = {}
for row in svg_rows:
    link = svg_link(pick(row, "file"), pick(row, "export_name"))
    if pick(row, "export_name"):
        svg_by_export[pick(row, "export_name").lower()] = row
    fname = Path(pick(row, "file")).name.lower()
    if fname:
        svg_by_file[fname] = row
    add_item(
        id=pick(row, "id"),
        bn=pick(row, "bn_name"),
        en=pick(row, "en_name") or pick(row, "export_name"),
        cat="HAVE_SVG",
        layer="SVG",
        source="EXISTING",
        eps=pick(row, "used_in_episodes"),
        status="HAVE_SVG",
        have=pick(row, "file") + " · " + pick(row, "export_name"),
        notes=pick(row, "notes"),
        group="have_svg",
        links=[link] if link else [],
        href=(link or {}).get("href", ""),
        cursor=(link or {}).get("cursor", ""),
        file=pick(row, "file"),
        exists=(link or {}).get("exists", False),
    )


def links_from_have_where(where: str) -> list[dict]:
    found: list[dict] = []
    seen = set()
    blob = where.replace(",", ";").replace("|", ";")
    for token in blob.split(";"):
        token = token.strip()
        if not token:
            continue
        export = token.split(".")[-1].strip().split()[0] if token else ""
        row = svg_by_export.get(export.lower()) if export else None
        if row is None:
            for part in token.replace("\\", "/").split("/"):
                if part.lower().endswith(".tsx"):
                    row = svg_by_file.get(part.lower())
                    break
        if row is None:
            continue
        key = pick(row, "file") + "::" + pick(row, "export_name")
        if key in seen:
            continue
        seen.add(key)
        link = svg_link(pick(row, "file"), pick(row, "export_name"))
        if link:
            found.append(link)
        if len(found) >= 4:
            break
    return found

images = read_tsv("have_images.tsv")
# Active-ish rows: skip deep archive unless STAND_IN or REPLACE
image_review = []
for row in images:
    role = pick(row, "recommended_role")
    path = pick(row, "path")
    if role in ("ARCHIVE",) and "s2_ep01" in path:
        continue
    if role == "ARCHIVE" and any(x in path for x in ("/raw", "raw_x4", "raw_original", "_before", "_replaced")):
        continue
    image_review.append(row)
    img, img_ok = img_link(path)
    add_item(
        id=pick(row, "id"),
        bn=pick(row, "bn_name"),
        en=pick(row, "en_name"),
        cat="IMAGE",
        layer=role,
        source="EXISTING",
        eps=pick(row, "used_in_episodes"),
        status=role,
        have=path,
        notes=pick(row, "reason") + " — " + pick(row, "notes"),
        group="images",
        img=img,
        href=img,
        exists=img_ok,
    )

usage = read_tsv("episode_usage.tsv")

# Dedupe by id keeping first
seen = set()
uniq = []
for it in items:
    k = it["id"] or (it["bn"] + "|" + it["en"])
    if k in seen:
        continue
    seen.add(k)
    uniq.append(it)
items = uniq

for it in items:
    if it.get("links"):
        continue
    extra = links_from_have_where(it.get("have") or "")
    if extra:
        it["links"] = extra
        it["href"] = extra[0].get("href", "")
        it["cursor"] = extra[0].get("cursor", "")
        it["file"] = extra[0].get("file", "")
        it["exists"] = extra[0].get("exists", False)
    img, img_ok = img_link(it.get("have") or "")
    if img and not it.get("img"):
        it["img"] = img
        it["exists"] = img_ok

c_img = Counter(pick(r, "recommended_role") for r in image_review)

places_out = []
for p in PLACES:
    links = []
    for f in PLACE_FILES.get(p["id"], []):
        link = svg_link(f)
        if link:
            links.append(link)
    rec = dict(p)
    rec["links"] = links
    rec["href"] = links[0]["href"] if links else ""
    rec["cursor"] = links[0]["cursor"] if links else ""
    rec["file"] = links[0]["file"] if links else ""
    rec["exists"] = links[0]["exists"] if links else False
    rec["name"] = p["en"]
    places_out.append(rec)

svgs_out = []
for row in svg_rows:
    link = svg_link(pick(row, "file"), pick(row, "export_name")) or {}
    svgs_out.append({
        "id": pick(row, "id"),
        "bn": pick(row, "bn_name"),
        "en": pick(row, "en_name") or pick(row, "export_name"),
        "export": pick(row, "export_name"),
        "file": pick(row, "file"),
        "fileName": Path(pick(row, "file")).name,
        "category": pick(row, "category"),
        "eps": pick(row, "used_in_episodes"),
        "notes": pick(row, "notes"),
        "href": link.get("href", ""),
        "cursor": link.get("cursor", ""),
        "exists": link.get("exists", False),
        "name": Path(pick(row, "file")).name,
    })

images_out = []
for r in image_review:
    path = pick(r, "path")
    img, img_ok = img_link(path)
    images_out.append({
        "id": pick(r, "id"),
        "bn": pick(r, "bn_name"),
        "en": pick(r, "en_name"),
        "path": path,
        "role": pick(r, "recommended_role"),
        "reason": pick(r, "reason"),
        "notes": pick(r, "notes"),
        "eps": pick(r, "used_in_episodes"),
        "img": img,
        "href": img,
        "exists": img_ok,
        "_q": " ".join([path, pick(r, "bn_name"), pick(r, "en_name"), pick(r, "recommended_role"), pick(r, "reason")]).lower(),
    })

usage_out = []
for r in usage:
    pid = pick(r, "place_id") or pick(r, "episode") + "-" + pick(r, "scene")
    usage_id = "use-" + pick(r, "episode") + "-" + pick(r, "scene") + "-" + pid
    usage_out.append({
        "id": usage_id,
        "episode": pick(r, "episode"),
        "scene": pick(r, "scene"),
        "place_id": pick(r, "place_id"),
        "place_bn": pick(r, "place_bn"),
        "set": pick(r, "set_component_or_plate"),
        "status": pick(r, "status"),
        "problem": pick(r, "problem"),
        "bn": pick(r, "place_bn"),
        "en": pick(r, "place_id"),
        "notes": pick(r, "problem"),
    })

for it in items:
    it["_q"] = " ".join([
        it.get("id", ""), it.get("bn", ""), it.get("en", ""), it.get("cat", ""),
        it.get("layer", ""), it.get("notes", ""), it.get("have", ""),
    ]).lower()

lib = {
    "generated": "2026-11-30",
    "canon": CANON_RULES,
    "places": places_out,
    "items": items,
    "svgs": svgs_out,
    "images": images_out,
    "usage": usage_out,
    "imageRoles": dict(c_img),
}

template = TEMPLATE.read_text(encoding="utf-8")
html_out = template.replace("window.LIB = %%LIB_JSON%%;", "window.LIB = null;")
if "%%LIB_JSON%%" in html_out:
    html_out = html_out.replace("%%LIB_JSON%%", "null")

OUT_MAIN.parent.mkdir(parents=True, exist_ok=True)
json_text = json.dumps(lib, ensure_ascii=False)
(OUT_MAIN.parent / "library_review_data.json").write_text(json_text, encoding="utf-8")
(ROOT / "library_review_data.json").write_text(json_text, encoding="utf-8")
OUT_MAIN.write_text(html_out, encoding="utf-8")
OUT_PROD.write_text(html_out, encoding="utf-8")
print("items", len(items))
print("places", len(places_out))
print("svgs", len(svgs_out), "files", len({s["file"] for s in svgs_out}))
print("images", len(images_out), "with file", sum(1 for x in images_out if x["exists"]))
print("usage", len(usage_out))
print("svg exists", sum(1 for s in svgs_out if s["exists"]), "/", len(svgs_out))
print("wrote", OUT_MAIN)
print("bytes", OUT_MAIN.stat().st_size)
