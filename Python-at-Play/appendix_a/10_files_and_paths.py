from pathlib import Path

folder = Path("notes")
folder.mkdir(exist_ok=True)
path = folder / "level_ideas.txt"
path.write_text("slimes under platforms\n", encoding="utf-8")
print(path.name, path.suffix, path.read_text(encoding="utf-8").strip())
