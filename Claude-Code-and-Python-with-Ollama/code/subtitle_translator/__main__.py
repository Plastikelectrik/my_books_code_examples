"""python -m subtitle_translator IN.srt OUT.srt [Spanish] [Name ...]"""

import sys

from kit.model import Local

from .srt import load, write
from .translate import translate

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(2)
    target = sys.argv[3] if len(sys.argv) > 3 else "Spanish"
    names = sys.argv[4:] or ["Verel", "Old Gate"]
    model, out, doubts = Local(), [], []
    for cue in load(sys.argv[1]):
        new, found = translate(cue, model, target, names)
        out.append(new)
        for f in found:
            doubts.append(f"cue {cue.number}: {f}")
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(write(out))
    print(f"Written {sys.argv[2]}. Doubts: {len(doubts)}")
    for d in doubts:
        print("  ", d)
