"""python -m privacy_redactor FILE.txt : asks about each proposed name."""

import sys
from pathlib import Path

from kit.model import Local, Trouble

from .redact import propose, redact
from .review import review

if __name__ == "__main__":
    model = Local()
    for number, line in enumerate(
        Path(sys.argv[1])
        .read_text(encoding="utf-8")
        .splitlines(),
        1,
    ):
        if not line.strip():
            continue
        try:
            text, names, _, doubts = propose(line, model)
        except Trouble as error:
            print(f"{number}: DOUBT {error}")
            continue
        keep = review(names) if names else []
        out, _, _ = redact(line, model, keep=keep)
        print(f"{number}: {out}")
        for d in doubts:
            print(f"   doubt: {d}")
