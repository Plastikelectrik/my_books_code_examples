import platform
import sys
from pathlib import Path

import pygame

print("Python :", sys.version.split()[0])
print("System :", platform.system())
print("pygame :", pygame.version.ver)
images = list(Path("assets/images").glob("*.png"))
print("Images :", len(images), "found")
