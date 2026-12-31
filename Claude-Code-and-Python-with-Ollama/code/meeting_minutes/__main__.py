"""python -m meeting_minutes draft TRANSCRIPT | final DRAFT"""

import sys
from pathlib import Path

from kit.model import Local

from .draft import draft, final
from .transcript import read_transcript

if __name__ == "__main__":
    order, name = sys.argv[1:3]
    text = Path(name).read_text(encoding="utf-8")
    if order == "draft":
        turns = read_transcript(text)
        print(
            draft(turns, Local(), Path(name).stem), end=""
        )
    else:
        print(final(text), end="")
