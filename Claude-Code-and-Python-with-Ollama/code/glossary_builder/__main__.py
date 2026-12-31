"""python -m glossary_builder FILE TERM [TERM ...] : one entry per term."""

import sys
from pathlib import Path

from kit.model import Local

from .builder import define

if __name__ == "__main__":
    model = Local()
    text = Path(sys.argv[1]).read_text(encoding="utf-8")
    for term in sys.argv[2:]:
        answer, detail = define(term, text, model)
        if answer == "defined":
            print(f"{term}: {detail}")
        else:
            print(f"{term}: {answer}" + (f" ({detail})" if detail else ""))
