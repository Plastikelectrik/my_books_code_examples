import re
from pathlib import Path

Path("assets/images/Hero.png").touch()          # a deliberate mistake
code = 'load(IMAGES / "hero.png"); load(IMAGES / "tiles.png")'

real = {p.name for p in Path("assets").rglob("*") if p.is_file()}
lower = {name.lower(): name for name in real}
for name in re.findall(r'"([\w.-]+\.(?:png|wav|ogg|txt))"', code):
    if name not in real and name.lower() in lower:
        print(f"{name!r} should be {lower[name.lower()]!r}")
