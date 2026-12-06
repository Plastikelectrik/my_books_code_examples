# settings.py - shared constants for Lantern Run
from pathlib import Path

WIDTH, HEIGHT = 960, 540
FPS = 60
TILE = 32

HERE = Path(__file__).parent
IMAGES = HERE / "assets" / "images"
SOUNDS = HERE / "assets" / "sounds"
LEVELS = HERE / "assets" / "levels"

SOLID = "01235"        # tiles you can stand on and bump into
HAZARD = "4"           # tiles that hurt
TILE_INDEX = {"0": 0, "1": 1, "2": 2, "3": 3, "4": 4, "5": 5}

SKY = (24, 22, 48)
WHITE, GOLD = (245, 245, 250), (250, 200, 70)
