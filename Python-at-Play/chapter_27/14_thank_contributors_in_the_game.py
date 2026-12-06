from pathlib import Path

Path("CONTRIBUTORS.txt").write_text(
    "Nadia - design, code\nRavi - code, tests\n"
    "Mira - level 3\n", encoding="utf-8")

people = Path("CONTRIBUTORS.txt").read_text(encoding="utf-8")
for line in people.splitlines():
    name, role = line.split(" - ")
    print(f"{name:>8}  {role}")
