"""Pull short quotes around place/architecture words from BOOK_FULL.txt."""
import re
from pathlib import Path

text = Path(__file__).with_name("BOOK_FULL.txt").read_text(encoding="utf-8")
chunks = re.split(r"={80}\nROW (\d+) \|", text)
rows = {}
i = 1
while i < len(chunks):
    rows[int(chunks[i])] = chunks[i + 1]
    i += 2

# Chapter titles
titles = {}
for n, body in rows.items():
    m = re.match(r"CHAPTER_LABEL=(.*?) \| TITLE=(.*?)\n", body)
    titles[n] = (m.group(1) if m else "", m.group(2) if m else "")

WORDS = [
    "পাঠশালা", "টিনের", "চেচালা", "চৌচালা", "বাংলো", "কাছারি", "কাছারী", "সেরেস্তা",
    "ঢেকী", "বৈদিক বাড়ী", "বৈদিক বাড়ি", "উজানচর", "কৃষ্ণনগর", "মেদিনীমণ্ডল",
    "মাতুলালয়", "পুকুর", "পদ্মা", "ঘাট", "হাট", "গয়ালী", "মান্দ্রা", "ময়নামতী",
    "ফকির", "মণ্ডপ", "ঠাকুরঘর", "রান্নাঘর", "গোয়াল", "বারান্দা", "উঠান",
    "নৌকা", "খাল", "বাঁধ", "বিল", "ডোবা", "মাঠ", "বাজার", "ষ্টেশন", "টোল", "মক্তব",
    "হাইস্কুল", "স্কুল", "পোষ্টঅফিস", "কুঁড়ে", "ভিটি", "খুঁটি", "মাধবীলতা",
    "জমিদার", "নায়েব", "রূপবাবু", "লববাবু", "আনন্দ মাষ্টার", "ইন্সপেক্টর",
    "দেবদারু", "আম ", "বট", "তুলসী", "শিউলি", "জবা", "কলাবাগিচা", "শশা",
    "গাভী", "কচ্ছপ", "গোসাপ", "গো-সাপ", "খড়ম", "চাটাই", "গাছা", "মাচা",
    "দুর্গা", "গোমূত্র", "ধূপ", "ঢাক", "উলু", "কালী", "শিবলিঙ্গ", "গোবিন্দ",
    "নারিকেল", "চিড়া", "লজেন্স", "মার্বেল", "গামছা", "ঘোমটা", "গেরুয়া",
    "সোয়ারী", "ডুলি", "পাল্কী", "জুতো", "ষ্টিমার", "জাহাজ", "কাঁঠাল", "নিম",
    "ধান", "খেত", "বৃষ্টি", "মেঘ", "চাঁদ", "ফুল", "বেড়া", "ইট", "খড়",
]

out_lines = ["row\tchapter\tterm\tquote"]
for n, body in sorted(rows.items()):
    if n < 5:
        continue
    chap, title = titles.get(n, ("", ""))
    # flatten newlines for quotes
    flat = re.sub(r"\s+", " ", body)
    for w in WORDS:
        start = 0
        seen = 0
        while seen < 3:
            i = flat.find(w, start)
            if i < 0:
                break
            a = max(0, i - 70)
            b = min(len(flat), i + len(w) + 90)
            q = flat[a:b].replace("\t", " ")
            out_lines.append(f"{n}\t{chap}\t{w}\t{q}")
            start = i + len(w)
            seen += 1

Path(__file__).with_name("place_quotes.tsv").write_text("\n".join(out_lines), encoding="utf-8")
print("quotes", len(out_lines) - 1)
