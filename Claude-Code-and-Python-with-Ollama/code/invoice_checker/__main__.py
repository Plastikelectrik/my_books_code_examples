"""python -m invoice_checker FILE : the total and the sum check, one invoice per block.

Blocks are separated by a line with three dashes.
"""

import sys
from pathlib import Path

from kit.model import Local

from .checker import find_total, verdict

if __name__ == "__main__":
    model = Local()
    text = Path(sys.argv[1]).read_text(encoding="utf-8")
    for number, block in enumerate(text.split("\n---\n"), start=1):
        if not block.strip():
            continue
        total, reason = find_total(block, model)
        shown = total if total is not None else f"doubt ({reason})"
        print(f"invoice {number}: total {shown}, {verdict(block, total)}")
