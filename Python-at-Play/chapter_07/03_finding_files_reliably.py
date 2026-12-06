from pathlib import Path

HERE = Path(__file__).parent
IMAGES = HERE / "assets" / "images"
SOUNDS = HERE / "assets" / "sounds"
print(IMAGES.name, SOUNDS.name)
