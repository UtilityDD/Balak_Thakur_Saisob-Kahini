import pandas as pd
from pathlib import Path

out = Path(__file__).resolve().parent
df = pd.read_excel(r"C:\Dipankar\Balak_Thakur_Production\book.xlsx", header=None)
lines = []
for i, row in df.iterrows():
    title = "" if pd.isna(row[0]) else str(row[0])
    chap = "" if pd.isna(row[2]) else str(row[2])
    body = "" if pd.isna(row[3]) else str(row[3])
    lines.append("=" * 80)
    lines.append(f"ROW {i:02d} | CHAPTER_LABEL={chap} | TITLE={title.replace(chr(10), ' ')}")
    lines.append("=" * 80)
    lines.append(body)
    lines.append("")
(out / "BOOK_FULL.txt").write_text("\n".join(lines), encoding="utf-8")
print("wrote", out / "BOOK_FULL.txt", "chars", (out / "BOOK_FULL.txt").stat().st_size)
