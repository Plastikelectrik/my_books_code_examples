"""python -m photo_librarian build FOLDER | find "words"."""

import sys
from pathlib import Path

from kit.model import Local, Trouble

from .index import build, embed, load, save, search
from .looking import look


def main(args):
    if args[:1] == ["build"]:
        folder = Path(args[1])
        tagged = {}
        for path in sorted(folder.glob("*.jp*g")):
            try:
                tagged[path.name] = look(path, Local())
            except Trouble as error:
                print(f"{path.name}: {error}")
        save(build(tagged, embed), folder / "index.json")
        for name, tags in tagged.items():
            print(f"{name:18} {', '.join(tags)}")
        return 0
    if args[:1] == ["find"]:
        index = load(Path(args[1]) / "index.json")
        for name, score in search(
            " ".join(args[2:]), index, embed
        ):
            print(f"{score:6.3f}  {name}")
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
