# project_stats.py - numbers for your portfolio and README
from pathlib import Path


def count_lines(paths):
    total = 0
    for path in paths:
        for line in path.read_text(encoding="utf-8").splitlines():
            if line.strip() and not line.strip().startswith("#"):
                total += 1
    return total


root = Path(".")
code = [p for p in root.glob("*.py") if not p.name.startswith("test_")]
tests = list(root.glob("test_*.py")) + list(root.glob("tests/*.py"))
test_count = sum(p.read_text(encoding="utf-8").count("\ndef test_")
                 for p in tests)
levels = list(root.glob("assets/levels/*.txt"))

print(f"{len(code)} modules, {count_lines(code)} lines of code")
print(f"{test_count} test functions in {len(tests)} files")
print(f"{len(levels)} levels")
