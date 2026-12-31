"""python -m shelf_labeler FILE : one category per product line."""

import sys
from pathlib import Path

from kit.model import Local

from .labeler import label

if __name__ == "__main__":
    model = Local()
    lines = Path(sys.argv[1]).read_text(encoding="utf-8").splitlines()
    for line in lines:
        if not line.strip():
            continue
        category, reason = label(line, model)
        print(f"{category:8} {line}" + (f"  ({reason})" if reason else ""))
