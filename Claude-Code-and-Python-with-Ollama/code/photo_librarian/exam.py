"""python -m photo_librarian.exam: eight photographs, a real model.

The truth is written by us, looking at each photograph.
"""

import sys
from pathlib import Path

from kit.exam import Exam
from kit.model import Local, Trouble

from .index import build, embed, search
from .looking import look

ANY_OF = {  # file: one of these words must be found
    "01_pagoda.jpg": {"building", "temple"},
    "02_dahlia.jpg": {"flower", "plant"},
    "03_rocket.jpg": {"rocket", "aircraft", "space"},
    "04_astronaut.jpg": {"person", "face", "clothing"},
    "05_coffee.jpg": {"cup", "food", "table"},
    "06_cat.jpg": {"cat", "animal"},
    "07_bricks.jpg": {"texture", "pattern"},
    "08_grass.jpg": {"texture", "grass", "pattern"},
}
NEVER = {  # file: these words must not be given
    "02_dahlia.jpg": {"person", "animal", "night"},
    "08_grass.jpg": {"night"},
    "05_coffee.jpg": {"animal"},
    "06_cat.jpg": {"person"},
    "03_rocket.jpg": {"person"},
}
QUERIES = [  # words of a search, and the photograph that must come first
    ("cat", "06_cat.jpg"),
    ("rocket launch", "03_rocket.jpg"),
    ("flower", "02_dahlia.jpg"),
    ("astronaut", "04_astronaut.jpg"),
    ("temple building", "01_pagoda.jpg"),
    ("coffee cup", "05_coffee.jpg"),
]

if __name__ == "__main__":
    exam, model = Exam("photo librarian"), Local()
    folder = Path(__file__).parent / "samples"
    tagged = {}
    for path in sorted(folder.glob("*.jpg")):
        try:
            tagged[path.name] = look(path, model)
        except Trouble as error:
            tagged[path.name] = []
            print(f"{path.name}: {error}")
    for name in ANY_OF:
        tags = set(tagged.get(name, []))
        print(f"{name:18} {', '.join(sorted(tags))}")
        exam.check(
            "found", name, bool(tags & ANY_OF[name]), True
        )
        if name in NEVER:
            exam.check(
                "no false word",
                name,
                bool(tags & NEVER[name]),
                False,
            )
    index = build(
        {n: t for n, t in tagged.items() if t}, embed
    )
    for query, want in QUERIES:
        top = search(query, index, embed, top=1)[0][0]
        print(f"{query:18} -> {top}")
        exam.check("search first", query, top, want)
    sys.exit(
        not exam.report(
            found=8,
            **{"no false word": 4, "search first": 6},
        )
    )
