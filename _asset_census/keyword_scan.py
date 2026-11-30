# Keyword scan of BOOK_FULL.txt for visual nouns (Bengali). Completeness check for agent TSVs.
import re
from collections import defaultdict
from pathlib import Path

text = Path(__file__).with_name("BOOK_FULL.txt").read_text(encoding="utf-8")

# Split into rows
chunks = re.split(r"={80}\nROW (\d+) \|", text)
# chunks[0] preamble; then pairs (rownum, rest)
rows = {}
i = 1
while i < len(chunks):
    n = int(chunks[i])
    body = chunks[i + 1]
    rows[n] = body
    i += 2

TERMS = [
    # places / architecture
    "পাঠশালা", "টিন", "চৌচালা", "বাংলো", "কাছারি", "কাছারী", "ঢেকী", "বৈদিক",
    "উজানচর", "কৃষ্ণনগর", "মেদিনীমণ্ডল", "মাতুল", "পুকুর", "পদ্মা", "ঘাট",
    "হাট", "গয়ালী", "মান্দ্রা", "ময়নামতী", "আস্তানা", "মাজার", "দরগা",
    "কুঁড়ে", "কুটির", "ঘর", "বারান্দা", "উঠান", "অলিন্দ", "চাল", "খড়",
    "ইট", "পিলসুজ", "পিলপা", "প্লাটফর্ম", "মাচা", "গাছা", "চাটাই", "বেড়া",
    "আঙিনা", "গোয়াল", "রান্নাঘর", "রান্না", "উনুন", "চুলো", "ঠাকুরঘর",
    "মন্দির", "মণ্ডপ", "প্যান্ডেল", "দালান", "পিলার", "স্তম্ভ", "কপাট",
    "জানালা", "দরজা", "সিঁড়ি", "ভেড়ি", "বাঁধ", "খাল", "বিল", "ডোবা",
    "মাঠ", "পথ", "রাস্তা", "অলিগলি", "বাগান",
    # trees plants
    "আম", "কাঁঠাল", "কলা", "নারিকেল", "নারকেল", "বাঁশ", "বট", "অশ্বত্থ",
    "দেবদারু", "জাম", "জামরুল", "তুলসী", "শিউলি", "শিবলিঙ্গ", "মন্দার",
    "জবা", "পদ্ম", "শালুক", "কাশ", "দূর্বা", "ঘাস", "লতা", "গুল্ম",
    "সুপারি", "পান", "হিজল", "শিমুল", "পলাশ", "কদম", "নিম", "অশোক",
    "বেল", "তাল", "খেজুর", "আখ", "ধান", "খেত",
    # fauna
    "গাভী", "গোরু", "বাছুর", "কচ্ছপ", "কাছিম", "সাপ", "গোসাপ", "গো-সাপ",
    "কুকুর", "ছাগল", "মুরগি", "হাঁস", "মাছ", "পোকা", "পিঁপড়া", "প্রজাপতি",
    "জোনাকি", "কাক", "চড়ুই", "বক", "মাছরাঙা", "শালিক",
    # props ritual
    "খড়ম", "খাড়ম", "চাপ্পল", "জুতো", "বেত", "কঞ্চি", "শ্ল্যাট", "স্লেট",
    "খড়ি", "কলম", "দোয়াত", "পুঁথি", "খাতা", "মূর্তি", "শিব", "গোবিন্দ",
    "দুর্গা", "কালী", "প্রদীপ", "দীপ", "ধূপ", "ধুনা", "শাঁখ", "ঘণ্টা",
    "ঢাক", "কাসর", "উলু", "নারিকেলোদক", "নারিকেল", "কলাপাতা", "থালা",
    "বাটি", "কলসি", "ঘটি", "লোটা", "হাড়ি", "কড়াই", "দাল", "ভাত",
    "চিঁড়ে", "চিড়া", "মুড়ি", "লজেন্স", "মার্বেল", "কাঁচি", "বল",
    "টাকা", "টাকার নোট", "পয়সা", "দু'আনা", "গামছা", "মাদুর", "আসন",
    "কামড়", "জামা", "ধুতি", "পাঞ্জাবি", "শাড়ি", "ঘোমটা", "আঁচল",
    "গেরুয়া", "খাকি", "ফেজ", "পাগড়ি", "টুপি", "ইন্সপেক্টর",
    "নৌকা", "ডিঙি", "ময়ূরপঙ্খী", "স্টিমার", "জাহাজ",
    "খড়ের গাদা", "খেয়ার", "দড়ি", "দোলা", "পালকি",
    "গোমূত্র", "প্রসাদ", "খিচুড়ি", "ভোগ", "নৈবেদ্য",
    "আকাশ", "মেঘ", "বৃষ্টি", "চাঁদ", "সূর্য", "ঝড়", "বন্যা",
    "ফুল", "পাতা", "শিকড়", "ছায়া",
]

hits = defaultdict(list)
for term in TERMS:
    if " " in term and term.strip() == "ত dist":
        continue
    for n, body in rows.items():
        if n < 5:
            continue
        if term in body:
            # count
            c = body.count(term)
            hits[term].append((n, c))

out = Path(__file__).with_name("keyword_hits.tsv")
lines = ["term\trows\ttotal_count\trow_list"]
for term in TERMS:
    if term not in hits:
        lines.append(f"{term}\t0\t0\t")
        continue
    xs = hits[term]
    total = sum(c for _, c in xs)
    rowlist = ",".join(str(n) for n, _ in xs)
    lines.append(f"{term}\t{len(xs)}\t{total}\t{rowlist}")
out.write_text("\n".join(lines), encoding="utf-8")
print("terms", len(TERMS), "hit", sum(1 for t in TERMS if t in hits), "miss", sum(1 for t in TERMS if t not in hits))
miss = [t for t in TERMS if t not in hits]
print("MISS:", ", ".join(miss[:80]))
