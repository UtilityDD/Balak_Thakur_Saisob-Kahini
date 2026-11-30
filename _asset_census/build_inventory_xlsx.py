# -*- coding: utf-8 -*-
"""Master SVG + image-prop inventory for Stories of Balak Thakur.
No art is generated. Sources: book.xlsx (28 story chapters), already-animated
episodes 1-7, existing SVG sets, existing Ghibli plates.
"""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.comments import Comment
from openpyxl.formatting.rule import FormulaRule
from openpyxl.chart import BarChart, Reference
from openpyxl.chart.label import DataLabelList
from openpyxl.worksheet.table import Table, TableStyleInfo
from datetime import date

OUT_MAIN = Path(r"C:\Dipankar\Balak_Thakur_AI_Studio\02_Shared_Assets\SVG_ImageProp_Library_Inventory.xlsx")
OUT_PROD = Path(r"C:\Dipankar\Balak_Thakur_Production\_asset_census\SVG_ImageProp_Library_Inventory.xlsx")

# ---------------------------------------------------------------------------
# Styles
# ---------------------------------------------------------------------------
FONT = Font(name="Arial", size=10)
FONT_B = Font(name="Arial", size=10, bold=True)
FONT_H = Font(name="Arial", size=14, bold=True)
FONT_H2 = Font(name="Arial", size=12, bold=True)
FONT_BLUE = Font(name="Arial", size=10, color="0000FF")  # inputs
FONT_GREEN = Font(name="Arial", size=10, color="008000")  # cross-sheet
FONT_WHITE = Font(name="Arial", size=10, bold=True, color="FFFFFF")
FILL_HDR = PatternFill("solid", fgColor="1F4E79")
FILL_YEL = PatternFill("solid", fgColor="FFFF00")
FILL_P0 = PatternFill("solid", fgColor="F4CCCC")
FILL_P1 = PatternFill("solid", fgColor="FCE5CD")
FILL_OK = PatternFill("solid", fgColor="D9EAD3")
FILL_MISS = PatternFill("solid", fgColor="F8D7DA")
FILL_WARN = PatternFill("solid", fgColor="FFF2CC")
FILL_COVER = PatternFill("solid", fgColor="D6EAF8")
THIN = Border(
    left=Side(style="thin", color="BFBFBF"),
    right=Side(style="thin", color="BFBFBF"),
    top=Side(style="thin", color="BFBFBF"),
    bottom=Side(style="thin", color="BFBFBF"),
)
WRAP = Alignment(wrap_text=True, vertical="top")

LAYERS = [
    "SVG_SET",       # reusable place built from SVG pieces (zoom-safe)
    "SVG_PIECE",     # wall, roof, plinth, door, tree, grass clump
    "SVG_PROP",      # held/touched object
    "SVG_NATURE",    # flora/fauna/life as SVG
    "SVG_CHARACTER", # puppet / costume
    "IMAGE_PROP",    # painted cut-out with alpha, used ON svg ground
    "IMAGE_TEXTURE", # seamless sky/grass/water/paper wash — never a full scene
    "NOT_USED",      # archive / wrong / other series
]
STATUSES = [
    "HAVE_SVG",
    "HAVE_IMAGE_PROP",
    "HAVE_TEXTURE",
    "HAVE_FULL_BG_REPLACE",  # exists as complete background — must rebuild as SVG
    "STAND_IN_WRONG",
    "PARTIAL",
    "MISSING",
]
SOURCES = ["BOOK", "DIRECTOR", "AMBIENT_REQUIRED", "EXISTING"]
PRIOS = ["P0_WORLD", "P1_EP1_7_REBUILD", "P2_EP8_19", "P3_CARDS"]

# ---------------------------------------------------------------------------
# Data
# ---------------------------------------------------------------------------

def A(*a):
    """asset row helper: id, bn, en, cat, sub, layer, source, book_rows, episodes,
    status, have_where, reuse, canon, prio, notes"""
    keys = ["id","bn","en","cat","sub","layer","source","book_rows","episodes",
            "status","have_where","reuse","canon","prio","notes"]
    return dict(zip(keys, a))

ASSETS = []

def add(*args):
    ASSETS.append(A(*args))

# ===== PLACES (one stable id per story place; architecture pieces listed under it) =====
add("PLC-BAIDIK-EXT","বৈদিক বাড়ী (বাইরে)","Vedic house exterior","PLACE","architecture","SVG_SET","BOOK","07","1,2,3,4","HAVE_SVG","cinematic/sets/S01_DaySets.tsx BaidikBariDay","STO-02","Never redraw. 12 brothers; mandap left of gate. High plinth, terracotta, not a village hut.","P0_WORLD","Ep1 establish + every return.")
add("PLC-BAIDIK-COURT","বৈদিক উঠান","Vedic inner courtyard","PLACE","architecture","SVG_SET","BOOK","07,10,11","1,2,3,4","HAVE_SVG","Interiors.tsx CourtyardBack/Floor; also ghibli_ep03/04 courtyard plates","STO-03","Same courtyard every time. Current Ghibli uses FULL painted plates — rebuild as SVG pieces + IMAGE_PROP pillars/tulsi.","P1_EP1_7_REBUILD","Zoom breaks on courtyard_back plates.")
add("PLC-BAIDIK-MANDAP","কালী মণ্ডপ","Kali puja mandap","PLACE","architecture","SVG_SET","BOOK","07","1","PARTIAL","Sacred.tsx + Ep1 scenes","BOOK: বাড়ী ঢুকলেই বাম দিকে মণ্ডপ; হাড়িকাঠ in courtyard","Keep with Vedic house. Dhak, ulu, goat, sparklers.","P1_EP1_7_REBUILD","")
add("PLC-BAIDIK-KITCHEN","রান্নাঘর উঠান","Kitchen yard of Vedic house","PLACE","architecture","SVG_SET","BOOK","07","1","HAVE_SVG","S01_DaySets GreatKitchen","Mali Govinda cow-dung; huge rice cooking","Reuse kitchen SVG; add IMAGE_PROP steam pots if needed.","P1_EP1_7_REBUILD","")
add("PLC-BAIDIK-BAITHAK","বৈঠকখানা","Baithakkhana sitting hall","PLACE","architecture","SVG_SET","BOOK","07","1","PARTIAL","Ep1 interiors","ফরাস, 50 men, pan/tobacco","Need SVG room + IMAGE_PROP farash/carpets.","P2_EP8_19","")
add("PLC-BAIDIK-POND","বৈদিক পুকুর","Vedic house pond","PLACE","water","SVG_SET","BOOK","11,12","4","HAVE_FULL_BG_REPLACE","ghibli_ep04 pond_water + brick_ghat + mandar","STO-19","Emerald pond, brick ghat, mandar tree. Water as SVG/texture; ghat as SVG; flowers IMAGE_PROP.","P1_EP1_7_REBUILD","")
add("PLC-BAIDIK-SHRINE","ঠাকুরঘর","Family shrine room","PLACE","architecture","SVG_SET","BOOK","06,11,12","4","HAVE_FULL_BG_REPLACE","ghibli_ep04/thakur_ghar_interior_sketch.png","STO-19","Interior must be SVG walls + IMAGE_PROP khat/deities so CU on idols stays sharp.","P1_EP1_7_REBUILD","")
add("PLC-BAIDIK-BABYROOM","শিশুর ঘর","Baby room (fox)","PLACE","architecture","SVG_SET","BOOK","08","2","HAVE_SVG","episode02 interiors","Fox hole in FAR wall, rice pot","Keep SVG.","P1_EP1_7_REBUILD","")
add("PLC-MEDINI-VILLAGE","মেদিনীমণ্ডল গ্রাম","Medinimandal village","PLACE","landscape","SVG_SET","BOOK","07","1","HAVE_SVG","S01_DaySets VillageFields, DayHut, Bazaar, Station, Maktab","Station, post office, bazaar, tol, maktab; NO high school, NO thana. Padma south.","Reuse SVG huts/fields; no full village plate.","P0_WORLD","")
add("PLC-PADMA-STATION","পদ্মা তীর ও ষ্টেশন","Padma bank and steamer station","PLACE","water","SVG_SET","BOOK","06,07","1,2,17","HAVE_SVG","S01_DaySets PadmaDay, Station, Steamer, Boats","Mel steamer does not call; mixed/cargo does. Khal path north to Vedic house.","SVG water + IMAGE_PROP boats.","P0_WORLD","")
add("PLC-ATHAR-BEND","আঠার-বেঁকী খাল","Athar-benki canal","PLACE","water","SVG_SET","BOOK","06","1","MISSING","","Snake-like hand-cut khal into Padma (Charushila natal / Kaulipara context)","May share Padma water kit.","P2_EP8_19","")
add("PLC-KAULIPARA","কাওলিপাড়া / কালীপাড়া","Kaulipara lost to Padma","PLACE","landscape","SVG_SET","BOOK","06","1","MISSING","","Seven houses swallowed; memory/map only unless a flashback is approved.","Do not build as a standing set unless a scene needs it.","P3_CARDS","")
add("PLC-CHARU-NATAL","চারুর পিতৃগৃহ (উঁচু বাড়ী)","Charu natal house, high plinth","PLACE","architecture","SVG_SET","BOOK","06","1","MISSING","","Houses 7-8 hat above road; monsoon fields become water, houses as islands; winter walk with shoes in hand; women in duli/palki. Dalán house on khal.","If Ep1 marriage scene is shown, this is NOT the Vedic house.","P2_EP8_19","")
add("PLC-FLOOD-PATH","বন্যায় রাস্তা","Flooded village path (Shashthi guests)","PLACE","landscape","SVG_SET","BOOK","08","2","HAVE_SVG","episode02 rain path","STO-05 guests turn back","SVG water over path; rain overlay.","P1_EP1_7_REBUILD","")
add("PLC-JOURNEY","যাত্রাপথ পদ্মা-পাড়","Journey to Ujanchar","PLACE","landscape","SVG_SET","BOOK","09","2","HAVE_SVG","episode02 journey","STO-15/16 bullock cart, paddy, boats, rain to gold to dusk","SVG layers.","P1_EP1_7_REBUILD","")
add("PLC-UJAN-JUNGLE","উজানচর জঙ্গল","Ujanchar jungle belt","PLACE","landscape","SVG_SET","BOOK","09","2,5,6,7","HAVE_SVG","UjancharHouse UjancharJungleLayer","STO-09 dense jungle around village","SVG jungle pieces + IMAGE_PROP far-tree cutouts OK.","P0_WORLD","")
add("PLC-UJAN-HOUSE","উজানচর পারিবারিক বাড়ী","Ujanchar family house","PLACE","architecture","SVG_SET","BOOK","09,15,18","2,5,6,7,8","HAVE_SVG","UjancharHouse.tsx","STO-10 humble THATCh, high brick plinth, kept plaster — NOT ruined, NOT the later poor tin hut of ch.22.","Rebuild Ghibli veranda_back as SVG house + IMAGE_PROP thatch texture.","P0_WORLD","Current ghibli_ep06/ujanchar_veranda_back.png is a FULL BG.")
add("PLC-UJAN-COURT","উজানচর উঠোন (লেবু গাছ)","Ujanchar courtyard under lemon","PLACE","architecture","SVG_SET","BOOK","09","2","HAVE_SVG","UjancharHouse yard + lemon","STO-11 go-saap under lemon, bamboo fence, jungle beyond","Keep SVG.","P0_WORLD","")
add("PLC-UJAN-KITCHEN","উজানচর রান্নাঘর","Ujanchar kitchen / hearth","PLACE","architecture","SVG_SET","BOOK","18","7","PARTIAL","episode07 S02_Props Chulha, Handi — stand-in on veranda plate","Book: Biru cooking because 'মা ছুঁতে পারেন না'","Need SVG kitchen interior, not family veranda.","P1_EP1_7_REBUILD","Missing plate ujanchar_kitchen_hearth_interior.")
add("PLC-KACHARI","কৃষ্ণনগর কাছারি","Krishnanagar kachari (estate office)","PLACE","architecture","SVG_SET","BOOK","13,14,15","5,6","HAVE_SVG","KrishnanagarKachari.tsx; ghibli_ep05 kachari plates","DIRECTOR 2026-11-28: kept lime-washed office, NOT ruined brick, NOT later poor tin hut.","Full kachari_front/back plates REPLACE with SVG walls + IMAGE_PROP lime texture.","P0_WORLD","Do not confuse with Rupa Babu kachari (PLC-RUPA-KACHARI).")
add("PLC-KACHARI-SERESTA","সেরেস্তা","Kachari clerks' office","PLACE","architecture","SVG_SET","BOOK","14","5","PARTIAL","Ep05Rewrite clerk desk IMAGE_PROP","Gossip after cow; desks, papers, clerks","SVG room + IMAGE_PROP desks.","P1_EP1_7_REBUILD","")
add("PLC-BINOY-HOUSE","বিনয়ের বাড়ী","Binoy's house (next to kachari)","PLACE","architecture","SVG_SET","BOOK","13","5","HAVE_FULL_BG_REPLACE","ghibli_ep05 mud_house_main/corner","STO-20 next-door corner room; kept humble thatch high plinth","SVG house pieces.","P1_EP1_7_REBUILD","")
add("PLC-BANANA-GROVE","কলাবাগিচা (কাছারির পেছনে)","Banana grove behind kachari","PLACE","landscape","SVG_SET","BOOK","14","5","PARTIAL","GentleCow + banana SVG; grove_floor plate","Cow eats cucumber vine; Haricharan with bamboo","SVG bananas + grass; floor as TEXTURE not full scene.","P1_EP1_7_REBUILD","")
add("PLC-DHEKI","ঢেকীঘর","Rice-pounding shed","PLACE","architecture","SVG_SET","BOOK","17","6","STAND_IN_WRONG","Scene04DhekiGhar uses ujanchar_veranda_back","Distinct thatched dheki shed; mango tree over roof; women pounding chire; no unbathed entry; droplets on Gini Ma.","MUST NOT be the family veranda. New SVG shed + IMAGE_PROP dheki beam.","P1_EP1_7_REBUILD","Largest Ep6 story error.")
add("PLC-FIELD","খেলার মাঠ","Ujanchar playing field","PLACE","landscape","SVG_SET","BOOK","16,17","6","HAVE_SVG","UjancharVillageField.tsx","Ball, marbles, kite, treasurer under tree","Rebuild village_field_edge_back FULL BG as SVG field + grass texture.","P0_WORLD","")
add("PLC-FRIEND-HOUSE","বন্ধুর বাড়ী","Friend's house (boudi / stolen note)","PLACE","architecture","SVG_SET","BOOK","17","6","STAND_IN_WRONG","ghibli_ep06/friend_house_front.png floating cut-out","Boudi at this house; money is friend's elder brother's","SVG house grounded on lane; IMAGE_PROP optional facade details.","P1_EP1_7_REBUILD","")
add("PLC-LANE","গ্রামের গলি","Village lane","PLACE","landscape","SVG_SET","BOOK","17,18","5,6,7","HAVE_FULL_BG_REPLACE","ghibli_ep06/village_lane_back.png","Connecting kachari, houses, pathshala","SVG lane + fences + grass; no full plate.","P0_WORLD","")
add("PLC-PATHSHALA","লববাবুর টিনের চৌচালা পাঠশালা","Labababu tin chouchala pathshala","PLACE","architecture","SVG_SET","BOOK","15,18,19","6,7,8","STAND_IN_WRONG","LababuPathshala.tsx SVG exists; Ghibli uses glimpse_ep07_pathshala.png OPEN THATCH","CANON: 'বেশ নূতন টিনের বাংলো প্যাটার্ণের চৌচালা ঘর, বেড়ায় রং দেওয়া, বেশ গুছানো ঘরটি.' 3 tiers: chatAi, gachha, bamboo machan, back-to-back. Mango beside. Debdaru leaves on inspector day. Ep6 'পাঠশালা থেকে ফিরেছি' is THIS school, never a generic hut.","Use/finish LababuPathshala SVG. Discard thatched-shed glimpse as the school.","P0_WORLD","Do NOT confuse with PLC-POOR-TIN (age-10 teaching hut).")
add("PLC-PATHSHALA-YARD","পাঠশালা উঠোন / গাছতলা","Pathshala yard and punishment tree","PLACE","landscape","SVG_SET","BOOK","18","7","PARTIAL","LababuPathshala mango + yard","Boys with chara on forehead under tree; kneel punishment","Same tin school yard.","P0_WORLD","")
add("PLC-ANANDA-HOME","আনন্দ মাষ্টারের টিউশন (বাড়িতে)","Ananda Master home tuition","PLACE","architecture","SVG_SET","BOOK","04,19","8","MISSING","","NOT a school building. Master comes to the Ujanchar family house. Biru stares at the sky.","Reuse PLC-UJAN-HOUSE. New puppet Ananda Master.","P2_EP8_19","High school in the preface is a later place, not this episode.")
add("PLC-HAAT","গয়ালী মান্দ্রার হাট","Gayali Mandra haat","PLACE","architecture","SVG_SET","BOOK","21,29,30","9,16,17","MISSING","","Market, stalls, river/ghat, crowd, miraculous event","New SVG haat stalls + IMAGE_PROP goods.","P2_EP8_19","")
add("PLC-MAINAMATI","ময়নামতীর ফকির","Mainamati fakir place","PLACE","architecture","SVG_SET","BOOK","22","10","MISSING","","Fakir, dream-diksha at age 8; kuye mentioned in title context","Book row 22. Confirm exact architecture from chapter text before building.","P2_EP8_19","")
add("PLC-BRIDE-HOUSE","গ্রামের গৃহস্থ বধূর ঘর","Village bride's house","PLACE","architecture","SVG_SET","BOOK","23","11","MISSING","","Dream diksha of a householder's wife","Likely reuse humble thatch house kit.","P2_EP8_19","")
add("PLC-SHODASHI","ষোড়শীর ঘর","Shodashi sickroom","PLACE","architecture","SVG_SET","BOOK","26","13","MISSING","","Healing dream; pond/ghat also in chapter","Interior sickbed + courtyard.","P2_EP8_19","")
add("PLC-POOR-TIN","বালকের ক্ষুদ্র টিন চৌচালা (দশ বছর)","Biru's poor self-built tin hut at 10","PLACE","architecture","SVG_SET","BOOK","27","14","MISSING","","CANON split: homemade bamboo posts, kanchi bera, tin roof, floor gobar-leped, madhavi lata covering walls, 4-5 hat lane, OPPOSITE Rupa Babu's kachari. This is NOT Labababu pathshala and NOT the family house and NOT Krishnanagar kachari.","New SVG. Director already forbade using this look on Ep5 kachari.","P2_EP8_19","")
add("PLC-RUPA-KACHARI","রূপবাবুর কাছারি","Rupa Babu zamindar kachari","PLACE","architecture","SVG_SET","BOOK","27","14","MISSING","","Across the lane from poor tin hut: nayeb, muhuri, seresta, paiks, crying tenants, money-counting","Different from Krishnanagar kachari (father's workplace). Grander, harsher.","P2_EP8_19","")
add("PLC-NASIR","নাসিরুদ্দিন হাজী","Nasiruddin Haji setting","PLACE","architecture","SVG_SET","BOOK","28","15","MISSING","","Haji, miraculous darshan, problem solved","Confirm architecture from chapter (often a riverside / household).","P2_EP8_19","")
add("PLC-MATERNAL","মাতুলালয়","Maternal uncle's house","PLACE","architecture","SVG_SET","BOOK","29","16","MISSING","","Sharadiya Durga Puja; gomutra collection; goyal (cowshed) named","New house kit or Vedic-scale courtyard — follow book, not Ujanchar hut.","P2_EP8_19","")
add("PLC-DURGA-MANDAP","শারদীয়া দুর্গা মণ্ডপ","Durga puja mandap","PLACE","architecture","SVG_SET","BOOK","29","16","MISSING","","Pratima, dhak, prasad","New.","P2_EP8_19","")
add("PLC-BIJOYA-BOAT","বিজয়ার ডুবন্ত নৌকা","Bijoya sinking boat","PLACE","water","SVG_SET","BOOK","30","17","MISSING","","Sharad moon, ripe paddy waving, full khal, boat of relatives sinking, miraculous rescue","Reuse Padma/khal water kit + new boat.","P2_EP8_19","")
add("PLC-FINALE-GHAT","নদীর ঘাট (গেরুয়া নৌকা)","River ghat, ochre-robed boat","PLACE","water","SVG_SET","BOOK","33","19","MISSING","","Dawn, goyna boat, gerua babaji, shikha-dhvaja pundit, incense in room, youth sabha","River kit + new boat + gerua costumes.","P2_EP8_19","")

# ===== ARCHITECTURE PIECES (zoom-safe SVG) =====
ARCH = [
("ARC-PLINTH-BRICK","ইটের উঁচু ভিটি","High brick plinth","ARCHITECTURE","plinth","SVG_PIECE","BOOK","06,07,09","1-19","PARTIAL","UjancharHouse / kachari","STO-10 + Charu natal 7-8 hat","Every kept house sits on brick, never floating.","P0_WORLD","Include moss, lime splash, grass at toe."),
("ARC-THATCH","খড়ের চাল","Thatched roof","ARCHITECTURE","roof","SVG_PIECE","BOOK","07,09,15","1-8","HAVE_SVG","UjancharHouse, DayHut","Family homes, Binoy, dheki — NOT pathshala","Layered thatch, ridge, eaves drip.","P0_WORLD",""),
("ARC-TIN-CHOUCHALA","টিনের চৌচালা চাল","Corrugated tin four-slope roof","ARCHITECTURE","roof","SVG_PIECE","BOOK","18,27","7,14","PARTIAL","LababuPathshala TinRoof; Ep7 overlay","Two buildings: (1) NEW bungalow-pattern pathshala (2) poor homemade hut. Different paint, condition.","Shine, ribs, hip. Zoom-safe SVG.","P0_WORLD","glimpse_ep07 is thatch — wrong."),
("ARC-BERA-PAINTED","রং-করা বেড়া","Painted woven-bamboo wall","ARCHITECTURE","wall","SVG_PIECE","BOOK","18","7","PARTIAL","LababuPathshala","Pale ochre + terracotta dado, teal posts (set header)","Pathshala only this finish.","P0_WORLD",""),
("ARC-BERA-KANCHI","কঞ্চির বেড়া","Kanchi stick fence/wall","ARCHITECTURE","wall","SVG_PIECE","BOOK","27","14","PARTIAL","UjancharFenceRun","Poor tin hut walls","Different from painted pathshala bera.","P2_EP8_19",""),
("ARC-MUD-PLASTER","মাটির লেপা দেয়াল","Mud plaster wall","ARCHITECTURE","wall","SVG_PIECE","BOOK","09","2-8","HAVE_SVG","UjancharHouse","Kept, smooth — director rejected 'too poor'","Lime-wash option for kachari.","P0_WORLD",""),
("ARC-LIME-WASH","চুনা-ধোলাই দেয়াল","Lime-washed masonry","ARCHITECTURE","wall","SVG_PIECE","DIRECTOR","13,14","5","PARTIAL","KrishnanagarKachari","Estate office, kept","IMAGE_TEXTURE lime grain OK.","P0_WORLD",""),
("ARC-DOOR-PLANK","কাঠের কপাট","Plank double door","ARCHITECTURE","opening","SVG_PIECE","BOOK","18,27,28,33","7,14,19","HAVE_SVG","LababuPathshala doors","Opens inward; barred windows","Shared door piece.","P0_WORLD",""),
("ARC-WINDOW-BAR","গ্রিল-ওয়ালা জানালা","Barred window","ARCHITECTURE","opening","SVG_PIECE","BOOK","18,33","7,19","HAVE_SVG","LababuPathshala","", "","P0_WORLD",""),
("ARC-VERANDA","বারান্দা / অলিন্দ","Raised veranda","ARCHITECTURE","floor","SVG_PIECE","BOOK","12,09","2-7","HAVE_SVG","UjancharHouse veranda","Madur mat on planks","SVG planks + IMAGE_PROP madur.","P0_WORLD",""),
("ARC-PILLAR","উঠানের স্তম্ভ","Courtyard pillar","ARCHITECTURE","structure","SVG_PIECE","BOOK","07","1-4","HAVE_IMAGE_PROP","ghibli_ep04/courtyard_pillars_ep04.png","Vedic courtyard","Prefer SVG so CU stays sharp; plate may become IMAGE_PROP if alpha is clean.","P1_EP1_7_REBUILD",""),
("ARC-TULSI-MANCHA","তুলসী মঞ্চ","Tulsi mancha","ARCHITECTURE","sacred","SVG_PIECE","BOOK","10","3,4","HAVE_SVG","UjancharTulsiMancha; ghibli tulsi plates","Ep3 Vedic courtyard","SVG mancha + plant; lamp optional.","P0_WORLD",""),
("ARC-GHAT-BRICK","ইটের ঘাট","Brick pond/river ghat","ARCHITECTURE","water","SVG_PIECE","BOOK","06,11,26,30,33","4,13,17,19","HAVE_IMAGE_PROP","ghibli_ep04/brick_ghat_steps_sketch.png","Rebuild as SVG steps + moss.","IMAGE_PROP moss/stain OK.","P1_EP1_7_REBUILD",""),
("ARC-FENCE-BAMBOO","বাঁশের বেড়া","Bamboo fence","ARCHITECTURE","fence","SVG_PIECE","BOOK","09","2-7","HAVE_SVG","UjancharFenceRun; prop_bamboo_fence.png","", "IMAGE_PROP fence can stay if alpha-clean.","P0_WORLD",""),
("ARC-MACHA","বাঁশের মাচা","Bamboo platform (3rd class)","ARCHITECTURE","furniture","SVG_PIECE","BOOK","18","7","HAVE_SVG","LababuPathshala BambooMachan; S03Macha","Pathshala third tier","", "P0_WORLD",""),
("ARC-GACHHA","গাছা","Wooden stump seat","ARCHITECTURE","furniture","SVG_PIECE","BOOK","18,29","7,16","HAVE_SVG","LababuPathshala Gachha","Second class; also maternal house","", "P0_WORLD",""),
("ARC-CHATAI","চাটাই","Palm-leaf floor mat (school)","PROP","seating","SVG_PROP","BOOK","18","7","HAVE_SVG","PalmMat / Chatai","First class on earth floor","Not the same as madur.","P0_WORLD",""),
("ARC-MADUR","মাদুর","Madur sitting mat","PROP","seating","IMAGE_PROP","BOOK","—","3,4,5","HAVE_IMAGE_PROP","ghibli_ep04/madur_mat_veranda_sketch.png","Family veranda","Keep as IMAGE_PROP (alpha). Also SVG fallback.","P0_WORLD","Book often says আসন."),
("ARC-TEACHER-DESK","পণ্ডিতের ডেস্ক","Teacher's low desk","PROP","furniture","SVG_PROP","BOOK","18","7","HAVE_SVG","TeacherDesk","Cane + brass inkpot","", "P0_WORLD",""),
("ARC-DHEKI-BEAM","ঢেকী","Dheki pounding lever","PROP","work","SVG_PROP","BOOK","17","6","MISSING","","Women pounding chire","Must be SVG — hands touch it.","P1_EP1_7_REBUILD",""),
("ARC-CHULHA","উনুন / চুলা","Clay hearth","PROP","kitchen","SVG_PROP","BOOK","11,18","4,7","HAVE_SVG","S02_Props Chulha","Kitchen","", "P1_EP1_7_REBUILD",""),
("ARC-HAYSTACK","খড়ের গাদা","Haystack","ARCHITECTURE","yard","SVG_PIECE","BOOK","17","6","HAVE_SVG","Haystack; haystack_a/b.png","Treasurer field","IMAGE_PROP OK if grounded.","P1_EP1_7_REBUILD",""),
("ARC-SWEET-STALL","মিষ্টির দোকান","Sweet stall","ARCHITECTURE","haat","SVG_PIECE","BOOK","17","6","HAVE_SVG","SweetStall; sweet_stall.png","Lozenge jars","SVG stall; jars IMAGE_PROP or SVG.","P1_EP1_7_REBUILD",""),
("ARC-GOYAL","গোয়াল","Cowshed","ARCHITECTURE","farm","SVG_SET","BOOK","29","16","MISSING","","Maternal house Durga chapter","", "P2_EP8_19",""),
("ARC-TOL","টোল","Sanskrit tol","ARCHITECTURE","school","SVG_SET","BOOK","07","1","PARTIAL","not a dedicated set","Medinimandal has tol (Vidyaratna)","Village establish only.","P3_CARDS",""),
("ARC-MAKTAB","মক্তব","Maktab","ARCHITECTURE","school","SVG_SET","BOOK","07","1","HAVE_SVG","S01_DaySets Maktab","Medinimandal establish","Keep SVG.","P3_CARDS",""),
("ARC-POST-OFFICE","পোষ্টঅফিস","Post office","ARCHITECTURE","civic","SVG_PIECE","BOOK","06,07","1","PARTIAL","village establish","ED post at natal village; post at Medinimandal","Tiny far piece.","P3_CARDS",""),
("ARC-BAZAAR","বাজার","Village bazaar","PLACE","civic","SVG_SET","BOOK","07","1","HAVE_SVG","S01_DaySets Bazaar","Not the same as Gayali haat","Haat is bigger, named, later.","P0_WORLD",""),
]
for row in ARCH:
    add(*row)

# ===== GROUND / GRASS (director: not even grasses missing) =====
GRASS = [
("GRS-DURBA","দূর্বা ঘাস","Durba lawn grass","GRASS","ground","SVG_NATURE","AMBIENT_REQUIRED","—","all","PARTIAL","GhibliGroundCover, UjancharForegroundLayer grass","Book never says ঘাস; director requires Bengal green yards.","Short bright tufts, never dry dust as default.","P0_WORLD","Courtyards, pathshala yard, field edge."),
("GRS-MONSOON","লম্বা বর্ষার ঘাস","Long monsoon grass","GRASS","ground","SVG_NATURE","BOOK","06,08","1,2","PARTIAL","VillageFields","Flooded fields, islands of houses","Mix with paddy.","P0_WORLD",""),
("GRS-PADDY","ধানক্ষেত","Paddy field","GRASS","crop","SVG_NATURE","BOOK","05,07,18,21,22,29,30","1,2,17","HAVE_SVG","VillageFields","Waving ripe paddy in moonlight (ch.25 boat)","Green young + gold ripe variants.","P0_WORLD",""),
("GRS-STUBBLE","নাড়া","Rice stubble","GRASS","crop","SVG_NATURE","AMBIENT_REQUIRED","—","2,6","MISSING","","After harvest around field games","", "P1_EP1_7_REBUILD",""),
("GRS-KAASH","কাশবন","Kaash grass","GRASS","river","SVG_NATURE","BOOK","07,10,19,22,29-33","1,8,16,17","MISSING","","Named often; autumn river/khal banks","White plumes. IMAGE_PROP clumps OK.","P0_WORLD",""),
("GRS-REED","নলখাগড়া / হোগলা","Reeds at water","GRASS","water","SVG_NATURE","AMBIENT_REQUIRED","—","4,5,17","HAVE_SVG","GhibliReeds, PondEdgePlants","Pond and Padma lip","", "P0_WORLD",""),
("GRS-FERN","ফার্ন / প্লিনথ-মূল সবুজ","Ferns at plinth","PLANT","ground","SVG_NATURE","DIRECTOR","—","all","PARTIAL","GhibliGroundCover, Scene07 Verge","STO-22b hide cut-out bases","Always at house toes.","P0_WORLD",""),
("GRS-MOSS","ইটের শ্যাওলা","Moss on brick","GROUND","wet","SVG_NATURE","AMBIENT_REQUIRED","—","all","MISSING","","Bengal damp plinths, ghat steps","Green film, never black mould as dirt-poor.","P0_WORLD",""),
("GRS-LITTER","পাতা-ঝরা","Leaf litter","GROUND","yard","SVG_NATURE","DIRECTOR","—","all","PARTIAL","GhibliGroundCover","STO-22b","Mango, jackfruit, banana leaves.","P0_WORLD",""),
("GRS-MUD-PATH","কাদা রাস্তা ঘাস-ধার","Mud path with grassy edges","GROUND","path","SVG_PIECE","BOOK","06,24,26,27,29,33","2-19","PARTIAL","Ujanchar yard earth; yard_earth_floor_sketch FULL BG","Never a dry orange desert.","TEXTURE mud + SVG grass edges. Replace full floor plates.","P0_WORLD",""),
("GRS-COWPATH","গোরুর পথ","Cattle path","GROUND","path","SVG_PIECE","AMBIENT_REQUIRED","14","5,16","MISSING","","Banana grove, goyal","Hoof prints in wet earth + grass.","P1_EP1_7_REBUILD",""),
("GRS-GOBAR-LEP","গোবর-লেপা মেঝে","Cow-dung leper floor","GROUND","floor","SVG_PIECE","BOOK","07,27","1,14","MISSING","","Kitchen yard; poor tin hut 'জল-গোবরে নিকানো'","Smooth dark green-brown, clean not filthy.","P2_EP8_19",""),
("GRS-RICE-HUSK","তুষ","Rice husk on dheki floor","GROUND","work","SVG_NATURE","BOOK","17","6","MISSING","","Around dheki","", "P1_EP1_7_REBUILD",""),
("GRS-DUCKWEED","শেওলা / ক্ষুদিপানা","Duckweed on pond","WATER","plant","SVG_NATURE","AMBIENT_REQUIRED","11","4","PARTIAL","PondLilies","East Bengal pond life","Keep water beautiful, not scummy.","P0_WORLD",""),
]
for row in GRASS:
    add(*row)

# ===== SKY / WEATHER / LIGHT =====
SKY = [
("SKY-DAWN-SHARAD","শরতের ভোর","Sharad dawn sky","SKY","sky","IMAGE_TEXTURE","BOOK","10,30","3,17","HAVE_TEXTURE","ghibli_ep03/sky_dawn_sharad.png","Wide wash only, not a scene with trees.","Reuse as texture behind SVG.","P0_WORLD",""),
("SKY-MORNING-GOLD","সোনালী সকাল","Golden morning","SKY","sky","IMAGE_TEXTURE","BOOK","07,18","1,4,7","HAVE_TEXTURE","sky_morning_gold / sky_ep04_morning_courtyard / sky_kachari_morning","", "","P0_WORLD",""),
("SKY-AFTERNOON","দুপুর-বিকেল সোনা","Afternoon gold","SKY","sky","IMAGE_TEXTURE","BOOK","14,17","4,5,6","HAVE_TEXTURE","sky_ep04_afternoon_gold / sky_grove_afternoon / sky_village_late_morning","", "","P0_WORLD",""),
("SKY-SUNSET","সূর্যাস্ত","Village sunset","SKY","sky","IMAGE_TEXTURE","BOOK","—","6 outro","HAVE_TEXTURE","sky_village_sunset.png","Director rejected orange banyan FULL scene as Ep6 outro. Sky wash OK; place stays green field.","", "P1_EP1_7_REBUILD",""),
("SKY-MONSOON","মৌসুমী মেঘ","Monsoon cloud sky","SKY","sky","SVG_NATURE","BOOK","07,08,24","1,2","PARTIAL","Ep1/2 rain","Heavy clouds, flooded land","SVG clouds + rain overlay.","P0_WORLD",""),
("SKY-PURNIMA","পূর্ণিমার আকাশ","Purnima / moonlight","SKY","sky","IMAGE_TEXTURE","BOOK","23,26,28,30","11,13,17","HAVE_TEXTURE","sky_ep04_purnima_dusk.png","Bijoya boat: cloudless sharad moon, ripe paddy","", "P2_EP8_19",""),
("SKY-CLEAR-BLUE","নির্মল নীল","Clear Bengal blue","SKY","sky","SVG_NATURE","DIRECTOR","07,10,19,27,29,30","all","PARTIAL","DaySky","Director: beautiful sky","Soft not empty white.","P0_WORLD",""),
("WTH-RAIN","বৃষ্টি","Rain","WEATHER","fx","SVG_NATURE","BOOK","07,08,24","1,2","HAVE_SVG","cinematic/fx","Shashthi rain miracle","3-depth rain.","P0_WORLD",""),
("WTH-MIST","সকালের কুয়াশা","Morning mist","WEATHER","fx","SVG_NATURE","DIRECTOR","—","all","HAVE_SVG","GhibliMorningMist","STO-22b","", "P0_WORLD",""),
("WTH-STORM","ঝড়","Storm / wind","WEATHER","fx","SVG_NATURE","BOOK","32","18","MISSING","","Prophecy chapter proverb","", "P2_EP8_19",""),
("LGT-DAPPLE","পাতার ছায়া","Dappled leaf light","LIGHT","fx","SVG_NATURE","DIRECTOR","—","all","HAVE_SVG","GhibliDappledLight","", "","P0_WORLD",""),
("LGT-SUNRISE","সূর্যোদয় রশ্মি","Sunrise rays","LIGHT","fx","SVG_NATURE","DIRECTOR","—","ghibli","HAVE_SVG","GhibliSunrise, GhibliSunRays","STO-22b","Restrained; Balak halo separate (BAL).","P0_WORLD",""),
("LGT-MOONBEAM","জ্যোৎস্না","Moonbeam bars","LIGHT","fx","SVG_NATURE","BOOK","30","4 shrine, 17","HAVE_SVG","GhibliMoonbeam","", "","P0_WORLD",""),
("LGT-LAMP","প্রদীপ / দীপ","Oil lamp glow","LIGHT","prop","SVG_PROP","BOOK","07,25","1,4,13","PARTIAL","S03Diya, tulsi lamp","Shrine, night interiors","", "P0_WORLD",""),
("LGT-FIREFLY","জোনাকি","Fireflies","INSECT","night","SVG_NATURE","DIRECTOR","—","4,13","PARTIAL","STO-22b list","Not named in book; night shrine/healing","", "P0_WORLD",""),
]
for row in SKY:
    add(*row)

# ===== TREES =====
TREES = [
("TRE-MANGO","আম","Mango tree","TREE","fruit","SVG_NATURE","BOOK","many","5,6,7","HAVE_SVG","MangoTree; tree_mango_sketch.png","Beside pathshala; over dheki roof; field shade; boys climb for fruit","One mango design reused. IMAGE_PROP foliage OK.","P0_WORLD","আম is also a common syllable — confirm fruit scenes from quotes."),
("TRE-BANANA","কলা","Banana plant","TREE","fruit","SVG_NATURE","BOOK","07,08,11,14,18,21,24,28,29","1,5,7","HAVE_SVG","Banana; banana_clump_sketch; banana_clump_pond","Grove behind kachari; pond clumps; village","", "P0_WORLD",""),
("TRE-PALM","নারকেল / তাল","Coconut / palmyra palm","TREE","palm","SVG_NATURE","BOOK","12,21,29","1,4,9","HAVE_SVG","Palm","Coconut water story; haat; maternal","Coconut vs palmyra variants.","P0_WORLD",""),
("TRE-BANYAN","বট","Banyan","TREE","shade","SVG_NATURE","BOOK","11,17,28,29","4,6,15,16","HAVE_SVG","Banyan; tree_banyan_field.png","Field / haat / later","IMAGE_PROP aerial roots OK.","P0_WORLD",""),
("TRE-JAMUN","জাম / কালোজাম","Jamun","TREE","fruit","SVG_NATURE","BOOK","14,28-30,32","5","HAVE_IMAGE_PROP","ghibli_ep05/tree_jamun_sketch.png","Ep5 riverbank (director)","SVG preferred for zoom.","P1_EP1_7_REBUILD",""),
("TRE-DEBDARU","দেবদারু","Debdaru","TREE","sacred","SVG_NATURE","BOOK","14,18","5,7","HAVE_IMAGE_PROP","tree_debdaru_sketch.png","Field end Ep5; inspector day leaves on pathshala","Leaves as hanging IMAGE_PROP/SVG garland.","P0_WORLD",""),
("TRE-JACKFRUIT","কাঁঠাল","Jackfruit","TREE","fruit","SVG_NATURE","BOOK","29","16","MISSING","","Maternal house chapter","", "P2_EP8_19",""),
("TRE-NEEM","নিম","Neem","TREE","medicinal","SVG_NATURE","BOOK","18,19,29,30","7,8,16","PARTIAL","NeemSprig SVG","Sprigs at pathshala; trees at maternal","Full tree still needed.","P0_WORLD",""),
("TRE-LEMON","লেবু","Lemon tree","TREE","fruit","SVG_NATURE","DIRECTOR","09","2","HAVE_SVG","Ujanchar courtyard","STO-11 go-saap","Keep.","P0_WORLD","Book says courtyard; lemon is established set."),
("TRE-JABA","জবা","Hibiscus / jaba shrub","FLOWER","shrub","SVG_NATURE","BOOK","10,17,20","3,6,8","HAVE_SVG","JabaShrub; tree_jaba_sketch.png","Ep3 flower picking","", "P0_WORLD",""),
("TRE-JHUMKO","ঝুমকো","Jhumko tree","TREE","flower","SVG_NATURE","DIRECTOR","10","3","HAVE_IMAGE_PROP","tree_jhumko_sketch.png","STO-18","SVG or IMAGE_PROP.","P1_EP1_7_REBUILD",""),
("TRE-SHIULI","শিউলি","Shiuli / night jasmine","FLOWER","tree","SVG_NATURE","BOOK","10,29","3,16","HAVE_IMAGE_PROP","tree_shiuli_sketch.png","Flower baskets; Durga season","Falling petals SVG.","P0_WORLD",""),
("TRE-MANDAR","মন্দার","Mandar in bloom","TREE","flower","SVG_NATURE","DIRECTOR","11","4","HAVE_IMAGE_PROP","tree_mandar_bloom_sketch.png","STO-19 pond","Book pond; mandar is plan.","P1_EP1_7_REBUILD",""),
("TRE-TULSI","তুলসী","Tulsi plant","PLANT","sacred","SVG_NATURE","BOOK","10","3,4","HAVE_SVG","on mancha","", "","P0_WORLD",""),
("TRE-BAMBOO","বাঁশ ঝাড়","Bamboo clump","TREE","bamboo","SVG_NATURE","BOOK","07,14,18,27","1,5,7,14","HAVE_SVG","BambooClump; bamboo_clump.png","Fence, Haricharan weapon, pathshala, poor hut posts","", "P0_WORLD",""),
("TRE-MADHAVI","মাধবীলতা","Madhavi creeper","PLANT","creeper","SVG_NATURE","BOOK","27","14","MISSING","","Covers poor tin hut walls and roof","", "P2_EP8_19",""),
("TRE-SHAW","শশা গাছ","Cucumber vine","PLANT","vine","SVG_NATURE","BOOK","14","5","PARTIAL","Ep05 cucumber scene","Cow uproots it","Need a readable vine + fruit.","P1_EP1_7_REBUILD",""),
("TRE-GOURD","লাউ লতা","Gourd vine","PLANT","vine","SVG_NATURE","AMBIENT_REQUIRED","—","6","HAVE_SVG","GourdVine","Village field house","Bengal yard life.","P0_WORLD",""),
("TRE-LATA","লতা","Generic creeper","PLANT","creeper","SVG_NATURE","BOOK","10,11,27,29","3,4,14,16","PARTIAL","","Named in several chapters","Use specific species when known.","P0_WORLD",""),
("TRE-FAR","দূরের গাছের সারি","Far tree line","TREE","distance","IMAGE_PROP","AMBIENT_REQUIRED","—","all","HAVE_IMAGE_PROP","far_trees_sketch.png","Parallax 0.15-0.35","Keep as IMAGE_PROP silhouette, not a full scene.","P0_WORLD",""),
]
for row in TREES:
    add(*row)

# ===== FLOWERS / WATER PLANTS =====
FLOW = [
("FLW-LOTUS","পদ্ম","Lotus","FLOWER","water","SVG_NATURE","BOOK","06,07,29","1,16","PARTIAL","PondLilies","Named; Durga chapter","", "P0_WORLD",""),
("FLW-LILY-PAD","শাপলা পাতা","Lily pads","PLANT","water","SVG_NATURE","DIRECTOR","11","4","HAVE_SVG","GhibliLilyPads, PondLilies","STO-22b","", "P0_WORLD",""),
("FLW-PUJA","পূজার ফুলের ডালা","Puja flower baskets","FLOWER","offering","SVG_PROP","BOOK","10","3","HAVE_IMAGE_PROP","prop_dala_basket.png, saji a/b","Girls fill 8-10 baskets","SVG dala + IMAGE_PROP flowers.","P1_EP1_7_REBUILD",""),
("FLW-HIBLSCUS","জবার ফুল","Jaba blossom","FLOWER","puja","SVG_NATURE","BOOK","10","3","HAVE_SVG","JabaShrub flowers","", "","P0_WORLD",""),
("FLW-GARLAND-DEBDARU","দেবদারু পাতার সাজ","Debdaru leaf festoon","PLANT","school","SVG_PROP","BOOK","18","7","HAVE_SVG","S03Garland, S03LeafStrip","Inspector day","", "P1_EP1_7_REBUILD",""),
]
for row in FLOW:
    add(*row)

# ===== WATER BODIES / VEHICLES =====
WAT = [
("WAT-POND-SURFACE","পুকুরের জল","Pond water surface","WATER","surface","IMAGE_TEXTURE","BOOK","11","4","HAVE_TEXTURE","pond_water_emerald_sketch.png","Must be a TILE/wash, not a locked wide painting if we zoom.","SVG ripples on top (PondWaterSurface).","P0_WORLD",""),
("WAT-PADMA","পদ্মা","Padma river","WATER","river","SVG_SET","BOOK","06,07","1,2","HAVE_SVG","PadmaDay","Mighty, south of Medinimandal","", "P0_WORLD",""),
("WAT-KHAL","খাল","Canal","WATER","canal","SVG_SET","BOOK","06,07,09,21,30","1,2,9,17","PARTIAL","journey / Bijoya","Athar-benki; station khal; Bijoya full khal","", "P0_WORLD",""),
("WAT-BIL","বিল","Bil wetland","WATER","wetland","SVG_SET","BOOK","07,08,26,33","1,2,13,19","MISSING","","Named in several chapters","May share flood-field look.","P2_EP8_19",""),
("WAT-DOBA","ডোবা","Doba / borrow-pit pond","WATER","pond","SVG_SET","BOOK","27,29,31","14,16,18","MISSING","","Poor hut earth dug from nearby doba","Small, muddy-green, still beautiful.","P2_EP8_19",""),
("WAT-FLOOD","বর্ষার জলে মাঠ","Monsoon flooded fields","WATER","flood","SVG_SET","BOOK","06,08","1,2","PARTIAL","Ep2","Houses as islands","", "P0_WORLD",""),
("VEH-DINGI","দেশী নৌকা","Country boat","VEHICLE","boat","SVG_PROP","BOOK","06,21,23,28,29,30,33","1,2,9,17,19","HAVE_SVG","Boats","Book says নৌকা (52 hits); dingi not named but this is the type.","IMAGE_PROP hull texture OK.","P0_WORLD",""),
("VEH-GOYNA","গয়না নৌকা","Goyna boat","VEHICLE","boat","SVG_PROP","BOOK","33","19","MISSING","","Finale dawn arrival","", "P2_EP8_19",""),
("VEH-STEAMER","মিক্সড্ / মাল জাহাজ","Mixed/cargo steamer","VEHICLE","boat","SVG_PROP","BOOK","07,32","1,18","HAVE_SVG","Steamer","Mel steamer does not stop","", "P0_WORLD",""),
("VEH-BULLOCK","গরুর গাড়ি","Bullock cart","VEHICLE","cart","SVG_PROP","DIRECTOR","09","2","HAVE_SVG","episode02","STO-15","", "P1_EP1_7_REBUILD",""),
("VEH-DULI","ডুলি / পাল্কী","Duli / palki","VEHICLE","carry","SVG_PROP","BOOK","06","1","MISSING","","Women travel in duli or palki in dry season","", "P2_EP8_19",""),
]
for row in WAT:
    add(*row)

# ===== FAUNA / LIFE =====
FAUNA = [
("ANM-COW","গাভী","Bengal zebu cow","FAUNA","cattle","SVG_NATURE","BOOK","14","5,16","HAVE_SVG","GentleCow; UjancharCowLayer","ANI-04 humped; cucumber grove; gomutra later","", "P0_WORLD",""),
("ANM-TORTOISE","কচ্ছপ","Tortoise","FAUNA","reptile","SVG_NATURE","BOOK","13","5","HAVE_SVG","cinematic/animals/Tortoise.tsx","Four tortoises; gentle bite","", "P0_WORLD",""),
("ANM-GOSAAP","গো-সাপ","Bengal monitor","FAUNA","reptile","SVG_NATURE","BOOK","09","2","HAVE_SVG","episode02","ANI-05/06","", "P0_WORLD",""),
("ANM-FOX","শিয়াল / শেয়াল","Fox","FAUNA","wild","SVG_NATURE","BOOK","08","2","HAVE_SVG","episode02","Hole in far wall","", "P1_EP1_7_REBUILD",""),
("ANM-DOG-BAGHA","বাঘা কুকুর","Bagha the dog","FAUNA","dog","SVG_NATURE","DIRECTOR","—","1-3","HAVE_SVG","","ANI-02 tan, no stripes","Ambient.","P0_WORLD",""),
("ANM-DOG-MAD","পাগলা কুকুর","Mad dog","FAUNA","dog","SVG_NATURE","BOOK","09","2","PARTIAL","episode02","Ujanchar chapter title","Distinct from Bagha.","P1_EP1_7_REBUILD",""),
("ANM-GOAT-SAC","বলির ছাগ","Sacrificial goat kid","FAUNA","goat","SVG_NATURE","BOOK","07","1","HAVE_SVG","VillageLife Goat","Freed at Kali puja","Kid, not adult.","P1_EP1_7_REBUILD",""),
("ANM-HEN","মুরগি ও ছানা","Hen and chicks","FAUNA","bird","SVG_NATURE","AMBIENT_REQUIRED","—","all yards","HAVE_SVG","Hen, Chick, HenFamily","STO-22b village life","", "P0_WORLD",""),
("ANM-CROW","কাক","Crow","FAUNA","bird","SVG_NATURE","BOOK","07,08,10,13,18,28,29","all","HAVE_SVG","Crow","Named often","", "P0_WORLD",""),
("ANM-SPARROW","চড়ুই","Sparrow","FAUNA","bird","SVG_NATURE","DIRECTOR","—","all","HAVE_SVG","Sparrow","STO-22b","", "P0_WORLD",""),
("ANM-DUCK","হাঁস","Ducks","FAUNA","bird","SVG_NATURE","DIRECTOR","11","4","HAVE_SVG","PondDucks","STO-22b pond","", "P0_WORLD",""),
("ANM-GOOSE","রাজহাঁস","Goose","FAUNA","bird","SVG_NATURE","DIRECTOR","—","5","HAVE_SVG","Ep05RiverLife","Riverbank","", "P0_WORLD",""),
("ANM-CORMORANT","পানকৌড়ি","Cormorant","FAUNA","bird","SVG_NATURE","DIRECTOR","—","5","HAVE_SVG","Ep05RiverLife","", "","P0_WORLD",""),
("ANM-KINGFISHER","মাছরাঙা","Kingfisher","FAUNA","bird","SVG_NATURE","DIRECTOR","11","4","HAVE_SVG","PondKingfisher","STO-22b","", "P0_WORLD",""),
("ANM-FLOCK","দূরের পাখি","Distant bird flock","FAUNA","bird","SVG_NATURE","DIRECTOR","—","all","HAVE_SVG","GhibliBirdFlock, Birds","", "","P0_WORLD",""),
("ANM-FISH","মাছ","Fish","FAUNA","water","SVG_NATURE","BOOK","21,28,29,32","7,9,16","PARTIAL","PondFishRings; S03MealTray fish","Labababu: 20 fish down to 4; haat; Durga","Need a readable fish prop for the inspector meal.","P1_EP1_7_REBUILD",""),
("ANM-BUTTERFLY","প্রজাপতি","Butterfly","INSECT","air","SVG_NATURE","DIRECTOR","—","4,5","HAVE_SVG","PondButterflies","STO-22b","", "P0_WORLD",""),
("ANM-DRAGONFLY","ফড়িং / গোখরা নয় — ড্রাগনফ্লাই","Dragonfly","INSECT","water","SVG_NATURE","DIRECTOR","11","4","HAVE_SVG","PondDragonflies","", "","P0_WORLD",""),
("ANM-STRIDER","জলপোকা","Water strider","INSECT","water","SVG_NATURE","DIRECTOR","11","4","HAVE_SVG","PondWaterStriders","", "","P0_WORLD",""),
("ANM-ANT","পিঁপড়া","Ants","INSECT","ground","SVG_NATURE","DIRECTOR","11","4","HAVE_IMAGE_PROP","ants_cutaway_vignette_sketch.png","Clay Shiva / sugar","Prefer SVG ants for CU.","P1_EP1_7_REBUILD",""),
("ANM-SQUIRREL","কাঠবিড়ালি","Squirrel","FAUNA","tree","SVG_NATURE","DIRECTOR","—","4","PARTIAL","STO-22b list","", "","P0_WORLD",""),
("ANM-GECKO","টিকটিকি","Gecko","FAUNA","night","SVG_NATURE","DIRECTOR","—","4 shrine","PARTIAL","STO-22b","", "","P0_WORLD",""),
("ANM-MOTH","মথ","Moth","INSECT","night","SVG_NATURE","DIRECTOR","—","4","PARTIAL","STO-22b","", "","P0_WORLD",""),
("ANM-SNAKE","সাপ","Snake","FAUNA","wild","SVG_NATURE","BOOK","06,09,28,33","2,15,19","PARTIAL","go-saap is monitor not snake; other mentions","Do not mix with go-saap.","Only when the book scene needs it.","P2_EP8_19",""),
]
for row in FAUNA:
    add(*row)

# ===== PROPS / RITUAL / FOOD =====
PROPS = [
("PRP-KHADAM","খড়ম","Wooden khadam","PROP","footwear","SVG_PROP","BOOK","15","6","HAVE_SVG","Puppet khadam; prop_khadam_sandals.png","Clack is the father's footsteps","Hands never; feet. IMAGE_PROP OK.","P0_WORLD",""),
("PRP-SLATE","স্লেট / পাটি","School slate","PROP","school","SVG_PROP","BOOK","18","6,7","HAVE_SVG","Slate; prop_slate.png; S03SlateArt","Chalk letters","Hands touch — SVG.","P0_WORLD",""),
("PRP-CHALK","খড়ি","Chalk","PROP","school","SVG_PROP","BOOK","07,18","1,7","HAVE_SVG","Chalk","", "","P0_WORLD",""),
("PRP-CANE","বেত / কঞ্চি","Cane / kanchi stick","PROP","school","SVG_PROP","BOOK","06,18,27","7,14","HAVE_SVG","Cane, Ep07Cane, makeEp07CaneInHand","Snaps on a boy's back","Hands touch — SVG.","P0_WORLD",""),
("PRP-CHARA","চাড়া","Chara forehead clamp","PROP","punish","SVG_PROP","BOOK","18","7","HAVE_SVG","Chara","Under the tree","", "P1_EP1_7_REBUILD",""),
("PRP-UMBRELLA","ছাতা","Umbrella","PROP","held","SVG_PROP","BOOK","18","2,7","HAVE_SVG","Ep07Umbrella","Inspector; dak-peon STO-13","", "P0_WORLD",""),
("PRP-LETTER","চিঠি","Job letter / note","PROP","paper","SVG_PROP","BOOK","08,17","2,6","HAVE_SVG","S03Letter","Peon; 10-rupee note","Ten-rupee note is a distinct prop.","P0_WORLD",""),
("PRP-NOTE-10","দশ টাকার নোট","Ten-rupee note","PROP","money","SVG_PROP","BOOK","17","6","PARTIAL","Ep6 treasurer","Friend's elder brother's money","Readable paper.","P1_EP1_7_REBUILD",""),
("PRP-COIN","পয়সা / দু-আনা","Coins / two-anna","PROP","money","SVG_PROP","BOOK","17,20,27","6,8,14","MISSING","","Reward two-anna; later money","", "P1_EP1_7_REBUILD",""),
("PRP-GAMCHHA","গামছা","Gamchha","PROP","cloth","SVG_PROP","BOOK","07,17","1,6","PARTIAL","cast scarf gamchha; treasurer wrap","Kali slaughterer waist; treasurer store","", "P0_WORLD",""),
("PRP-THALI","পিতলের থালা","Brass thali","PROP","food","SVG_PROP","BOOK","29","5,6,16","HAVE_IMAGE_PROP","prop_brass_thali.png","Empty plates Ep6; Durga","SVG preferred for CU food.","P0_WORLD",""),
("PRP-BATL","বাটি","Brass bowl","PROP","food","SVG_PROP","BOOK","10,12,18","3,4,7","PARTIAL","S03MealTray","Milk left in bowl (inspector days)","", "P1_EP1_7_REBUILD",""),
("PRP-KOLSHI","কলসি","Clay kolshi","PROP","water","SVG_PROP","AMBIENT_REQUIRED","—","all","HAVE_SVG","VillageLife Kolshi; prop_clay_kolshi.png","Village women","Hands touch — SVG.","P0_WORLD",""),
("PRP-LOTA","লোটা","Lota","PROP","water","SVG_PROP","BOOK","18","7","MISSING","","Pathshala / home","", "P1_EP1_7_REBUILD",""),
("PRP-GHATI","ঘটি","Ghati","PROP","ritual","SVG_PROP","BOOK","10,29","3,16","MISSING","","", "","P2_EP8_19",""),
("PRP-HANDI","হাড়ি","Cooking handi","PROP","kitchen","SVG_PROP","BOOK","07,18","1,7","HAVE_SVG","Handi, GiantPot","", "","P0_WORLD",""),
("PRP-RICE-SACK","চালের বস্তা","Rice sack","PROP","store","SVG_PROP","BOOK","07,18","1,7","HAVE_SVG","RiceSack, JuteSack; prop_rice_sack.png","Labababu charity rice-dal","", "P0_WORLD",""),
("PRP-BASKET","বাঁশের ঝুড়ি","Bamboo basket","PROP","carry","SVG_PROP","BOOK","18","3,7","HAVE_SVG","RiceBasket; prop_bamboo_basket.png; prop_dala_basket","", "","P0_WORLD",""),
("PRP-STOOL","পিঁড়ি / ম ded","Low stool / pidi","PROP","seating","IMAGE_PROP","BOOK","—","3,6","HAVE_IMAGE_PROP","prop_pidi_sketch.png; prop_low_stool.png","", "SVG also fine.","P0_WORLD",""),
("PRP-BALL","সেলাই-করা বল","Stitched cloth ball","PROP","play","SVG_PROP","BOOK","16","6","PARTIAL","Ep6 field","Bursts; treasurer","Must read as bursting.","P1_EP1_7_REBUILD","Word বল is also the verb 'say' — this is the toy."),
("PRP-MARBLE","মার্বেল","Marble","PROP","play","SVG_PROP","BOOK","16,17","6","PARTIAL","Ep6","Splits; glued trick","", "P1_EP1_7_REBUILD",""),
("PRP-LOZENGE","লজেন্স","Lozenges","PROP","food","SVG_PROP","BOOK","17","6","HAVE_SVG","GlassJar lozenge","Shared in circle under tree, not on a fake log","", "P1_EP1_7_REBUILD",""),
("PRP-KITE","ঘুড়ি","Kite","PROP","play","SVG_PROP","AMBIENT_REQUIRED","16","6","HAVE_SVG","VillageLife Kite","Field games","", "P0_WORLD",""),
("PRP-CLAY-SHIVA","মাটির শিবলিঙ্গ","Clay Shiva linga","RITUAL","deity","SVG_PROP","BOOK","10,11","3,4","PARTIAL","Ep4 Ghibli","Rolled into a ball","CU must be SVG/prop not a full plate.","P1_EP1_7_REBUILD",""),
("PRP-GOBINDA","গোবিন্দ মূর্তি","Gobinda doll","RITUAL","deity","SVG_PROP","BOOK","07,11","4","PARTIAL","Ep4","Charu flashback","", "P1_EP1_7_REBUILD",""),
("PRP-COCONUT","নারিকেল ও নারিকেলোদক","Coconut and coconut water","RITUAL","offering","SVG_PROP","BOOK","12","4","PARTIAL","Ep4","Abhishek drink","Hands touch.","P1_EP1_7_REBUILD",""),
("PRP-DHOOP","ধূপ","Incense","RITUAL","smoke","SVG_PROP","BOOK","12,25,27,28,33","4,14,15,19","PARTIAL","shrine / finale","Smoke as SVG particle","", "P0_WORLD",""),
("PRP-DIYA","প্রদীপ","Diya","RITUAL","lamp","SVG_PROP","BOOK","07,25","1,4","HAVE_SVG","S03Diya","", "","P0_WORLD",""),
("PRP-DHAK","ঢাক","Dhak drum","RITUAL","music","SVG_PROP","BOOK","07,29,32","1,16","PARTIAL","Ep1 dhaki","", "","P1_EP1_7_REBUILD",""),
("PRP-ULU","উলুধ্বনি","Ulu (gesture/sound)","RITUAL","gesture","SVG_CHARACTER","BOOK","07","1","HAVE_SVG","episode01","Sound + women","", "P1_EP1_7_REBUILD",""),
("PRP-SPARKLER","আতশবাজি / ফুলকি","Sparkler","PROP","festival","SVG_PROP","BOOK","07","1","PARTIAL","Ep1","Baazi in courtyard","", "P1_EP1_7_REBUILD",""),
("PRP-RICE-POT","ভাতের হাড়ি","Rice pot that covers baby","PROP","kitchen","SVG_PROP","BOOK","08","2","HAVE_SVG","episode02","STO-08 falls ON baby","", "P1_EP1_7_REBUILD",""),
("PRP-GOMUTRA","গোমূত্র পাত্র","Gomutra vessel","RITUAL","offering","SVG_PROP","BOOK","29","16","MISSING","","Collected at maternal Durga puja","", "P2_EP8_19",""),
("PRP-PRASAD","প্রসাদ","Prasad","FOOD","ritual","SVG_PROP","BOOK","29","16","MISSING","","", "","P2_EP8_19",""),
("PRP-CHIRE","চিড়া","Chire / flattened rice","FOOD","work","SVG_PROP","BOOK","17","6","MISSING","","Dheki product","", "P1_EP1_7_REBUILD",""),
("PRP-MURI","মুড়ি","Puffed rice","FOOD","snack","SVG_PROP","BOOK","07","1","MISSING","","Kali chapter","", "P1_EP1_7_REBUILD",""),
("PRP-MILK","দুধ","Milk in bowl","FOOD","school","SVG_PROP","BOOK","18","7","PARTIAL","S03MealTray milk","Inspector days leftover","", "P1_EP1_7_REBUILD",""),
("PRP-BANANA-FRUIT","কলার ছড়া","Banana fruit bunch","FOOD","offering","SVG_PROP","BOOK","18","7","MISSING","","Labababu used to demand banana+lota from boys","", "P1_EP1_7_REBUILD",""),
("PRP-CLOTH-BUNDLE","কাপড়ের আঁটি","Cloth bundle","PROP","charity","SVG_PROP","BOOK","18","7","HAVE_SVG","ClothBundle","Labababu takes cloth to Nanda Mali's wife","", "P1_EP1_7_REBUILD",""),
("PRP-SHOULDER-LOAD","কাঁধের বোঝা","Shoulder load","PROP","carry","SVG_PROP","BOOK","18","7","HAVE_SVG","ShoulderLoad","Charity walk","", "P1_EP1_7_REBUILD",""),
("PRP-INKPOT","দোয়াত","Brass inkpot","PROP","school","SVG_PROP","BOOK","18","7","HAVE_SVG","on TeacherDesk","Not named as দোয়াত in keyword scan but in set header from book furniture","Keep.","P0_WORLD",""),
("PRP-REGISTER","হাজিরা খাতা","School register","PROP","school","SVG_PROP","BOOK","18","7","HAVE_SVG","S03Register","Inspector","", "P1_EP1_7_REBUILD",""),
("PRP-KHAT","দেবতার খাট","Deity khat / shrine bed","RITUAL","furniture","IMAGE_PROP","BOOK","11","4","HAVE_IMAGE_PROP","deity_khat_shrine_sketch.png, shrine_arch_frame","", "SVG frame better for zoom.","P1_EP1_7_REBUILD",""),
("PRP-DURGA-PRATIMA","দুর্গা প্রতিমা","Durga pratima","RITUAL","deity","SVG_PROP","BOOK","29","16","MISSING","","Sharadiya","Large; CU faces as SVG.","P2_EP8_19",""),
("PRP-KALI-MURTI","কালী মূর্তি","Kali image","RITUAL","deity","SVG_PROP","BOOK","06,07,18,32","1","PARTIAL","Ep1 mandap","", "","P1_EP1_7_REBUILD",""),
("PRP-FALLEN-LOG","পড়ে-থাকা গুঁড়ি","Fallen log","PROP","field","SVG_PIECE","AMBIENT_REQUIRED","—","6 outro","HAVE_IMAGE_PROP","fallen_log.png","Director: lozenge circle on grass under mango, not a pasted log on sunset plate","Use only if book/place needs it.","P1_EP1_7_REBUILD",""),
("PRP-PAPER-GRAIN","জলরঙ কাগজ","Watercolour paper grain","GROUND","texture","IMAGE_TEXTURE","EXISTING","—","ghibli","HAVE_TEXTURE","watercolor_paper_grain.png","Overlay, not a place","Keep.","P0_WORLD",""),
]
for row in PROPS:
    add(*row)

# ===== PEOPLE / COSTUME =====
PEOPLE = [
("CHR-BALAK","বালক ঠাকুর / বীরু","Balak / Biru","PERSON","hero","SVG_CHARACTER","BOOK","all","all","HAVE_SVG","Puppet + ThakurHeadPlate plateLook=ref2","BAL: no tilak, bangles, anklets, jewellery, sacred thread; restrained halo; curly/ref2 hair","Ages: newborn, toddler, ~5-6, ~8, ~10. One baby face (BAL-25).","P0_WORLD",""),
("CHR-CHARU","চারুশীলা","Charu","PERSON","family","SVG_CHARACTER","BOOK","06+","1-8","HAVE_SVG","CAST.charu","White sari red border, ghomta","Beautiful young mother (book: 'ননী').","P0_WORLD",""),
("CHR-SUREN","সুরেন্দ্র","Surendra / Babukaka","PERSON","family","SVG_CHARACTER","BOOK","07+","1-8","HAVE_SVG","CAST.surendra / babukaka","Dhoti, panjabi, khadam, mustache","Father; kachari clerk.","P0_WORLD",""),
("CHR-DADA","জ্যেষ্ঠ ভ্রাতা","Elder brother ~9","PERSON","family","SVG_CHARACTER","BOOK","15","6","HAVE_SVG","Ep6 printed-shirt child","Pampered printed shirt vs Biru plain white","Not Krishna-like.","P1_EP1_7_REBUILD",""),
("CHR-GINI","গিন্নি মা / চারু (ঘরে)","Gini Ma at dheki","PERSON","family","SVG_CHARACTER","BOOK","17","6","PARTIAL","Charu reuse","Droplets on her — needs the dheki place","", "P1_EP1_7_REBUILD",""),
("CHR-THAKURMA","ঠাকুরমা","Thakurma","PERSON","family","SVG_CHARACTER","BOOK","07,11","1,4","HAVE_SVG","CAST.thakurma","Widow white","", "P0_WORLD",""),
("CHR-JYETHI","মহোদয়া / জেঠি","Jyethi Manorama","PERSON","family","SVG_CHARACTER","BOOK","07","1,4","HAVE_SVG","CAST.manorama / jyethi","", "","P0_WORLD",""),
("CHR-BHAGABATI","ভগবতী ঠাকুর","Bhagabati Thakur / priest","PERSON","family","SVG_CHARACTER","BOOK","07,12","1,4","HAVE_SVG","CAST.bhagabati","Purohit of the house","", "P0_WORLD",""),
("CHR-LABABABU","লববাবু","Labababu","PERSON","school","SVG_CHARACTER","BOOK","18","7","PARTIAL","Ep07Cast stand-in kedarkaka","Kind outside, fierce in school; later gentle for inspector","NEW puppet required (STO-24).","P1_EP1_7_REBUILD",""),
("CHR-INSPECTOR","ইন্সপেক্টর সাহেব","Inspector","PERSON","school","SVG_CHARACTER","BOOK","18","7","PARTIAL","Ep07Inspector stand-in haricharan + shoes","Colonial-era inspector, not a villager","NEW puppet; shoes; umbrella.","P1_EP1_7_REBUILD",""),
("CHR-ANANDA","আনন্দ মাষ্টার","Ananda Master","PERSON","school","SVG_CHARACTER","BOOK","04,19","8","MISSING","","Home tutor, sweating, afraid to disturb trance","NEW puppet. Not Labababu.","P2_EP8_19",""),
("CHR-PANDIT-FILL","অন্য পণ্ডিত","Other pathshala pandits","PERSON","school","SVG_CHARACTER","BOOK","18","7","PARTIAL","Ep07Pandit","3-4 pandits","", "P1_EP1_7_REBUILD",""),
("CHR-STUDENTS","পাঠশালার ছেলেরা","Pathshala boys","PERSON","school","SVG_CHARACTER","BOOK","18","6,7","PARTIAL","village-boy puppets","ChatAi / gachha / macha rows","Beautiful children, 1900s Bengal, not modern school uniform.","P0_WORLD",""),
("CHR-HARI","হরিচরণ","Haricharan","PERSON","kachari","SVG_CHARACTER","BOOK","14","5","HAVE_SVG","CAST.haricharan","Bamboo in hand, gamchha","Kachari hand, not relative (STO-20).","P0_WORLD",""),
("CHR-BINOY","বিনয়","Binoy","PERSON","neighbour","SVG_CHARACTER","BOOK","13","5","HAVE_SVG","CAST.binoy","Shouts গেল গেল","", "P0_WORLD",""),
("CHR-BOUDI","বৌদি","Friend's boudi","PERSON","village","SVG_CHARACTER","BOOK","17","6","HAVE_SVG","CAST.boudi","Young married woman, beautiful sari","At friend's house.","P1_EP1_7_REBUILD",""),
("CHR-DHAKI","ঢাকী মনমোহন","Dhaki Manomohan","PERSON","festival","SVG_CHARACTER","BOOK","07","1","HAVE_SVG","CAST.dhaki","", "","P0_WORLD",""),
("CHR-MALI","মালী গোবিন্দ","Mali Govinda","PERSON","yard","SVG_CHARACTER","BOOK","07","1","PARTIAL","","Spreads gobar in kitchen yard","May reuse a villager.","P1_EP1_7_REBUILD",""),
("CHR-DAKPEON","ডাক পিয়ন","Dak peon","PERSON","civic","SVG_CHARACTER","DIRECTOR","08","2","HAVE_SVG","episode02","STO-13 umbrella + satchel","", "P1_EP1_7_REBUILD",""),
("CHR-GIRLS","বাড়ীর মেয়েরা","Flower-picking girls","PERSON","family","SVG_CHARACTER","BOOK","10","3","HAVE_SVG","episode03","STO-17a they scold, not Charu","Beautiful children.","P0_WORLD",""),
("CHR-FAKIR","ময়নামতীর ফকির","Mainamati fakir","PERSON","holy","SVG_CHARACTER","BOOK","22","10","MISSING","","", "NEW.","P2_EP8_19",""),
("CHR-HAJI","নাসিরুদ্দিন হাজী","Nasiruddin Haji","PERSON","holy","SVG_CHARACTER","BOOK","28","15","MISSING","","", "NEW.","P2_EP8_19",""),
("CHR-BARADA","বরদা চক্রবর্তী","Barada Chakraborty","PERSON","devotee","SVG_CHARACTER","BOOK","27","14","MISSING","","Sees vibhuti at the poor tin hut","", "P2_EP8_19",""),
("CHR-GERUA","গেরুয়াধারী বাবাজী","Ochre-robed babaji","PERSON","finale","SVG_CHARACTER","BOOK","21,33","9,19","MISSING","","Finale attack; also gerua named at haat chapter","Ochre robes. Not Balak.","P2_EP8_19",""),
("CHR-SHIKHA","শিখাধ্বজ পণ্ডিত","Shikha-dhvaja pundit","PERSON","finale","SVG_CHARACTER","BOOK","33","19","MISSING","","Chati-chadar","", "P2_EP8_19",""),
("CHR-NAYEB","নায়েব / পাইক","Nayeb, muhuri, paik","PERSON","kachari","SVG_CHARACTER","BOOK","27","14","MISSING","","Rupa Babu kachari crowd","", "P2_EP8_19",""),
("CHR-WOMEN-DHEKI","ঢেকীর মহিলারা","Women at the dheki","PERSON","work","SVG_CHARACTER","BOOK","17","6","MISSING","","Pounding, purity rules, scolding","Beautiful working women, 1900s sari, not glamorous-modern.","P1_EP1_7_REBUILD",""),
("CST-DHOTI","ধুতি","Dhoti","COSTUME","lower","SVG_CHARACTER","AMBIENT_REQUIRED","—","all men","HAVE_SVG","Puppet Lower=dhoti","Book rarely says the English/Bangla word; this is the period dress.","", "P0_WORLD",""),
("CST-SARI-GOMTA","শাড়ি ও ঘোমটা","Sari and ghomta","COSTUME","women","SVG_CHARACTER","BOOK","07","all women","HAVE_SVG","GhomtaQA, Puppet saree","Book names ঘোমটা once in Kali chapter","Beautiful, modest, period.","P0_WORLD",""),
("CST-PRINTED-SHIRT","ছাপানো জামা","Printed child's shirt","COSTUME","child","SVG_CHARACTER","DIRECTOR","15","6","HAVE_SVG","Dada","Contrast with Biru plain","", "P1_EP1_7_REBUILD",""),
("CST-INSPECTOR-SHOE","জুতো (ইন্সপেক্টর)","Inspector shoes","FOOTWEAR","colonial","SVG_CHARACTER","BOOK","18","7","PARTIAL","Ep07Inspector shoes=true","Villagers mostly barefoot or khadam; inspector shod","", "P1_EP1_7_REBUILD",""),
("CST-SHOES-HAND","হাতে জুতো","Shoes carried in hand","FOOTWEAR","travel","SVG_PROP","BOOK","06","1","MISSING","","Winter travellers carry shoes","", "P2_EP8_19",""),
]
for row in PEOPLE:
    add(*row)

# ===== CARDS (not story places) =====
add("CRD-INTRO","শিরোনাম পট","Intro card wash","OTHER","card","IMAGE_TEXTURE","EXISTING","—","all","HAVE_TEXTURE","card_intro_bg_sketch.png (shared ep03-05)","TTL templates","Keep as texture, not a landscape with buildings.","P3_CARDS","")
add("CRD-SOURCE","উৎস পট","Source card wash","OTHER","card","IMAGE_TEXTURE","EXISTING","—","all","HAVE_TEXTURE","card_source_bg_sketch.png","", "","P3_CARDS","")
add("CRD-OUTRO","আউটরো পট","Outro wash","OTHER","card","IMAGE_TEXTURE","EXISTING","—","all","HAVE_FULL_BG_REPLACE","card_outro_padma / card_outro_sunset_field","Outro should glimpse NEXT episode's SVG set, not a locked painting","", "P3_CARDS","")

print("asset rows", len(ASSETS))
ids = [a["id"] for a in ASSETS]
assert len(ids) == len(set(ids)), "duplicate ids: " + str([i for i in ids if ids.count(i)>1][:10])

# ---------------------------------------------------------------------------
# Workbook
# ---------------------------------------------------------------------------
wb = Workbook()

def style_header(ws, ncols):
    for c in range(1, ncols+1):
        cell = ws.cell(1, c)
        cell.font = FONT_WHITE
        cell.fill = FILL_HDR
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = THIN
    ws.auto_filter.ref = f"A1:{get_column_letter(ncols)}1"
    ws.freeze_panes = "A2"
    ws.sheet_view.showGridLines = False
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.oddHeader.left.text = "Stories of Balak Thakur — SVG + image-prop inventory"
    ws.oddFooter.right.text = "Page &P of &N"

def apply_body(ws, rows, cols, start=2):
    for r in range(start, start+rows):
        for c in range(1, cols+1):
            cell = ws.cell(r, c)
            cell.font = FONT
            cell.alignment = WRAP
            cell.border = THIN

# ---- Cover ----
cover = wb.active
cover.title = "00_Cover"
cover["A1"] = "Stories of Balak Thakur — SVG pieces + image props (no complete backgrounds)"
cover["A1"].font = FONT_H
cover.merge_cells("A1:G1")
cover["A3"] = "Date"
cover["B3"] = date(2026,11,30)
cover["B3"].number_format = "YYYY-MM-DD"
cover["A4"] = "Status"
cover["B4"] = "LIST ONLY — do not generate art yet"
cover["B4"].fill = FILL_YEL
cover["A5"] = "Book"
cover["B5"] = r"book.xlsx (28 story chapters, rows 06-33) + already-animated Episodes 1-7"
cover["A6"] = "Policy"
cover["B6"] = (
    "Zoom quality on painted FULL backgrounds is restricted. Future sets are SVG-created "
    "architecture and nature, plus IMAGE PROPS (alpha cut-outs) and IMAGE TEXTURES "
    "(sky/grass/water/paper washes). Never a complete painted scene as the camera world."
)
cover.merge_cells("B6:G8")
cover["A10"] = "How to use this workbook"
cover["A10"].font = FONT_H2
cover["A11"] = (
    "1) 01_Canon_Rules — later-revelation laws (tin pathshala, three different tin/kachari buildings, Ananda Master is home tuition).\n"
    "2) 02_Places — one stable place per story location; reuse, never redraw (STO-04).\n"
    "3) 03_Assets — every piece including grasses. Filter by Status / Priority / Layer.\n"
    "4) 04_Summary — counts (formulas). Yellow cells on Cover/Rules are director levers.\n"
    "5) 05_Images_Now — what to keep as prop/texture vs replace with SVG.\n"
    "Next session: quality, drawing standard, then production. No generation from this file."
)
cover.merge_cells("A11:G16")
cover["A18"] = "Bengal world (director)"
cover["A18"].font = FONT_H2
cover["A19"] = "Early 1900s East Bengal: thick green, water, beautiful sky, flowers, beautiful men/women/children. Houses are kept (lime or smooth plaster, sound thatch, high brick plinth) unless the BOOK later says a specific building is poor (the age-10 tin hut). Balak is never Krishna-like."
cover.merge_cells("A19:G21")

for r in range(1, 22):
    for c in range(1, 8):
        cover.cell(r, c).font = cover.cell(r, c).font if cover.cell(r, c).font and cover.cell(r, c).font.sz else FONT
        if cover.cell(r, c).font.name != "Arial":
            sz = cover.cell(r, c).font.sz or 10
            b = cover.cell(r, c).font.bold
            cover.cell(r, c).font = Font(name="Arial", size=sz, bold=b)
        cover.cell(r, c).alignment = WRAP
cover.column_dimensions["A"].width = 28
cover.column_dimensions["B"].width = 28
for col in "CDEFG":
    cover.column_dimensions[col].width = 18
cover["A23"] = "Asset count (from 03_Assets)"
cover["B23"] = '=COUNTA(03_Assets!A:A)-1'
cover["B23"].font = FONT_GREEN
cover["A24"] = "Missing"
cover["B24"] = '=COUNTIF(03_Assets!J:J,"MISSING")'
cover["B24"].font = FONT_GREEN
cover["A25"] = "Stand-in / wrong"
cover["B25"] = '=COUNTIF(03_Assets!J:J,"STAND_IN_WRONG")'
cover["B25"].font = FONT_GREEN
cover["A26"] = "Full BG to replace"
cover["B26"] = '=COUNTIF(03_Assets!J:J,"HAVE_FULL_BG_REPLACE")'
cover["B26"].font = FONT_GREEN
cover["A27"] = "Have SVG"
cover["B27"] = '=COUNTIF(03_Assets!J:J,"HAVE_SVG")'
cover["B27"].font = FONT_GREEN
cover["A23"].font = FONT_B
for r in range(23, 28):
    cover.cell(r, 1).font = FONT_B
    cover.cell(r, 2).font = Font(name="Arial", size=12, bold=True, color="008000")
cover.row_dimensions[1].height = 22
cover.row_dimensions[6].height = 48
cover.row_dimensions[11].height = 90
cover.row_dimensions[19].height = 48

# ---- Canon rules ----
rules = wb.create_sheet("01_Canon_Rules")
rh = ["rule_id","later_mention","first_mention","must_always_look_like","do_not_confuse_with","episodes_affected","book_quote","status"]
for i,h in enumerate(rh,1):
    rules.cell(1,i,h)
CANON = [
    ("CAN-01","Ch.13 Labababu pathshala is a NEW tin bungalow-pattern chouchala, painted bera, three seating tiers.","Ch.10 boys 'return from pathshala' (Ep6)","PLC-PATHSHALA tin chouchala + mango + chatAi/gachha/machan","Generic thatched pathshala; Ep6 glimpse_ep07_pathshala.png open thatch; PLC-POOR-TIN","6,7,8","বেশ নূতন টিনের বাংলো প্যাটার্ণের চৌচালা ঘর, বেড়ায় রং দেওয়া, বেশ গুছানো ঘরটি।","LOCKED"),
    ("CAN-02","Ch.22 age-10 teaching hut is a POOR homemade tin chouchala with madhavi lata, opposite Rupa Babu's kachari.","— (first described here)","PLC-POOR-TIN","Labababu school; Ujanchar family house; Krishnanagar kachari","14","ছোট্ট একখানা চৌচালা ঘর। নিতান্তই গরীবানাভাবে… উপরে টিনের চাল… বেড়া ও চাল মাধবীলতায় ছেয়ে গেছে।","LOCKED"),
    ("CAN-03","Krishnanagar kachari = father's kept lime-washed estate office in Ujanchar.","Ch.8-9 tortoise and cow","PLC-KACHARI kept lime-wash, high plinth","Rupa Babu zamindar kachari (CAN-02 neighbour); ruined brick shed (rejected 2026-11-28); poor tin hut","5,6","কৃষ্ণনগর কাছারি / কাছারী ঘরের পেছনে কলাবাগিচা","LOCKED"),
    ("CAN-04","Ananda Master teaches AT HOME, not in a schoolhouse. Pathshala still exists as Labababu's. Preface also names a later high school.","Ch.14; teacher's preface","Reuse PLC-UJAN-HOUSE + new Ananda puppet","Do not build a second pathshala for Ep8; do not use Labababu's tin school as the tuition room","8","বাড়ীতে মাষ্টার মশায় এসে থাকেন / বাড়ীতে আনন্দ মাষ্টার প্রথমে তাঁহাকে পড়ান","LOCKED"),
    ("CAN-05","Ujanchar family house is humble THATCH, high brick plinth, kept — not the later poor tin hut.","Ch.4 move to Ujanchar","PLC-UJAN-HOUSE","PLC-POOR-TIN; Vedic house; kachari","2,5,6,7,8","STO-10; director 2026-11-28 houses too poor → kept humble thatch","LOCKED"),
    ("CAN-06","Vedic house (Medinimandal) is the ancestral baidik bari: mandap, courtyard, pond, shrine, kitchen yard. Episode 3 is HERE not Ujanchar (STO-18).","Ch.2","PLC-BAIDIK-*","Ujanchar house","1,2,3,4","নিষ্ঠাবান্ ব্রাহ্মণ পণ্ডিতের বাড়ী… বৈদিক বাড়ী","LOCKED"),
    ("CAN-07","Dheki-ghar is a separate thatched pounding shed with a mango tree over the roof — never the family veranda.","Ch.12 (row 17)","PLC-DHEKI","PLC-UJAN-HOUSE veranda","6","ঢেকী ঘরে অস্নাত কেউ ঢুকতে পারছে না… ঢেকী ঘরের চালের উপর… আম পাড়তে","LOCKED"),
    ("CAN-08","Gayali Mandra haat is a named market, not the tiny Medinimandal bazaar of Ep1.","Ch.16","PLC-HAAT","ARC-BAZAAR Medinimandal","9,16,17","গয়ালী মান্দ্রার হাট","LOCKED"),
    ("CAN-09","Padma + khal + boats are one water kit; Bijoya sinking boat and finale ghat reuse it with new boats.","Ch.1-2 establish","PLC-PADMA-STATION, WAT-KHAL, VEH-*","Do not invent a Rajasthani desert river","1,2,9,17,19","পদ্মা / খাল / নৌকা","LOCKED"),
    ("CAN-10","Balak never Krishna-like: no tilak, bangles, anklets, jewellery, sacred thread; restrained halo only.","Series bible BAL","CHR-BALAK","Other holy men (fakir, gerua babaji) MAY have sect marks — he may not.","all","DIRECTOR_DECISIONS BAL-01..14","LOCKED"),
    ("CAN-11","Bengal is green and wet. Default ground is grass, not dry orange dirt. Sky is beautiful. People are beautiful 1900s Bengalis.","Director 2026-11-28 + this brief","GRS-* SKY-* CHR-*","Desert, ruined poverty-porn, modern clothes","all","—","LOCKED"),
    ("CAN-12","No complete image background as the camera world. IMAGE_PROP = cut-out. IMAGE_TEXTURE = sky/grass/water/paper wash. Architecture and trees that we zoom on = SVG.","This decision 2026-11-30","layer column in 03_Assets","ghibli_ep03-06 *back*.png full plates","all Ghibli","Director: zoom quality restricted","LOCKED"),
]
for i,row in enumerate(CANON,2):
    for c,v in enumerate(row,1):
        rules.cell(i,c,v)
        rules.cell(i,c).font = FONT
        rules.cell(i,c).alignment = WRAP
        rules.cell(i,c).border = THIN
style_header(rules, 8)
for i,w in enumerate([12,28,22,32,28,16,40,12],1):
    rules.column_dimensions[get_column_letter(i)].width = w
rules.row_dimensions[1].height = 22
for r in range(2, 2+len(CANON)):
    rules.row_dimensions[r].height = 48
rules["A15"] = "Director may edit Status (yellow) if a rule is wrong."
rules["H2"].fill = FILL_YEL
rules["A15"].font = FONT
rules["A15"].fill = FILL_YEL

# ---- Places ----
places = wb.create_sheet("02_Places")
ph = ["place_id","bn_name","en_name","first_book_row","full_description_row","episodes","architecture_rule","reuse_set","status","do_not_confuse"]
for i,h in enumerate(ph,1):
    places.cell(1,i,h)
# pull PLACE rows from ASSETS
prows = [a for a in ASSETS if a["cat"]=="PLACE"]
for i,a in enumerate(prows,2):
    vals = [a["id"],a["bn"],a["en"],a["book_rows"],"",a["episodes"],a["canon"],a["have_where"],a["status"],a["reuse"]]
    for c,v in enumerate(vals,1):
        places.cell(i,c,v)
        places.cell(i,c).font = FONT
        places.cell(i,c).alignment = WRAP
        places.cell(i,c).border = THIN
        if a["status"] in ("MISSING","STAND_IN_WRONG"):
            places.cell(i,9).fill = FILL_MISS
        elif a["status"]=="HAVE_FULL_BG_REPLACE":
            places.cell(i,9).fill = FILL_WARN
        elif a["status"]=="HAVE_SVG":
            places.cell(i,9).fill = FILL_OK
style_header(places, 10)
for i,w in enumerate([20,28,32,14,16,14,40,36,22,28],1):
    places.column_dimensions[get_column_letter(i)].width = w
places.row_dimensions[1].height = 22
for r in range(2, 2+len(prows)):
    places.row_dimensions[r].height = 36

# ---- Assets master ----
assets_ws = wb.create_sheet("03_Assets")
ah = ["asset_id","bn_name","en_name","category","subcategory","layer","source","book_rows","episodes",
      "status","have_where","reuse_or_conflict","canon_note","priority","notes",
      "is_missing","is_rebuild","is_p0"]
for i,h in enumerate(ah,1):
    assets_ws.cell(1,i,h)
for i,a in enumerate(ASSETS,2):
    vals = [a["id"],a["bn"],a["en"],a["cat"],a["sub"],a["layer"],a["source"],a["book_rows"],
            a["episodes"],a["status"],a["have_where"],a["reuse"],a["canon"],a["prio"],a["notes"]]
    for c,v in enumerate(vals,1):
        assets_ws.cell(i,c,v)
        assets_ws.cell(i,c).font = FONT
        assets_ws.cell(i,c).alignment = WRAP
        assets_ws.cell(i,c).border = THIN
    # formulas
    assets_ws.cell(i,16, f'=IF(J{i}="MISSING",1,0)')
    assets_ws.cell(i,17, f'=IF(OR(J{i}="HAVE_FULL_BG_REPLACE",J{i}="STAND_IN_WRONG",J{i}="PARTIAL"),1,0)')
    assets_ws.cell(i,18, f'=IF(N{i}="P0_WORLD",1,0)')
    for c in (16,17,18):
        assets_ws.cell(i,c).font = FONT_GREEN
        assets_ws.cell(i,c).border = THIN
    st = a["status"]
    if st=="MISSING":
        assets_ws.cell(i,10).fill = FILL_MISS
    elif st in ("STAND_IN_WRONG","HAVE_FULL_BG_REPLACE"):
        assets_ws.cell(i,10).fill = FILL_WARN
    elif st=="HAVE_SVG":
        assets_ws.cell(i,10).fill = FILL_OK
    if a["prio"]=="P0_WORLD":
        assets_ws.cell(i,14).fill = FILL_P0
    elif a["prio"]=="P1_EP1_7_REBUILD":
        assets_ws.cell(i,14).fill = FILL_P1

n = len(ASSETS)
style_header(assets_ws, 18)
# last header row wasn't styled for extra formula cols — style_header did 18
assets_ws.auto_filter.ref = f"A1:R{n+1}"
widths = [18,26,32,14,14,18,16,14,12,22,36,28,36,16,28,12,12,10]
for i,w in enumerate(widths,1):
    assets_ws.column_dimensions[get_column_letter(i)].width = w
assets_ws.row_dimensions[1].height = 28
for r in range(2, n+2):
    assets_ws.row_dimensions[r].height = 32

dv_layer = DataValidation(type="list", formula1='"'+",".join(LAYERS)+'"', allow_blank=False)
dv_stat = DataValidation(type="list", formula1='"'+",".join(STATUSES)+'"', allow_blank=False)
dv_src = DataValidation(type="list", formula1='"'+",".join(SOURCES)+'"', allow_blank=False)
dv_prio = DataValidation(type="list", formula1='"'+",".join(PRIOS)+'"', allow_blank=False)
assets_ws.add_data_validation(dv_layer); dv_layer.add(f"F2:F{n+1}")
assets_ws.add_data_validation(dv_stat); dv_stat.add(f"J2:J{n+1}")
assets_ws.add_data_validation(dv_src); dv_src.add(f"G2:G{n+1}")
assets_ws.add_data_validation(dv_prio); dv_prio.add(f"N2:N{n+1}")

assets_ws["A1"].comment = Comment("Stable id. Never recycle. PLC- place, ARC- architecture, GRS- grass/ground, TRE- tree, ANM- animal, PRP- prop, CHR- person.","census")

# ---- Summary ----
summ = wb.create_sheet("04_Summary")
summ["A1"] = "Counts (formulas on 03_Assets — change the list and these update)"
summ["A1"].font = FONT_H
summ.merge_cells("A1:D1")
summ["A3"] = "By status"
summ["A3"].font = FONT_H2
summ["A4"] = "Status"
summ["B4"] = "Count"
summ["A4"].font = FONT_WHITE; summ["A4"].fill = FILL_HDR
summ["B4"].font = FONT_WHITE; summ["B4"].fill = FILL_HDR
for i,s in enumerate(STATUSES,5):
    summ.cell(i,1,s).font = FONT
    summ.cell(i,2, f'=COUNTIF(03_Assets!J:J,A{i})').font = FONT_GREEN
    summ.cell(i,1).border = THIN; summ.cell(i,2).border = THIN
summ.cell(5+len(STATUSES),1,"TOTAL rows").font = FONT_B
summ.cell(5+len(STATUSES),2,'=COUNTA(03_Assets!A:A)-1').font = Font(name="Arial", size=10, bold=True, color="008000")

summ["D3"] = "By layer"
summ["D3"].font = FONT_H2
summ["D4"] = "Layer"
summ["E4"] = "Count"
summ["D4"].font = FONT_WHITE; summ["D4"].fill = FILL_HDR
summ["E4"].font = FONT_WHITE; summ["E4"].fill = FILL_HDR
for i,s in enumerate(LAYERS,5):
    summ.cell(i,4,s).font = FONT
    summ.cell(i,5, f'=COUNTIF(03_Assets!F:F,D{i})').font = FONT_GREEN
    summ.cell(i,4).border = THIN; summ.cell(i,5).border = THIN

summ["G3"] = "By priority"
summ["G3"].font = FONT_H2
summ["G4"] = "Priority"
summ["H4"] = "Count"
summ["G4"].font = FONT_WHITE; summ["G4"].fill = FILL_HDR
summ["H4"].font = FONT_WHITE; summ["H4"].fill = FILL_HDR
for i,s in enumerate(PRIOS,5):
    summ.cell(i,7,s).font = FONT
    summ.cell(i,8, f'=COUNTIF(03_Assets!N:N,G{i})').font = FONT_GREEN
    summ.cell(i,7).border = THIN; summ.cell(i,8).border = THIN

summ["A15"] = "By category"
summ["A15"].font = FONT_H2
summ["A16"] = "Category"
summ["B16"] = "Count"
summ["C16"] = "Missing"
summ["A16"].font = FONT_WHITE; summ["A16"].fill = FILL_HDR
summ["B16"].font = FONT_WHITE; summ["B16"].fill = FILL_HDR
summ["C16"].font = FONT_WHITE; summ["C16"].fill = FILL_HDR
cats = sorted({a["cat"] for a in ASSETS})
for i,s in enumerate(cats,17):
    summ.cell(i,1,s).font = FONT
    summ.cell(i,2, f'=COUNTIF(03_Assets!D:D,A{i})').font = FONT_GREEN
    summ.cell(i,3, f'=COUNTIFS(03_Assets!D:D,A{i},03_Assets!J:J,"MISSING")').font = FONT_GREEN
    for c in range(1,4):
        summ.cell(i,c).border = THIN

# chart
chart = BarChart()
chart.type = "col"
chart.title = "Assets by status"
chart.y_axis.title = "Count"
chart.x_axis.title = "Status"
data = Reference(summ, min_col=2, min_row=4, max_row=4+len(STATUSES))
cats_ref = Reference(summ, min_col=1, min_row=5, max_row=4+len(STATUSES))
chart.add_data(data, titles_from_data=True)
chart.set_categories(cats_ref)
chart.shape = 4
chart.legend = None
chart.y_axis.crossAx = 500
chart.x_axis.crossAx = 500
chart.y_axis.delete = False
chart.x_axis.delete = False
chart.roundedCorners = False
if chart.legend:
    chart.legend.overlay = False
chart.dataLabels = DataLabelList(); chart.dataLabels.showVal = True
summ.add_chart(chart, "G15")

for col,w in zip("ABCDEFGH",[24,12,12,24,12,12,22,12]):
    summ.column_dimensions[col].width = w
summ["A40"] = "Yellow on 01_Canon_Rules!H are director levers. All counts are formulas."
summ["A40"].fill = FILL_YEL
summ["A40"].font = FONT

# ---- Images now ----
img = wb.create_sheet("05_Images_Now")
ih = ["path","recommended_role","why","used_in"]
for i,h in enumerate(ih,1):
    img.cell(1,i,h)
IMAGES = [
    ("ghibli_ep03/courtyard_back_sketch.png","REPLACE_WITH_SVG","Complete courtyard BG — zoom breaks","Ep3"),
    ("ghibli_ep03/courtyard_floor_sketch.png","KEEP_AS_TEXTURE","Floor wash only if tiled; else SVG ground","Ep3"),
    ("ghibli_ep03/sky_dawn_sharad.png","KEEP_AS_TEXTURE","Sky wash","Ep3"),
    ("ghibli_ep03/sky_morning_gold.png","KEEP_AS_TEXTURE","Sky wash","Ep3-5"),
    ("ghibli_ep03/tree_jaba_sketch.png","KEEP_AS_IMAGE_PROP","Cut-out tree","Ep3"),
    ("ghibli_ep03/tree_jhumko_sketch.png","KEEP_AS_IMAGE_PROP","Cut-out tree","Ep3"),
    ("ghibli_ep03/tree_shiuli_sketch.png","KEEP_AS_IMAGE_PROP","Cut-out tree","Ep3"),
    ("ghibli_ep03/tulsi_mancha_sketch.png","KEEP_AS_IMAGE_PROP","Or rebuild SVG (already have UjancharTulsiMancha)","Ep3"),
    ("ghibli_ep03/prop_dala_basket.png","KEEP_AS_IMAGE_PROP","Alpha prop","Ep3"),
    ("ghibli_ep03/prop_ground_saji_a.png","KEEP_AS_IMAGE_PROP","Alpha prop","Ep3"),
    ("ghibli_ep03/prop_ground_saji_b.png","KEEP_AS_IMAGE_PROP","Alpha prop","Ep3"),
    ("ghibli_ep03/prop_pidi_sketch.png","KEEP_AS_IMAGE_PROP","Alpha prop","Ep3"),
    ("ghibli_ep03/far_trees_sketch.png","KEEP_AS_IMAGE_PROP","Far parallax silhouette","all"),
    ("ghibli_ep03/card_* / ep04-05 cards","KEEP_AS_TEXTURE","Title cards, not story worlds","cards"),
    ("ghibli_ep04/courtyard_back_ep04_morning.png","REPLACE_WITH_SVG","Complete BG","Ep4"),
    ("ghibli_ep04/courtyard_floor_ep04_sketch.png","KEEP_AS_TEXTURE","If it is a floor wash; else SVG","Ep4"),
    ("ghibli_ep04/courtyard_pillars_ep04.png","KEEP_AS_IMAGE_PROP","Alpha pillars — good pattern","Ep4"),
    ("ghibli_ep04/pond_water_emerald_sketch.png","KEEP_AS_TEXTURE","Water wash + SVG ripples","Ep4"),
    ("ghibli_ep04/brick_ghat_steps_sketch.png","REPLACE_WITH_SVG","We zoom onto steps","Ep4"),
    ("ghibli_ep04/pond_far_bank_baidik_sketch.png","KEEP_AS_IMAGE_PROP","Far bank cut-out","Ep4"),
    ("ghibli_ep04/thakur_ghar_interior_sketch.png","REPLACE_WITH_SVG","Interior CU on deities","Ep4"),
    ("ghibli_ep04/deity_khat_shrine_sketch.png","KEEP_AS_IMAGE_PROP","Shrine furniture","Ep4"),
    ("ghibli_ep04/shrine_arch_frame_sketch.png","KEEP_AS_IMAGE_PROP","Frame","Ep4"),
    ("ghibli_ep04/madur_mat_veranda_sketch.png","KEEP_AS_IMAGE_PROP","Mat","Ep4"),
    ("ghibli_ep04/tree_mandar_bloom_sketch.png","KEEP_AS_IMAGE_PROP","Mandar","Ep4"),
    ("ghibli_ep04/tulsi_mancha_ep04_sketch.png","KEEP_AS_IMAGE_PROP","Tulsi","Ep4"),
    ("ghibli_ep04/banana_clump_pond_sketch.png","KEEP_AS_IMAGE_PROP","Banana","Ep4"),
    ("ghibli_ep04/ants_cutaway_vignette_sketch.png","REPLACE_WITH_SVG","CU ants should be SVG","Ep4"),
    ("ghibli_ep04/sky_ep04_*","KEEP_AS_TEXTURE","Sky washes","Ep4"),
    ("ghibli_ep05/kachari_front_sketch.png","REPLACE_WITH_SVG","Complete building BG","Ep5"),
    ("ghibli_ep05/kachari_back_wall_sketch.png","REPLACE_WITH_SVG","Complete wall BG","Ep5"),
    ("ghibli_ep05/ujanchar_veranda_back.png","REPLACE_WITH_SVG","Complete house BG — also wrongly used as dheki","Ep5-7"),
    ("ghibli_ep05/mud_house_main_sketch.png","REPLACE_WITH_SVG","Complete house","Ep5"),
    ("ghibli_ep05/mud_house_corner_sketch.png","KEEP_AS_IMAGE_PROP","If alpha; else SVG","Ep5"),
    ("ghibli_ep05/yard_earth_floor_sketch.png","KEEP_AS_TEXTURE","Ground wash — retile as grass, not dry earth","Ep5-6"),
    ("ghibli_ep05/grove_floor_sketch.png","KEEP_AS_TEXTURE","Grove ground wash","Ep5"),
    ("ghibli_ep05/banana_clump_sketch.png","KEEP_AS_IMAGE_PROP","Banana","Ep5,7"),
    ("ghibli_ep05/tree_mango_sketch.png","KEEP_AS_IMAGE_PROP","Mango foliage","Ep5"),
    ("ghibli_ep05/tree_jamun_sketch.png","KEEP_AS_IMAGE_PROP","Jamun","Ep5"),
    ("ghibli_ep05/tree_debdaru_sketch.png","KEEP_AS_IMAGE_PROP","Debdaru","Ep5,7"),
    ("ghibli_ep05/prop_khadam_sandals.png","KEEP_AS_IMAGE_PROP","Or use SVG khadam","Ep5-6"),
    ("ghibli_ep05/prop_clerk_desk.png","KEEP_AS_IMAGE_PROP","Seresta","Ep5"),
    ("ghibli_ep05/prop_bamboo_fence.png","KEEP_AS_IMAGE_PROP","Fence","Ep5"),
    ("ghibli_ep05/prop_tipped_jhanka.png","KEEP_AS_IMAGE_PROP","Tortoise basket","Ep5"),
    ("ghibli_ep05r/cu/*.png","NOT_USED","Baked face CUs — not set assets; do not use as world plates","Ep5"),
    ("ghibli_ep06/village_field_edge_back.png","REPLACE_WITH_SVG","Complete field BG","Ep6"),
    ("ghibli_ep06/village_lane_back.png","REPLACE_WITH_SVG","Complete lane BG","Ep6-7"),
    ("ghibli_ep06/ujanchar_veranda_back.png","REPLACE_WITH_SVG","Complete house BG","Ep6-7"),
    ("ghibli_ep06/glimpse_ep07_pathshala.png","STAND_IN_WRONG","Open THATCHED shed; book wants NEW TIN chouchala","Ep6-7"),
    ("ghibli_ep06/friend_house_front.png","STAND_IN_WRONG","Floating cut-out, white halo","Ep6"),
    ("ghibli_ep06/card_outro_sunset_field.png","NOT_USED","Orange sunset full scene — director rejected for Ep6 outro","Ep6"),
    ("ghibli_ep06/field_floor.png","KEEP_AS_TEXTURE","Grass/earth wash","Ep6"),
    ("ghibli_ep06/tree_banyan_field.png","KEEP_AS_IMAGE_PROP","Banyan cut-out","Ep6"),
    ("ghibli_ep06/sweet_stall.png","KEEP_AS_IMAGE_PROP","Or SVG SweetStall already exists","Ep6"),
    ("ghibli_ep06/haystack_a.png","KEEP_AS_IMAGE_PROP","Hay","Ep6"),
    ("ghibli_ep06/haystack_b.png","KEEP_AS_IMAGE_PROP","Hay","Ep6"),
    ("ghibli_ep06/bamboo_clump.png","KEEP_AS_IMAGE_PROP","Bamboo","Ep6-7"),
    ("ghibli_ep06/fallen_log.png","NOT_USED","Pasted log; lozenges belong on grass under mango","Ep6"),
    ("ghibli_ep06/prop_*","KEEP_AS_IMAGE_PROP","thali, kolshi, sack, slate, stool, basket","Ep6"),
    ("ghibli_ep06/sky_village_*","KEEP_AS_TEXTURE","Sky washes","Ep6"),
    ("s2_ep01/**","NOT_USED","Different series (param_bismoy). Do not touch.","—"),
    ("**/raw, raw_x4, _before_green, _replaced_*","NOT_USED","Archive / uncropped / old look","—"),
]
for i,row in enumerate(IMAGES,2):
    for c,v in enumerate(row,1):
        img.cell(i,c,v)
        img.cell(i,c).font = FONT
        img.cell(i,c).alignment = WRAP
        img.cell(i,c).border = THIN
    role = row[1]
    if role=="REPLACE_WITH_SVG":
        img.cell(i,2).fill = FILL_WARN
    elif role=="STAND_IN_WRONG":
        img.cell(i,2).fill = FILL_MISS
    elif role=="KEEP_AS_IMAGE_PROP":
        img.cell(i,2).fill = FILL_OK
    elif role=="NOT_USED":
        img.cell(i,2).fill = PatternFill("solid", fgColor="D9D9D9")
style_header(img, 4)
img.column_dimensions["A"].width = 52
img.column_dimensions["B"].width = 24
img.column_dimensions["C"].width = 55
img.column_dimensions["D"].width = 14
img.row_dimensions[1].height = 22
for r in range(2, 2+len(IMAGES)):
    img.row_dimensions[r].height = 28
img["A1"].comment = Comment("Active files live under remotion_studio/public/images/. Raw/_before folders are archive.","census")

# ---- SVG already have (short index) ----
have = wb.create_sheet("06_SVG_Already")
hh = ["piece","file","reuse_as"]
for i,h in enumerate(hh,1):
    have.cell(1,i,h)
SVGHAVE = [
    ("BaidikBariDay, DaySky, Palm, Banana, DayHut, VillageFields, PadmaDay, Boats, Station, Steamer, Bazaar, Banyan, Maktab, GreatKitchen","cinematic/sets/S01_DaySets.tsx","Medinimandal world — keep, dress with grass/sky textures"),
    ("CourtyardBack, CourtyardFloor","cinematic/sets/Interiors.tsx","Vedic courtyard SVG — prefer over painted plates"),
    ("UjancharHouse + jungle, fence, tulsi, jaba, cow layer, grass foreground","cinematic/sets/UjancharHouse.tsx","Family house world"),
    ("UjancharVillageField + Haystack, FallenLog, SweetStall, ShirtOnPeg, GourdVine","cinematic/sets/UjancharVillageField.tsx","Playing field"),
    ("LababuPathshala + TinRoof, PalmMat, Slate, Gachha, Machan, TeacherDesk, Cane","cinematic/sets/LababuPathshala.tsx","CANON tin school — finish this, drop thatched glimpse"),
    ("KrishnanagarKachari + MangoTree","cinematic/sets/KrishnanagarKachari.tsx","Kept lime-wash office"),
    ("Tortoise, GentleCow","cinematic/animals/","Ep5"),
    ("Hen, Chick, Crow, Sparrow, Goat, Kite, Kolshi","cinematic/life/VillageLife.tsx","Ambient Bengal life"),
    ("GhibliLifeKit: mist, sunrise, dapple, ground cover, reeds, lily pads, dust","ghibli_pipeline/core/GhibliLifeKit.tsx","Keep — these are SVG overlays"),
    ("PondLife: water, lilies, ducks, dragonflies, kingfisher, butterflies, petals","ghibli_pipeline/episode04/Ep04PondLife.tsx","Keep on SVG pond"),
    ("RiverbankLiving: geese, cormorant","ghibli_pipeline/episode05_rewrite/Ep05RiverLife.tsx","Keep"),
    ("Ep7 kitchen: Chulha, Handi, Ladle, BrassPots, Firewood","episode07_rewrite/scenes/S02_Props.tsx","Move onto a real kitchen SVG, not the veranda plate"),
    ("Shared Hand, Puppet, CAST, khadam, swat","cinematic/rig/","Characters stay SVG"),
]
for i,row in enumerate(SVGHAVE,2):
    for c,v in enumerate(row,1):
        have.cell(i,c,v)
        have.cell(i,c).font = FONT
        have.cell(i,c).alignment = WRAP
        have.cell(i,c).border = THIN
style_header(have, 3)
have.column_dimensions["A"].width = 70
have.column_dimensions["B"].width = 48
have.column_dimensions["C"].width = 48
for r in range(2, 2+len(SVGHAVE)):
    have.row_dimensions[r].height = 36

# ---- Open questions ----
q = wb.create_sheet("07_Open_For_Director")
qh = ["id","question","why_it_matters","default_if_silent"]
for i,h in enumerate(qh,1):
    q.cell(1,i,h)
QS = [
    ("Q1","Confirm CAN-01..12 as locked before any drawing standard is written.","Wrong place reused for 19 episodes.","Treat as locked."),
    ("Q2","For IMAGE_PROP trees (jaba, shiuli, mango, jamun, debdaru, mandar): keep painted cut-outs or redraw as SVG?","Zoom on foliage.","SVG trunk/structure + IMAGE_PROP leaf mass."),
    ("Q3","Intro/outro cards: keep painted washes?","Not zoomed like a scene.","Keep as IMAGE_TEXTURE."),
    ("Q4","Kaulipara swallowed by Padma: a flashback plate or only a map pin in Ep1?","Book tells it; current Ep1 may skip.","Map/narration only until a scene is planned."),
    ("Q5","High school from the teacher's preface: needed in episodes 1-19?","Preface only.","Do not build unless an episode uses it."),
    ("Q6","Mainamati fakir architecture (dargah vs hut vs riverside) — book is spare.","Ep10 set.","Read chapter with you before drawing."),
]
for i,row in enumerate(QS,2):
    for c,v in enumerate(row,1):
        q.cell(i,c,v)
        q.cell(i,c).font = FONT
        q.cell(i,c).alignment = WRAP
        q.cell(i,c).border = THIN
        if c==4:
            q.cell(i,c).fill = FILL_YEL
            q.cell(i,c).font = FONT_BLUE
style_header(q, 4)
q.column_dimensions["A"].width = 8
q.column_dimensions["B"].width = 55
q.column_dimensions["C"].width = 32
q.column_dimensions["D"].width = 40
for r in range(2, 2+len(QS)):
    q.row_dimensions[r].height = 36

# print area / legend
legend = wb.create_sheet("08_Legend")
legend["A1"] = "Layer meanings"
legend["A1"].font = FONT_H2
legend["A2"] = "SVG_SET / SVG_PIECE / SVG_PROP / SVG_NATURE / SVG_CHARACTER = drawn in code, zoom-safe."
legend["A3"] = "IMAGE_PROP = painted cut-out with clean alpha, placed on SVG ground (a tree, a mat, a haystack)."
legend["A4"] = "IMAGE_TEXTURE = seamless or wide wash (sky, water, grass tile, paper grain). Never contains a whole house+people+horizon scene."
legend["A5"] = "NOT_USED = archive, other series, or a plate we will not put in front of the camera again."
legend["A7"] = "Status meanings"
legend["A7"].font = FONT_H2
legend["A8"] = "HAVE_SVG = already in Remotion as SVG. HAVE_IMAGE_PROP / HAVE_TEXTURE = keep in that role."
legend["A9"] = "HAVE_FULL_BG_REPLACE = we have a painted complete background; rebuild as SVG+props because zoom fails."
legend["A10"] = "STAND_IN_WRONG = currently shown, but it is the wrong place (thatch school, veranda-as-dheki, floating house)."
legend["A11"] = "PARTIAL = some pieces exist. MISSING = required by book, not built."
legend["A13"] = "Priority"
legend["A13"].font = FONT_H2
legend["A14"] = "P0_WORLD = shared Bengal kit (grass, sky, house pieces, tin school, kachari, family house) used in many episodes."
legend["A15"] = "P1_EP1_7_REBUILD = needed to correct already-animated Ghibli episodes."
legend["A16"] = "P2_EP8_19 = later stories (haat, fakir, Durga, boat, finale)."
legend["A17"] = "P3_CARDS = titles and tiny establish extras."
legend["A19"] = "Source"
legend["A19"].font = FONT_H2
legend["A20"] = "BOOK = named or clearly described in book.xlsx. DIRECTOR = bible / 2026-11 decisions. AMBIENT_REQUIRED = Bengal life around a book place (STO-22b) including grasses the book never names. EXISTING = already in the library."
for r in range(1, 21):
    legend.cell(r,1).font = Font(name="Arial", size=11, bold=(legend.cell(r,1).font and legend.cell(r,1).font.bold) or r in (1,7,13,19))
    legend.cell(r,1).alignment = WRAP
legend.merge_cells("A2:F2"); legend.merge_cells("A3:F3"); legend.merge_cells("A4:F4")
legend.merge_cells("A5:F5"); legend.merge_cells("A8:F8"); legend.merge_cells("A9:F9")
legend.merge_cells("A10:F10"); legend.merge_cells("A11:F11")
legend.merge_cells("A14:F14"); legend.merge_cells("A15:F15"); legend.merge_cells("A16:F16")
legend.merge_cells("A17:F17"); legend.merge_cells("A20:F20")
legend.column_dimensions["A"].width = 28
for col in "BCDEF":
    legend.column_dimensions[col].width = 18
legend.row_dimensions[4].height = 36
legend.row_dimensions[20].height = 48

# freeze + print all
for ws in wb.worksheets:
    ws.page_setup.orientation = "landscape"
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.oddFooter.left.text = "Balak Thakur  |  list only, no generation"
    ws.oddFooter.right.text = "&P / &N"
    for row in ws.iter_rows():
        for cell in row:
            if cell.font and cell.font.name != "Arial":
                cell.font = Font(name="Arial", size=cell.font.sz or 10, bold=cell.font.bold,
                                 color=cell.font.color, italic=cell.font.italic)

OUT_MAIN.parent.mkdir(parents=True, exist_ok=True)
wb.save(OUT_MAIN)
wb.save(OUT_PROD)
print("wrote", OUT_MAIN, "and", OUT_PROD, "rows", n)
