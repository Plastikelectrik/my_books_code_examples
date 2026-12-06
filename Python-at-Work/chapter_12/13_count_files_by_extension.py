from collections import Counter
from pathlib import Path

counts = Counter(p.suffix.lower() or "(none)"
                 for p in Path("Archive").rglob("*")
                 if p.is_file())
for ext, n in counts.most_common():
    print(f"{ext:<8}{n:>4}")
