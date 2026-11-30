# -*- coding: utf-8 -*-
"""Build have_images.tsv + have_images_notes.md from EXISTING_IMAGES.txt + ghibli_pipeline usage."""
from __future__ import annotations

import os
import re
from collections import defaultdict

census = r"C:\Dipankar\Balak_Thakur_Production\_asset_census\EXISTING_IMAGES.txt"
src_root = r"C:\Dipankar\Balak_Thakur_Production\remotion_studio\src\ghibli_pipeline"
out_tsv = r"C:\Dipankar\Balak_Thakur_Production\_asset_census\have_images.tsv"
out_md = r"C:\Dipankar\Balak_Thakur_Production\_asset_census\have_images_notes.md"

rows = []
with open(census, encoding="utf-8") as f:
    for line in f:
        line = line.rstrip("\r\n")
        if not line.strip():
            continue
        parts = line.split(None, 2)
        if len(parts) < 3:
            continue
        status, size, rel = parts[0], parts[1], parts[2].strip().replace("\\", "/")
        if not (rel.startswith("ghibli_ep") or rel.startswith("s2_ep01")):
            continue
        rows.append({"status": status, "size": int(size), "rel": rel})

usage: dict[str, set[str]] = defaultdict(set)
ep_pat = re.compile(r"episode0?(\d+)")
img_pat = re.compile(r"images/(ghibli_ep[^\"'\s]+)")
for root, _dirs, files in os.walk(src_root):
    for fn in files:
        if not fn.endswith((".ts", ".tsx", ".md", ".js", ".jsx")):
            continue
        path = os.path.join(root, fn)
        rel_src = os.path.relpath(path, src_root).replace("\\", "/")
        m = ep_pat.search(rel_src)
        ep = m.group(1) if m else None
        try:
            text = open(path, encoding="utf-8", errors="ignore").read()
        except OSError:
            continue
        for im in img_pat.findall(text):
            usage[im].add(ep if ep else "shared")

NAMES = {
    "card_intro_bg_sketch": ("কার্ড ভূমিকা পটভূমি", "Intro card background"),
    "card_outro_padma_sketch": ("পদ্মা আউটরো কার্ড", "Outro Padma card background"),
    "card_source_bg_sketch": ("উৎস কার্ড পটভূমি", "Source card background"),
    "courtyard_back_sketch": ("অঙ্গন পিছনের দেয়াল", "Courtyard back wall (complete BG)"),
    "courtyard_floor_sketch": ("অঙ্গন মেঝে", "Courtyard floor wash"),
    "far_trees_sketch": ("দূরের গাছের সারি", "Far tree strip"),
    "glimpse_ep04_shivalinga_sketch": ("পর্ব ৪ ঝলক শিবলিঙ্গ", "Ep04 glimpse shivalinga"),
    "prop_dala_basket": ("ডালা ঝুড়ি", "Dala offering basket"),
    "prop_ground_saji_a": ("মাটির সাজি ক", "Ground flower tray A"),
    "prop_ground_saji_b": ("মাটির সাজি খ", "Ground flower tray B"),
    "prop_pidi_sketch": ("পিঁড়ি", "Low wooden seat (pidi)"),
    "sky_dawn_sharad": ("শরৎ ভোর আকাশ", "Sharad dawn sky"),
    "sky_morning_gold": ("সকালের সোনালি আকাশ", "Morning gold sky"),
    "sky_sharad_dawn": ("শরৎ ভোর আকাশ", "Sharad dawn sky"),
    "tree_jaba_sketch": ("জবা গাছ", "Jaba (hibiscus) tree"),
    "tree_jhumko_sketch": ("ঝুমকো গাছ", "Jhumko tree"),
    "tree_shiuli_sketch": ("শিউলি গাছ", "Shiuli tree"),
    "tulsi_mancha_sketch": ("তুলসী মঞ্চ", "Tulsi mancha"),
    "watercolor_paper_grain": ("জলরঙ কাগজের দানা", "Watercolor paper grain"),
    "ants_cutaway_vignette_sketch": ("পিঁপড়ে কাটঅ্যাওয়ে", "Ants cutaway vignette"),
    "banana_clump_pond_sketch": ("পুকুরপাড় কলাঝাড়", "Pond-side banana clump"),
    "brick_ghat_steps_sketch": ("ইটের ঘাট সিঁড়ি", "Brick ghat steps"),
    "courtyard_back_ep04_morning": ("অঙ্গন পিছন সকাল", "Courtyard back morning (complete BG)"),
    "courtyard_floor_ep04_sketch": ("অঙ্গন মেঝে পর্ব ৪", "Courtyard floor Ep04"),
    "courtyard_pillars_ep04": ("অঙ্গন স্তম্ভ", "Courtyard pillars cut-out"),
    "deity_khat_shrine_sketch": ("দেবতার খাট মন্দির", "Deity khat shrine"),
    "far_trees_ep04_sketch": ("দূরের গাছ পর্ব ৪", "Far trees Ep04"),
    "glimpse_ep05_cow_grove_sketch": ("পর্ব ৫ ঝলক গো-কুঞ্জ", "Ep05 glimpse cow grove"),
    "madur_mat_veranda_sketch": ("মাদুর", "Madur floor mat"),
    "pond_far_bank_baidik_sketch": ("পুকুর দূর তীর", "Pond far bank"),
    "pond_water_emerald_sketch": ("পান্নসবুজ পুকুরজল", "Emerald pond water wash"),
    "shrine_arch_frame_sketch": ("মন্দির খিলান ফ্রেম", "Shrine arch frame"),
    "sky_ep04_afternoon_gold": ("বিকেল সোনালি আকাশ", "Afternoon gold sky"),
    "sky_ep04_morning_courtyard": ("সকাল অঙ্গন আকাশ", "Morning courtyard sky"),
    "sky_ep04_pond_day": ("পুকুর দিনের আকাশ", "Pond day sky"),
    "sky_ep04_purnima_dusk": ("পূর্ণিমা গোধূলি আকাশ", "Purnima dusk sky"),
    "thakur_ghar_interior_sketch": ("ঠাকুরঘর অভ্যন্তর", "Thakur-ghar interior (complete BG)"),
    "tree_mandar_bloom_sketch": ("মন্দার গাছ ফুলে", "Mandar tree in bloom"),
    "tulsi_mancha_ep04_sketch": ("তুলসী মঞ্চ পর্ব ৪", "Tulsi mancha Ep04"),
    "banana_clump_sketch": ("কলাঝাড়", "Banana clump"),
    "glimpse_ep06_veranda_sketch": ("পর্ব ৬ ঝলক বারান্দা", "Ep06 glimpse veranda"),
    "grove_floor_sketch": ("কুঞ্জ মেঝে/ঘাস", "Grove floor / grass"),
    "kachari_back_wall_sketch": ("কাছারি পিছনের দেয়াল", "Kachari back wall"),
    "kachari_front_sketch": ("কাছারি সম্মুখ", "Kachari front"),
    "mud_house_corner_sketch": ("কাদাবাড়ির কোণ", "Mud house corner"),
    "mud_house_main_sketch": ("কাদাবাড়ি মূল", "Mud house main"),
    "prop_bamboo_fence": ("বাঁশের বেড়া", "Bamboo fence"),
    "prop_clerk_desk": ("কেরানির ডেস্ক", "Clerk desk"),
    "prop_khadam_sandals": ("খাদাম জুতো", "Khadam sandals"),
    "prop_tipped_jhanka": ("উল্টানো ঝাঁকা", "Tipped jhanka basket"),
    "sky_grove_afternoon": ("কুঞ্জ বিকেল আকাশ", "Grove afternoon sky"),
    "sky_kachari_morning": ("কাছারি সকাল আকাশ", "Kachari morning sky"),
    "tree_debdaru_sketch": ("দেবদারু গাছ", "Debdaru tree"),
    "tree_jamun_sketch": ("জাম গাছ", "Jamun tree"),
    "tree_mango_sketch": ("আম গাছ", "Mango tree"),
    "yard_earth_floor_sketch": ("উঠোন মাটি মেঝে", "Yard earth floor"),
    "s01_shot2_charu": ("চরুর কাছের মুখ (শট ২)", "Charu CU portrait shot 2"),
    "s01_shot3_suren": ("সুরেনের কাছের মুখ (শট ৩)", "Suren CU portrait shot 3"),
    "s01_shot6_charu_cu": ("চরুর কাছের মুখ (শট ৬)", "Charu CU portrait shot 6"),
    "s01_shot7_suren": ("সুরেনের কাছের মুখ (শট ৭)", "Suren CU portrait shot 7"),
    "s03_shot18_suren": ("সুরেনের কাছের মুখ (শট ১৮)", "Suren CU portrait shot 18"),
    "s03_shot21_charu": ("চরুর কাছের মুখ (শট ২১)", "Charu CU portrait shot 21"),
    "bamboo_clump": ("বাঁশঝাড়", "Bamboo clump"),
    "card_outro_sunset_field": ("সূর্যাস্ত মাঠ আউটরো", "Sunset field outro card"),
    "fallen_log": ("পড়ে থাকা গুঁড়ি", "Fallen log"),
    "field_floor": ("মাঠের মেঝে", "Field floor / grass"),
    "friend_house_front": ("বন্ধুর বাড়ির সম্মুখ", "Friend house front (floating cut-out)"),
    "glimpse_ep07_pathshala": ("পর্ব ৭ ঝলক পাঠশালা", "Ep07 glimpse pathshala (thatched shed)"),
    "haystack_a": ("খড়ের গাদা ক", "Haystack A"),
    "haystack_b": ("খড়ের গাদা খ", "Haystack B"),
    "prop_bamboo_basket": ("বাঁশের ঝুড়ি", "Bamboo basket"),
    "prop_brass_thali": ("পিতলের থালা", "Brass thali"),
    "prop_clay_kolshi": ("মাটির কলসি", "Clay kolshi"),
    "prop_low_stool": ("নিচু টুল", "Low stool"),
    "prop_rice_sack": ("চালের বস্তা", "Rice sack"),
    "prop_slate": ("স্লেট", "Slate"),
    "sky_village_late_morning": ("গ্রাম দেরি সকাল আকাশ", "Village late-morning sky"),
    "sky_village_sunset": ("গ্রাম সূর্যাস্ত আকাশ", "Village sunset sky"),
    "sweet_stall": ("মিষ্টির দোকান", "Sweet stall"),
    "tree_banyan_field": ("মাঠের বটগাছ", "Field banyan tree"),
    "ujanchar_veranda_back": ("উজানচর বারান্দা পিছন", "Ujanchar veranda back (complete BG)"),
    "village_field_edge_back": ("গ্রামের মাঠপ্রান্ত পট", "Village field edge (complete BG)"),
    "village_lane_back": ("গ্রামের গলি পট", "Village lane (complete BG)"),
}

OVERRIDE: dict[str, tuple] = {}


def set_o(rel, role, cat, reason, notes="", eps=None):
    OVERRIDE[rel] = (role, cat, reason, notes, eps)


# EP03
set_o("ghibli_ep03/card_intro_bg_sketch.png", "KEEP_AS_TEXTURE", "card_bg", "Soft card wash; not a zoomed set plate", "Intro card only", ["3"])
set_o("ghibli_ep03/card_outro_padma_sketch.png", "KEEP_AS_TEXTURE", "card_bg", "Outro card wash; not architecture", "", ["3", "5"])
set_o("ghibli_ep03/card_source_bg_sketch.png", "KEEP_AS_TEXTURE", "card_bg", "Source card wash", "", ["3"])
set_o("ghibli_ep03/courtyard_back_sketch.png", "REPLACE_WITH_SVG", "complete_background", "Complete painted BG; zoom quality breaks (director policy)", "Vedic courtyard back wall — rebuild as SVG architecture", ["3"])
set_o("ghibli_ep03/courtyard_floor_sketch.png", "KEEP_AS_TEXTURE", "floor_texture", "Floor/earth wash usable as tile under SVG sets", "", ["3"])
set_o("ghibli_ep03/far_trees_sketch.png", "KEEP_AS_IMAGE_PROP", "horizon_strip", "Alpha-friendly far-tree strip; not architecture", "", ["3", "5"])
set_o("ghibli_ep03/glimpse_ep04_shivalinga_sketch.png", "REPLACE_WITH_SVG", "glimpse_plate", "Complete painted glimpse scene; rebuild next-ep set in SVG+props", "Outro soft glimpse", ["3"])
set_o("ghibli_ep03/prop_dala_basket.png", "KEEP_AS_IMAGE_PROP", "prop", "Cut-out prop with alpha", "", ["3"])
set_o("ghibli_ep03/prop_ground_saji_a.png", "KEEP_AS_IMAGE_PROP", "prop", "Cut-out prop with alpha", "", ["3"])
set_o("ghibli_ep03/prop_ground_saji_b.png", "KEEP_AS_IMAGE_PROP", "prop", "Cut-out prop with alpha", "", ["3"])
set_o("ghibli_ep03/prop_pidi_sketch.png", "KEEP_AS_IMAGE_PROP", "prop", "Cut-out prop with alpha", "", ["3"])
set_o("ghibli_ep03/sky_dawn_sharad.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash texture; likely unused twin of sky_sharad_dawn", "ACTIVE but unused twin", [])
set_o("ghibli_ep03/sky_morning_gold.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash — keep for multiplane", "", ["3"])
set_o("ghibli_ep03/sky_sharad_dawn.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash — keep for multiplane", "", ["3"])
set_o("ghibli_ep03/tree_jaba_sketch.png", "KEEP_AS_IMAGE_PROP", "tree_cutout", "Alpha tree prop; reused across episodes", "", ["3", "5"])
set_o("ghibli_ep03/tree_jhumko_sketch.png", "KEEP_AS_IMAGE_PROP", "tree_cutout", "Alpha tree prop", "", ["3", "5"])
set_o("ghibli_ep03/tree_shiuli_sketch.png", "KEEP_AS_IMAGE_PROP", "tree_cutout", "Alpha tree prop", "", ["3"])
set_o("ghibli_ep03/tulsi_mancha_sketch.png", "KEEP_AS_IMAGE_PROP", "shrine_prop", "Alpha tulsi mancha cut-out", "Ep03 variant; Ep04 has newer", ["3"])
set_o("ghibli_ep03/watercolor_paper_grain.png", "KEEP_AS_TEXTURE", "paper_grain", "Shared paper-grain overlay", "Copied into later ep folders", ["3", "shared"])

# EP04
set_o("ghibli_ep04/ants_cutaway_vignette_sketch.png", "KEEP_AS_IMAGE_PROP", "vignette_prop", "Inset vignette cut-out; not a set BG", "", ["4"])
set_o("ghibli_ep04/banana_clump_pond_sketch.png", "KEEP_AS_IMAGE_PROP", "plant_cutout", "Alpha banana clump; reused Ep05", "", ["4", "5"])
set_o("ghibli_ep04/brick_ghat_steps_sketch.png", "REPLACE_WITH_SVG", "architecture", "Ghat steps are architecture — SVG set piece", "Currently painted plate/cutout", ["4"])
set_o("ghibli_ep04/card_intro_bg_sketch.png", "KEEP_AS_TEXTURE", "card_bg", "Card wash (copy of ep03)", "", ["4"])
set_o("ghibli_ep04/card_outro_padma_sketch.png", "KEEP_AS_TEXTURE", "card_bg", "Card wash", "", ["4"])
set_o("ghibli_ep04/card_source_bg_sketch.png", "KEEP_AS_TEXTURE", "card_bg", "Card wash", "", ["4"])
set_o("ghibli_ep04/courtyard_back_ep04_morning.png", "REPLACE_WITH_SVG", "complete_background", "Complete painted BG; zoom-limited (director policy)", "Morning courtyard back", ["4"])
set_o("ghibli_ep04/courtyard_floor_ep04_sketch.png", "KEEP_AS_TEXTURE", "floor_texture", "Floor wash / tile under SVG architecture", "", ["4"])
set_o("ghibli_ep04/courtyard_pillars_ep04.png", "REPLACE_WITH_SVG", "architecture", "Pillars are architecture — SVG", "Alpha cut-out today", ["4"])
set_o("ghibli_ep04/deity_khat_shrine_sketch.png", "KEEP_AS_IMAGE_PROP", "shrine_prop", "Alpha shrine prop on SVG interior", "", ["4"])
set_o("ghibli_ep04/far_trees_ep04_sketch.png", "KEEP_AS_IMAGE_PROP", "horizon_strip", "Far-tree strip", "", ["4"])
set_o("ghibli_ep04/glimpse_ep05_cow_grove_sketch.png", "REPLACE_WITH_SVG", "glimpse_plate", "Complete painted glimpse; rebuild SVG+props", "", ["4"])
set_o("ghibli_ep04/madur_mat_veranda_sketch.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha mat prop; reused Ep05 veranda", "", ["4", "5"])
set_o("ghibli_ep04/pond_far_bank_baidik_sketch.png", "KEEP_AS_IMAGE_PROP", "horizon_strip", "Far-bank strip; not full set architecture", "", ["4"])
set_o("ghibli_ep04/pond_water_emerald_sketch.png", "KEEP_AS_TEXTURE", "water_wash", "Water wash texture under SVG ghat", "", ["4"])
set_o("ghibli_ep04/shrine_arch_frame_sketch.png", "REPLACE_WITH_SVG", "architecture", "Arch frame is architecture — SVG", "Alpha overlay today", ["4"])
set_o("ghibli_ep04/sky_ep04_afternoon_gold.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash", "", ["4"])
set_o("ghibli_ep04/sky_ep04_morning_courtyard.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash", "", ["4"])
set_o("ghibli_ep04/sky_ep04_pond_day.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash", "", ["4"])
set_o("ghibli_ep04/sky_ep04_purnima_dusk.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash", "", ["4"])
set_o("ghibli_ep04/thakur_ghar_interior_sketch.png", "REPLACE_WITH_SVG", "complete_background", "Complete interior BG; zoom-limited", "", ["4"])
set_o("ghibli_ep04/tree_mandar_bloom_sketch.png", "KEEP_AS_IMAGE_PROP", "tree_cutout", "Alpha tree; reused Ep05", "", ["4", "5"])
set_o("ghibli_ep04/tulsi_mancha_ep04_sketch.png", "KEEP_AS_IMAGE_PROP", "shrine_prop", "Alpha tulsi mancha; preferred over ep03", "", ["4", "5"])
set_o("ghibli_ep04/watercolor_paper_grain.png", "KEEP_AS_TEXTURE", "paper_grain", "Paper grain copy", "", ["4"])

# EP05
set_o("ghibli_ep05/banana_clump_sketch.png", "KEEP_AS_IMAGE_PROP", "plant_cutout", "Alpha banana; heavy reuse Ep05-07", "", ["5", "6", "7"])
set_o("ghibli_ep05/card_intro_bg_sketch.png", "KEEP_AS_TEXTURE", "card_bg", "Card wash", "", ["5"])
set_o("ghibli_ep05/card_outro_padma_sketch.png", "KEEP_AS_TEXTURE", "card_bg", "Card wash / river-life plate", "", ["5"])
set_o("ghibli_ep05/card_source_bg_sketch.png", "KEEP_AS_TEXTURE", "card_bg", "Card wash", "", ["5"])
set_o("ghibli_ep05/far_trees_sketch.png", "KEEP_AS_IMAGE_PROP", "horizon_strip", "Far-tree strip", "", ["5"])
set_o("ghibli_ep05/glimpse_ep06_veranda_sketch.png", "REPLACE_WITH_SVG", "glimpse_plate", "Complete painted glimpse veranda", "", ["5"])
set_o("ghibli_ep05/grove_floor_sketch.png", "KEEP_AS_TEXTURE", "floor_texture", "Grass/grove floor wash", "", ["5"])
set_o("ghibli_ep05/kachari_back_wall_sketch.png", "REPLACE_WITH_SVG", "complete_background", "Complete kachari BG piece; zoom-limited", "User-flagged kachari_*", ["5"])
set_o("ghibli_ep05/kachari_front_sketch.png", "REPLACE_WITH_SVG", "complete_background", "Kachari front used as large plate/cutout; zoom-limited architecture", "User-flagged kachari_*; rebuild SVG", ["5"])
set_o("ghibli_ep05/mud_house_corner_sketch.png", "REPLACE_WITH_SVG", "architecture", "Mud-house architecture → SVG", "Alpha cut-out today", ["5"])
set_o("ghibli_ep05/mud_house_main_sketch.png", "REPLACE_WITH_SVG", "architecture", "Mud-house architecture → SVG; reused Ep07 vig", "", ["5", "7"])
set_o("ghibli_ep05/prop_bamboo_fence.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha fence prop", "", ["5"])
set_o("ghibli_ep05/prop_clerk_desk.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha desk prop", "", ["5"])
set_o("ghibli_ep05/prop_khadam_sandals.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha sandals prop", "", ["5"])
set_o("ghibli_ep05/prop_tipped_jhanka.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha tipped basket", "", ["5"])
set_o("ghibli_ep05/sky_grove_afternoon.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash", "", ["5"])
set_o("ghibli_ep05/sky_kachari_morning.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash", "", ["5"])
set_o("ghibli_ep05/tree_debdaru_sketch.png", "KEEP_AS_IMAGE_PROP", "tree_cutout", "Alpha debdaru", "", ["5"])
set_o("ghibli_ep05/tree_jamun_sketch.png", "KEEP_AS_IMAGE_PROP", "tree_cutout", "Alpha jamun", "", ["5"])
set_o("ghibli_ep05/tree_mango_sketch.png", "KEEP_AS_IMAGE_PROP", "tree_cutout", "Alpha mango; heavy reuse Ep05-06", "Also stand-in on dheki set", ["5", "6"])
set_o("ghibli_ep05/watercolor_paper_grain.png", "KEEP_AS_TEXTURE", "paper_grain", "Paper grain copy", "", ["5"])
set_o("ghibli_ep05/yard_earth_floor_sketch.png", "KEEP_AS_TEXTURE", "floor_texture", "Yard earth / grass tile", "", ["5"])

# EP05R CU
for name in [
    "s01_shot2_charu",
    "s01_shot3_suren",
    "s01_shot6_charu_cu",
    "s01_shot7_suren",
    "s03_shot18_suren",
    "s03_shot21_charu",
]:
    set_o(
        f"ghibli_ep05r/cu/{name}.png",
        "ARCHIVE",
        "baked_portrait",
        "Baked CU face plate — not a set asset; puppets replace",
        "Ep05 rewrite CU overlays",
        ["5"],
    )

# EP06
set_o("ghibli_ep06/bamboo_clump.png", "KEEP_AS_IMAGE_PROP", "plant_cutout", "Alpha bamboo clump", "", ["6", "7"])
set_o("ghibli_ep06/card_outro_sunset_field.png", "KEEP_AS_TEXTURE", "card_bg", "Outro card / sunset wash", "", ["6"])
set_o("ghibli_ep06/fallen_log.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha fallen log", "", ["6"])
set_o("ghibli_ep06/field_floor.png", "KEEP_AS_TEXTURE", "floor_texture", "Field grass/earth tile", "", ["6"])
set_o(
    "ghibli_ep06/friend_house_front.png",
    "STAND_IN_WRONG_PLACE",
    "architecture_cutout",
    "Floating cut-out house; not grounded architecture",
    "User-flagged; used Ep06 Scene05 + Ep07 vig — needs SVG house on lane",
    ["6", "7"],
)
set_o(
    "ghibli_ep06/glimpse_ep07_pathshala.png",
    "STAND_IN_WRONG_PLACE",
    "complete_background",
    "OPEN THATCHED shed; book wants NEW TIN chouchala pathshala",
    "Wrong architecture; used as Ep06 outro + all Ep07 pathshala stand-in",
    ["6", "7"],
)
set_o("ghibli_ep06/haystack_a.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha haystack", "", ["6"])
set_o("ghibli_ep06/haystack_b.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha haystack", "", ["6"])
set_o("ghibli_ep06/prop_bamboo_basket.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha prop; reused Ep05-07", "", ["5", "6", "7"])
set_o("ghibli_ep06/prop_brass_thali.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha brass thali", "", ["5", "6"])
set_o("ghibli_ep06/prop_clay_kolshi.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha kolshi; reused", "", ["5", "6"])
set_o("ghibli_ep06/prop_low_stool.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha stool", "", ["6"])
set_o("ghibli_ep06/prop_rice_sack.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha rice sack", "", ["6"])
set_o("ghibli_ep06/prop_slate.png", "KEEP_AS_IMAGE_PROP", "prop", "Alpha slate", "", ["6"])
set_o("ghibli_ep06/sky_village_late_morning.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash", "", ["6"])
set_o("ghibli_ep06/sky_village_sunset.png", "KEEP_AS_TEXTURE", "sky_wash", "Sky wash", "", ["6"])
set_o("ghibli_ep06/sweet_stall.png", "REPLACE_WITH_SVG", "architecture", "Stall structure → SVG; keep goods as image props if needed", "Alpha facade today", ["6"])
set_o("ghibli_ep06/tree_banyan_field.png", "KEEP_AS_IMAGE_PROP", "tree_cutout", "Alpha banyan", "", ["6"])
set_o(
    "ghibli_ep06/ujanchar_veranda_back.png",
    "STAND_IN_WRONG_PLACE",
    "complete_background",
    "Complete BG + WRONG for dheki_ghar (missing plate) and Ep07 kitchen",
    "User-flagged: family veranda stand-in for dheki; also kitchen/glimpse stand-in. Zoom-limited.",
    ["5", "6", "7"],
)
set_o(
    "ghibli_ep06/village_field_edge_back.png",
    "REPLACE_WITH_SVG",
    "complete_background",
    "Complete field-edge BG; zoom-limited",
    "Heavy reuse Ep05-07",
    ["5", "6", "7"],
)
set_o(
    "ghibli_ep06/village_lane_back.png",
    "REPLACE_WITH_SVG",
    "complete_background",
    "Complete lane BG; zoom-limited",
    "",
    ["5", "6", "7"],
)
set_o("ghibli_ep06/watercolor_paper_grain.png", "KEEP_AS_TEXTURE", "paper_grain", "Paper grain copy", "", ["6"])


def classify_archive(rel: str):
    if rel.startswith("s2_ep01"):
        return (
            "ARCHIVE",
            "other_series",
            "Different series (s2_ep01) — ignore for Balak Ghibli pipeline",
            "Do not use in Ep03-07",
        )
    if any(
        x in rel
        for x in (
            "/raw/",
            "/raw_original/",
            "/raw_x4/",
            "/_replaced_",
            "/_before_green/",
            "/_orig_borders/",
        )
    ) or rel.startswith("ghibli_ep") and (
        "/raw" in rel or "_before_green" in rel or "_replaced" in rel
    ):
        return (
            "ARCHIVE",
            "raw_or_backup",
            "Pipeline raw / replaced / x4 backup — not runtime",
            "Keep only if needed for re-export",
        )
    return ("ARCHIVE", "archive", "Archived or non-active plate", "From EXISTING_IMAGES ARCHIVE_OR_OTHER")


def stem_key(rel: str) -> str:
    return os.path.splitext(os.path.basename(rel))[0]


def fmt_eps(eps):
    if not eps:
        return "—"
    return ",".join(f"ep{e}" if str(e).isdigit() else str(e) for e in eps)


out_rows = []
role_counts: dict[str, int] = defaultdict(int)
active_role_counts: dict[str, int] = defaultdict(int)

for r in rows:
    rel = r["rel"]
    stem = stem_key(rel)
    bn, en = NAMES.get(stem, (stem, stem.replace("_", " ")))
    path = f"remotion_studio/public/images/{rel}"

    if rel in OVERRIDE:
        role, cat, reason, notes, eps_override = OVERRIDE[rel]
        eps = eps_override if eps_override is not None else sorted(
            usage.get(rel, set()), key=lambda x: (x != "shared", int(x) if x.isdigit() else 99)
        )
    elif r["status"] == "ARCHIVE_OR_OTHER" or rel.startswith("s2_ep01"):
        role, cat, reason, notes = classify_archive(rel)
        eps = sorted(
            usage.get(rel, set()), key=lambda x: (x != "shared", int(x) if x.isdigit() else 99)
        )
    else:
        u = sorted(usage.get(rel, set()), key=lambda x: (x != "shared", int(x) if x.isdigit() else 99))
        if stem.startswith("prop_") or stem.startswith("tree_") or "haystack" in stem or "banana" in stem:
            role, cat, reason, notes = "KEEP_AS_IMAGE_PROP", "prop", "Heuristic cut-out", "No explicit override"
        elif stem.startswith("sky_") or "floor" in stem or "water" in stem or "grain" in stem:
            role, cat, reason, notes = "KEEP_AS_TEXTURE", "texture", "Heuristic texture", "No explicit override"
        elif "back" in stem or "kachari" in stem or "interior" in stem:
            role, cat, reason, notes = "REPLACE_WITH_SVG", "complete_background", "Heuristic complete BG", "No explicit override"
        else:
            role, cat, reason, notes = "ARCHIVE", "unknown", "Unclassified ACTIVE — review", "No explicit override"
        eps = u

    if r["status"] == "ACTIVE" and not eps:
        used = "unused/unknown"
    else:
        used = fmt_eps(eps)

    rid = re.sub(r"[^a-zA-Z0-9_]+", "_", rel.rsplit(".", 1)[0].replace("/", "_"))
    out_rows.append(
        {
            "id": rid,
            "path": path,
            "bn_name": bn,
            "en_name": en,
            "category": cat,
            "used_in_episodes": used,
            "recommended_role": role,
            "reason": reason,
            "notes": notes,
            "status": r["status"],
            "rel": rel,
        }
    )
    role_counts[role] += 1
    if r["status"] == "ACTIVE" and rel.startswith("ghibli_ep"):
        active_role_counts[role] += 1

# Missing dheki plate
missing = {
    "id": "MISSING_dheki_ghar_mango_courtyard",
    "path": "(missing) dheki_ghar_mango_courtyard.png",
    "bn_name": "ঢেঁকিঘর আম উঠোন",
    "en_name": "Dheki-ghar mango courtyard (MISSING)",
    "category": "missing_set",
    "used_in_episodes": "ep6",
    "recommended_role": "REPLACE_WITH_SVG",
    "reason": "Plate never painted; Scene04 uses ujanchar_veranda_back as stand-in",
    "notes": "Build SVG dheki shed + mango tree prop; retire veranda stand-in",
    "status": "MISSING",
    "rel": "(missing) dheki_ghar_mango_courtyard.png",
}
out_rows.append(missing)
role_counts[missing["recommended_role"]] += 1
active_role_counts[missing["recommended_role"]] += 1


def sort_key(x):
    rel = x["rel"]
    if x["status"] == "MISSING":
        return (0, "0", rel)
    if x["status"] == "ACTIVE" and rel.startswith("ghibli"):
        return (1, rel, rel)
    if rel.startswith("ghibli"):
        return (2, rel, rel)
    return (3, rel, rel)


out_rows.sort(key=sort_key)

with open(out_tsv, "w", encoding="utf-8", newline="") as f:
    f.write("id\tpath\tbn_name\ten_name\tcategory\tused_in_episodes\trecommended_role\treason\tnotes\n")
    for x in out_rows:
        vals = [
            x["id"],
            x["path"],
            x["bn_name"],
            x["en_name"],
            x["category"],
            x["used_in_episodes"],
            x["recommended_role"],
            x["reason"],
            x["notes"],
        ]
        f.write("\t".join(v.replace("\t", " ").replace("\n", " ") for v in vals) + "\n")

replace_priority = [
    "ghibli_ep06/glimpse_ep07_pathshala.png",
    "ghibli_ep06/ujanchar_veranda_back.png",
    "(missing) dheki_ghar_mango_courtyard.png",
    "ghibli_ep06/friend_house_front.png",
    "ghibli_ep06/village_field_edge_back.png",
    "ghibli_ep06/village_lane_back.png",
    "ghibli_ep03/courtyard_back_sketch.png",
    "ghibli_ep04/courtyard_back_ep04_morning.png",
    "ghibli_ep05/kachari_front_sketch.png",
    "ghibli_ep05/kachari_back_wall_sketch.png",
    "ghibli_ep04/thakur_ghar_interior_sketch.png",
    "ghibli_ep05/mud_house_main_sketch.png",
    "ghibli_ep05/mud_house_corner_sketch.png",
    "ghibli_ep04/brick_ghat_steps_sketch.png",
    "ghibli_ep04/courtyard_pillars_ep04.png",
    "ghibli_ep04/shrine_arch_frame_sketch.png",
    "ghibli_ep06/sweet_stall.png",
    "ghibli_ep03/glimpse_ep04_shivalinga_sketch.png",
    "ghibli_ep04/glimpse_ep05_cow_grove_sketch.png",
    "ghibli_ep05/glimpse_ep06_veranda_sketch.png",
]

lines: list[str] = []
lines.append("# Ghibli image plates — inventory notes")
lines.append("")
lines.append("Generated from `EXISTING_IMAGES.txt` + `remotion_studio/src/ghibli_pipeline/` usage. No art created.")
lines.append("")
lines.append("## Director policy (encoded in recommended_role)")
lines.append("")
lines.append("- **STOP** complete painted BACKGROUND plates for camera zoom (quality breaks).")
lines.append("- **Future sets:** SVG architecture + IMAGE PROPS (alpha cut-outs) + IMAGE TEXTURES (sky wash, grass tile, water wash) only.")
lines.append("- Roles: `KEEP_AS_IMAGE_PROP` | `KEEP_AS_TEXTURE` | `REPLACE_WITH_SVG` | `ARCHIVE` | `STAND_IN_WRONG_PLACE`")
lines.append("")
lines.append("## Scope")
lines.append("")
lines.append("- Physical folders: `ghibli_ep03`, `ghibli_ep04`, `ghibli_ep05`, `ghibli_ep05r`, `ghibli_ep06`. **No `ghibli_ep07` folder.**")
lines.append("- `s2_ep01` is a different series — ARCHIVE / ignore.")
lines.append("- TSV: `have_images.tsv` (all census ghibli_* + s2_ep01 + missing dheki row).")
lines.append("")
lines.append("## Counts by recommended_role")
lines.append("")
lines.append("### All catalog rows (incl. raw/archive/s2)")
for k in sorted(role_counts.keys()):
    lines.append(f"- **{k}**: {role_counts[k]}")
lines.append("")
lines.append("### ACTIVE ghibli plates + missing row only")
for k in sorted(active_role_counts.keys()):
    lines.append(f"- **{k}**: {active_role_counts[k]}")
lines.append("")


def section(title: str, role: str):
    lines.append(f"## {title}")
    lines.append("")
    items = [x for x in out_rows if x["recommended_role"] == role and x["status"] in ("ACTIVE", "MISSING")]
    if not items:
        lines.append("_None._")
        lines.append("")
        return
    for x in items:
        lines.append(
            f"- `{x['rel']}` — {x['en_name']} · eps: {x['used_in_episodes']} · _{x['reason']}_"
        )
        if x["notes"]:
            lines.append(f"  - {x['notes']}")
    lines.append("")


section("KEEP_AS_IMAGE_PROP", "KEEP_AS_IMAGE_PROP")
section("KEEP_AS_TEXTURE", "KEEP_AS_TEXTURE")
section("REPLACE_WITH_SVG", "REPLACE_WITH_SVG")
section("STAND_IN_WRONG_PLACE (known mismatches)", "STAND_IN_WRONG_PLACE")
section("ARCHIVE (ACTIVE baked portraits)", "ARCHIVE")

raw_n = sum(
    1
    for x in out_rows
    if x["recommended_role"] == "ARCHIVE" and x["status"] == "ARCHIVE_OR_OTHER" and x["rel"].startswith("ghibli")
)
s2_n = sum(1 for x in out_rows if x["rel"].startswith("s2_ep01"))
lines.append("## ARCHIVE bulk (raw / replaced / before_green / x4 / s2)")
lines.append("")
lines.append(f"- Ghibli ARCHIVE_OR_OTHER files: **{raw_n}** (raw, raw_original, raw_x4, _replaced, _before_green, borders).")
lines.append(f"- s2_ep01 files: **{s2_n}** — different series; ignore.")
lines.append("- ACTIVE ARCHIVE: Ep05r CU baked portraits (6 PNG).")
lines.append("")

lines.append("## Known mismatches (flagged)")
lines.append("")
lines.append("| Issue | File | Role |")
lines.append("|---|---|---|")
lines.append("| dheki_ghar missing; family veranda used as stand-in | `(missing) dheki…` + `ujanchar_veranda_back.png` | REPLACE_WITH_SVG + STAND_IN_WRONG_PLACE |")
lines.append("| glimpse_ep07_pathshala is OPEN THATCHED shed; book wants NEW TIN chouchala | `glimpse_ep07_pathshala.png` | STAND_IN_WRONG_PLACE |")
lines.append("| friend_house_front floating cut-out | `friend_house_front.png` | STAND_IN_WRONG_PLACE |")
lines.append("| complete BGs zoom-limited | courtyard_back*, ujanchar_veranda_back, village_field_edge_back, village_lane_back, kachari_* | REPLACE_WITH_SVG / STAND_IN |")
lines.append("| CU face plates baked portraits | `ghibli_ep05r/cu/*` | ARCHIVE |")
lines.append("| s2_ep01 other series | `s2_ep01/**` | ARCHIVE |")
lines.append("")

lines.append("## Top 20 REPLACE_WITH_SVG (priority)")
lines.append("")
lines.append("Includes STAND_IN_WRONG_PLACE items that must become SVG sets.")
lines.append("")
for i, rel in enumerate(replace_priority, 1):
    hit = next((x for x in out_rows if x["rel"] == rel), None)
    if hit:
        lines.append(
            f"{i}. `{hit['rel']}` — {hit['en_name']} ({hit['recommended_role']}) — {hit['reason']}"
        )
    else:
        lines.append(f"{i}. `{rel}`")
lines.append("")

lines.append("## Usage notes")
lines.append("")
lines.append("- Ep03–04 original Ghibli scenes still composite complete courtyard / pond / thakur-ghar plates.")
lines.append("- Ep05–07 rewrite heavily reuses Ep06 complete backs (`ujanchar_veranda_back`, `village_lane_back`, `village_field_edge_back`) as stand-ins.")
lines.append("- No `ghibli_ep07` image folder exists; Ep07 borrows Ep05/Ep06 plates.")
lines.append("")

with open(out_md, "w", encoding="utf-8") as f:
    f.write("\n".join(lines) + "\n")

print("TSV rows", len(out_rows))
print("ACTIVE+MISSING role counts:")
for k in sorted(active_role_counts):
    print(f"  {k}: {active_role_counts[k]}")
print("ALL role counts:")
for k in sorted(role_counts):
    print(f"  {k}: {role_counts[k]}")
print("Wrote", out_tsv)
print("Wrote", out_md)
