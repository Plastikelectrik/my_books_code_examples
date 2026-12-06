CREDITS = """\
| File | Author | License |
|---|---|---|
| images/hero_sheet.png | Lantern Pixel | CC0-1.0 |
| sounds/jump.wav | Lantern Pixel | CC0-1.0 |
| music/night.ogg | A. Composer | CC-BY-NC-4.0 |
"""

ALLOWED = {"CC0-1.0", "CC-BY-4.0", "CC-BY-SA-4.0", "MIT"}

for line in CREDITS.splitlines()[2:]:
    cells = line.strip("|").split("|")
    name, author, license_id = [c.strip() for c in cells]
    if license_id not in ALLOWED:
        print(f"{name}: {license_id} is not allowed")
