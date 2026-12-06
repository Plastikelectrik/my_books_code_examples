# check_level.py - find common mistakes in level files
import sys
from pathlib import Path

LEVELS = Path("assets/levels")
SOLID = "01235"
MAX_GAP = 4         # widest jumpable gap, in tiles (Recipe 15.1)


def landable(rows, col):
    """Solid ground, or a platform up to 4 tiles above it."""
    ground = len(rows) - 2
    return any(col < len(rows[r]) and rows[r][col] in SOLID
               for r in range(max(0, ground - 4), ground + 1))


def check_level(text):
    rows = text.splitlines()
    problems = []
    width = len(rows[0])
    for number, row in enumerate(rows):
        if len(row) != width:
            problems.append(f"row {number} has {len(row)} columns, "
                            f"not {width}")
    found = "".join(rows)
    for char, name in (("P", "start"), ("E", "exit")):
        if found.count(char) != 1:
            problems.append(f"needs exactly one {name} ({char})")
    if "L" not in found:
        problems.append("has no lanterns")

    for r, row in enumerate(rows[:-1]):
        for c, char in enumerate(row):
            below = rows[r + 1][c] if c < len(rows[r + 1]) else "."
            if char in "PSE" and below not in SOLID:
                problems.append(f"{char} at column {c} is not "
                                "standing on solid ground")

    gap = 0
    for c in range(width + 1):
        if c == width or landable(rows, c):
            if gap > MAX_GAP:
                problems.append(f"gap of {gap} tiles ends at "
                                f"column {c}")
            gap = 0
        else:
            gap += 1
    return problems


if __name__ == "__main__":
    found = sorted(p.name for p in LEVELS.glob("*.txt"))
    names = sys.argv[1:] or found
    for name in names:
        text = (LEVELS / name).read_text(encoding="utf-8")
        problems = check_level(text)
        print(f"{name}: {len(problems)} problem(s)")
        for problem in problems:
            print("  -", problem)
