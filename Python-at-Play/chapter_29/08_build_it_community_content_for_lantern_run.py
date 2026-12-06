import json
import os
import zipfile
from pathlib import Path

os.environ["LANTERN_RUN_DATA"] = "test_user_data"
import pygame

import community
from settings import WIDTH
from ui import GOLD, Menu, draw_text

community.LANG.mkdir(exist_ok=True)
(community.LANG / "en.json").write_text(json.dumps(
    {"play": "Play", "levels": "Levels", "quit": "Quit",
     "count": "{count} levels available"}))
(community.LANG / "es.json").write_text(json.dumps(
    {"play": "Jugar", "levels": "Niveles", "quit": "Salir",
     "count": "{count} niveles disponibles"}))

community.USER_LEVELS.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(community.USER_LEVELS / "caves.zip", "w") as z:
    z.writestr("manifest.json", json.dumps(
        {"name": "Crystal Caves", "author": "mira-draws",
         "license": "CC-BY-4.0", "levels": ["cave1.txt"]}))
    z.writestr("cave1.txt", "..P..E.\n0000000\n")

levels = community.discover_levels()
for title, author, loader in levels:
    print(f"{title:22} {author:14} {len(loader().splitlines())} rows")

language = os.environ.get("LANG_CODE", "en")   # try "es"
tr = community.Translator(language)
pygame.init()
screen = pygame.display.set_mode((960, 540))
font, big = pygame.font.Font(None, 44), pygame.font.Font(None, 96)
menu = Menu(font, [tr("play"), tr("levels"), tr("quit")], (480, 330))
running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
    screen.fill((24, 22, 48))
    draw_text(screen, big, "LANTERN RUN", GOLD,
              center=(WIDTH // 2, 140))
    draw_text(screen, font, tr("count", count=len(levels)),
              center=(WIDTH // 2, 210))
    menu.draw(screen)
    pygame.display.flip()
pygame.quit()
