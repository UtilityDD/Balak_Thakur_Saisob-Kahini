# -*- coding: utf-8 -*-
"""One-off writer for book_ch22_28.tsv. Not production code."""
import csv
from pathlib import Path

COLS = [
    "id", "bn_name", "en_name", "category", "subcategory",
    "book_row", "book_chapter", "episodes", "quote_bn",
    "detail_from_book", "later_canon_note", "layer_recommendation",
]

# (id, bn, en, cat, sub, row, ch, eps, quote, detail, canon, layer)
R = []


def a(i, bn, en, cat, sub, row, ch, eps, q, d, n, layer):
    R.append((i, bn, en, cat, sub, row, ch, eps, q, d, n, layer))


# ── PLACES ────────────────────────────────────────────────────────────────
a("CH22-001", "টিন-চৌচালা কুঁড়ে (বালকের সভাঘর)", "tin-roof chouchala teaching hut", "PLACE", "hut",
  "27;28", "বাইশ;তেইশ", "14;15",
  "ছোট্ট একখানা চৌচালা ঘর। নিতান্তই গরীবানাভাবে তৈরী।",
  "Self-built poor chouchala: bamboo posts, kanchi fence, tin roof made by their own hands; no mistri or gharami. Plinth cut from a nearby doba. Interior jal-gobar nikaano until it shines; lepa pira seats. Three sides a jungle of mixed trees; madhabilata covers fence and roof. Front: a 4–5-hat-wide lane; opposite: Rupbabu's kachari. Age-10 Balak teaches oppressed people here in dhup-dhum. Night lamp burns at 2:30–3:00; door only vejaano (ajar), not barred. Haji peers through the two-leaf gap.",
  "NEW set. Distinct from (a) the humble thatch Ujanchar family house and (b) the lime-washed kachari office (director 2026-11-28). Do NOT put this hut in Ep5 (~age 6); it exists by age 10 after ~1.5 years of sadhu traffic. Keep it canonically poor — do not upgrade plaster. SHARED lane geography with Ep5 kachari, but the hut is later.",
  "SVG_SET")
a("CH22-002", "রূপবাবুর কাছারি বাড়ি", "Rupbabu's kachari compound", "PLACE", "kachari",
  "27;28", "বাইশ;তেইশ", "14;15",
  "রাস্তার অপর পারে বিখ্যাত জমিদার রূপবাবুর কাছারি বাড়ি।",
  "Across the 4–5-hat lane from Balak's tin hut. Packed with nayeb, muhuri, seresta, sarkar, servants, darwan, nafar-tashildar, gomosta, paik-barkandaz; constant raiyat crowd. Sounds: coin-counting, angry nayeb, crying landless peasants. Rajashik, arrogant, oppressive — visual opposite of the tiny hut.",
  "Reuse Ep5 Krishnanagar kachari: kept lime-washed estate office, NOT a poor tin shed. This chapter adds staff types (paik-barkandaz, darwan, gomosta) and a crying-raiyat crowd in the compound. Fireball of Ep15 originates 'কাছারিবাড়ীর দিক্ থেকে' toward the river.",
  "SHARED")
a("CH22-003", "কাছারির সামনের রাস্তা", "kachari-front lane", "PLACE", "lane",
  "27;28", "বাইশ;তেইশ", "14;15",
  "ঘরের সামনে ছোট চার পাঁচ হাত চওড়া রাস্তা পাশের দিকে গেছে।",
  "Narrow 4–5-hat (6–8 ft) lane between tin hut and kachari. Haji paces here at 2:30–3:00 AM and sees the corner chouchala lit.",
  "Same Ujanchar kachari lane as Ep5 Scene 03. Width now specified: only 4–5 hat — keep it a tight village path, not a road.",
  "SHARED")
a("CH22-004", "কাছারি-সংলগ্ন নদী ও নদীতীর", "kachari river and bank", "PLACE", "riverbank",
  "27;28", "বাইশ;তেইশ", "14;15",
  "একদিন খুব ভোরে আমি নদীর ধারে গিয়েছিলেম প্রাতঃকৃত্য করতে।",
  "Unnamed river beside the kachari. Dawn: Barada at the bank for pratahkritya; Balak walks on the water with splash (ছপ্ ছপ্). Pre-dawn: Haji sees a fireball come from the kachari toward the river, rise into the sky, then descend; Balak stands on the water. Night fishing boats moored here; Balak visits each, has live fish released, then walks up to his hut. Haji bathes standing immersed.",
  "Same Ujanchar river as Ep5 river-life, NOT the Padma (Padma is Medinimandal, ch দুই) and NOT the Dhaleshwari (finale, ch আটাশ). Teacher preface already claimed river-walking; this is the on-screen beat. Add night fishing-boat moorings to the Ep5 river set for Ep15.",
  "SHARED")
a("CH22-005", "ডোবা (ভিটির মাটি)", "doba ditch-pond by the hut", "PLACE", "pond",
  "27", "বাইশ", "14",
  "নিজেরাই পার্শ্ববর্তী ডোবা থেকে মাটি কেটে ঘরের ভিটি তৈরী করেছে।",
  "Adjacent doba; clay cut from it to raise the hut plinth.",
  "New micro-set beside the tin hut; not the Vedic-house pond of Ep1/4.",
  "SVG_SET")
a("CH22-006", "মাতুলালয় / মেদিনীমণ্ডল বৈদিক বাড়ী", "maternal home (Medinimandal Baidik Bari)", "PLACE", "ancestral_house",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "মাতুলালয়ে শারদীয়া দুর্গাপূজা",
  "Sharadiya Durga Puja at Balak's maternal-uncle home. Huge extended family arrives from Baksa, Dinajpur, Calcutta, Savar, Dhaka, Comilla, Chittagong, Krishnanagar. Bikrampur autumn = monsoon by another name: water on all sides, boats the only transport. Overcrowded: night sleeping spills into the baithakkhana. Dawn dhak before crow/cuckoo. This is Charushila's natal Vedic house (Herambanath is Ambikanath's middle son / Charu's brother), not the Ujanchar thatch house.",
  "REUSE Ep1/3/4 Vedic house (BaidikBariDay, inner courtyard) as the matulalay. Do not draw a new palatial set. ADD for Ep16: Durga pratima + mandap redress (Ep1 mandap was Kali), goyal ghar, puja-crowd, autumn flood around the high plinths (ch এক already: houses 7–8 hat above road, monsoon islands). Herambanath 'comes from Dhaka' — he is a guest; the house is the Bikrampur ancestral home.",
  "SHARED")
a("CH22-007", "বৈঠকখানা (ঢালা বিছানা)", "baithakkhana overflow dormitory", "PLACE", "sitting_hall",
  "29", "চব্বিশ", "16",
  "বাইরের বৈঠকখানা ঘরে ঢালা বিছানা করে মান্দ্রা হাটের কাঁঠালের নৌকোর মত রাত্রি যাপন",
  "Outer sitting-hall: bedding spread wall-to-wall, sleepers packed like the jackfruit-boats of Mandra haat. Still festive.",
  "Ep1 already has baithakkhana opposite the mandap with farash for ~50 men (paan, tobacco, ras-katha). Ep16 reuses it as a packed night dorm. The jackfruit-boat simile points at Ep9 haat boats — visual rhyme, not a new boat type inside the room.",
  "SHARED")
a("CH22-008", "পূজামণ্ডপ", "Durga puja mandap", "PLACE", "mandap",
  "29", "চব্বিশ", "16",
  "পূজামণ্ডপে যথাস্থানে রেখে দিল",
  "Puja mandap inside the maternal house where the copper gomutra-pot is placed; darpana-snan and the rest of Durga rites happen here. Pratima is implied by visarjan, darpana-snan, anjali.",
  "Ep1 mandap is immediately left on entering the Vedic house (Kali on Dipanvita). Redress the SAME mandap for Sharadiya Durga: pratima, dhak, flowers — do not invent a street pandal. Book never says 'pandal' (প্যান্ডেল); it says পূজামণ্ডপ.",
  "SHARED")
a("CH22-009", "গোয়ালঘর", "cowshed (goyal ghar)", "PLACE", "cowshed",
  "29", "চব্বিশ", "16",
  "গোয়ালঘরে তাম্রঘট হস্তে গরুর পেছনে দাঁড়িয়ে",
  "Cowshed of the maternal home. Saptami 5–6 AM: Balak stands behind the cow with a copper pot. Mosquitoes; gomay-gomutra chemical stink. Same duty Ashtami/Nabami.",
  "NEW room on the Vedic-house plan. Ep1 courtyard has a mali spreading gobar but no dedicated cowshed on screen yet. Add it for Ep16; keep it a working village goyal, not a dairy.",
  "SVG_SET")
a("CH22-010", "ফণীর কোণের ঘর", "Phani's corner room", "PLACE", "room",
  "29", "চব্বিশ", "16",
  "ফণীভূষণ তার নিজের কোণের ঘরে তামাক, হারমোনিয়াম, তবলা নিয়েই বিশেষ ব্যস্ত থাকতেন",
  "A corner room of the maternal house: tobacco, harmonium, tabla; Phani also appears at the cooking.",
  "New interior pocket of the Vedic house.",
  "SVG_SET")
a("CH22-011", "মাতুলালয়ের বাজার", "bazaar near maternal home", "PLACE", "market",
  "29", "চব্বিশ", "16",
  "হাত-মুখ ধুয়ে বাজারে যেতেন দলবল নিয়ে। সেখানে 'কৰ্ত্তা কৰ্ত্তা' শুনে বাজার করে",
  "Sudhanshu, after rising at 8 even on puja day, circles the house with a brass vessel, washes, then goes to the bazaar with a retinue and is hailed 'karta karta'.",
  "Medinimandal already has a bazaar on the road from the Padma station (ch দুই). Reuse that village bazaar, not Gayali Mandra haat.",
  "SHARED")
a("CH22-012", "গয়ালী মান্দ্রার হাটখোলা (শূন্য, বিজয়া রাত)", "Gayali Mandra haatkhola empty at Bijoya night", "PLACE", "haat_ground",
  "30", "পঁচিশ", "17",
  "এটাই বিখ্যাত গয়ালী মান্দ্রার হাটখোলা। এই যে বড় চটানটা দেখছ",
  "On the khal to Holde, just after pratima visarjan. Moonlit, peopleless. Masi-ma points out the big chatan where thousands gather on Tuesdays. Boat then hits and starts sinking. Open paddy on all sides; no human help nearby.",
  "REUSE Ep9 Gayali Mandra haat as a NIGHT EMPTY version: no stalls, no Tuesday crowd, big chatan visible, boats gone. Ch ষোল already: six days a week the haatkhola looks like a plague-struck abandoned village — Bijoya night is that empty state plus moonlight.",
  "SHARED")
a("CH22-013", "ভরা খাল (হলদের পথ)", "full monsoon khal toward Holde", "PLACE", "canal",
  "30", "পঁচিশ", "17",
  "ভরা খালের উপর দিয়ে ভেসে চলছে নৌকা।",
  "Full post-puja khal; small waves slap the boat bottom. Destination Holde for Dashahara. Paddy fields both banks.",
  "Same canal network as Ep9 (boat drifted 'হলদের দিকে'). Holde is a real named landing for Dashahara, not a metaphor.",
  "SHARED")
a("CH22-014", "হলদে (দশহরা)", "Holde Dashahara landing", "PLACE", "ghat_town",
  "30", "পঁচিশ", "17",
  "চল সবাই মিলে হলদে গিয়ে দশহরা দেখে আসি।",
  "Intended destination of the Bijoya boat outing: Dashahara (immersed-pratima gatherings) at Holde. They never arrive; the boat sinks at Mandra haatkhola.",
  "Named in Ep9 boat-drift too. May appear only as a spoken destination / far glimpse, not a built set, unless a wordless establishing shot is wanted.",
  "SVG_SET")
a("CH22-015", "পাকা ধানের ক্ষেত", "ripe paddy fields", "PLACE", "paddy",
  "30", "পঁচিশ", "17",
  "চারদিকে পাকা ধানের ক্ষেতে জ্যোৎস্না পড়েছে।",
  "Moonlit ripe paddy on all sides of the khal; plants wave in the mild breeze. After the hit: open paddy, empty haat, no people.",
  "Sharad crop, still standing (not harvested). Ground is water-and-paddy, not dry dirt.",
  "SVG_SET")
a("CH22-016", "ছাড়া বাড়ী (গাউছা-মাউছা খেলা)", "empty house used for play", "PLACE", "empty_house",
  "31", "ছাব্বিশ", "18",
  "সবাই মিলে ঠিক করল ছাড়া বাড়ীতে “গাউছা মাউছা” খেলবে।",
  "During puja holiday the country is still flooded; cousins choose an empty/abandoned house as the only dry-enough play spot. Gaochha-maochha (crocodile-tag / leap game) in its yard; thorn thicket on one landing side; trees to climb when the bull charges.",
  "Likely still Bikrampur/maternal-home neighbourhood during Lakshmi-puja eve (day before Lakshmi puja, land still flooded). Not the Ujanchar family house and not the tin chouchala. New small set: vacant homestead + yard + trees + kantabon.",
  "SVG_SET")
a("CH22-017", "কাঁটাবন", "thorn thicket", "PLACE", "thicket",
  "31", "ছাব্বিশ", "18",
  "বালক যেদিকে পড়ছে সেখানে কাঁটাবন।",
  "Thorn jungle at the landing side of the leap. Balak should fall in; instead he swings past it. Others who copy the somersault are torn (iodine and cotton).",
  "Part of the chhara-bari play set.",
  "SVG_NATURE")
a("CH22-018", "মাছ-ধরার জায়গা", "cousins' rod-fishing spot", "PLACE", "fishing_bank",
  "32", "সাতাশ", "18",
  "ছেলে বয়সে বড়শী দিয়ে মাছ ধরা হত।",
  "Bank where the cousins fish with borsi/chip. Balak never takes the rod; if he wanders up he names which fish will bite (koi, punti, tangra) and it does.",
  "Could be maternal-home pond/khal or Ujanchar; book does not name the water-body. Do not default to Padma.",
  "SVG_SET")
a("CH22-019", "ষ্টীমার ষ্টেশন (ঢাকা যাত্রা)", "steamer station for Dhaka", "PLACE", "station",
  "32", "সাতাশ", "18",
  "বলতো ষ্টীমার পাব কিনা? … ষ্টেশনের দিকে রওনা হলুম এবং যথারীতি ষ্টীমার ফেল করে বাড়ী ফিরে এলুম।",
  "Cousins test Balak, go to the station, miss the steamer, walk home. He had said they would not get it.",
  "Medinimandal already has a Padma-side steamer station: mixed and cargo steamers, no mail steamer (ch দুই). If this scene is still at the maternal home after puja, REUSE that Ep1 station. If they are back in Ujanchar, it is a different ghat-station — book does not specify. Do not invent a railway station; the vehicle is a ষ্টীমার.",
  "SHARED")
a("CH22-020", "ধলেশ্বরী-তীরের গ্রাম", "picture-village on the Dhaleshwari", "PLACE", "village",
  "33", "আটাশ", "19",
  "সুন্দর ছবির মত গ্রামটি। সম্মুখে কল্লোলিনী ধলেশ্বরী।",
  "Finale village: beautiful as a picture. Front: murmuring Dhaleshwari. Irregular bank → footpath → kashban and jungle trees → open ground → village. Has a club, library, theatre club, two youth factions, evening 'class' of Balak. Gossip under trees at the river about women's looks. Famous village with mixed good/bad rumours, some learning.",
  "BRAND-NEW set. Not Ujanchar, not Medinimandal, not the kachari lane. River is ধলেশ্বরী, never Padma. Ep19 script already names it. Do not recycle the Ujanchar house as this village.",
  "SVG_SET")
a("CH22-021", "ধলেশ্বরী নদী ও ঘাট", "Dhaleshwari river and ghat", "PLACE", "ghat",
  "33", "আটাশ", "19",
  "নদীর ঘাটে একখানা গয়না নৌকা এসে ভিড়ল।",
  "Ghat of the finale village. Pre-dawn after exercise Balak walks here. A goyena boat moors; ochre babaji and shikha-dhvaja pandit land and hurry inland. Later: water from this river is splashed on their fainted faces; they are put on a boat and sent away. Youths threaten to tear a langot and throw it in the Dhaleshwari.",
  "New ghat, Dhaleshwari water. Not the kachari river, not the Padma ghat of Ep1, not the Mandra haat khal.",
  "SVG_SET")
a("CH22-022", "ধলেশ্বরী-পাড়ের পায়ে-হাঁটা রাস্তা", "footpath along Dhaleshwari bank", "PLACE", "path",
  "33", "আটাশ", "19",
  "ধলেশ্বরীর অসরল তটরেখার সীমান্তে পায়ে হাঁটা রাস্তা চলে গেছে।",
  "Footpath following the irregular shoreline; then kashban/jungle, then open ground, then the village.",
  "Approach shot for Ep19 establishing.",
  "SVG_SET")
a("CH22-023", "বালকের সান্ধ্য ক্লাশের ঘর", "Balak's evening-class room", "PLACE", "room",
  "33", "আটাশ", "19",
  "ঘরে ঠাকুর একা। সামনে টেবিলের উপর কাগজ কলম পড়ে আছে",
  "Room where the evening class and later intimate tattva talk happen. After others leave: Balak alone, table with paper and pen, strong wind, dhup smoke filling the room, door vejaano, window through which a snake is thrown from an earthen handi. Smoke so thick one cannot see well.",
  "Not the Ujanchar tin chouchala (that one has deer-skin asana, three dhupati, no table). This finale room has a টেবিল — slightly more furnished, still not a study. New interior.",
  "SVG_SET")
a("CH22-024", "যুবকসঙ্ঘ / ক্লাব", "Yuvak Sangh clubhouse", "PLACE", "club",
  "33", "আটাশ", "19",
  "গাঁয়ের যুবসঙ্ঘের জরুরী বৈঠক বসেছে।",
  "Village club of the conservative idealist youth. Emergency meeting; they later attend the evening class and pledge life-support. They chase the conspirators with lathis at last night.",
  "Part of the Dhaleshwari village. Can share a club-building with the rival society as two rooms/factions rather than two architectures unless the book split is wanted (they meet separately).",
  "SVG_SET")
a("CH22-025", "ইয়োথ টু-মরো সোসাইটির আড্ডা", "Youth To-Morrow Society den", "PLACE", "club",
  "33", "আটাশ", "19",
  "‘ইয়োথ টু-মরো সোসাইটি’রও মিটিং বসেছে।",
  "Liberal/modernist youth faction. President: Calcutta-returned, back-brushed hair, churi-sleeve silk panjabi, green lopeta, cigarette or Tagore recitation. They decide no member may go to Balak. After class they sneer that he is only 11–12.",
  "Tone: urban-affecting village dandy den, not a second temple. Distinct costume/props more than a second architecture.",
  "SVG_SET")
a("CH22-026", "লাইব্রেরী", "village library", "PLACE", "library",
  "33", "আটাশ", "19",
  "ডনখানা ক্লাব, লাইব্রেরী সবই আছে",
  "Village has a library (and a club, and a theatre club). Establishing detail of a 'famous' slightly modern village.",
  "Background dressing; may not need a full interior scene.",
  "SVG_SET")
a("CH22-027", "থিয়েটারের ক্লাব", "theatre club", "PLACE", "theatre",
  "33", "আটাশ", "19",
  "থিয়েটারের ক্লাব আছে, কুৎসিত সঙ্গীত এবং সাহিত্য চর্চ্চার সঙ্ঘও আছে।",
  "Theatre club plus a circle for 'ugly' music and literature. Character of the village, not necessarily a plotted scene.",
  "Background.",
  "SVG_SET")
a("CH22-028", "নদীর ধারে গাছতলা", "tree-shade by the river (gossip)", "PLACE", "tree_shade",
  "33", "আটাশ", "19",
  "নদীর ধারে গাছতলায় বসে রমণীর রূপচর্চ্চাও আছে।",
  "Men sit under trees at the river talking about women's looks — moral texture of the village.",
  "Foreground nature + extras on the Dhaleshwari bank.",
  "SVG_NATURE")
a("CH22-029", "পাকা আমের গাছ", "ripe mango tree (clod-throw)", "PLACE", "orchard",
  "32", "সাতাশ", "18",
  "আমরা গাছের পাকা আম লক্ষ্য করে ঢিল ছুড়ছি।",
  "Cousins repeatedly miss a ripe mango with clods; Balak hits it first throw and it falls. He never misses any aimed mark. Jamun also named in the same 'hathat' expansion.",
  "Yard/orchard tree, not a forest.",
  "SVG_NATURE")

# ── ARCHITECTURE ──────────────────────────────────────────────────────────
a("CH22-030", "বাঁশের খুঁটি", "bamboo posts of the tin hut", "ARCHITECTURE", "posts",
  "27", "বাইশ", "14",
  "ঘরের খুঁটিগুলো সবই বাঁশের",
  "Every post of the teaching hut is bamboo.",
  "Keep visible; this is how the hut reads as poor vs the lime-washed kachari.",
  "SVG_SET")
a("CH22-031", "কঞ্চির বেড়া", "kanchi (split-bamboo) fence-walls", "ARCHITECTURE", "fence",
  "27", "বাইশ", "14",
  "কঞ্চির বেড়া, উপরে টিনের চাল",
  "Walls are kanchi fencing, not plaster or brick. Madhabilata later covers them.",
  "",
  "SVG_SET")
a("CH22-032", "টিনের চাল (নিজেদের হাতে)", "hand-laid tin roof", "ARCHITECTURE", "roof",
  "27", "বাইশ", "14",
  "উপরে টিনের চাল নিজেদের হাতেই তৈরী। মিস্ত্রী বা ঘরামীর সাহায্য নেওয়া সম্ভব হয়নি।",
  "Tin roof, amateur-laid, because they could not afford a mistri or thatch-gharami. Not a bungalow-pattern school tin roof (that is Labababu pathshala, ch তেরো).",
  "Do not reuse Labababu's painted-fence tin chouchala bungalow as this hut. Pathshala = new, tidy, paint on the beras. This hut = poor, madhavi-covered, gobar floor.",
  "SVG_SET")
a("CH22-033", "ডোবার মাটির ভিটি", "doba-clay plinth", "ARCHITECTURE", "plinth",
  "27", "বাইশ", "14",
  "পার্শ্ববর্তী ডোবা থেকে মাটি কেটে ঘরের ভিটি তৈরী করেছে।",
  "Raised mud plinth cut from the doba. Rural East Bengal, monsoon-minded.",
  "Ujanchar family house is high brick plinth + thatch (director). This hut's plinth is mud. Keep the difference.",
  "SVG_SET")
a("CH22-034", "জল-গোবর নিকানো মেঝে", "jal-gobar polished floor", "ARCHITECTURE", "floor",
  "27", "বাইশ", "14",
  "ঘরের ভেতরটা জল-গোবরে খুব ভাল করে নিকানো, পরিষ্কার-পরিচ্ছন্নতায় চক্‌চকে।",
  "Shiny cowdung-and-water washed floor — poor materials, obsessive cleanliness.",
  "IMAGE_TEXTURE wash on SVG floor, not a photo plate.",
  "IMAGE_TEXTURE")
a("CH22-035", "লেপা পিড়া", "clay-washed pira seats", "ARCHITECTURE", "seating",
  "27", "বাইশ", "14",
  "ঘরের পিড়াগুলো সুন্দরভাবে লেপা",
  "Low wooden/clay pira seats, freshly lepa'd, inside the hut.",
  "Ep3/4 already have pidi props — SHARED shape, this set's own lepa finish.",
  "SHARED")
a("CH22-036", "ভেজানো দুই-কপাট দরজা", "ajar two-leaf door", "ARCHITECTURE", "door",
  "28", "তেইশ", "15",
  "দরজা বন্ধ নয় ভেজানো রয়েছে মাত্র। সেই ভেজান দরজার দুই কপাটের ফাঁক দিয়ে",
  "Door not locked, only pulled to. Haji looks through the gap between the two leaves; sees deer-skin, dhupati, jackals, cobra; Balak sits with his back to the door.",
  "Same door type reused in the finale room (ভেজান দরজা, ch আটাশ).",
  "SVG_SET")
a("CH22-037", "কাছারির কর্মচারী-ভিড় স্থাপত্য", "kachari office bustle (veranda/compound)", "ARCHITECTURE", "compound",
  "27", "বাইশ", "14",
  "নায়েব, মুহুরী, সেরেস্তা, সরকার, চাকর, দরোয়ান, নফর-তশীলদার, গোমস্তা, পাইক-বরকন্দাজের ছড়াছড়ি",
  "Architecture reads as a working zamindari office: veranda, seresta, guards at the gate (darwan, paik-barkandaz).",
  "Enrich Ep5 kachari dressing with these staff, but keep lime-wash and 'kept office' canon.",
  "SHARED")
a("CH22-038", "বৈদিক বাড়ীর মণ্ডপ (দুর্গা)", "Vedic-house mandap dressed for Durga", "ARCHITECTURE", "mandap",
  "29", "চব্বিশ", "16",
  "বাড়ী ঢুকলেই বাম দিকে মণ্ডপ",
  "From ch দুই: mandap immediately left on entering. Ch চব্বিশ uses পূজামণ্ডপ for Durga rites and gomutra placement. Same built volume, festival redress.",
  "Ep1 showed Dakshina Kali in this mandap. Ep16 must show Durga pratima here, not a second mandap in the lane. Courtyard in Ep1 had a harikath sacrificial post for Kali — Durga puja in this house is not described as a blood sacrifice; do not keep the Kali balidan post in shot unless the director asks.",
  "SHARED")
a("CH22-039", "নৌকার ছই / গলুই / ছাপ্পর", "boat chhoi canopy, galui prow/stern, chappar", "ARCHITECTURE", "boat_body",
  "30", "পঁচিশ", "17",
  "নৌকার সামনে গলুই-এর কাছে ছইয়ের বাইরে বসে",
  "Family boat architecture: chhoi (arched canopy) with the new bride inside; front galui where Sudhanshu sits singing; rear galui where the philosopher kartas discuss Kalidasa; chappar (roof) that Balak pulls Ajit outside of to see the rescue boat.",
  "This is a large passenger boat (three mallahs, whole family), not a dingi and not a mayurpankhi. Build as a multi-zone set.",
  "SVG_SET")
a("CH22-040", "জানালা (সাপ নিক্ষেপ)", "room window (snake thrown in)", "ARCHITECTURE", "window",
  "33", "আটাশ", "19",
  "জানালা দিয়ে কারা যেন একটা মাটির হাঁড়ি থেকে ঘরের মধ্যে কি একটা ফেলে দিল।",
  "Window of the evening-class room, large enough to pass an earthen handi / a cobra. Night, smoke inside.",
  "",
  "SVG_SET")
a("CH22-041", "অসরল তটরেখা", "irregular Dhaleshwari shoreline", "ARCHITECTURE", "bank",
  "33", "আটাশ", "19",
  "ধলেশ্বরীর অসরল তটরেখার সীমান্তে",
  "Bank is not a straight engineered ghat; it meanders. Path follows it.",
  "Keep the shoreline crooked; a ruler-straight Padma-style bank would be wrong here.",
  "SVG_SET")

# ── GROUND ────────────────────────────────────────────────────────────────
a("CH22-042", "কাছারি-রাস্তার মাটি", "kachari-lane earth", "GROUND", "path",
  "27;28", "বাইশ;তেইশ", "14;15",
  "কাছারিবাড়ীর সামনের রাস্তায় পায়চারী",
  "Bare village lane earth. Haji falls on the ground in terror before the fireball (মাটিতে পড়ে).",
  "Ep5 Bengal ground is thick green grass in yards; this lane can stay a packed-earth path.",
  "IMAGE_TEXTURE")
a("CH22-043", "বিক্রমপুরের জলে-ডোবা চারদিক", "Bikrampur flood-ground", "GROUND", "flooded",
  "29;31", "চব্বিশ;ছাব্বিশ", "16;18",
  "চারিদিক জলে ডোবা, নৌকাবাহন অধিবাসীর দল বর্ষার তালেই কাজ করে যাচ্ছে।",
  "Autumn here is monsoon by another name. Ground around the maternal house is water; boats are transport. Still flooded on Lakshmi-puja eve (ch ছাব্বিশ).",
  "Matches ch এক: houses 7–8 hat above road, monsoon islands. Ep16 establishing must show water, not dry autumn dust. Do not reuse Ep5's dry-soil mistake.",
  "IMAGE_TEXTURE")
a("CH22-044", "হাটের বড় চটান", "haat chatan (open packed ground)", "GROUND", "chatan",
  "30", "পঁচিশ", "17",
  "এই যে বড় চটানটা দেখছ, এখানেই মঙ্গলবার দিন হাজার হাজার লোক",
  "Big open packed gathering-ground of Mandra haat, empty and moonlit on Bijoya night.",
  "Ep9 Tuesday version is crowded; Ep17 is the same ground stripped.",
  "IMAGE_TEXTURE")
a("CH22-045", "জ্যোৎস্নায় পাকা ধানক্ষেতের মাটি/জল", "moonlit paddy-and-water floor", "GROUND", "paddy_water",
  "30", "পঁচিশ", "17",
  "চতুর্দ্দিকে খোলা ধানের ক্ষেত, কিয়দ্দূরে জন পরিত্যক্ত হাটখোলা",
  "After the wreck: open paddy, water, empty haat — no village in reach.",
  "",
  "IMAGE_TEXTURE")
a("CH22-046", "কাশবন ও ফাঁকা জায়গা", "kash grove then open ground", "GROUND", "kash_clearing",
  "33", "আটাশ", "19",
  "রাস্তা পেরিয়ে খানিকটা কাশবন ও অন্যান্য জংলা গাছ, তারপর খানিকটা ফাঁকা জায়গা—এরপরই গ্রামখানা।",
  "Layered approach: path, kash + jungle trees, a clearing, then the village.",
  "Kash is a tall autumn grass — visual of East Bengal riverbank, not lawn.",
  "IMAGE_TEXTURE")

# ── SKY ───────────────────────────────────────────────────────────────────
a("CH22-047", "ভোরের অন্ধকার (আলো ফোটেনি)", "pre-dawn dark sky", "SKY", "predawn",
  "27;28", "বাইশ;তেইশ", "14;15",
  "ভোরের আলো তখনও ফোটেনি।",
  "Barada's river walk is খুব ভোরে; Haji arrives before dawn-light. Fireball against this dark.",
  "Shared predawn wash for Ep14–15 river.",
  "IMAGE_TEXTURE")
a("CH22-048", "মেঘবিহীন নীল শরৎ আকাশ", "cloudless blue Sharad sky", "SKY", "autumn_blue",
  "29", "চব্বিশ", "16",
  "মেঘবিহীন নীল আকাশ আর মিঠে মিঠে ভোরের বাতাস",
  "Dawn of Durga days: cloudless blue, sweet breeze, shiuli and sthalapadma — even while the GROUND is flooded (Bikrampur autumn = monsoon alias). Sky clear, land wet.",
  "Do not paint monsoon thunderheads over Ep16 mornings; the book specifies cloudless blue. Flood is on the ground.",
  "IMAGE_TEXTURE")
a("CH22-049", "দশমীর জ্যোৎস্না (মেঘনির্মুক্ত)", "Bijoya Dashami moonlight, cloudless", "SKY", "moonlit",
  "30", "পঁচিশ", "17",
  "শরতের মেঘনির্মুক্ত নির্মল আকাশে দশমীর জ্যোৎস্না ফুটেছে",
  "Clear Sharad night, Dashami moon, mild sweet wind. Moonlight on ripe paddy and on the khal.",
  "Ep17 night sky is moon-bright, not stormy. The wreck is a hidden obstruction, not a squall.",
  "IMAGE_TEXTURE")
a("CH22-050", "ঊষার অস্পষ্ট আলো", "faint usha (false-dawn) light", "SKY", "usha",
  "33", "আটাশ", "19",
  "ঊষার অস্পষ্ট আলোকে দেখা গেল, গেরুয়া পরিহিত এক বাবাজী",
  "Birds calling, 'ডাকে পাখী না ছাড়ে বাসা' — night not yet given up. Conspirators land in this light; same hour next morning they flee.",
  "Finale dawn is grey-ushas, not golden sunrise, for the landing and the chase.",
  "IMAGE_TEXTURE")
a("CH22-051", "গভীর রাতের আকাশ (আগুনের বল)", "deep-night sky with fireball", "SKY", "night",
  "28", "তেইশ", "15",
  "আগুনের বলটি শূন্যে উঠে যাচ্ছে।",
  "Fireball rises out of sight into the night sky, then later descends from the sky onto the river.",
  "Sky must have room for a rising/falling light, not a painted full-plate village silhouette.",
  "IMAGE_TEXTURE")

# ── WATER ─────────────────────────────────────────────────────────────────
a("CH22-052", "নদীর জল (পায়ের তলায়, ছপ্ ছপ্)", "river water walked upon", "WATER", "river",
  "27;28", "বাইশ;তেইশ", "14;15",
  "জলের উপর দিয়ে ছপ্ ছপ্ শব্দ করে কি যেন একটা হেঁটে আসছে।",
  "Water takes footprints/splashes as Balak walks; Barada hears it before he sees. Later Balak stands on it as the fireball resolves into him. Haji stands immersed to the neck while watching fishing boats.",
  "Ujanchar river water, not Padma. Surface must read as water being walked, not as ice or fog.",
  "IMAGE_TEXTURE")
a("CH22-053", "বিক্রমপুরের বর্ষা-জল / নৌকাবাহন", "Bikrampur flood-water, boat transport", "WATER", "flood",
  "29", "চব্বিশ", "16",
  "নৌকাবাহন অধিবাসীর দল বর্ষার তালেই কাজ করে যাচ্ছে।",
  "People work to a monsoon rhythm; boats are how the festival guests arrive.",
  "Arrival montage: boats to the high-plinth Vedic house, water in the fields.",
  "IMAGE_TEXTURE")
a("CH22-054", "খালের ছোট ঢেউ", "small khal waves under the boat", "WATER", "canal_waves",
  "30", "পঁচিশ", "17",
  "খালের ছোট ছোট ঢেউগুলো নৌকার তলায় বাড়ী খেয়ে মৃদু মৃদু ছল ছল ছলাৎ শব্দ করছে।",
  "Gentle slap under the hull until the sudden কর্-কর্-করাৎ stop, then sinking.",
  "",
  "IMAGE_TEXTURE")
a("CH22-055", "নিমজ্জমান নৌকার জল", "sinking-boat water", "WATER", "wreck",
  "30", "পঁচিশ", "17",
  "নৌকা ডুবে যাচ্ছে, সেই সঙ্গে কান্নাকাটি হৈ-চৈ।",
  "The new family boat goes down in the khal at the empty haat. Rescue is instant via a second boat, not by swimming.",
  "No storm swell — a hidden hit, then sink. Water still moonlit.",
  "IMAGE_TEXTURE")
a("CH22-056", "ধলেশ্বরীর জল (মুখে ছিটানো)", "Dhaleshwari water splashed on faces", "WATER", "river",
  "33", "আটাশ", "19",
  "এই, নদী থেকে জল নিয়ে আয়। তিনি নিজেই জল নিয়ে ওদের চোখে মুখে দিলেন।",
  "Balak has the devotee fetch river water, then himself wets the fainted conspirators' eyes and faces.",
  "Dhaleshwari, not Padma, not the kachari river.",
  "IMAGE_TEXTURE")
a("CH22-057", "গোমূত্র / বালকের মূত্র", "gomutra and Balak's urine in the copper pot", "WATER", "ritual_fluid",
  "29", "চব্বিশ", "16",
  "স্বীয় মূত্রে তাম্রঘটি পূর্ণ করে পূজামণ্ডপে যথাস্থানে রেখে দিল।",
  "Saptami: he waits 5–6 AM behind the cow for gomutra. Ashtami and Nabami: he fills the copper pot with his own urine; darpana-snan etc. are performed with it. Revealed to ranga-dada on Bijoya after visarjan, in sharbat-tipsiness. Book later says that fluid became a healing amrita for the public.",
  "Children's series: show the cowshed wait, the copper pot, the substitution as a quiet mischievous beat — not a crude gag. No need to show the act; the pot and his glance are enough. Do not depict later 'healing urine' distribution in these episodes; that is a narrator coda about the adult saint.",
  "SVG_PROP")

# ── TREE / PLANT / FLOWER / GRASS ─────────────────────────────────────────
a("CH22-058", "মাধবীলতা", "madhavi creeper covering the hut", "PLANT", "creeper",
  "27", "বাইশ", "14",
  "ঘরের বেড়া ও চাল মাধবীলতায় ছেয়ে গেছে।",
  "Madhabilata over fence and tin roof — the poor hut is also a bower. Three sides mixed small and large trees, 'jungle'.",
  "Flowering creeper (Hiptage / Madhavi) is a specific plant, not generic vine.",
  "SVG_NATURE")
a("CH22-059", "ঘর-তিনদিকের জঙ্গল গাছ", "mixed jungle trees around the hut", "TREE", "grove",
  "27", "বাইশ", "14",
  "ঘরের তিনদিকে নানারকম ছোট বড় গাছ—এক কথায় জঙ্গল বলা চলে।",
  "Not a formal garden; a thicket wrapping three sides of the tin hut.",
  "",
  "SVG_NATURE")
a("CH22-060", "শিউলিফুল", "shiuli (nyctanthes) at Sharad dawn", "FLOWER", "shiuli",
  "29", "চব্বিশ", "16",
  "প্রভাতের শিউলিফুলের মেলা",
  "Dawn of Durga days: a 'fair' of fallen shiuli. Classic Sharad signal with sthalapadma and cloudless blue.",
  "Ep3 already has a shiuli tree plate. REUSE for Ep16 maternal-home dawn. Not mandar, not jaba — those are not named in this slice.",
  "SHARED")
a("CH22-061", "স্থলপদ্ম", "sthalapadma (land-lotus / cotton-rose)", "FLOWER", "sthalapadma",
  "29", "চব্বিশ", "16",
  "স্থলপদ্মের ছড়াছড়ি",
  "Scattered sthalapadma at the maternal home in Sharad. Bengali স্থলপদ্ম is typically Hibiscus mutabilis (cotton rose), sometimes loosely 'land lotus' — not the river padma, not jaba (Hibiscus rosa-sinensis), not mandar.",
  "Do not substitute the Ep3 jaba tree or a Ganga lotus. Paint sthalapadma as pale changing cotton-rose, on land, around the Vedic house.",
  "SVG_NATURE")
a("CH22-062", "পাকা ধানগাছ", "ripe paddy plants waving", "PLANT", "paddy",
  "30", "পঁচিশ", "17",
  "মৃদুমন্দ বাতাসে ধানগাছগুলো ঢেউয়ে দুলছে।",
  "Standing ripe paddy, breeze-waves, moonlight.",
  "",
  "SVG_NATURE")
a("CH22-063", "খেলার গাছ (ষাঁড় এড়াতে)", "climbable trees at the play house", "TREE", "yard_trees",
  "31", "ছাব্বিশ", "18",
  "যে দু তিন জন নীচে ছিল তারা দৌড়ে গাছে উঠল।",
  "Trees in the chhara-bari yard high enough to escape a charging bull.",
  "",
  "SVG_NATURE")
a("CH22-064", "পাকা আমগাছ", "ripe mango tree", "TREE", "mango",
  "32", "সাতাশ", "18",
  "গাছের পাকা আম লক্ষ্য করে ঢিল ছুড়ছি।",
  "Target mango high enough that repeated clods miss; one hit drops the fruit.",
  "Mango tree already exists beside Labababu pathshala and over the dheki-ghar — this is a fruiting tree for the cousins' game, location unnamed.",
  "SVG_NATURE")
a("CH22-065", "জাম", "jamun tree/fruit", "TREE", "jamun",
  "32", "সাতাশ", "18",
  "আম, জাম ছেড়ে ক্রমশঃ মাণি অর্ডার আসা",
  "Jamun named as the next 'hathat' after mango, before money-orders and letters.",
  "Ep5 rewrite already uses a jamun as the riverbank tree. Can rhyme, but this beat is a prophecy/aiming montage, not the Ep5 grove.",
  "SHARED")
a("CH22-066", "কাশবন", "kash-grass grove", "GRASS", "kash",
  "33", "আটাশ", "19",
  "খানিকটা কাশবন ও অন্যান্য জংলা গাছ",
  "Tall white-plumed kash (Saccharum spontaneum) on the Dhaleshwari approach. Classic post-monsoon / Sharad riverbank grass.",
  "This is the GRASS the user-list asked for in the finale. Not lawn. White plumes if the season is Sharad-adjacent.",
  "SVG_NATURE")
a("CH22-067", "জংলা গাছ (ধলেশ্বরী পাড়)", "jungle trees on Dhaleshwari bank", "TREE", "bank_jungle",
  "33", "আটাশ", "19",
  "কাশবন ও অন্যান্য জংলা গাছ",
  "Unspecified jungle trees with the kash, between path and clearing.",
  "",
  "SVG_NATURE")

# ── FAUNA / INSECT ────────────────────────────────────────────────────────
a("CH22-068", "গরু (গোয়ালে)", "cow in the goyal", "FAUNA", "cow",
  "29", "চব্বিশ", "16",
  "গরুর পেছনে দাঁড়িয়ে",
  "Live cow in the maternal-home cowshed; Balak stands behind it with the copper pot from 5–6 AM on Saptami.",
  "Not the Ep5 banana-grove cow (that was a village cow being beaten). This is a house cow in a goyal. No beating.",
  "SVG_CHARACTER")
a("CH22-069", "মশা", "mosquitoes in the cowshed", "INSECT", "mosquito",
  "29", "চব্বিশ", "16",
  "নিদ্রাবারণী মশার কামড়",
  "Sleep-killing mosquito bites while he waits for gomutra; with the gomay-gomutra stink they briefly defeat even his udasinata.",
  "Life-layer, not a monster swarm.",
  "SVG_NATURE")
a("CH22-070", "কাক ও কোকিল", "crow and cuckoo (dawn, after the dhak)", "FAUNA", "birds",
  "29", "চব্বিশ", "16",
  "সকাল বেলা কাক কোকিল ডাকার আগেই ঢাকের শব্দে ঘুম ভেঙ্গে যায়।",
  "Dhak wakes the house BEFORE crow and cuckoo. Birds are the second dawn sound.",
  "",
  "SVG_NATURE")
a("CH22-071", "শেয়াল (ঘরে, কুণ্ডলী/কাঁদা)", "jackals in the hut, weeping", "FAUNA", "jackal",
  "28", "তেইশ", "15",
  "গোঁসায়ের সামনে গোটা দুই তিন শেয়াল",
  "Two or three jackals sit before Balak on the deer-skin asana night; Haji sees their faces through the door-gap; at Balak's (unintelligible) words tears run from their eyes. Same tableau as the cobra.",
  "Living jackals in a small room with a child and a cobra — keep them still, not attacking. Not the distant jackal-howl of Palpara night (ch বিশ).",
  "SVG_CHARACTER")
a("CH22-072", "কেউটে সাপ (ফণা, ঘরে)", "spectacled cobra in the hut, hood spread", "FAUNA", "cobra",
  "28", "তেইশ", "15",
  "কুণ্ডলী পাকিয়ে কালো মত ওটা কি?—ওরে বাবা! এ যে কেউটে সাপ! সাপটা ফণা বিস্তার করে স্থির হয়ে রয়েছে।",
  "Black cobra coiled beside the jackals, then hood spread, still. Weeps with the jackals. Balak sits with his back to the door, speaking to them.",
  "Ep2 go-saap is a village-yard snake play; this is a night indoor diksha-tableau. Same species family possible, different scene grammar.",
  "SVG_CHARACTER")
a("CH22-073", "কালো গোখরো/কেউটে (হত্যার অস্ত্র)", "black hooded cobra thrown as murder weapon", "FAUNA", "cobra",
  "33", "আটাশ", "19",
  "ওটা কি—অ্যাঃ সাপ!—কী কালো, আঃ কী সুন্দর!",
  "Night: thrown from a matir handi through the window into the smoky room. Hood spread, still, facing the still child. A person from outside opens the ajar door, strikes the cobra's 'waist' with a lathi, more blows, it dies, is carried out. Balak: why did you kill it, what was its fault?",
  "Second cobra, different episode, used as a weapon. No other weapon is named. Do not add knives or guns. Balak finds it beautiful.",
  "SVG_CHARACTER")
a("CH22-074", "জীবন্ত মাছ (ছেড়ে দেওয়া)", "live fish released into the river", "FAUNA", "fish",
  "28", "তেইশ", "15",
  "ধৃত মৎস্যের ভেতর থেকে জীবন্ত যে কটি মৎস্য ছিল, সবই নদীর জলে ছেড়ে দিল।",
  "Night fishermen's catch: live ones poured back; Balak later pays a fair price. His 'khela'. Haira had caught nothing until asked.",
  "River-life layer on the Ep5 river, night version.",
  "SVG_NATURE")
a("CH22-075", "কই / পুঁটি / ট্যাংরা", "koi, punti, tangra (named catches)", "FAUNA", "fish",
  "32", "সাতাশ", "18",
  "তোমার বড়শীতে কই মাছ উঠবে, তোমার বড়শীতে পুঁটিমাছ উঠবে, তোমার বড়শীতে ট্যাংরা মাছ উঠবে।",
  "Three named freshwater fishes, each predicted onto a specific cousin's hook, each true.",
  "Show as catch, not as market-stall (that's Ep9).",
  "SVG_NATURE")
a("CH22-076", "ক্ষেপা ষাঁড়", "mad charging bull", "FAUNA", "bull",
  "31", "ছাব্বিশ", "18",
  "একটা ক্ষেপা ষাঁড় সেদিকে তেড়ে আসছে।",
  "Charges the play-yard. Children on the ground climb trees; those who have just leapt down are trapped. Bull then veers another way; Balak is already rising into the air.",
  "A real village bull, not a toy. Keep it earthbound; the miracle is Balak rising.",
  "SVG_CHARACTER")
a("CH22-077", "কুমীর (খেলার ভূমিকা)", "crocodile role in gaochha-maochha", "FAUNA", "crocodile_game",
  "31", "ছাব্বিশ", "18",
  "প্রথমবারে কুমীর হল বালকের অনিলদা।",
  "Anilda is 'the crocodile' in the leap-tag game — a role, not a live crocodile. His chasing makes everyone jump, including Balak toward the thorn thicket.",
  "Do not animate a real crocodile in Ep18 unless as a children's play-mime.",
  "SVG_CHARACTER")
a("CH22-078", "মেষশাবক (ধন্বন্তরী-কাহিনি)", "lamb in the Dhanvantari parable", "FAUNA", "sheep",
  "29", "চব্বিশ", "16",
  "কেবলমাত্র দুইটি ক্ষেত্রে তিনি মস্তক স্পর্শ করতে সমর্থ হয়েছিলেন, তন্মধ্যে একটি ছিল নিরীহ মেষশাবক।",
  "Narrator coda: when Dhanvantari left his body, fierce beasts emerged; his wife dared touch only a lamb (which became ginger) and one other. Parallel: everything leaving this child's body heals.",
  "Optional wordless parable insert; NOT part of the puja-house live action. If used, keep it a distinct vision, not a sheep in the goyal.",
  "SVG_CHARACTER")
a("CH22-079", "হিংস্র জানোয়ার (ধন্বন্তরী-কাহিনি)", "fierce beasts from Dhanvantari's corpse", "FAUNA", "parable_beasts",
  "29", "চব্বিশ", "16",
  "তাঁর শব হতে বিভিন্ন হিংস্র জানোয়ার উদ্ভূত হয়ে বের হয়েছিল।",
  "Parable only. Wife cannot touch their heads.",
  "Do not put tigers in the maternal courtyard.",
  "SVG_NATURE")
a("CH22-080", "ভোরের পাখি (ধলেশ্বরী)", "pre-dawn birds, Dhaleshwari", "FAUNA", "birds",
  "33", "আটাশ", "19",
  "মাঝে মাঝে পাখীর ডাক শোনা যাচ্ছে। … ডাকে পাখী না ছাড়ে বাসা।",
  "Birds calling, still not leaving the nest — time-stamp for the goyena landing and the next-morning chase.",
  "",
  "SVG_NATURE")
a("CH22-081", "ইলিশ ও চিংড়ি (প্রসাদ)", "hilsa steak and giant prawn heads", "FAUNA", "food_fish",
  "29", "চব্বিশ", "16",
  "বড় বড় চিংড়ী মাছের মাথা, ইলিশ মাছের কোল",
  "Reserved at the prasad lunch for guests from Baksa (poor fish country) and Dhaka. Visual of a prosperous Vedic-house feast.",
  "Food styling, not river fauna. No khichuri is named.",
  "SVG_PROP")

# ── PERSON ────────────────────────────────────────────────────────────────
a("CH22-082", "বালক বীরু / বালক ব্রহ্মচারী", "Balak Biru / Balak Brahmachari", "PERSON", "hero",
  "27;28;29;30;31;32;33", "বাইশ;তেইশ;চব্বিশ;পঁচিশ;ছাব্বিশ;সাতাশ;আটাশ", "14;15;16;17;18;19",
  "দশ বৎসরের একটি ক্ষুদ্র বালক",
  "Ch 22: age 10, teaches in the hut, walks on water, incense, no ghost. Ch 23: fireball / stands on water / night diksha with jackals and cobra / fish-khela. Ch 24: udasin son given the hard gomutra duty; substitution. Ch 25: pulls Ajit out of the chappar, points out the rescue boat. Ch 26: almost 8, leaps past thorns, rises above a bull. Ch 27: 8–9, prophecies, never holds a fishing-rod, hits mango first throw. Ch 28: evening class, finds the cobra beautiful, forgives, boat-sends conspirators. Dress never specified; still no tilak, bangles, anklets, jewellery, sacred thread. Not gerua in these chapters.",
  "AGE CLASH: book order puts the 'almost 8' play chapter AFTER the age-10 Barada chapter. Series map (Ep14=10, Ep18=play, Ep19 script=11) follows book order, not internal ages. Do not make Ep18 a younger redesign of Balak if Ep14 already showed age 10 — flag for the director. BAL-26 plate look opt-in for new episodes. Divine light remains his alone, restrained.",
  "SVG_CHARACTER")
a("CH22-083", "বরদা চক্রবর্ত্তী", "Barada Chakraborty", "PERSON", "devotee",
  "27", "বাইশ", "14",
  "এর ভেতর বরদা চক্রবর্ত্তী হঠাৎ বললেন",
  "Kachari colleague. Has secretly visited Balak for almost a year. Dawn river witness: first thinks a demon, then a ghost of Biru, then a brahma-daitya when Balak reads his mind; Balak holds his hand, oneness-vision, he falls at the feet. Speaks as the kachari party's advance witness to the nayeb.",
  "Adult male, kachari clerk class, terrified then surrendered. Not a sadhu.",
  "SVG_CHARACTER")
a("CH22-084", "নায়েব", "nayeb (kachari spokesman)", "PERSON", "official",
  "27", "বাইশ", "14",
  "নায়েববাবুকে মুখপাত্র করে একদিন দেখতে যাবে",
  "Head of the curious kachari staff party; Barada addresses him. Proud office, reluctant to bow to a colleague's ten-year-old.",
  "Ep5 kachari already has clerks; this nayeb is the same office hierarchy.",
  "SVG_CHARACTER")
a("CH22-085", "কাছারির কর্মচারীবৃন্দ", "kachari staff crowd", "PERSON", "crowd",
  "27", "বাইশ", "14",
  "নায়েব, মুহুরী, সেরেস্তা, সরকার, চাকর, দরোয়ান, নফর-তশীলদার, গোমস্তা, পাইক-বরকন্দাজের ছড়াছড়ি",
  "Named posts: nayeb, muhuri, seresta, sarkar, servants, darwan, nafar-tashildar, gomosta, paik-barkandaz (armed retainers).",
  "Paik-barkandaz implies lathi/spear retainers at a zamindari office — costume, not a fight in Ep14.",
  "SVG_CHARACTER")
a("CH22-086", "নিরন্ন চাষী প্রজা", "destitute raiyat peasants", "PERSON", "crowd",
  "27", "বাইশ", "14",
  "করপ্রদানে অসমর্থ নিরন্ন চাষী প্রজার কাতর ক্রন্দনের শব্দ",
  "Hungry peasants who cannot pay rent, crying; the sound crosses the kachari boundary to the hut, where Balak teaches them atma-upalabdhi.",
  "Visual contrast crowd: crushed at the kachari, taught in the hut. Not comic extras.",
  "SVG_CHARACTER")
a("CH22-087", "সাধু-সন্ন্যাসী-ফকির সমাগম", "sadhus, sannyasis, fakirs at the hut", "PERSON", "crowd",
  "27", "বাইশ", "14",
  "প্রায় দেড় বৎসর ধরে কত সাধু, সন্ন্যাসী, ফকির ইত্যাদি আসছে",
  "1.5 years of visiting ascetics; almost all take diksha. Kachari men find this mysterious.",
  "Crowd dressing at the hut; individual gerua here is visitor-costume, not Balak's.",
  "SVG_CHARACTER")
a("CH22-088", "নাসিরুদ্দিন হাজী", "Nasiruddin Haji", "PERSON", "devotee",
  "28", "তেইশ", "15",
  "মোল্লারা বলেন নাসিরুদ্দিন হাজী খাঁটি মুসলমান।",
  "True Muslim per the mollas. Rises for fajr even if he slept at 4; five-time namaz; tasbih always turning; says 'Khoda'r iccha'. Second wife died in an epidemic, after which this vairagya. Famous early-riser; face so sour people say you cannot eat that day; misers' gossip about baksheesh and not eating home rice. Two taka fall from the boat-tek; sleepless. Sees the fireball, falls crying Allah, later watches fish-khela, then the night tableau, weeps, falls at the feet, prayer granted.",
  "Adult Muslim man, not a pir costume unless the book had said so (it does not). No beard/cap specified — do not invent a cartoon 'Muslim' kit; tasbih + uju + namaz-rhythm are the tells. Second wife is backstory, not an on-screen character.",
  "SVG_CHARACTER")
a("CH22-089", "হাইরা জেলে", "Haira the fisherman", "PERSON", "fisherman",
  "28", "তেইশ", "15",
  "এই হাইরা কি ধরছিস দেখি?",
  "Night fisherman in a boat; called gosain by him; had caught nothing; forced to release whatever live fish he had.",
  "New named river extra for Ep15. East Bengal jale.",
  "SVG_CHARACTER")
a("CH22-090", "কালাচাঁদ জেলে", "Kalachand the fisherman", "PERSON", "fisherman",
  "28", "তেইশ", "15",
  "কালাচাঁদ, ও কালাচাঁদ, এদিকে শোন।",
  "Explains to Haji that every last-night the gosain has them release live fish and ketho, then pays a fair price — 'gosainer ek khela'.",
  "",
  "SVG_CHARACTER")
a("CH22-091", "রাত-জেলে দল", "night fishermen in boats", "PERSON", "crowd",
  "28", "তেইশ", "15",
  "মৎস্য শিকারে রাত জেলে নৌকাগুলো",
  "Several night-fishing boats Balak visits one by one on the water.",
  "River extras; boats are dinghi-scale working boats, not the family passenger boat of Ep17.",
  "SVG_CHARACTER")
a("CH22-092", "হেরম্বনাথ তর্কতীর্থ", "Herambanath Tarkatirtha (Sona-mama / madhyam karta)", "PERSON", "family",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "ঢাকা থেকে এসেছেন সপরিবারে মধ্যমকর্ত্তা হেরম্বনাথ",
  "Charushila's brother (ch বংশ: Ambikanath's son). Arrives from Dhaka with family. The 'golden man' of the house: watches that no guest is hurt, gifts nababastra, no vanity despite being a top pandit-philosopher. On the Bijoya boat at the rear galui with other kartas.",
  "Already in Ep1 marriage/birth house as Charu's brother. Ep16 is his festival hosting face. Adult, grave, affectionate.",
  "SVG_CHARACTER")
a("CH22-093", "শশীভূষণ", "Shashibhushan", "PERSON", "family",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "কুমিল্লা থেকে এসেছেন শশীভষণ",
  "From Comilla. The other 'great tree' of the gathering: children's lessons, health, dawn walks, raw turmeric, akho gur, chirata water, matha-makhan, evening walks, boat outings; blind in affection, strict at injustice. Watches over Himangshu and Sitangshu. On the sinking boat.",
  "New recurring adult for Ep16–17 if not already cast.",
  "SVG_CHARACTER")
a("CH22-094", "কৃষ্ণপ্রসন্ন (জামাতা)", "Krishnaprasanna (jamata)", "PERSON", "family",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "জামাতা কৃষ্ণপ্রসন্ন। … চট্টগ্রাম থেকে এসেছেন কৃষ্ণপ্রসন্ন",
  "Son-in-law from Chittagong. No dinata; lashes at human meanness; ocean of learning and charity; gives his last kapardak and comes back laughing. Vidyabhushan asks him to organise the Holde trip.",
  "",
  "SVG_CHARACTER")
a("CH22-095", "সুরেন্দ্রচন্দ্র (জামাই, নূতন নৌকা)", "Surendra with the new boat", "PERSON", "family",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "কৃষ্ণনগর থেকে এসেছেন সুরেন্দ্রচন্দ্র ছেলেমেয়ে সবাইকে নিয়ে। … জামাই সুরেন্দ্র 'কৃষ্ণনগর' থেকে তিন মাল্লাই নৌকা নিয়ে এসেছে",
  "Balak's father. Comes from Krishnanagar with children to the puja; on Bijoya brings a NEW boat with three mallahs, chief Kunj.",
  "Same Surendra as Ep1–6 (rice-pot father). Here as jamai with a new boat — not a new character. Keep his established face.",
  "SHARED")
a("CH22-096", "ননী / চারুশীলা ও সরলা", "Nani (Charushila) and Sarala", "PERSON", "family",
  "29", "চব্বিশ", "16",
  "শুধু ননী (ঠাকুরের মা) ও সরলার ছেলেদের দেখার সময় তাঁরা পান না, কারণ সব সময়ই পূজো ও তৎসংক্রান্ত অন্যান্য কাজে তাঁরা ব্যস্ত থাকেন।",
  "Mother and youngest masi busy with puja; they do not get to supervise their own children's plates. Nani = Charushila's family nickname from ch এক (butter-soft).",
  "Same Charu and Sarala as Ep1–2. Festival work-mode, not a new look.",
  "SHARED")
a("CH22-097", "সুধাংশু ও নবপরিণীতা পত্নী", "Sudhanshu and his new bride", "PERSON", "family",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "হেরম্বনাথের একমাত্র পুত্র সুধাংশু। … সুধাংশুর নূতন বিয়ে হয়েছে।",
  "Only son of Herambanath. Babu-manush: rises at 8 even on puja day, brass in hand, bazaar retinue, 'karta karta'. Dislikes muger jala, coconut, banana, pomelo; takes apple/pear/grape bits for the little brothers; never eats the prasad himself. Newly married; on the boat sits at the front galui outside the chhoi singing amla-madhur ras songs to the bride inside. Proposes the Holde Dashahara trip.",
  "New young-adult couple for Ep16–17. Bride is unseen inside the chhoi until masi calls 'সুধাংশুর বৌ, বাইরে এসে দেখ'. Urban-ish babu vs village festival food.",
  "SVG_CHARACTER")
a("CH22-098", "রাঙ্গাদাদা", "ranga-dada (Bijoya confidant)", "PERSON", "family",
  "29", "চব্বিশ", "16",
  "বিসর্জনের পর বিজয়া সরবতের আমেজে বালকের রাঙ্গাদাদা ও অনেকেরই ঢুলুঢুলু ভাব।",
  "After visarjan, tipsy on Bijoya sharbat. Balak tells him the urine substitution ('চনা রাখার ভার'). Ranga-dada's high vanishes, blood to the head, but Bijoya forbids abuse; he looks at the innocent boy, love wins, he swears him to silence.",
  "Older cousin/brother figure, festival-flushed, then protective. Named only as ranga-dada.",
  "SVG_CHARACTER")
a("CH22-099", "ফণীভূষণ", "Phanibhushan", "PERSON", "family",
  "29", "চব্বিশ", "16",
  "সাভার থেকে ফণী এসেছে সবাইকে নিয়ে",
  "From Savar. Among the house boys he stays in his corner room with tobacco, harmonium, tabla, and sometimes cooking — not in the puja-duty race.",
  "",
  "SVG_CHARACTER")
a("CH22-100", "হরেন্দ্র (বক্সা)", "Harendra from Baksa", "PERSON", "family",
  "29", "চব্বিশ", "16",
  "বক্সা থেকে হরেন্দ্র এসেছে বৌ ছেলে-মেয়ে নিয়ে",
  "Arrives with wife and children. Baksa has no good fish, so giant prawn-heads and hilsa kohl are kept for him.",
  "Harendra Thakur already spoke at the birth in ch দুই ('শুভ কাৰ্য্যই নষ্ট'). Same man, now a festival guest from Baksa.",
  "SHARED")
a("CH22-101", "শ্যামাচরণ ও 'রস' (দিনাজপুর)", "Shyamacharan and Ras from Dinajpur", "PERSON", "family",
  "29", "চব্বিশ", "16",
  "দিনাজপুর থেকে শ্যামাচরণ এসেছে 'রস' ও তার ছেলেমেয়েদের নিয়ে",
  "Guest party from Dinajpur; 'Ras' is named in quotes — likely a wife/nickname.",
  "",
  "SVG_CHARACTER")
a("CH22-102", "শ্যামদাস ও ভূতি (কলকাতা)", "Shyamadas and Bhuti from Calcutta", "PERSON", "family",
  "29", "চব্বিশ", "16",
  "কলকাতা থেকে শ্যামদাসও এসেছে ভূতিকে নিয়ে",
  "Calcutta guests.",
  "",
  "SVG_CHARACTER")
a("CH22-103", "অম্বিকানাথ বিদ্যাভূষণ", "Ambikanath Vidyabhushan (maternal grandfather)", "PERSON", "family",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "বিদ্যাভূষণের আদরের নাতি। বিদ্যাভূষণ তার ছোট জামাইকে ডেকে বললেন",
  "House karta, Balak's maternal grandfather. Commissions Krishnaprasanna to arrange Sudhanshu's Dashahara wish so that Herambanath, Shashibhushan, everyone will go.",
  "Same Ambikanath as Ep1. Older, still the one whose word moves the house.",
  "SHARED")
a("CH22-104", "অজিত (মাসতুতো ভাই)", "Ajit, maternal cousin", "PERSON", "child",
  "30", "পঁচিশ", "17",
  "বালক বীরেন্দ্র মাসতুতো ভাই অজিতকে হাত ধরে টেনে ছাপ্পরের বাইরে নিয়ে এল",
  "Pulled out of the chappar; Balak says 'there's the boat'. Also the boat-companion of ch ষোল (Ep9) at six, asked if they can swim.",
  "Same Ajit as Ep9 haat boat. Now a Bijoya-night child on the family boat.",
  "SHARED")
a("CH22-105", "মাসিমা", "masi-ma on the boat", "PERSON", "family",
  "30", "পঁচিশ", "17",
  "বালকের মাসিমা নুতন বৌকে বলছে, 'ও সুধাংশুর বৌ, বাইরে এসে দেখ—এটাই বিখ্যাত গয়ালী মান্দ্রার হাটখোলা।'",
  "Aunt who points out the empty haat to the new bride, just before the hit. Sarala is the youngest masi; this may be Sarala or another sister.",
  "If treated as Sarala, SHARED with Ep1–2; otherwise a generic masi.",
  "SVG_CHARACTER")
a("CH22-106", "কুঞ্জ মাঝি ও তিন মাল্লা", "Kunj majhi and two other mallahs", "PERSON", "boatmen",
  "30", "পঁচিশ", "17",
  "তিন মাল্লাই নৌকা নিয়ে এসেছে, প্রধান মাঝি কুঞ্জ।",
  "Three boatmen on Surendra's new boat; Kunj is chief. Sings bhatiali ('ঘাটে ডিঙ্গা লাগাইয়া…') just before the wreck.",
  "Working boatmen, not family. Bhatiali is a performance moment.",
  "SVG_CHARACTER")
a("CH22-107", "নৌকার আবাল-বৃদ্ধ-বনিতা", "whole-house boat crowd", "PERSON", "crowd",
  "30", "পঁচিশ", "17",
  "যাত্রী বাড়ীর আবাল-বৃদ্ধ বনিতা প্রায় সবাই।",
  "Children, old people, women, the new bride, philosopher kartas — a packed boat, then a packed sinking.",
  "Crowd blocking the chappar; Balak must pull Ajit outside to see.",
  "SVG_CHARACTER")
a("CH22-108", "অনিলদা", "Anilda (crocodile in the game)", "PERSON", "child",
  "31", "ছাব্বিশ", "18",
  "প্রথমবারে কুমীর হল বালকের অনিলদা।",
  "Cousin who plays crocodile; his chase sends Balak toward the thorns.",
  "",
  "SVG_CHARACTER")
a("CH22-109", "ছোট ভূইয়া", "little Bhuiya", "PERSON", "child",
  "31", "ছাব্বিশ", "18",
  "ছোট ভূুইয়া লাফ দিয়ে বালকের পা ধরে নীচের দিকে টানছে আর বলছে \"বীরু ঠাকুর উইড়া গেল, উইড়া গেল\"",
  "Smaller child leaps, grabs Balak's feet as Balak rises, shouting in dialect that Biru Thakur is flying.",
  "Dialect line is the episode's vocal stamp. Keep him small enough to hang from Balak's feet.",
  "SVG_CHARACTER")
a("CH22-110", "তুতো ভাই খেলুড়ে দল", "tuto-bhai playmates", "PERSON", "crowd",
  "31;32", "ছাব্বিশ;সাতাশ", "18",
  "খেলার সাথী সব ‘তুতো’ ভাইয়ের দল।",
  "Cousins: leap game, failed somersaults, iodine, fishing, mango clods, steamer test, the one boy who insists the 'hathats' are real.",
  "Same cousin pack as earlier play episodes, now at the maternal-home holiday.",
  "SVG_CHARACTER")
a("CH22-111", "গেরুয়াধারী বাবাজী", "ochre-robed babaji (conspirator)", "PERSON", "antagonist",
  "33", "আটাশ", "19",
  "গেরুয়া পরিহিত এক বাবাজী ও চটী-চাদর পরিহিত শিখাধ্বজ এক পণ্ডিত।",
  "Lands at dawn from a goyena boat, hurries inland. With the pandit: spends the day inflaming the village that Balak's teaching will destroy Sanatan Hindu dharma, Vedas, ashrams, debottar. Fails to win the Yuvak Sangh. Night: snake through the window. Next dawn: flees, chased by lathi-youths, sees Balak, cries 'ore baba', faints. Forgiven; put on a boat. Motive they admit under questioning: jealousy of a child's following; he has no learning, does not honour gods/rishis, refutes Veda with yukti; several sampradays fear extinction.",
  "GERUA is HIS, not Balak's. Do not put Balak in ochre. Adult sadhu costume used as a lie. No named weapon on his person — the weapon is the cobra in a handi.",
  "SVG_CHARACTER")
a("CH22-112", "শিখাধ্বজ পণ্ডিত (চটী-চাদর)", "shikha-dhvaja pandit in choti-chadar", "PERSON", "antagonist",
  "33", "আটাশ", "19",
  "চটী-চাদর পরিহিত শিখাধ্বজ এক পণ্ডিত",
  "Paired with the gerua babaji. Shikha (tuft) is the visual; choti-chadar (coarse cloth + wrapper), not silk. Same plot: slander, snake, faint, boat.",
  "Orthodox smarta/pandit look: shikha visible, no gerua (that's the babaji). Two distinct silhouettes.",
  "SVG_CHARACTER")
a("CH22-113", "সাথী ভক্ত", "companion devotee", "PERSON", "devotee",
  "33", "আটাশ", "19",
  "সাথী ভক্ত জিজ্ঞেস করল, “ঠাকুর, তুমি হাসলে কেন?”",
  "Walks with Balak at both dawns; asked to fetch river water; witness of the smile.",
  "Generic adult/young devotee, not named.",
  "SVG_CHARACTER")
a("CH22-114", "লাঠিহস্ত যুবকদল", "lathi-bearing village youths", "PERSON", "crowd",
  "33", "আটাশ", "19",
  "কয়েকজন যুবককে লাঠিহস্তে দৌড়ে আসতে দেখা গেল।",
  "Yuvak Sangh men: first pledged to defend the teaching, then hunted the conspirators all night, catch them at last night, run them to the ghat. Stop when they see the faint; Balak sends them home — do not act on suspicion.",
  "The only human weapons in the finale are these lathis (plus the earlier lathi that killed the snake).",
  "SVG_CHARACTER")
a("CH22-115", "ক্লাব প্রেসিডেন্ট (কলকাতা-প্রত্যাগত)", "club president, Calcutta-returned dandy", "PERSON", "youth",
  "33", "আটাশ", "19",
  "বড় বড় ব্যাকব্রাশ করা চুল, চুড়ি-হাতা সিল্কের পাঞ্জাবী, সবুজ রঙের লপেটা, মুখে কোন কোন সময় সিগারেট",
  "President of Youth To-Morrow Society. Back-brushed hair, churi-sleeve silk panjabi, green lopeta, cigarette or Tagore. Sneers that Balak is 11–12, then the society votes to stay away.",
  "Costume is the character. Period East-Bengal 'modern' youth ~1910s-20s, not 21st-century.",
  "SVG_CHARACTER")
a("CH22-116", "পরী (খুড়তুতো বোন)", "Pari, the cousin-sister who saw a sadhu", "PERSON", "youth",
  "33", "আটাশ", "19",
  "আমার খুড়তুতো বোন পরী দেখেছিল। ও নাকি জীবনে এত সুন্দর লোক আর দেখেনি।",
  "Mentioned in the liberal club as having seen a sadhu (or Balak) as the most beautiful person. Used as a joke that she might 'fly away'. Not necessarily on-screen.",
  "Optional glimpse; do not build a romance plot — the book uses her as the boys' gossip.",
  "SVG_CHARACTER")
a("CH22-117", "গ্রামের জটলা / মেয়েদের কথা", "village knots of gossip; girls who call him beautiful", "PERSON", "crowd",
  "33", "আটাশ", "19",
  "এখানে সেখানে দু-চারজন একত্রে জমা হয়ে নানারকম জটলা করছে",
  "Whole village stirs; knots of 2–4; girls have said he is very beautiful, which the liberal boys take as proof he must be a youth, not old.",
  "Crowd layer for Ep19 establishing.",
  "SVG_CHARACTER")
a("CH22-118", "সাপ-হত্যাকারী", "man who kills the cobra with a lathi", "PERSON", "extra",
  "33", "আটাশ", "19",
  "ভেজান দরজা খুলে বাইরে থেকে লোক এসে সাপ দেখে লাঠি নিয়ে এসে সাপের কোমরে দিয়েছে এক যা।",
  "Comes in from outside, kills the snake, ignores Balak's rebuke, carries the body out. Not identified as the babaji.",
  "Could be a well-meaning villager, not necessarily a conspirator. Book leaves him unnamed.",
  "SVG_CHARACTER")
a("CH22-119", "ভাগিনেয় দল / শিশুরা", "bhaginey children at the puja house", "PERSON", "crowd",
  "29", "চব্বিশ", "16",
  "বাড়ীর ভাগিনেয়ের দল তাতে মুগ্ধ হয়ে পুজোর কাজে ঝাঁপিয়ে পড়েছিলেন।",
  "Sister's-sons race to finish dawn duties first after last year's Panchami lecture by pandit Shibhushan; subtle ahankar in the early-finishers. They believe house-boys get the better food, without bitterness, until didima and sona-mama also feed them well.",
  "Festival child-crowd, not a fight.",
  "SVG_CHARACTER")
a("CH22-120", "পণ্ডিত শীভূষণ", "Pandit Shibhushan (last year's Panchami talk)", "PERSON", "family",
  "29", "চব্বিশ", "16",
  "পণ্ডিতশ্রেষ্ঠ শীভূষণ সুখ-দুঃখ মান-অপমান সবকিছু ভুলে পূজোর কার্য্য করলে কি কি গুণ ও শক্তি লাভ হয়",
  "His Panchami-morning talk last year is why the boys now race to puja work. Flashback possible.",
  "Name in the book is শীভূষণ (possibly Shashibhushan shortened, or a distinct pandit). Do not merge with Shashibhushan without a director call.",
  "SVG_CHARACTER")

# ── COSTUME ───────────────────────────────────────────────────────────────
a("CH22-121", "গেরুয়া বসন (ষড়যন্ত্রকারী বাবাজী)", "ochre/gerua robes of the conspirator", "COSTUME", "gerua",
  "33", "আটাশ", "19",
  "গেরুয়া পরিহিত এক বাবাজী",
  "Ochre robes on the assassin-slanderer, seen in faint usha light as he leaves the goyena. The chapter title names গেরুয়াধারী.",
  "CRITICAL: gerua is the villain's cloth, not Balak's. Series divine rule already forbids Balak jewellery/tilak/thread; this chapter additionally forbids putting HIM in ochre if we follow the book.",
  "SVG_CHARACTER")
a("CH22-122", "চটী-চাদর ও শিখা", "coarse choti-chadar and shikha tuft", "COSTUME", "pandit",
  "33", "আটাশ", "19",
  "চটী-চাদর পরিহিত শিখাধ্বজ এক পণ্ডিত",
  "Pandit's visual: shikha (tuft) as a 'banner', choti (coarse) cloth and chadar. Not silk, not gerua.",
  "Shikha is the identifier even at a run.",
  "SVG_CHARACTER")
a("CH22-123", "চুড়ি-হাতা সিল্ক পাঞ্জাবী, সবুজ লপেটা, ব্যাকব্রাশ চুল, সিগারেট", "churi-sleeve silk panjabi, green lopeta, back-brushed hair, cigarette", "COSTUME", "dandy",
  "33", "আটাশ", "19",
  "বড় বড় ব্যাকব্রাশ করা চুল, চুড়ি-হাতা সিল্কের পাঞ্জাবী, সবুজ রঙের লপেটা",
  "Full dandy kit of the liberal president. Cigarette in mouth at times.",
  "Period costume; green lopeta is a specific colour call.",
  "SVG_CHARACTER")
a("CH22-124", "নববস্ত্র ও জামা (পূজোর দান)", "new puja clothes gifted to all kin", "COSTUME", "festival",
  "29", "চব্বিশ", "16",
  "সমাগত সমস্ত আত্মীয়স্বজনকে পূজোয় নববস্ত্র দান ও প্রয়োজনক্ষেত্রে জামা ইত্যাদি দান",
  "Herambanath sees that every guest gets new cloth, and shirts where needed. Festival looks NEW, not travel-stained.",
  "Vedic-house prosperity: this is not the poor Ujanchar thatch wardrobe.",
  "SVG_PROP")
a("CH22-125", "সুধাংশুর বাবুমানুষ চাল", "Sudhanshu's babu bearing", "COSTUME", "babu",
  "29", "চব্বিশ", "16",
  "সুধাংশু বাবুমানুষ",
  "Not a named garment, but a bearing: late rise, brass in hand, bazaar retinue, refuses village prasad fruits. Dress should read town-babu among country kin.",
  "",
  "SVG_CHARACTER")
a("CH22-126", "পাইক-বরকন্দাজের পোশাক", "paik-barkandaz retainer dress", "COSTUME", "guard",
  "27", "বাইশ", "14",
  "পাইক-বরকন্দাজের ছড়াছড়ি",
  "Zamindari armed retainers at the kachari. Period lathi/spear rural guard, not British sepoys unless the director so decides — book does not specify uniform.",
  "Dressing for the kachari compound in Ep14; can lightly retrofit Ep5.",
  "SVG_CHARACTER")
a("CH22-127", "হাজীর মালা (তসবিহ)", "Haji's tasbih always turning", "COSTUME", "tasbih",
  "28", "তেইশ", "15",
  "দৈনন্দিন সমস্ত কাজের ভেতর দিয়েও তার হাতের মালা ঠিকই ঘুরে যায়।",
  "Hand-mala in motion through every task. The book does not name cap, beard, or lungi.",
  "Do not over-costume; the mala is the given visual.",
  "SVG_PROP")

# ── PROP ──────────────────────────────────────────────────────────────────
a("CH22-128", "ধূপধুম / ধূপতি", "dhup-dhum incense; three large dhupati", "PROP", "incense",
  "27;28;33", "বাইশ;তেইশ;আটাশ", "14;15;19",
  "গোটা তিনেক বড় বড় ধূপতি জ্বলছে, ধোঁয়া বহন করে আনছে চন্দন, গুগ্গুল ও ধূপের গন্ধ।",
  "Hut: environment 'ধূপধুম গন্ধে আমোদিত'. Night: three large dhupati; smoke carries chandan, guggul, dhup. Haji smells it before he sees. Finale room: strong wind drives dhup smoke until the room is full and it stings Balak's eyes; snake arrives in that smoke. NOT a dhuni (fire-pit) — book never says ধুনি in these chapters.",
  "User asked for dhuni: ABSENT. Use dhupati bowls, not an akhara dhuni. Shared incense language from the tin hut to the finale room.",
  "SVG_PROP")
a("CH22-129", "হরিণের ছাল (আসন)", "deer-skin asana", "PROP", "asana",
  "28", "তেইশ", "15",
  "গোসাই বসে আছে একটা হরিণের ছালের উপর",
  "Balak sits on a deer skin, back to the door, jackals and cobra in front, three dhupati burning.",
  "Classic sadhu asana. He is a child on mriga-charma — striking, allowed by the book. Not a gaddi, not a chair (the finale room has a table; this hut does not).",
  "SVG_PROP")
a("CH22-130", "তাম্রঘট / তাম্রঘটি", "copper gomutra vessel", "PROP", "vessel",
  "29", "চব্বিশ", "16",
  "তাম্রঘট হস্তে গরুর পেছনে দাঁড়িয়ে … স্বীয় মূত্রে তাম্রঘটি পূর্ণ করে",
  "Copper pot/small ghati carried in hand in the goyal, then placed in its proper spot in the puja mandap. The collection vessel the user-list asked for.",
  "Metal catch-highlight; not an earthen kolsi (those are Ep9 haat goods).",
  "SVG_PROP")
a("CH22-131", "ঢাক", "dhak drums", "PROP", "drum",
  "29", "চব্বিশ", "16",
  "কাক কোকিল ডাকার আগেই ঢাকের শব্দে ঘুম ভেঙ্গে যায়।",
  "Dawn dhak at the maternal Durga puja, before birds. Ep1 already had dhakis (Manmohan, Dui-kha) for Kali — same instrument family, Sharad use.",
  "Reuse Ep1 dhaki characters/instruments if the director wants continuity of the Vedic-house drum-line.",
  "SHARED")
a("CH22-132", "দর্পণ (দর্পণ-স্নান)", "mirror for darpana-snan of the pratima", "PROP", "mirror",
  "29", "চব্বিশ", "16",
  "সেই মূত্রদ্বারাই দর্পণ স্নানাদি পূজোর ক্রিয়া সম্পন্ন হল।",
  "The (substituted) fluid is used for the mirror-bath of the goddess and related rites.",
  "Standard Durga-puja prop: the pratima is bathed by reflection in a mirror. Must be in the mandap kit.",
  "SVG_PROP")
a("CH22-133", "প্রসাদের বড় থালা", "large prasad thala", "PROP", "thala",
  "29", "চব্বিশ", "16",
  "পূজান্তে বিতরণ করার জন্য জলপানির বড় থালাটা নিয়ে আসতেন সুধাংশু।",
  "Big thala of jal-pani / prasad pieces Sudhanshu carries after puja, then cherry-picks apples etc. for younger brothers.",
  "",
  "SVG_PROP")
a("CH22-134", "ব্রাস (হাত-মুখ ধোয়া)", "brass washing vessel", "PROP", "brass",
  "29", "চব্বিশ", "16",
  "তারপর ব্রাস হাতে সারা বাড়ী প্রদক্ষিণ করে হাত-মুখ ধুয়ে",
  "Sudhanshu's morning brass (lota/basin) as he circumambulates the house before the bazaar.",
  "",
  "SVG_PROP")
a("CH22-135", "হারমোনিয়াম, তবলা, তামাক", "harmonium, tabla, tobacco in Phani's room", "PROP", "music",
  "29", "চব্বিশ", "16",
  "তামাক, হারমোনিয়াম, তবলা",
  "Corner-room still life. Tobacco also in Ep1 baithakkhana (paan & tobacco).",
  "SHARED instrument types with the series score's tabla; on-screen they are props, not the AUD-09 bed.",
  "SVG_PROP")
a("CH22-136", "টেঁক ও দুই টাকা", "boat tek-locker and two taka coins", "PROP", "coins",
  "28", "তেইশ", "15",
  "নৌকা থেকে নামতে গিয়ে টেঁক থেকে দুটো টাকা নদীতে পড়ে যায়।",
  "Evening: Haji stepping off a boat, two coins fall from the tek (locker) into the river; sleepless worry. Character beat more than a treasure hunt — the book never says he recovered them.",
  "Do not add a miracle-recovery unless the director asks; the book leaves the coins in the river.",
  "SVG_PROP")
a("CH22-137", "ঘরের আলো (গভীর রাত)", "lamp burning in the hut at 2:30–3:00", "PROP", "lamp",
  "28", "তেইশ", "15",
  "কোণের চৌচালা ঘরে আলো জ্বলছে। “এত রাত্রেও গোঁসায়ের ঘরে আলো কেন?”",
  "The lit corner chouchala pulls Haji like a spell. Interior then seen through the door-gap.",
  "Warm small lamp, not electric. LIGHT+PROP.",
  "SVG_PROP")
a("CH22-138", "টেবিল, কাগজ, কলম", "table, paper, pen", "PROP", "writing",
  "33", "আটাশ", "19",
  "সামনে টেবিলের উপর কাগজ কলম পড়ে আছে",
  "Finale room furniture. Implies a writing/teaching setup unlike the deer-skin hut.",
  "Simple wooden table, not a colonial desk unless the village club look leaks in — this is Balak's room.",
  "SVG_PROP")
a("CH22-139", "মাটির হাঁড়ি (সাপ)", "earthen handi used to throw the snake", "PROP", "handi",
  "33", "আটাশ", "19",
  "জানালা দিয়ে কারা যেন একটা মাটির হাঁড়ি থেকে ঘরের মধ্যে কি একটা ফেলে দিল।",
  "The delivery vessel of the murder attempt. Clay handi, night, window.",
  "Ep9 haat sells handi/kolsi — this is a single ritual-attack prop, not a stall.",
  "SVG_PROP")
a("CH22-140", "লাঠি", "lathi (snake-killing and chase)", "PROP", "weapon",
  "33", "আটাশ", "19",
  "লাঠি নিয়ে এসে সাপের কোমরে দিয়েছে এক যা। … যুবককে লাঠিহস্তে দৌড়ে",
  "Only named weapon in the slice: (1) blows to the cobra's mid-body, (2) youths chasing conspirators. No knife, gun, sword, trishul.",
  "User asked 'weapons if any': lathi only, plus the cobra-in-handi. Do not arm the gerua babaji.",
  "SVG_PROP")
a("CH22-141", "বড়শী ও ছিপ", "fish-hook and rod", "PROP", "fishing",
  "32", "সাতাশ", "18",
  "উদাসীন বালক অবশ্য কোন দিনই 'ছিপ' হাতে নেয়নি",
  "Cousins hold borsi/chip; Balak never takes the rod. Visual rule: empty-handed child naming the catch.",
  "",
  "SVG_PROP")
a("CH22-142", "ঢিল", "clod/stone thrown at mango", "PROP", "clod",
  "32", "সাতাশ", "18",
  "একটা ঢিল নিয়ে সে ঠিক ঠিকই লাগিয়ে দিল",
  "Cousins' misses, Balak's single hit.",
  "",
  "SVG_PROP")
a("CH22-143", "আইডিন ও তুলা", "iodine and cotton", "PROP", "medicine",
  "31", "ছাব্বিশ", "18",
  "খেলা বন্ধ, ‘আইডিন' ও 'তুলার' ছড়াছড়ি",
  "After failed somersaults into thorns: iodine and cotton everywhere, plus guardian scolding.",
  "Period village medicine bottle + cotton, not a clinic.",
  "SVG_PROP")
a("CH22-144", "মাণি অর্ডার ও চিঠি", "money order and letters", "PROP", "mail",
  "32", "সাতাশ", "18",
  "মাণি অর্ডার আসা, চিঠি আসা, খবর আসা",
  "Prophecy montage objects after fruit-aiming: MO, letters, news of birth/marriage/illness/death/job/business/lawsuit.",
  "Paper props for a montage, not a post-office set (unless the steamer-station has a window).",
  "SVG_PROP")
a("CH22-145", "কাছারিতে টাকা গোনা", "coins being counted at the kachari", "PROP", "money",
  "27", "বাইশ", "14",
  "টাকা পয়সা গোনার শব্দ",
  "Sound that leaks across the lane; visual of rent-collection if the kachari interior is shown.",
  "",
  "SVG_PROP")

# ── RITUAL ────────────────────────────────────────────────────────────────
a("CH22-146", "দুর্গা প্রতিমা", "Durga pratima", "RITUAL", "pratima",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "সবেমাত্র বাড়ীর প্রতিমা বিসর্জ্জন দেওয়া হয়েছে।",
  "Never described pose-by-pose, but inescapable: house pratima, darpana-snan with the (substituted) fluid, anjali, visarjan on Bijoya just before the boat outing. 'বাড়ীর প্রতিমা' = the family's own image, not a barowari street idol.",
  "MISS-NOTHING item. Traditional household Durga with children, not a Kali reuse of Ep1. No book note of how many arms, whether Mahishasura is shown, or the chalchitra. Director must choose a Bikrampur household style. IMAGE_PROP cut-out on the mandap, not a photographic whole-set plate.",
  "IMAGE_PROP")
a("CH22-147", "দর্পণ-স্নান ও অঞ্জলি", "darpana-snan and anjali", "RITUAL", "puja_act",
  "29", "চব্বিশ", "16",
  "দর্পণ স্নানাদি পূজোর ক্রিয়া … যথারীতি স্নান ও অঞ্জলী প্রদান",
  "Sudhanshu does snan and anjali after the bazaar; the hidden fluid is used for the mirror-bath rites on Ashtami/Nabami.",
  "",
  "SVG_PROP")
a("CH22-148", "প্রতিমা বিসর্জন (বিজয়া)", "pratima visarjan on Bijoya", "RITUAL", "visarjan",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "বিসর্জনের পর বিজয়া সরবতের আমেজ … সবেমাত্র বাড়ীর প্রতিমা বিসর্জ্জন দেওয়া হয়েছে।",
  "Visarjan happens off the opening of ch পঁচিশ; ch চব্বিশ ends in the sharbat after it. Immersion water is the Bikrampur flood/khal/Padma-system — book does not name which water for this house's visarjan.",
  "Ep1 Kali puja was STOPPED, no visarjan of Kali. This is the first festival immersion in the series. Do not use the Padma station ghat by default without a director call; the boat outing is on a khal toward Holde after the house pratima is already gone.",
  "SVG_SET")
a("CH22-149", "সপ্তমী-অষ্টমী-নবমী-বিজয়া ক্রম", "Saptami–Ashtami–Nabami–Bijoya sequence", "RITUAL", "calendar",
  "29", "চব্বিশ", "16",
  "সপ্তমীর দিন ভোর পাঁচটা থেকে বেলা ছয়টা … অষ্টমী দিবসে … নবমীর দিনও … বিজয়ার দিন।",
  "Story clock of Ep16: Saptami dawn wait; Ashtami substitution; Nabami same; Bijoya reveal after visarjan.",
  "Keep the tithi labels in captions if used; the house lives by them.",
  "OTHER")
a("CH22-150", "পঞ্চমীর বক্তৃতা (গত বছর)", "last year's Panchami lecture", "RITUAL", "flashback",
  "29", "চব্বিশ", "16",
  "আদিটা হল গেল বছর পূজোর পঞ্চমীর দিন সকাল।",
  "Origin of the boys' dawn race: Shibhushan's talk on the virtues of doing puja work.",
  "Optional flashback; same mandap a year earlier.",
  "OTHER")
a("CH22-151", "নববস্ত্র দান", "gifting of new clothes at puja", "RITUAL", "gift",
  "29", "চব্বিশ", "16",
  "পূজোয় নববস্ত্র দান",
  "Herambanath's guest-dharma, visual of stacks of new cloth.",
  "",
  "SVG_PROP")
a("CH22-152", "উজু ও পাঁচ ওয়াক্ত নামাজ", "wudu and five-time namaz", "RITUAL", "namaz",
  "28", "তেইশ", "15",
  "প্রাতঃকৃত্য ও যথানিয়ম উজু করে নামাজের শেষে সে দৈনিক কাজ আরম্ভ করে",
  "Haji's daily rhythm. On the fireball morning he does pratahkritya then wades in to bathe, is interrupted by the descending ball.",
  "Show uju/snan at the kachari river, not a mosque interior (none is named).",
  "SVG_CHARACTER")
a("CH22-153", "পদতলে আত্মনিবেদন / দীক্ষা", "falling at the feet; prayer granted", "RITUAL", "surrender",
  "27;28", "বাইশ;তেইশ", "14;15",
  "আমি সেই বালকের পদতলে নিজেকে নিবেদন করে ধন্য হলাম। … পারের কড়ি প্রার্থনা করল। তারপর যথাসময়ে গোঁসাই তার প্রার্থনা পূর্ণ করলেন।",
  "Barada at dawn on the bank; Haji after the night tableau. Haji asks for the 'fare' (parer kori) — crossing-coin / passage — and it is granted in due time.",
  "No mantra-text to put on screen. Gesture: child standing, adult at feet, river or hut.",
  "SVG_CHARACTER")
a("CH22-154", "লক্ষ্মী-নারায়ণ অভিষেক, ভোগ, শনি-সত্যনারায়ণ পূজা", "Lakshmi-Narayan abhishek, bhog, Shani-Satyanarayan puja after rescue", "RITUAL", "thanksgiving",
  "30", "পঁচিশ", "17",
  "ঠাকুর লক্ষ্মী নারায়ণের অদ্ভুত কৃপায় এ যাত্রা রক্ষা পাওয়াতে তাঁরা বাড়ীতে এসে ঠাকুরের অভিষেক, বিশেষ পূজো, ভোগ ইত্যাদি দিলেন এবং বিশেষ সমারোহের সহিত শনি সত্যনারায়ণের পূজো দেওয়া হল।",
  "Home after the wreck: abhishek of the house Lakshmi-Narayan, special puja, bhog, and a pomp Shani-Satyanarayan. The Vedic house already has a thakur-ghar (ch এক, Charu's mother at the thakurghar).",
  "Reuse the Vedic thakur-ghar. Satyanarayan often uses a banana-leaf / sirni setup — book only says the names and সমারোহ.",
  "SHARED")
a("CH22-155", "লক্ষ্মীপূজার আগের দিন", "eve of Lakshmi puja", "RITUAL", "calendar",
  "31", "ছাব্বিশ", "18",
  "লক্ষ্মীপূজোর আগের দিন। সারা দেশ তখনও জলে ডোবা রয়েছে।",
  "Time-stamp of the play miracles: still flooded, puja-holiday cousins, empty house.",
  "Lakshmi puja itself is not shown, only the eve.",
  "OTHER")
a("CH22-156", "সান্ধ্য ক্লাশ / উপদেশ", "evening class and counsel", "RITUAL", "teaching",
  "33", "আটাশ", "19",
  "ব্রহ্মচারী মহারাজ নাকি সন্ধ্যাবেলা নিয়মিত ক্লাশ করেন। সবাইকে উপদেশ দেন",
  "Regular dusk teaching in the finale village; both youth groups attend once; then intimate tattva with inner devotees until only he remains.",
  "Not a school with slates (that's Labababu). A sitting of village people around a child.",
  "SVG_SET")
a("CH22-157", "প্রাতঃ ব্যায়াম ও নদী-বেড়ানো", "dawn exercise then river walk", "RITUAL", "exercise",
  "33", "আটাশ", "19",
  "বালক ব্রহ্মচারী ব্যায়াম শেষ করে সবে নদীর তীরে বেড়াতে এসেছেন",
  "Both finale mornings: exercise finished, walk to the Dhaleshwari ghat — where the goyena arrives, and where the chase ends.",
  "Keep exercise modest (stretch/dand) — book gives no asana list. Not a gym.",
  "SVG_CHARACTER")

# ── FOOD ──────────────────────────────────────────────────────────────────
a("CH22-158", "দুপুরের প্রসাদ-ভোজ", "midday prasad feast", "FOOD", "feast",
  "29", "চব্বিশ", "16",
  "দুপুরবেলা প্রসাদ গ্রহণ। এত বড় বিরাট ব্যাপার",
  "Huge sit-down; each mother oversees her own children. House-boys thought to get the better food; didima and sona-mama also feed the bhagineys well. Nani and Sarala are too puja-busy to watch their sons' plates.",
  "KHICHURI is not named. Do not default the prasad to khichuri-distribution; the named dishes are fish (hilsa kohl, prawn heads) and fruits/sweets. If khichuri is wanted as generic Durga bhog, that is a director add, not book canon.",
  "SVG_PROP")
a("CH22-159", "মুগের জালা, নারকেল, কলা, বাতাবী লেবু", "moong sweet, coconut, banana, pomelo", "FOOD", "prasad_fruit",
  "29", "চব্বিশ", "16",
  "মুগের জালা, নারকেল, কলা, আর বাতাবী লেবু ইত্যাদি পছন্দ করেন না।",
  "Village prasad Sudhanshu refuses.",
  "মুগের জালা = a moong preparation (often a set sweet/dalwa); keep it specific, not generic laddu.",
  "SVG_PROP")
a("CH22-160", "আপেল, নাশপাতি, আঙ্গুর", "apple, pear, grapes", "FOOD", "babu_fruit",
  "29", "চব্বিশ", "16",
  "যে কয়েক টুকরো আপেল, নেসপাতি, আঙ্গুর প্রভৃতি থাকত",
  "Town fruits, few pieces, taken by Sudhanshu for the little brothers. Marks imported/babu taste at a village puja.",
  "Period luxury fruit, not a full fruit-bowl every frame.",
  "SVG_PROP")
a("CH22-161", "কাঁচা হলুদ, এখোগুড়, চিরতার জল, মাঠা-মাখন", "raw turmeric, new jaggery, chirata water, buttermilk and butter", "FOOD", "tonic",
  "29", "চব্বিশ", "16",
  "সবাইকে কাঁচাহলুদ, এখোগুড়, চিরতার জল, তারপর মাঠা মাখন খাওয়ানো",
  "Shashibhushan's dawn health round for every child after face-wash and a walk.",
  "Small bowls, bitter chirata, pale matha — a medical-care still life, not a feast.",
  "SVG_PROP")
a("CH22-162", "বিজয়া সরবত", "Bijoya sharbat", "FOOD", "sharbat",
  "29", "চব্বিশ", "16",
  "বিজয়া সরবতের আমেজে বালকের রাঙ্গাদাদা ও অনেকেরই ঢুলুঢুলু ভাব।",
  "After visarjan; tipsy flushed faces; the confession scene. Bijoya forbids abuse.",
  "Glasses/bowls of sharbat, not labelled as alcohol, but the book is clear about ঢুলুঢুলু / neshahar amel.",
  "SVG_PROP")
a("CH22-163", "ভোগ (উদ্ধারের পর)", "thanksgiving bhog after the rescue", "FOOD", "bhog",
  "30", "পঁচিশ", "17",
  "অভিষেক, বিশেষ পূজো, ভোগ ইত্যাদি",
  "House bhog for Lakshmi-Narayan after they come home alive.",
  "Unspecified dishes; can rhyme with the prasad kitchen already built for Ep16.",
  "SVG_PROP")
a("CH22-164", "পান (ভাটিয়ালি গান)", "paan in Kunj's bhatiali", "FOOD", "paan",
  "30", "পঁচিশ", "17",
  "ঘাটে ডিঙ্গা লাগাইয়া বন্ধু পান খাইয়া যাও",
  "Sung, not necessarily served. Optional life-layer: a paan stain on a mallah's mouth.",
  "Song also names ডিঙ্গা — the only dingi in this slice, as lyric, not as the family boat.",
  "OTHER")
a("CH22-165", "পাকা আম (পাড়া)", "ripe mango knocked down", "FOOD", "mango",
  "32", "সাতাশ", "18",
  "সঙ্গে সঙ্গে আমটা মাটিতে পড়ে গেল।",
  "The aimed fruit falls on the hit.",
  "",
  "SVG_PROP")

# ── VEHICLE ───────────────────────────────────────────────────────────────
a("CH22-166", "সুরেন্দ্রের নূতন নৌকা (তিন মাল্লা)", "Surendra's new three-mallah boat", "VEHICLE", "passenger_boat",
  "30", "পঁচিশ", "17",
  "জামাই সুরেন্দ্র 'কৃষ্ণনগর' থেকে তিন মাল্লাই নৌকা নিয়ে এসেছে, প্রধান মাঝি কুঞ্জ। নৌকাটাও নূতন।",
  "New, large enough for the whole household (children, old, women). Chhoi, two galuis, chappar. Hits with কর্-কর্-করাৎ at Mandra haatkhola and sinks. NOT a mayurpankhi (that's the Ep11 dream boat). NOT a dingi (dingi is only in the song).",
  "Hero boat of Ep17. Build as a set with interior/exterior. Sinking must read as a large craft going down in a khal, not a toy.",
  "SVG_SET")
a("CH22-167", "বিরাট পশ্চিমী খালি নৌকা", "huge empty western-style rescue boat", "VEHICLE", "pashchimi_boat",
  "30", "পঁচিশ", "17",
  "একটা বিরাট পশ্চিমী খালি নৌকা এই নিমজ্জমান তরণীর পার্শ্বে দাঁড়িয়ে আছে এবং সবাইকে সেই নৌকাতে তুলে নিল।",
  "Appears in a moment beside the sinking boat, empty, 'pashchimi' (western-style — larger, possibly flatter/straighter than a Bengal chhoi-boat), takes everyone off. Then the whole event is over. No crew described.",
  "Miracle vehicle. Keep it visually OTHER than Surendra's chhoi-boat: bigger, emptier, western lines, no named mallahs. Do not make it a mayurpankhi or a steamer.",
  "SVG_SET")
a("CH22-168", "রাত-জেলে নৌকা", "night fishing boats", "VEHICLE", "fishing_boat",
  "28", "তেইশ", "15",
  "মৎস্য শিকারে রাত জেলে নৌকাগুলো",
  "Working fishing boats at the kachari river, last-night. Balak walks the water from boat to boat. Near-shore cluster too, where Haji stands in the water and hears.",
  "Dinghi/working scale. These are the closest thing to 'dingi' as real boats in this slice, though the book says নৌকা not ডিঙ্গি.",
  "SVG_PROP")
a("CH22-169", "হাজীর নৌকা (সন্ধ্যায় টেঁক)", "Haji's boat (evening, coins from the tek)", "VEHICLE", "boat",
  "28", "তেইশ", "15",
  "সন্ধ্যাবেলা নৌকা থেকে নামতে গিয়ে টেঁক থেকে দুটো টাকা নদীতে পড়ে যায়।",
  "The boat he disembarks at dusk; has a tek locker.",
  "Ordinary passenger/work boat, kachari river.",
  "SVG_PROP")
a("CH22-170", "আত্মীয়দের আগমন-নৌকা", "relatives' arrival boats at the maternal home", "VEHICLE", "boats",
  "29", "চব্বিশ", "16",
  "নৌকাবাহন অধিবাসীর দল … নৌকা নিয়ে বেড়াতে যাওয়া",
  "Festival arrivals across flooded Bikrampur, plus Shashibhushan's child-outing boats.",
  "Reuse generic East-Bengal boats; the jackfruit-boats of Mandra haat are a simile for bedding, but real kathal-boats live at Ep9 haat.",
  "SHARED")
a("CH22-171", "গয়না নৌকা", "goyena boat at the Dhaleshwari ghat", "VEHICLE", "goyena",
  "33", "আটাশ", "19",
  "নদীর ঘাটে একখানা গয়না নৌকা এসে ভিড়ল।",
  "Pre-dawn landing craft of the two conspirators. A goyena is a large river cargo/passenger boat, not a mayurpankhi, not a dingi, not a pashchimi yacht.",
  "Finale's antagonist vehicle. Distinct silhouette from Surendra's chhoi-boat and from the western rescue boat.",
  "SVG_SET")
a("CH22-172", "ক্ষমার নৌকা (বিদায়)", "boat that carries the forgiven conspirators away", "VEHICLE", "boat",
  "33", "আটাশ", "19",
  "ঠাকুর একখানা নৌকা করে গেরুয়াধারী ও শিখাধ্বজকে তুলে দিলেন।",
  "Balak has a boat brought and puts them on it. Could be the same goyena or another village boat — book says একখানা নৌকা, unspecified.",
  "May reuse the goyena. The gesture is sending away, not drowning (youths had threatened the Dhaleshwari).",
  "SVG_PROP")
a("CH22-173", "ষ্টীমার", "river steamer (missed)", "VEHICLE", "steamer",
  "32", "সাতাশ", "18",
  "ষ্টীমার মনে হয় পাবে না। … ষ্টীমার ফেল করে বাড়ী ফিরে এলুম।",
  "They do not catch it. Mixed/cargo steamer is already canon at Medinimandal Padma station (ch দুই: মেল ষ্টিমার ভিড়ে না, মিক্সড্ ও মাল জাহাজ).",
  "If this is the Padma station, SHARED with Ep1 geography. Show the steamer leaving or already gone — the gag is the miss.",
  "SHARED")
a("CH22-174", "ডিঙ্গা (গানের কথামাত্র)", "dingi — only in the bhatiali lyric", "VEHICLE", "dingi_lyric",
  "30", "পঁচিশ", "17",
  "ঘাটে ডিঙ্গা লাগাইয়া বন্ধু পান খাইয়া যাও",
  "The word ডিঙ্গা appears only inside Kunj majhi's song, not as a boat on the khal. The family craft is a large new chhoi-boat; the rescue is a pashchimi.",
  "Do not add a dingi as the sinking boat. Optional: a small dingi tied at a distant ghat as song-illustration, clearly not the hero boat.",
  "OTHER")
a("CH22-175", "ময়ূরপঙ্খী (এই স্লাইসে নেই)", "mayurpankhi — NOT in rows 27–33", "VEHICLE", "absent",
  "23", "আঠারো", "11",
  "একখানা ময়ুরপঙ্খী নৌকা ধীরে ধীরে ভেসে যাচ্ছে",
  "Mayurpankhi is the dream-boat of ch আঠারো (village bride, Ep11), not of Barada / Haji / Durga / sinking / play / prophecy / finale.",
  "User list asked for mayurpankhi in this census: it does not occur in rows 27–33. Do not put a peacock-prow on Surendra's boat, the pashchimi, or the goyena.",
  "OTHER")

# ── WEATHER / LIGHT / OTHER ───────────────────────────────────────────────
a("CH22-176", "মিঠে ভোরের বাতাস / মৃদুমন্দ বাতাস", "sweet dawn breeze; mild night wind", "WEATHER", "breeze",
  "29;30", "চব্বিশ;পঁচিশ", "16;17",
  "মিঠে মিঠে ভোরের বাতাস … মৃদু মৃদু বাতাস বইছে।",
  "Sharad air, not a kalboishakhi. Paddy waves; boat comfort until the hit.",
  "",
  "SVG_NATURE")
a("CH22-177", "বিক্রমপুরের শরৎ = বর্ষার নামান্তর", "Bikrampur autumn as monsoon-alias", "WEATHER", "monsoon_autumn",
  "29;31", "চব্বিশ;ছাব্বিশ", "16;18",
  "বিক্রমপুরের শরৎ বর্ষারই নামান্তর।",
  "The monsoon the user-list asked for: named as the true nature of Bikrampur Sharad. Water everywhere, boat-living, still flooded on Lakshmi-puja eve.",
  "Sky can be cloudless blue (also named) while land is monsoon. Do not choose one and drop the other.",
  "IMAGE_TEXTURE")
a("CH22-178", "জোর বাতাস (ধূপের ধোঁয়া)", "strong wind driving incense smoke", "WEATHER", "wind",
  "33", "আটাশ", "19",
  "জোর বাতাসে ধূপের ধোঁয়ায় সারা ঘর ভরে গেছে। ধোঁয়া চোখে লেগে ঠাকুরের অসুবিধে হচ্ছে।",
  "Finale night interior: wind + dhup = opaque room, which hides the thrown snake until the thud.",
  "Wind is story, not decoration — it is why the cobra is half-unseen.",
  "SVG_NATURE")
a("CH22-179", "আগুনের বল", "fireball (Balak as a ball of fire)", "LIGHT", "fireball",
  "28", "তেইশ", "15",
  "বিরাট বড় একটা আগুনের বল কাছারিবাড়ীর দিক্ থেকে নদীর দিকে আসছে।",
  "Huge fireball: kachari → river, Haji falls crying Allah, heat on his body brings him to; ball rises into the sky and vanishes; while he bathes it descends; then it is gone and Biru stands on the water. Long, fully waking, multiple angles — not a dream.",
  "Divine light of BAL-01–14 is usually a soft halo. This chapter authorises a large fireball manifestation for Ep15 only. Keep it warm-white/gold, not a weapon-blast; it becomes the child. Do not pulse it with breath (MOT-20).",
  "SVG_NATURE")
a("CH22-180", "দশমীর জ্যোৎস্না (আলো)", "Dashami moonlight as light", "LIGHT", "moon",
  "30", "পঁচিশ", "17",
  "দশমীর জ্যোৎস্না ফুটেছে … বেলে বেলে জ্যোৎস্নায়",
  "Light on faces, on paddy, on the khal, on the empty chatan, on the sudden western boat.",
  "Primary key-light of Ep17. No lanterns named on the boat.",
  "IMAGE_TEXTURE")
a("CH22-181", "স্পর্শের পুলক-আলো (বরদা)", "Barada's oneness at the touch", "LIGHT", "divine_touch",
  "27", "বাইশ", "14",
  "সেই স্পর্শের সাথে সাথে … এক আনিৰ্ব্বচনীয় আনন্দে আমার মন ভরে উঠল",
  "Hand-grasp on the water; fear gone; he feels himself in sky, wind, water, land, sand-grain. Then the hand releases and ordinary knowledge returns.",
  "Restrained brightening of Balak's halo/rim on this beat only (BAL, MOT-20). Do not flood the river with rings or rays.",
  "SVG_NATURE")
a("CH22-182", "বালকের ঊর্ধ্বগমন (ষাঁড়)", "Balak rising into the air", "LIGHT", "levitation",
  "31", "ছাব্বিশ", "18",
  "বালক ক্রমশঃ উপর দিকে উঠছে। … বীরু ঠাকুর উইড়া গেল",
  "He rises; the bull veers off; little Bhuiya hangs from his feet. After the thorn-somersault that was already a swing-past, not a fall.",
  "Second flight beat of Ep18. Keep contact: Bhuiya's hands on the feet (MOT never-float is for held babies; this is a miracle the book names as flying). No jewellery, no Krishna-pose in air.",
  "SVG_CHARACTER")
a("CH22-183", "কাঁটাবন-ডিগবাজী", "thorn-thicket somersault / swing-past", "OTHER", "miracle_leap",
  "31", "ছাব্বিশ", "18",
  "দোল খেয়ে যেন কাঁটাবন ছাড়িয়ে এসে পড়ল।",
  "He does not land in the thorns; he swings past. Cousins copy, tear themselves, iodine.",
  "Acting + path, not a prop.",
  "SVG_CHARACTER")
a("CH22-184", "নৌকা-ধাক্কা শব্দ (কর্-কর্-করাৎ)", "boat-hit (karr-karr-karaat)", "OTHER", "impact",
  "30", "পঁচিশ", "17",
  "নৌকাটা হঠাৎ কর্-কর্-করাৎ শব্দে থেমে গেল।",
  "Sudden stop against something in the khal at the empty haat (snag, hidden post, silt-bank — unnamed). Then sinking and the cry হায় হায়রে.",
  "Need a visual cause: underwater obstruction or a hidden stake at the chatan edge — book does not specify. Director choice; do not add a storm.",
  "SVG_PROP")
a("CH22-185", "ভাটিয়ালি গান", "bhatiali sung by Kunj", "OTHER", "song",
  "30", "পঁচিশ", "17",
  "কুঞ্জমাঝি ভাটিয়ালি সুরে গানে টান দিয়েছে",
  "Mood just before the wreck: ras songs at the prow, Kalidasa at the stern, bhatiali from the majhi, masi pointing at the haat.",
  "AUD cue, not a painted object. Three sound-layers on one boat.",
  "OTHER")
a("CH22-186", "অম্লমধুর রসের গান / কালিদাস আলোচনা", "ras songs at the prow; Kalidasa at the stern", "OTHER", "song_talk",
  "30", "পঁচিশ", "17",
  "অম্লমধুর রসের গান শুনাচ্ছিল। … দার্শনিক কর্ত্তারা সব দর্শন ভুলে গিয়ে কালিদাসের কাব্য আলোচনা করছিলেন।",
  "Two ends of the same boat: newlywed ras, elderly kavya. Visual blocking of the packed chhoi-boat.",
  "",
  "OTHER")
a("CH22-187", "হঠাৎ-ভবিষ্যদ্বাণী (জন্ম-বিবাহ-চাকরি-মামলা)", "prophecy montage: birth, marriage, job, lawsuit…", "OTHER", "prophecy",
  "32", "সাতাশ", "18",
  "জন্ম, বিবাহ, রোগ-শোক, মৃত্যু, চাকুরি, ব্যবসা, মামলা ইত্যাদি 'হঠাতে'র অন্তর্ভুক্ত হয়ে পড়ল",
  "After fish, steamer, mango: the 'hathat' field grows to money-orders, letters, news, then life-events, until the teasing cousins fall silent.",
  "Montage of small village visuals (a letter, a wedding conch, a sickbed, a kachari-paper) rather than new sets. Keep it children's-series light; death can be a lamp going out, not a corpse.",
  "SVG_PROP")
a("CH22-188", "নেংটি ছিঁড়ে ধলেশ্বরীতে ফেলা (হুমকি)", "threat to tear a langot into the Dhaleshwari", "OTHER", "threat",
  "33", "আটাশ", "19",
  "নেংটি ছিঁড়ে ধলেশ্বরীর জলে ফেলে দেবে।",
  "Yuvak Sangh's test: if the evening class is a fraud they will strip and dump him. They instead convert. The line gives the river a moral role before the ghat chase.",
  "Do not stage the threat; it is talk in a club meeting.",
  "OTHER")
a("CH22-189", "দুই যুব-দলের স্লোগান", "two youth slogans (Devi vs eat-drink-be-merry)", "OTHER", "text",
  "33", "আটাশ", "19",
  "যা দেবী সৰ্ব্বভূতেষু মাতৃরূপেন সংস্থিতা … In this century 'eat drink and be merry' should be the motto.",
  "The village's split, spoken. Sanskrit vs English is the costume of the two clubs.",
  "Optional wall-poster / club-sign, not required by the book.",
  "OTHER")
a("CH22-190", "পূজোর ভিড় / সারা বাড়ী গমগম", "festival house crowd", "PERSON", "crowd",
  "29", "চব্বিশ", "16",
  "বাড়ীর ছেলে, মেয়ে, জামাই, বৌ, নাতি নাতনী সবাই এসেছে।",
  "The Durga crowd the user-list asked for: kin from all over Bengal and India, dawn rush, anjali lines, midday feast, Bijoya sharbat. Not a public street pandal crowd — a packed private house.",
  "Reuse Vedic-house extras at a higher density than Ep1 Kali night.",
  "SVG_CHARACTER")
a("CH22-191", "হিমাংশু ও সিতাংশু", "Himangshu and Sitangshu", "PERSON", "child",
  "29", "চব্বিশ", "16",
  "হিমাংশু, সিতাংশুর জন্য স্বয়ং শশীভূষণ সদাই সজাগ।",
  "Two boys under Shashibhushan's special eye.",
  "Named children for the health-round / feast blocking.",
  "SVG_CHARACTER")
a("CH22-192", "দিদিমা ও সোনামামা", "didima and Sona-mama", "PERSON", "family",
  "29", "চব্বিশ", "16",
  "তাদের দিদিমা ও সোনামামা যখন তাদের জন্যও খাবার ভাল ব্যবস্থা করতেন",
  "Grandmother and 'golden mama' (Herambanath) making sure the bhagineys eat well.",
  "Didima of this house is the generation above Charu; may overlap Ep1's didima at the pond-ghat counsel.",
  "SHARED")
a("CH22-193", "সুরেনবাবু (পিতা, কাছারি সহকর্মী)", "Surenbabu named at the kachari", "PERSON", "family",
  "27;28", "বাইশ;তেইশ", "14;15",
  "সুরেনবাবুর পুত্র বীরু … কাছারির সুরেনবাবুর ছেলে বীরু",
  "Kachari people identify Balak as Surenbabu's son. Confirms the family is still the kachari-clerk household of Ep5–6, now with a teaching hut across the lane.",
  "Same Surendra. He need not appear in Ep14–15 if the hut scenes are Balak-and-visitors; the name is how Barada and Haji place the child.",
  "SHARED")
a("CH22-194", "কেঠো (ছেড়ে দেওয়া)", "ketho (small catch) released", "FAUNA", "fish",
  "28", "তেইশ", "15",
  "কেঠো ও জীবন্ত মাছ কিছু তাদের নিকট থাকলে তা জলে ছেড়ে দিয়ে যান",
  "Kalachand: gosain releases ketho and live fish every last-night, then pays. কেঠো = tiny leftover fish.",
  "With the live-fish beat.",
  "SVG_NATURE")
a("CH22-195", "পোষ্টঅফিস (হাজীর জমা)", "post office where Haji deposits coins", "PLACE", "post_office",
  "28", "তেইশ", "15",
  "বাকী চার আনা ধার করে টাকা পূর্ণ করে পোষ্টঅফিসে জামা রেখে দিত।",
  "Gossip: if given 12 annas baksheesh he borrows 4 annas and deposits a full rupee at the post office. Character colour; the night plot never goes there.",
  "Ujanchar/Krishnanagar already near a kachari; a small PO can be background. Medinimandal also has a PO (ch এক). Do not confuse the two villages.",
  "SVG_SET")
a("CH22-196", "নদীর বালুকণা (তত্ত্ব)", "sand-grain of the river (tattva image)", "GROUND", "sand",
  "27", "বাইশ", "14",
  "তোমাতে যা আছে সুর্য্যেও তা আছে, অগণিত তারকাতেও তা আছে—বালুকণাতেও তা আছে",
  "Teaching image: the grain of sand holds what the sun and stars hold. After the touch Barada feels himself in the sand-grain.",
  "Close-up of river sand as a thinking shot, not a new set.",
  "IMAGE_TEXTURE")
a("CH22-197", "অগণিত তারকা / সূর্য (তত্ত্ব)", "stars and sun in the tattva speech", "SKY", "stars",
  "27", "বাইশ", "14",
  "সুর্য্যেও তা আছে, অগণিত তারকাতেও তা আছে",
  "Spoken cosmic image during the hut teaching; the oneness-touch then makes Barada feel he is in the sky.",
  "Optional sky cutaway on the touch; keep it a wash, not a planetarium plate.",
  "IMAGE_TEXTURE")
a("CH22-198", "ঘর-ভরা ধোঁয়া", "room filled with incense smoke", "LIGHT", "smoke",
  "28;33", "তেইশ;আটাশ", "15;19",
  "ঘর ভরা ধোঁয়া—ভাল করে সব দেখা যায় না।",
  "Ep15: fragrant smoke of three dhupati (chandan, guggul, dhup). Ep19: wind-driven dhup, eyes sting, snake half-hidden, thud, then the black hood in the murk.",
  "Smoke is a visibility device in both night interiors. Not a dhuni fire.",
  "SVG_NATURE")
a("CH22-199", "নৌকার ছইয়ের অন্তরালে নববধূ", "new bride unseen inside the chhoi", "PERSON", "bride",
  "30", "পঁচিশ", "17",
  "ছইয়ের অন্তবর্তিনী নবপরিণীতা পত্নী",
  "She is inside the canopy; Sudhanshu sits outside at the galui singing to her; masi calls her out to see the haat, then the wreck.",
  "Ghomta likely (series GhomtaQA) — book does not specify the sari. Village bride of Ep11 was a dream; this is a living new bride on a real boat. Do not reuse the dream-sari without a director call.",
  "SVG_CHARACTER")
a("CH22-200", "ঠাকুরঘরের লক্ষ্মী-নারায়ণ", "house deities Lakshmi-Narayan", "RITUAL", "deity",
  "30", "পঁচিশ", "17",
  "ঠাকুর লক্ষ্মী নারায়ণের অদ্ভুত কৃপায়",
  "The household attributes the rescue to Lakshmi-Narayan and then does abhishek. Separate from the Durga pratima already immersed.",
  "Vedic thakur-ghar already has Govinda/Shiva play in Ep4. Adding Lakshmi-Narayan as the house's standing deities is book-canon here; do not replace Govinda, add a pair on the khat/shrine if the director agrees.",
  "IMAGE_PROP")

OUT = Path(r"C:\Dipankar\Balak_Thakur_Production\_asset_census\book_ch22_28.tsv")
with OUT.open("w", encoding="utf-8", newline="") as f:
    w = csv.writer(f, delimiter="\t", lineterminator="\n", quoting=csv.QUOTE_MINIMAL)
    w.writerow(COLS)
    for row in R:
        assert len(row) == 12, row[0]
        for cell in row:
            assert "\t" not in cell, row[0]
            assert "\n" not in cell, row[0]
        w.writerow(row)

print(f"rows={len(R)} file={OUT}")
places = [r for r in R if r[3] == "PLACE"]
print(f"PLACE_rows={len(places)}")
for p in places:
    print(f"  {p[0]}\t{p[1]}\t{p[2]}")
