# -*- coding: utf-8 -*-
"""One-shot generator for have_svg.tsv — run then delete if desired."""
from pathlib import Path

rows = []


def a(id_, component, file, export_name, bn, en, cat, eps, notes, reusable):
    rows.append([id_, component, file, export_name, bn, en, cat, eps, notes, reusable])


ROOT = r"remotion_studio/src"

# ---- PLACE SETS ----
a("SET-UJ-HOUSE", "UjancharHouse", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharHouse", "উজানচর বাড়ি", "Ujanchar village house compound", "place_set", "2,3,5,6", "STO-10/STO-17 shared mud-thatch courtyard; morning|dawn", "yes")
a("SET-UJ-BACK", "UjancharBackdrop", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharBackdrop", "উজানচর পটভূমি", "Ujanchar backdrop layers", "place_set", "2,3,5,6", "sky+jungle+trees+yard+cow layers", "yes")
a("SET-UJ-FIELD", "UjancharVillageField", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "UjancharVillageField", "উজানচর খেলার মাঠ", "Ujanchar playing field / lane / friend house", "place_set", "6", "STO-21; views field|house|lane; times lateMorning|afternoon|sunset", "yes")
a("SET-VILLAGE-BACK", "VillageBackdrop", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "VillageBackdrop", "গ্রাম পটভূমি", "Village field backdrop", "place_set", "6", "layer API for field set", "yes")
a("SET-KACHARI", "KrishnanagarKachari", f"{ROOT}/cinematic/sets/KrishnanagarKachari.tsx", "KrishnanagarKachari", "কৃষ্ণনগর কাছারি", "Krishnanagar kachari compound", "place_set", "5", "STO-20; views compound|corner|grove", "yes")
a("SET-KACHARI-BACK", "KachariBackdrop", f"{ROOT}/cinematic/sets/KrishnanagarKachari.tsx", "KachariBackdrop", "কাছারি পটভূমি", "Kachari backdrop layers", "place_set", "5", "", "yes")
a("SET-PATHSHALA", "LababuPathshala", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "LababuPathshala", "লববাবুর পাঠশালা", "Lababu pathshala schoolhouse", "place_set", "6,7", "book ch. তেরো; tin chouchala; glimpse Ep6 outro", "yes")
a("SET-PATH-BACK", "PathshalaBackdrop", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "PathshalaBackdrop", "পাঠশালা পটভূমি", "Pathshala backdrop", "place_set", "6,7", "", "yes")
a("SET-VEDIC-COURT", "VedicCourtyardDay", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "VedicCourtyardDay", "বৈদিক উঠোন (দিন)", "Vedic house courtyard by day", "place_set", "4", "STO-02/03/19; morning|afternoon", "yes")
a("SET-THAKURGHAR", "ThakurGhar", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "ThakurGhar", "ঠাকুরঘর", "Family shrine room interior", "place_set", "4", "rite props via show=", "yes")
a("SET-VERANDA", "VedicShrineVeranda", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "VedicShrineVeranda", "ঠাকুরঘর বারান্দা", "Shrine door from veranda", "place_set", "4", "", "yes")
a("SET-POND", "VedicPondDay", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "VedicPondDay", "পুকুর (দিন)", "Pond by Vedic house daylight", "place_set", "4", "SVG mandar+ghat+water", "yes")
a("SET-BAIDIK", "BaidikBariDay", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "BaidikBariDay", "বৈদিক বাড়ি (দিন)", "Vedic house exterior day", "place_set", "1,2", "STO-02 established exterior", "yes")
a("SET-COURT-BACK", "CourtyardBack", f"{ROOT}/cinematic/sets/Interiors.tsx", "CourtyardBack", "উঠোন পিছন", "Inner courtyard back (night Ep1)", "place_set", "1,2,3", "STO-03", "yes")
a("SET-COURT-FLOOR", "CourtyardFloor", f"{ROOT}/cinematic/sets/Interiors.tsx", "CourtyardFloor", "উঠোন মেঝে", "Inner courtyard floor", "place_set", "1,2,3", "", "yes")
a("SET-SUTIKA", "SutikaRoom", f"{ROOT}/cinematic/sets/S05_Sets.tsx", "SutikaRoom", "সুতিকা ঘর", "Lying-in room", "place_set", "1", "", "yes")
a("SET-ROOM", "RoomWall", f"{ROOT}/cinematic/sets/S06_Room.tsx", "RoomWall", "ঘরের দেয়াল", "Thakurma room wall", "place_set", "1", "with RoomFloor", "yes")
a("SET-ROOM-FLOOR", "RoomFloor", f"{ROOT}/cinematic/sets/S06_Room.tsx", "RoomFloor", "ঘরের মেঝে", "Thakurma room floor", "place_set", "1", "", "yes")
a("SET-BAITHAK", "BaithakWall", f"{ROOT}/cinematic/sets/Interiors.tsx", "BaithakWall", "বৈঠকখানা", "Baithak wall with tiger", "place_set", "1", "", "yes")
a("SET-MANDAP", "KaliMandap", f"{ROOT}/cinematic/sets/Sacred.tsx", "KaliMandap", "কালী মণ্ডপ", "Kali puja mandap (no goddess figure)", "place_set", "1", "presence as light only", "yes")
a("SET-LANE", "LaneBackdrop", f"{ROOT}/cinematic/sets/Exteriors.tsx", "LaneBackdrop", "গলি", "Village lane night Diwali", "place_set", "1", "", "yes")
a("SET-LANE-WALL", "LaneWall", f"{ROOT}/cinematic/sets/Exteriors.tsx", "LaneWall", "গলির দেয়াল", "Lane wall", "place_set", "1", "", "yes")
a("SET-PADMA-DAY", "PadmaDay", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "PadmaDay", "পদ্মা নদী (দিন)", "Padma river day", "place_set", "1", "", "yes")
a("SET-PADMA-NIGHT", "PadmaNight", f"{ROOT}/cinematic/sets/Exteriors.tsx", "PadmaNight", "পদ্মা নদী (রাত)", "Padma river night", "place_set", "1", "", "yes")
a("SET-NEAR-VILL", "NearVillage", f"{ROOT}/cinematic/sets/Exteriors.tsx", "NearVillage", "কাছের গ্রাম", "Near bank village night", "place_set", "1", "", "yes")
a("SET-FIELDS", "VillageFields", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "VillageFields", "ক্ষেত", "Village fields establish", "place_set", "1,2", "", "yes")
a("SET-STATION", "Station", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "Station", "স্টেশন", "River steamer station", "place_set", "1", "", "yes")
a("SET-BAZAAR", "Bazaar", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "Bazaar", "বাজার", "Bazaar stalls", "place_set", "1", "", "yes")
a("SET-KITCHEN", "GreatKitchen", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "GreatKitchen", "বড় রান্নাঘর", "Great kitchen", "place_set", "1", "", "yes")
a("SET-MAKTAB", "Maktab", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "Maktab", "মক্তব", "Maktab schoolhouse", "place_set", "1", "", "yes")
a("SET-MAP", "StoryMap", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "StoryMap", "গল্পের মানচিত্র", "Story journey map", "place_set", "1", "", "partial")
a("SET-AERIAL", "AerialEstablish", f"{ROOT}/cinematic/sets/AerialEstablish.tsx", "AerialEstablish", "", "Aerial pull-back wrapper", "place_set", "", "camera wrapper not art", "yes")
a("SET-SKIN", "SetSkinContext", f"{ROOT}/cinematic/sets/SetSkin.tsx", "SetSkinContext", "", "Set skin injection context", "place_set", "6 ghibli", "API only", "yes")

# Ujanchar architecture / nature pieces
a("ARCH-UJ-HUT", "UjancharHut", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharHut", "কাদা বাড়ি", "Mud thatched hut", "architecture", "2,3,5,6", "re-export of Hut", "yes")
a("ARCH-UJ-FENCE", "UjancharFenceRun", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharFenceRun", "বাঁশের বেড়া", "Bamboo lattice fence run", "architecture", "2,3,5,6", "", "yes")
a("ARCH-UJ-BUSH", "UjancharBush", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharBush", "ঝোপ", "Fence-foot bush", "nature", "2,3,5,6", "optional jaba flowers", "yes")
a("ARCH-UJ-BROOM", "UjancharBroom", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharBroom", "ঝাঁটা", "Clay-yard broom", "prop", "2,3,5,6", "", "yes")
a("ARCH-UJ-KOLSHI", "UjancharKolshi", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharKolshi", "কলসি", "Clay pot by hut", "prop", "2,3,5,6", "set dressing pot", "yes")
a("ARCH-UJ-TULSI", "UjancharTulsiMancha", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharTulsiMancha", "তুলসী মঞ্চ", "Tulsi mancha with pradip niche", "architecture", "2,3,5,6", "lamp unlit|lit|none", "yes")
a("ARCH-UJ-JABA", "JabaShrub", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "JabaShrub", "জবা ঝোপ", "Hibiscus shrub", "nature", "2,3", "pickable flowers", "yes")
a("ARCH-UJ-JABA-FL", "UjancharJabaFlower", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharJabaFlower", "জবা ফুল", "Single hibiscus flower", "nature", "2,3", "", "yes")
a("ARCH-UJ-LEMON", "UjancharLemonTree", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharLemonTree", "লেবু গাছ", "Lemon tree", "nature", "2,3,5,6", "", "yes")
a("ARCH-UJ-GRASS", "UjancharForegroundGrass", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharForegroundGrass", "কাছের ঘাস", "Foreground grass tufts", "nature", "2,3,5,6", "", "yes")
a("ARCH-UJ-LEAVES", "UjancharNearLeaves", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharNearLeaves", "পাতা", "Near leaf sprays", "nature", "2,3,5,6", "", "yes")
a("ARCH-UJ-MIST", "UjancharMist", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharMist", "কুয়াশা", "Dawn mist", "fx", "3", "", "yes")
a("ARCH-UJ-SKY", "UjancharSkyLayer", f"{ROOT}/cinematic/sets/UjancharHouse.tsx", "UjancharSkyLayer", "আকাশ", "SVG sky layer", "sky_water", "2,3,5,6", "", "yes")

# Village field pieces
a("PROP-HAY", "Haystack", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "Haystack", "খড়ের স্তূপ", "Haystack (~2m)", "prop", "6", "", "yes")
a("PROP-LOG", "FallenLog", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "FallenLog", "পতিত গুঁড়ি", "Fallen log with seats", "prop", "6", "", "yes")
a("PROP-JAR", "GlassJar", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "GlassJar", "কাচের জার", "Sweet-stall glass jar", "prop", "6", "kinds lozenge|batasha|toffee|empty", "yes")
a("PROP-SACK", "JuteSack", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "JuteSack", "পাটের বস্তা", "Jute grain sack", "prop", "6", "", "yes")
a("PROP-STALL", "SweetStall", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "SweetStall", "মুদির দোকান", "Sweet / mudir stall", "architecture", "6", "", "yes")
a("PROP-SHIRT", "ShirtOnPeg", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "ShirtOnPeg", "পেগে জামা", "Shirt on bamboo peg", "prop", "6", "", "yes")
a("PROP-CLINE", "ClothesLine", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "ClothesLine", "কাপড় শুকানোর দড়ি", "Clothes line", "prop", "6", "sari+gamchha", "yes")
a("PROP-GOURD", "GourdVine", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "GourdVine", "লাউয়ের লতা", "Bottle-gourd vine on thatch", "nature", "6", "", "yes")
a("FX-LONGSHADOW", "LongShadow", f"{ROOT}/cinematic/sets/UjancharVillageField.tsx", "LongShadow", "লম্বা ছায়া", "Sunset long shadow", "fx", "6", "", "yes")

# Kachari pieces
a("ARCH-MUD", "MudHouse", f"{ROOT}/cinematic/sets/KrishnanagarKachari.tsx", "MudHouse", "কাদা বাড়ি", "Parametric mud house", "architecture", "5,6", "door/window/pots/broom/smoke", "yes")
a("ARCH-KACH-FRONT", "KachariFront", f"{ROOT}/cinematic/sets/KrishnanagarKachari.tsx", "KachariFront", "কাছারি সামনে", "Kachari front facade+veranda", "architecture", "5", "", "yes")
a("ARCH-KACH-BACK", "KachariBack", f"{ROOT}/cinematic/sets/KrishnanagarKachari.tsx", "KachariBack", "কাছারি পিছন", "Kachari back wall+door", "architecture", "5", "", "yes")
a("NAT-MANGO", "MangoTree", f"{ROOT}/cinematic/sets/KrishnanagarKachari.tsx", "MangoTree", "আম গাছ", "Big mango tree", "nature", "5,6,7", "parametric canopy", "yes")
a("NAT-BANANA-P", "BananaPlant", f"{ROOT}/cinematic/sets/KrishnanagarKachari.tsx", "BananaPlant", "কলা গাছ", "Detailed banana plant", "nature", "5,6", "tears/suckers/flower", "yes")
a("PROP-BASKET", "BambooBasket", f"{ROOT}/cinematic/sets/KrishnanagarKachari.tsx", "BambooBasket", "ঝুড়ি", "Tipped bamboo basket", "prop", "5", "", "yes")
a("PROP-TRELLIS", "CucumberTrellis", f"{ROOT}/cinematic/sets/KrishnanagarKachari.tsx", "CucumberTrellis", "শশার মাচা", "Cucumber vine trellis", "nature", "5", "torn 0..1", "yes")

# Pathshala pieces
a("PROP-PALMMAT", "PalmMat", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "PalmMat", "চাটাই", "Woven palm-leaf mat", "prop", "6,7", "", "yes")
a("PROP-SLATE-P", "Slate", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "Slate", "স্লেট", "School slate", "prop", "6,7", "pathshala variant", "yes")
a("PROP-CHALK", "Chalk", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "Chalk", "খড়ি", "Chalk stick", "prop", "6,7", "", "yes")
a("PROP-GACHHA", "Gachha", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "Gachha", "গাছা", "Wooden stump seat", "prop", "6,7", "", "yes")
a("PROP-MACHAN", "BambooMachan", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "BambooMachan", "বাঁশের মাচা", "Raised bamboo platform bench", "architecture", "6,7", "", "yes")
a("PROP-CANE", "Cane", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "Cane", "বেত", "Teacher cane", "prop", "6,7", "", "yes")
a("PROP-DESK", "TeacherDesk", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "TeacherDesk", "গুরুর টেবিল", "Teacher low desk", "prop", "6,7", "cane+inkpot", "yes")
a("ARCH-PATH-INT", "PathshalaInterior", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "PathshalaInterior", "পাঠশালা ভিতর", "Furnished schoolroom interior", "architecture", "6,7", "", "yes")
a("ARCH-PATH-BLD", "PathshalaBuilding", f"{ROOT}/cinematic/sets/LababuPathshala.tsx", "PathshalaBuilding", "পাঠশালা ঘর", "Tin-roof school building", "architecture", "6,7", "", "yes")

# Vedic house props / nature
a("PROP-GOBINDA", "BrassGobinda", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "BrassGobinda", "গোবিন্দ", "Brass Gobinda idol", "prop", "4", "no glow BAL-05", "yes")
a("PROP-GOPAL", "StoneGopal", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "StoneGopal", "গোপাল", "Small stone Gopal", "prop", "4", "", "yes")
a("PROP-SHALAGRAM", "ShalagramThrone", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "ShalagramThrone", "শালগ্রাম", "Shalagram on throne", "prop", "4", "", "yes")
a("PROP-KHAT", "KhatThrone", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "KhatThrone", "খাট সিংহাসন", "Carved teak khat throne", "architecture", "4", "", "yes")
a("PROP-FOPRA", "Fopra", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "Fopra", "ফোপড়া", "Coconut soft pulp piece", "prop", "4", "", "yes")
a("PROP-BOWL", "StoneBowl", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "StoneBowl", "পাথরের বাটি", "Stone coconut-water bowl", "prop", "4", "", "yes")
a("PROP-COCONUT", "GreenCoconut", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "GreenCoconut", "ডাব", "Cut green coconut", "prop", "4", "", "yes")
a("PROP-CONCH", "Conch", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "Conch", "শঙ্খ", "Conch on stand", "prop", "4", "", "yes")
a("PROP-BELL", "BrassBell", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "BrassBell", "ঘণ্টা", "Brass hand bell", "prop", "4", "", "yes")
a("PROP-KOSHA", "KoshaKushi", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "KoshaKushi", "কোশা-কুশি", "Copper kosha-kushi", "prop", "4", "", "yes")
a("PROP-FLOWERPL", "FlowerPlate", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "FlowerPlate", "ফুলের থালা", "Brass flower/bel plate", "prop", "4", "", "yes")
a("PROP-GHOT", "MangalGhot", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "MangalGhot", "মঙ্গল ঘট", "Mangal ghot", "prop", "4", "", "yes")
a("PROP-LAMP", "BrassLamp", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "BrassLamp", "প্রদীপ/পিলসুজ", "Brass lamp pilsuj|pradip", "prop", "4", "", "yes")
a("PROP-DHOOP", "DhoopDani", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "DhoopDani", "ধূপদানি", "Incense burner", "prop", "4", "", "yes")
a("NAT-MANDAR", "MandarTree", f"{ROOT}/cinematic/sets/VedicHouseDay.tsx", "MandarTree", "মন্দার গাছ", "Mandar/coral tree at pond (internal+drawn)", "nature", "4", "drawn inside VedicPondDay; MandarRaceme/Leaf internal", "yes")

# S01 nature / day
a("SKY-DAY", "DaySky", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "DaySky", "দিনের আকাশ", "Day sky with sun", "sky_water", "1,2,3", "SVG", "yes")
a("NAT-BIRDS", "Birds", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "Birds", "পাখি", "Simple bird flock silhouettes", "life", "1,2,3", "", "yes")
a("NAT-PALM", "Palm", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "Palm", "নারকেল গাছ", "Coconut palm", "nature", "1,2,3,5,6", "reused widely", "yes")
a("NAT-BANANA", "Banana", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "Banana", "কলা গাছ", "Simple banana tree", "nature", "1,2,3,5,6", "simpler than BananaPlant", "yes")
a("ARCH-DAYHUT", "DayHut", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "DayHut", "কুঁড়েঘর", "Simple day hut", "architecture", "1,2", "", "yes")
a("NAT-BANYAN", "Banyan", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "Banyan", "বট গাছ", "Banyan tree", "nature", "1", "", "yes")
a("WATER-BOATS", "Boats", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "Boats", "নৌকা", "River boats group", "prop", "1", "uses internal Boat", "yes")
a("WATER-BANK", "NearBank", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "NearBank", "তীর", "Near river bank", "sky_water", "1", "", "yes")
a("PROP-STEAMER", "Steamer", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "Steamer", "স্টিমার", "River steamer", "prop", "1", "", "yes")
a("PROP-POT", "GiantPot", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "GiantPot", "বড় হাঁড়ি", "Giant cooking pot", "prop", "1", "", "yes")
a("PROP-RICE", "RiceHeaps", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "RiceHeaps", "চালের স্তূপ", "Rice heaps", "prop", "1", "", "yes")
a("PROP-SACK-R", "RiceSack", f"{ROOT}/cinematic/sets/S01_DaySets.tsx", "RiceSack", "চালের বস্তা", "Rice sack", "prop", "1", "", "yes")

# Exteriors
a("SKY-AMAV", "AmavasyaSky", f"{ROOT}/cinematic/sets/Exteriors.tsx", "AmavasyaSky", "অমাবস্যার আকাশ", "New-moon night sky", "sky_water", "1", "", "yes")
a("WATER-FARBANK", "FarBank", f"{ROOT}/cinematic/sets/Exteriors.tsx", "FarBank", "দূর তীর", "Far river bank", "sky_water", "1", "", "yes")
a("NAT-FG-PALM", "ForegroundPalms", f"{ROOT}/cinematic/sets/Exteriors.tsx", "ForegroundPalms", "কাছের তাল", "Foreground palms night", "nature", "1", "", "yes")

# Interiors props
a("PROP-TAKHAT", "Takhat", f"{ROOT}/cinematic/sets/Interiors.tsx", "Takhat", "তখত", "Takhat platform", "prop", "1", "", "yes")
a("PROP-BOLSTER", "Bolster", f"{ROOT}/cinematic/sets/Interiors.tsx", "Bolster", "বালিশ", "Bolster cushion", "prop", "1", "", "yes")
a("PROP-HOOKAH", "Hookah", f"{ROOT}/cinematic/sets/Interiors.tsx", "Hookah", "হুঁকা", "Hookah", "prop", "1", "", "yes")
a("PROP-LANTERN", "HurricaneLantern", f"{ROOT}/cinematic/sets/Interiors.tsx", "HurricaneLantern", "হারিকেন", "Hurricane lantern", "prop", "1,2", "", "yes")
a("PROP-MANDAP-N", "MandapNook", f"{ROOT}/cinematic/sets/Interiors.tsx", "MandapNook", "মণ্ডপ কোণ", "House mandap nook", "architecture", "1", "", "yes")
a("PROP-DHAK", "Dhak", f"{ROOT}/cinematic/sets/Interiors.tsx", "Dhak", "ঢাক", "Dhak drum", "prop", "1", "", "yes")
a("PROP-KANSOR", "KansorMuri", f"{ROOT}/cinematic/sets/Interiors.tsx", "KansorMuri", "কাঁসার মুড়ি", "Brass bowl of muri", "prop", "1", "", "yes")
a("PROP-TULSI", "TulsiMancha", f"{ROOT}/cinematic/sets/Interiors.tsx", "TulsiMancha", "তুলসী মঞ্চ", "Courtyard tulsi mancha (Ep1)", "architecture", "1,2,3,4", "", "yes")
a("PROP-CHARKHI", "Charkhi", f"{ROOT}/cinematic/sets/Interiors.tsx", "Charkhi", "চরকি", "Spinning firework wheel", "fx", "1", "", "yes")
a("PROP-TUBRI", "Tubri", f"{ROOT}/cinematic/sets/Interiors.tsx", "Tubri", "তুবড়ি", "Firework fountain", "fx", "1", "", "yes")

# S05
a("PROP-MADUR", "Madur", f"{ROOT}/cinematic/sets/S05_Sets.tsx", "Madur", "মাদুর", "Floor mat", "prop", "1,2", "", "yes")
a("FX-RAIN", "Rain", f"{ROOT}/cinematic/sets/S05_Sets.tsx", "Rain", "বৃষ্টি", "Rain overlay", "fx", "1,2", "", "yes")
a("FX-SPLASH", "Splashes", f"{ROOT}/cinematic/sets/S05_Sets.tsx", "Splashes", "জলের ছিটে", "Rain splashes", "fx", "1,2", "", "yes")
a("FX-BOLT", "Bolt", f"{ROOT}/cinematic/sets/S05_Sets.tsx", "Bolt", "বজ্র", "Lightning bolt", "fx", "1,2", "", "yes")
a("PROP-KOSTHI", "KosthiChart", f"{ROOT}/cinematic/sets/S05_Sets.tsx", "KosthiChart", "কোষ্ঠী", "Astrological chart", "prop", "1", "", "yes")
a("FX-DAKSHA", "DakshaShadow", f"{ROOT}/cinematic/sets/S05_Sets.tsx", "DakshaShadow", "দক্ষের ছায়া", "Daksha shadow figure", "fx", "1", "", "partial")

# S06
a("PROP-KHAT-BED", "Khat", f"{ROOT}/cinematic/sets/S06_Room.tsx", "Khat", "খাট", "Bed/khat", "prop", "1,2", "", "yes")
a("FX-11LIGHTS", "ElevenLights", f"{ROOT}/cinematic/sets/S06_Room.tsx", "ElevenLights", "এগারো প্রদীপ", "Eleven lights", "fx", "1", "", "yes")
a("FX-PETALS", "Petals", f"{ROOT}/cinematic/sets/S06_Room.tsx", "Petals", "পাপড়ি", "Falling petals", "fx", "1", "", "yes")
a("PROP-OFFER", "Offerings", f"{ROOT}/cinematic/sets/S06_Room.tsx", "Offerings", "উপহার", "Floor offerings", "prop", "1", "", "yes")
a("LIFE-CROWD", "MandapCrowd", f"{ROOT}/cinematic/sets/Sacred.tsx", "MandapCrowd", "মণ্ডপের ভিড়", "Stylized crowd silhouettes", "life", "1", "", "yes")

# Animals
a("AN-TORTOISE", "Tortoise", f"{ROOT}/cinematic/animals/Tortoise.tsx", "Tortoise", "কচ্ছপ", "Bengal pond turtle rig", "animal", "5", "4 variants; walk/roll/bite", "yes")
a("AN-COW", "GentleCow", f"{ROOT}/cinematic/animals/GentleCow.tsx", "GentleCow", "গাভী", "Bengal zebu cow rig", "animal", "2,5", "idle/walk/trot/graze/alarm/hidden/nuzzle", "yes")

# Divine
a("DIV-DEFS", "DivineDefs", f"{ROOT}/cinematic/divine/Divine.tsx", "DivineDefs", "", "Divine SVG defs", "divine", "1", "", "yes")
a("DIV-MOTES", "Motes", f"{ROOT}/cinematic/divine/Divine.tsx", "Motes", "কণা", "Divine motes", "divine", "1", "", "yes")
a("DIV-AURA", "DivineAura", f"{ROOT}/cinematic/divine/Divine.tsx", "DivineAura", "দিব্য আভা", "Soft halo aura", "divine", "1", "BAL restrained", "yes")
a("DIV-LIGHT", "SacredLight", f"{ROOT}/cinematic/divine/Divine.tsx", "SacredLight", "পবিত্র আলো", "Ground sacred light", "divine", "1", "", "yes")
a("DIV-LOTUS", "LotusOfLight", f"{ROOT}/cinematic/divine/Divine.tsx", "LotusOfLight", "আলোর পদ্ম", "Lotus of light", "divine", "1", "", "yes")
a("DIV-CATCH", "DivineCatchlight", f"{ROOT}/cinematic/divine/Divine.tsx", "DivineCatchlight", "", "Eye catchlight", "divine", "1", "", "yes")
a("DIV-BABY", "BabyThakur", f"{ROOT}/cinematic/divine/Divine.tsx", "BabyThakur", "শিশু ঠাকুর", "Newborn BabyThakur face reference", "divine", "1", "BAL-25 one baby face", "yes")

# Village life
a("LIFE-HEN", "Hen", f"{ROOT}/cinematic/life/VillageLife.tsx", "Hen", "মুরগি", "Village hen", "animal", "6,7", "3 color variants", "yes")
a("LIFE-CHICK", "Chick", f"{ROOT}/cinematic/life/VillageLife.tsx", "Chick", "মুরগির ছানা", "Chick", "animal", "6,7", "", "yes")
a("LIFE-HENFAM", "HenFamily", f"{ROOT}/cinematic/life/VillageLife.tsx", "HenFamily", "মুরগি+ছানা", "Hen with chicks", "animal", "6,7", "", "yes")
a("LIFE-CROW", "Crow", f"{ROOT}/cinematic/life/VillageLife.tsx", "Crow", "কাক", "Crow", "animal", "6,7", "", "yes")
a("LIFE-SPARROW", "Sparrow", f"{ROOT}/cinematic/life/VillageLife.tsx", "Sparrow", "চড়ুই", "Sparrow", "animal", "5,6,7", "", "yes")
a("LIFE-GOAT", "Goat", f"{ROOT}/cinematic/life/VillageLife.tsx", "Goat", "ছাগল", "Tethered goat", "animal", "6", "", "yes")
a("LIFE-KITE", "Kite", f"{ROOT}/cinematic/life/VillageLife.tsx", "Kite", "ঘুড়ি", "Paper kite", "prop", "6", "", "yes")
a("PROP-KOLSHI", "Kolshi", f"{ROOT}/cinematic/life/VillageLife.tsx", "Kolshi", "কলসি", "Brass water pot (hip)", "prop", "5,6", "+kolshiProp for Puppet", "yes")

# FX
a("FX-GLOWDEFS", "GlowDefs", f"{ROOT}/cinematic/fx/Fx.tsx", "GlowDefs", "", "Glow SVG defs", "fx", "1", "", "yes")
a("FX-GLOW", "Glow", f"{ROOT}/cinematic/fx/Fx.tsx", "Glow", "আভা", "Soft glow blob", "fx", "1", "", "yes")
a("FX-FLAME", "Flame", f"{ROOT}/cinematic/fx/Fx.tsx", "Flame", "শিখা", "Flame", "fx", "1,4", "", "yes")
a("FX-DIYA", "Diya", f"{ROOT}/cinematic/fx/Fx.tsx", "Diya", "দিয়া", "Clay diya", "prop", "1", "", "yes")
a("FX-SMOKE", "Smoke", f"{ROOT}/cinematic/fx/Fx.tsx", "Smoke", "ধোঁয়া", "Smoke puff", "fx", "1", "", "yes")
a("FX-SPARKS", "Sparks", f"{ROOT}/cinematic/fx/Fx.tsx", "Sparks", "ঝিলিক", "Sparks emitter", "fx", "1", "", "yes")
a("FX-SPARKLER", "Sparkler", f"{ROOT}/cinematic/fx/Fx.tsx", "Sparkler", "ফটকা", "Sparkler", "fx", "1", "", "yes")
a("FX-CRACKER", "CrackerBundle", f"{ROOT}/cinematic/fx/Fx.tsx", "CrackerBundle", "পটকা", "Cracker bundle", "prop", "1", "", "yes")
a("FX-FIREWORKS", "Fireworks", f"{ROOT}/cinematic/fx/Fx.tsx", "Fireworks", "আতশবাজি", "Fireworks bursts", "fx", "1", "", "yes")
a("FX-BOKEH", "Bokeh", f"{ROOT}/cinematic/fx/Fx.tsx", "Bokeh", "", "Foreground bokeh", "fx", "2,3,5,6", "", "yes")
a("FX-GARLAND", "Garland", f"{ROOT}/cinematic/fx/Fx.tsx", "Garland", "মালা", "Flower garland", "prop", "1,4", "", "yes")

# Rig costume variants only
a("COST-HAIR", "HairStyle", f"{ROOT}/cinematic/rig/Puppet.tsx", "HairStyle", "", "Hair: parted|tousled|balding|cropped|veil|pigtails|wrap", "costume", "all", "type enum", "yes")
a("COST-OUTFIT", "Outfit", f"{ROOT}/cinematic/rig/Puppet.tsx", "Outfit", "", "Outfit: kurta|vest|bare|frock|blouse", "costume", "all", "type enum", "yes")
a("COST-LOWER", "Lower", f"{ROOT}/cinematic/rig/Puppet.tsx", "Lower", "", "Lower: dhoti|saree|none", "costume", "all", "dhotiLength knee|calf|hitched; gamchha waist", "yes")
a("COST-FOOT", "footwear_khadam", f"{ROOT}/cinematic/rig/Puppet.tsx", "footwear", "খড়ম", "Wooden khadam footwear variant", "costume", "5,6", "PuppetProps.footwear=khadam", "yes")
a("COST-HAND", "Hand", f"{ROOT}/cinematic/rig/Hand.tsx", "Hand", "হাত", "Shared Hand shapes", "costume", "all", "relaxed|open|point|fist|hold|pranam|abhaya|cup; baby variant", "yes")
a("COST-HEAD", "Head", f"{ROOT}/cinematic/rig/Head.tsx", "Head", "মাথা", "Shared Head incl baby hair", "costume", "all", "HairStyleV2 +baby", "yes")
a("COST-PLATE", "ThakurHeadPlate", f"{ROOT}/cinematic/rig/ThakurHeadPlate.tsx", "ThakurHeadPlate", "বালকের মুখ", "Reference-plate Balak head", "costume", "4,5,6", "BAL-26", "yes")

# Ep06 props
a("E6-KHADAM1", "KhadamOne", f"{ROOT}/episode06/props/Ep06Props.tsx", "KhadamOne", "খড়ম", "Single wooden sandal", "prop", "5,6", "", "yes")
a("E6-KHADAM2", "KhadamPair", f"{ROOT}/episode06/props/Ep06Props.tsx", "KhadamPair", "জোড়া খড়ম", "Pair of khadam", "prop", "5,6", "", "yes")
a("E6-THALI", "BrassThali", f"{ROOT}/episode06/props/Ep06Props.tsx", "BrassThali", "কাঁসার থালা", "Empty brass thali", "prop", "6", "", "yes")
a("E6-SLATE", "Slate", f"{ROOT}/episode06/props/Ep06Props.tsx", "Slate", "স্লেট", "School slate (Ep6 prop)", "prop", "6,7", "", "yes")
a("E6-BALL", "StitchedBall", f"{ROOT}/episode06/props/Ep06Props.tsx", "StitchedBall", "সেলাই করা বল", "Stitched cloth ball", "prop", "6", "", "yes")
a("E6-MARBLE", "Marble", f"{ROOT}/episode06/props/Ep06Props.tsx", "Marble", "কাঁচের গুটি", "Glass marble", "prop", "6", "", "yes")
a("E6-MHEAP", "MarbleHeap", f"{ROOT}/episode06/props/Ep06Props.tsx", "MarbleHeap", "গুটির স্তূপ", "Marble heap", "prop", "6", "", "yes")
a("E6-TOP", "Top", f"{ROOT}/episode06/props/Ep06Props.tsx", "Top", "লাট্টু", "Wooden spinning top", "prop", "6", "", "yes")
a("E6-COPPER", "CopperCoin", f"{ROOT}/episode06/props/Ep06Props.tsx", "CopperCoin", "তামার কয়েন", "Copper coin", "prop", "6", "", "yes")
a("E6-COPPERS", "CopperCoins", f"{ROOT}/episode06/props/Ep06Props.tsx", "CopperCoins", "তামার কয়েনসমূহ", "Copper coins group", "prop", "6", "", "yes")
a("E6-SILVER", "SilverCoin", f"{ROOT}/episode06/props/Ep06Props.tsx", "SilverCoin", "রূপার কয়েন", "Silver coin", "prop", "6", "", "yes")
a("E6-2ANNA", "TwoAnnas", f"{ROOT}/episode06/props/Ep06Props.tsx", "TwoAnnas", "দুই আনা", "Two-anna silver coins", "prop", "6", "", "yes")
a("E6-SHIRT", "FoldedShirt", f"{ROOT}/episode06/props/Ep06Props.tsx", "FoldedShirt", "ভাঁজ করা জামা", "Folded shirt", "prop", "6", "", "yes")
a("E6-GAMCHHA", "Gamchha", f"{ROOT}/episode06/props/Ep06Props.tsx", "Gamchha", "গামছা", "Checked gamchha on ground", "prop", "6", "", "yes")
a("E6-NOTE", "TenRupeeNote", f"{ROOT}/episode06/props/Ep06Props.tsx", "TenRupeeNote", "দশ টাকার নোট", "Ten-rupee note (generic)", "prop", "6", "no real currency design", "yes")
a("E6-LOZ", "Lozenge", f"{ROOT}/episode06/props/Ep06Props.tsx", "Lozenge", "লোজেঞ্জ", "Round lozenge sweet", "prop", "6", "", "yes")
a("E6-LOZJAR", "LozengeJar", f"{ROOT}/episode06/props/Ep06Props.tsx", "LozengeJar", "লোজেঞ্জের জার", "Lozenge jar", "prop", "6", "", "yes")
a("E6-TWIST", "PaperTwist", f"{ROOT}/episode06/props/Ep06Props.tsx", "PaperTwist", "ঠোঙা", "Paper cone of sweets", "prop", "6", "", "yes")

# Ep05 rewrite props
a("E5-TORTOISE", "Ep05Tortoise", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05Tortoise", "কচ্ছপ", "Tortoise + hang mode wrapper", "animal", "5g", "ink style", "yes")
a("E5-POLE", "Ep05BambooPole", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05BambooPole", "বাঁশের লাঠি", "Bamboo pole", "prop", "5g", "", "yes")
a("E5-CUC", "Ep05Cucumber", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05Cucumber", "শশা", "Young cucumber", "prop", "5g", "bite levels", "yes")
a("E5-VINE", "Ep05CucumberVine", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05CucumberVine", "শশার লতা", "Cucumber vine prop wrap", "nature", "5g", "", "yes")
a("E5-COW", "Ep05Cow", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05Cow", "গাভী", "Cow ink wrapper", "animal", "5g", "", "yes")
a("E5-LEDGER", "Ep05Ledger", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05Ledger", "খাতা", "Cloth-bound ledger", "prop", "5g", "", "yes")
a("E5-LEDSTACK", "Ep05LedgerStack", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05LedgerStack", "খাতার স্তূপ", "Ledger stack", "prop", "5g", "", "yes")
a("E5-INKPOT", "Ep05Inkpot", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05Inkpot", "কালিদানি", "Brass inkpot", "prop", "5g", "", "yes")
a("E5-PEN", "Ep05ReedPen", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05ReedPen", "কলম", "Reed pen", "prop", "5g", "", "yes")
a("E5-FAN", "Ep05PalmFan", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05PalmFan", "তালপাখা", "Palm fan", "prop", "5g", "", "yes")
a("E5-MAT", "Ep05Mat", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05Mat", "মাদুর", "Woven madur SVG", "prop", "5g", "", "yes")
a("E5-MATCUT", "Ep05MatCutout", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05MatCutout", "মাদুর প্লেট", "Madur image plate cutout", "plate", "5g", "uses Ep4 plate", "plate")
a("E5-DESK", "Ep05ClerkDesk", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05ClerkDesk", "কেরানির ডেস্ক", "Clerk desk plate", "plate", "5g", "painted plate", "plate")
a("E5-LEAF", "Ep05MangoLeaf", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "Ep05MangoLeaf", "আমের পাতা", "Twirlable mango leaf", "nature", "5g,6g", "", "yes")
a("E5-BASKET", "GhibliTippedBasket", f"{ROOT}/ghibli_pipeline/episode05_rewrite/Ep05RewriteProps.tsx", "GhibliTippedBasket", "ঝুড়ি", "Re-export tipped basket", "prop", "5g", "from GhibliKachariSet", "yes")

# GhibliLifeKit
a("GL-FLOCK", "GhibliBirdFlock", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliBirdFlock", "পাখির ঝাঁক", "Bird flock", "life", "5g,6g,7g", "", "yes")
a("GL-MIST", "GhibliMorningMist", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliMorningMist", "সকালের কুয়াশা", "Morning mist", "fx", "5g", "", "yes")
a("GL-SUN", "GhibliSunrise", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliSunrise", "সূর্যোদয়", "Sunrise disc", "sky_water", "5g", "", "yes")
a("GL-RAYS", "GhibliSunRays", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliSunRays", "সূর্যরশ্মি", "Sun rays", "fx", "5g", "", "yes")
a("GL-SHADOWS", "GhibliMovingShadows", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliMovingShadows", "ছায়ার চলা", "Moving figure shadows", "fx", "", "", "yes")
a("GL-DAPPLE", "GhibliDappledLight", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliDappledLight", "ছায়াপাত", "Dappled light", "fx", "5g,6g,7g", "", "yes")
a("GL-CLOUD", "GhibliCloudShadows", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliCloudShadows", "মেঘের ছায়া", "Cloud shadows", "fx", "5g,6g", "", "yes")
a("GL-WATER", "GhibliWaterLight", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliWaterLight", "জলের আলো", "Water caustics light", "fx", "", "", "yes")
a("GL-MOON", "GhibliMoonbeam", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliMoonbeam", "চাঁদের আলো", "Moonbeam", "fx", "", "", "yes")
a("GL-GROUND", "GhibliGroundCover", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliGroundCover", "মাটির আবরণ", "Ground weeds/cover", "nature", "5g", "", "yes")
a("GL-REEDS", "GhibliReeds", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliReeds", "নলখাগড়া", "Reeds", "nature", "", "", "yes")
a("GL-LILY", "GhibliLilyPads", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliLilyPads", "পদ্মপাতা", "Lily pads", "nature", "", "", "yes")
a("GL-DUST", "GhibliDustPuff", f"{ROOT}/ghibli_pipeline/core/GhibliLifeKit.tsx", "GhibliDustPuff", "ধুলো", "Dust puff", "fx", "5g,6g", "", "yes")

# Ep04 SVG pieces
a("E4-BEAM", "GhibliVolumetricBeam", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliVolumetricBeam", "", "Volumetric light beam", "fx", "4g", "SVG", "yes")
a("E4-SMOKE", "GhibliSmokeCurls", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliSmokeCurls", "ধোঁয়া", "Smoke curls", "fx", "4g", "SVG", "yes")
a("E4-SPARROW", "GhibliSparrow", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliSparrow", "চড়ুই", "Simple sparrow", "animal", "4g", "SVG", "yes")
a("E4-PETALS", "GhibliMandarPetals", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliMandarPetals", "মন্দার পাপড়ি", "Falling mandar petals", "nature", "4g", "SVG", "yes")
a("E4-DRAGON", "GhibliDragonfly", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliDragonfly", "ফড়িং", "Dragonfly", "animal", "4g", "SVG", "yes")
a("E4-GHAT", "GhibliPondGhat", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliPondGhat", "ঘাট", "Brick bathing ghat SVG", "architecture", "4g", "+lota+gamchha dressing", "yes")
a("E4-PILLARS", "GhibliCourtyardPillars", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliCourtyardPillars", "স্তম্ভ", "Pillar cutouts over plate", "plate", "4g", "PNG cutouts", "plate")
a("E4-COURT", "GhibliCourtyardBackdrop", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliCourtyardBackdrop", "উঠোন", "Courtyard mostly image plates", "plate", "4g", "sky/back/floor/tulsi plates + SVG diya flames", "plate")
a("E4-POND-BACK", "GhibliPondBackdrop", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliPondBackdrop", "পুকুর", "Pond backdrop plates+SVG water", "place_set", "4g", "hybrid plate+SVG water", "partial")
a("E4-SHRINE", "GhibliShrineBackdrop", f"{ROOT}/ghibli_pipeline/episode04/Ep04GhibliShared.tsx", "GhibliShrineBackdrop", "ঠাকুরঘর", "Shrine interior plates", "plate", "4g", "", "plate")

# Ep04 pond life SVG
a("E4-WATER", "PondWaterSurface", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondWaterSurface", "জল", "Animated pond water", "sky_water", "4g,5g", "SVG", "yes")
a("E4-REFL", "PondReflection", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondReflection", "প্রতিচ্ছবি", "Water reflection", "fx", "4g", "", "yes")
a("E4-LILIES", "PondLilies", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondLilies", "পদ্ম/শাপলা", "Lily/lotus cluster", "nature", "4g", "pad|lily|lotus|bud|leafUp", "yes")
a("E4-FISH", "PondFishRings", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondFishRings", "মাছের ঢেউ", "Fish ripple rings", "life", "4g", "", "yes")
a("E4-DUCKS", "PondDucks", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondDucks", "হাঁস", "Pond ducks", "animal", "4g", "", "yes")
a("E4-PDRAG", "PondDragonflies", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondDragonflies", "ফড়িং", "Pond dragonflies", "animal", "4g", "", "yes")
a("E4-STRIDER", "PondWaterStriders", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondWaterStriders", "জলপোকা", "Water striders", "animal", "4g", "", "yes")
a("E4-KING", "PondKingfisher", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondKingfisher", "মাছরাঙা", "Kingfisher", "animal", "4g,5g", "", "yes")
a("E4-EDGE", "PondEdgePlants", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondEdgePlants", "তীরের গাছ", "Pond edge plant clumps", "nature", "4g", "", "yes")
a("E4-COVER", "PondBankGroundCover", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondBankGroundCover", "তীরের ঘাস", "Bank ground cover", "nature", "4g,5g,6g,7g", "widely reused", "yes")
a("E4-BUTTER", "PondButterflies", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondButterflies", "প্রজাপতি", "Butterflies", "animal", "4g,5g,6g,7g", "", "yes")
a("E4-FPETAL", "PondFloatingPetals", f"{ROOT}/ghibli_pipeline/episode04/Ep04PondLife.tsx", "PondFloatingPetals", "ভাসমান পাপড়ি", "Floating petals", "nature", "4g", "", "yes")
a("E4-BALAK", "Ep04BalakDivine", f"{ROOT}/ghibli_pipeline/episode04/Ep04BalakDivine.tsx", "Ep04BalakDivine", "", "Balak divine glow wrapper", "divine", "4g", "", "yes")
a("E4-GGLOW", "Ep04BalakGroundGlow", f"{ROOT}/ghibli_pipeline/episode04/Ep04BalakDivine.tsx", "Ep04BalakGroundGlow", "", "Balak ground glow", "divine", "4g", "", "yes")

# Ep04 scene05 SVG props
a("E4-ARCH", "ShrineArchFrame", f"{ROOT}/ghibli_pipeline/episode04/scenes/Scene05DhoopAndCoconutGhibli.tsx", "ShrineArchFrame", "খিলান", "Shrine arch (hybrid)", "architecture", "4g", "", "partial")
a("E4-VERANDA", "VerandaExterior", f"{ROOT}/ghibli_pipeline/episode04/scenes/Scene05DhoopAndCoconutGhibli.tsx", "VerandaExterior", "বারান্দা", "Veranda exterior SVG pieces", "architecture", "4g", "", "partial")
a("E4-BELLPROP", "BellProp", f"{ROOT}/ghibli_pipeline/episode04/scenes/Scene05DhoopAndCoconutGhibli.tsx", "BellProp", "ঘণ্টা", "Priest bell hand prop", "prop", "4g", "PropRenderer", "yes")
a("E4-FLOWER", "OfferedFlower", f"{ROOT}/ghibli_pipeline/episode04/scenes/Scene05DhoopAndCoconutGhibli.tsx", "OfferedFlower", "ফুল", "Offered flower", "prop", "4g", "", "yes")

# Ep04 image plates
plates = [
    ("PL-SKY-AM", "sky_ep04_morning_courtyard.png", "সকালের আকাশ", "Morning courtyard sky plate"),
    ("PL-SKY-PM", "sky_ep04_afternoon_gold.png", "বিকেলের আকাশ", "Afternoon gold sky plate"),
    ("PL-FAR", "far_trees_ep04_sketch.png", "দূরের গাছ", "Far trees sketch plate"),
    ("PL-CBACK", "courtyard_back_ep04_morning.png", "উঠোন পিছন", "Courtyard back morning plate"),
    ("PL-CPIL", "courtyard_pillars_ep04.png", "স্তম্ভ", "Courtyard pillars cutout plate"),
    ("PL-CFLOOR", "courtyard_floor_ep04_sketch.png", "উঠোন মেঝে", "Courtyard floor plate"),
    ("PL-TULSI", "tulsi_mancha_ep04_sketch.png", "তুলসী মঞ্চ", "Tulsi mancha plate"),
    ("PL-MADUR", "madur_mat_veranda_sketch.png", "মাদুর", "Madur mat plate"),
    ("PL-SKY-POND", "sky_ep04_pond_day.png", "পুকুর আকাশ", "Pond day sky plate"),
    ("PL-FBANK", "pond_far_bank_baidik_sketch.png", "দূর তীর", "Pond far bank plate"),
    ("PL-WATER", "pond_water_emerald_sketch.png", "জল", "Static emerald water plate fallback"),
    ("PL-BANANA", "banana_clump_pond_sketch.png", "কলার ঝোপ", "Banana clump pond plate"),
    ("PL-MANDAR", "tree_mandar_bloom_sketch.png", "মন্দার", "Mandar bloom tree plate"),
    ("PL-GHAT", "brick_ghat_steps_sketch.png", "ইটের ঘাট", "Brick ghat steps plate (anchor)"),
    ("PL-SKY-DUSK", "sky_ep04_purnima_dusk.png", "পূর্ণিমা সন্ধ্যা", "Purnima dusk sky plate"),
    ("PL-THAKUR", "thakur_ghar_interior_sketch.png", "ঠাকুরঘর", "Thakur ghar interior plate"),
    ("PL-DEITY", "deity_khat_shrine_sketch.png", "দেবতার খাট", "Deity khat shrine plate"),
    ("PL-ARCH", "shrine_arch_frame_sketch.png", "খিলান", "Shrine arch frame plate"),
    ("PL-ANTS", "ants_cutaway_vignette_sketch.png", "পিঁপড়া", "Ants cutaway vignette plate"),
    ("PL-GRAIN", "watercolor_paper_grain.png", "", "Watercolor paper grain overlay"),
    ("PL-GLIMPSE", "glimpse_ep05_cow_grove_sketch.png", "", "Ep5 cow grove glimpse plate"),
    ("PL-OUTRO", "card_outro_padma_sketch.png", "পদ্মা", "Outro Padma card plate"),
]
for pid, fn, bn, en in plates:
    a(pid, fn, f"{ROOT}/ghibli_pipeline/episode04/ (public/images/ghibli_ep04/{fn})", fn, bn, en, "plate", "4g", "IMAGE plate not SVG", "plate")

# Ep07 S01_Set
a("E7-TIN", "TinRoof", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "TinRoof", "টিনের চাল", "Painted tin roof SVG", "architecture", "7g", "", "yes")
a("E7-WALL", "PaintedBackWall", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "PaintedBackWall", "রং করা দেয়াল", "Painted bamboo-mat wall", "architecture", "7g", "", "yes")
a("E7-CHATAI", "Chatai", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "Chatai", "চাটাই", "Palm mat (Ep7)", "prop", "7g", "", "yes")
a("E7-GACHHA", "Gachha", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "Gachha", "গাছা", "Stump seat (Ep7)", "prop", "7g", "", "yes")
a("E7-MACHA", "Macha", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "Macha", "মাচা", "Bamboo platform (Ep7)", "architecture", "7g", "", "yes")
a("E7-CANE", "Cane", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "Cane", "বেত", "Cane (can break)", "prop", "7g", "", "yes")
a("E7-CHARA", "Chara", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "Chara", "চারা", "Seedling pot", "prop", "7g", "", "yes")
a("E7-CLOTH", "ClothBundle", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "ClothBundle", "কাপড়ের গোছা", "Cloth bundle", "prop", "7g", "", "yes")
a("E7-NEEM", "NeemSprig", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "NeemSprig", "নিম পাতা", "Neem sprig", "nature", "7g", "", "yes")
a("E7-RICE", "RiceBasket", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "RiceBasket", "চালের ঝুড়ি", "Rice basket", "prop", "7g", "", "yes")
a("E7-LOAD", "ShoulderLoad", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "ShoulderLoad", "কাঁধের বোঝা", "Shoulder load", "prop", "7g", "", "yes")
a("E7-VERGE", "Verge", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "Verge", "রাস্তার ধার", "Roadside verge weeds", "nature", "7g", "", "yes")
a("E7-BANANA", "Banana", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "Banana", "কলা", "Banana via plate image", "plate", "7g", "wraps banana_clump_sketch.png", "plate")
a("E7-BAMBOO", "BambooClump", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Set.tsx", "BambooClump", "বাঁশঝাড়", "Bamboo clump via plate", "plate", "7g", "wraps bamboo_clump.png", "plate")

# Ep07 S02 props
a("E7-CHULHA", "Chulha", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S02_Props.tsx", "Chulha", "চুলো", "Kitchen hearth", "prop", "7g", "", "yes")
a("E7-HANDI", "Handi", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S02_Props.tsx", "Handi", "হাঁড়ি", "Cooking handi with steam", "prop", "7g", "", "yes")
a("E7-LADLE", "Ladle", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S02_Props.tsx", "Ladle", "হাতা", "Ladle", "prop", "7g", "", "yes")
a("E7-POTS", "BrassPots", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S02_Props.tsx", "BrassPots", "কাঁসার হাঁড়ি", "Brass pots stack", "prop", "7g", "", "yes")
a("E7-FIREWOOD", "Firewood", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S02_Props.tsx", "Firewood", "জ্বালানি কাঠ", "Firewood pile", "prop", "7g", "", "yes")

# Ep07 S03 props
a("E7-SLATE", "S03SlateArt", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03SlateArt", "স্লেট", "Slate art", "prop", "7g", "", "yes")
a("E7-LETTER", "S03Letter", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03Letter", "চিঠি", "Letter", "prop", "7g", "", "yes")
a("E7-GAR", "S03Garland", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03Garland", "মালা", "Garland/flags", "prop", "7g", "", "yes")
a("E7-LEAF", "S03LeafStrip", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03LeafStrip", "পাতার মালা", "Mango-leaf strip", "nature", "7g", "", "yes")
a("E7-HCANE", "S03HungCane", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03HungCane", "ঝোলানো বেত", "Hung cane", "prop", "7g", "", "yes")
a("E7-DIYA", "S03Diya", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03Diya", "দিয়া", "Diya", "prop", "7g", "", "yes")
a("E7-MACHA3", "S03Macha", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03Macha", "মাচা", "Macha shelf", "architecture", "7g", "", "yes")
a("E7-POST", "S03PostSeat", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03PostSeat", "", "Post seat", "prop", "7g", "", "yes")
a("E7-REG", "S03Register", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03Register", "রেজিস্টার", "School register", "prop", "7g", "", "yes")
a("E7-MEAL", "S03MealTray", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "S03MealTray", "খাবারের থালা", "Meal tray", "prop", "7g", "", "yes")
a("E7-UMBRELLA", "makeUmbrellaInHand", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S03_Props.tsx", "makeUmbrellaInHand", "ছাতা", "Umbrella hand prop", "prop", "7g", "PropRenderer factory", "yes")

# Ep07 S01 vig
a("E7-VIGLANE", "VigLane", f"{ROOT}/ghibli_pipeline/episode07_rewrite/scenes/S01_Vig.tsx", "VigLane", "", "Lane vignette hybrid", "place_set", "7g", "houses are image plates", "partial")

out = Path(r"C:\Dipankar\Balak_Thakur_Production\_asset_census\have_svg.tsv")
with out.open("w", encoding="utf-8", newline="\n") as f:
    f.write("id\tcomponent\tfile\texport_name\tbn_name\ten_name\tcategory\tused_in_episodes\tnotes\treusable\n")
    for r in rows:
        f.write("\t".join(r) + "\n")

svgish = [r for r in rows if r[9] in ("yes", "partial")]
plates_n = sum(1 for r in rows if r[9] == "plate")
nature = [r for r in rows if r[6] == "nature" and r[9] in ("yes", "partial")]
place = [r for r in rows if r[6] == "place_set"]
print("total_rows", len(rows))
print("svg_or_partial", len(svgish))
print("plates", plates_n)
print("place_set", len(place))
print("nature_svg", len(nature))
for r in place:
    print("PLACE:", r[0], r[3], r[5])
print("---NATURE---")
for r in nature:
    print(r[0], r[3], r[5])
