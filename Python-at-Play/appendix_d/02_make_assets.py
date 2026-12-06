"""make_assets.py - placeholder art and sound.

Run it once from your project folder:  python make_assets.py
Everything it creates is released under CC0 (public domain).
"""
import math
import random
import struct
import wave
from pathlib import Path

import pygame

pygame.init()
IMG = Path("assets/images")
SND = Path("assets/sounds")
LVL = Path("assets/levels")
for folder in (IMG, SND, LVL):
    folder.mkdir(parents=True, exist_ok=True)

VIOLET, DARK_VIOLET = (110, 80, 200), (70, 45, 140)
CORAL, DARK_CORAL = (240, 110, 60), (180, 70, 35)
GOLD, DARK_GOLD = (250, 200, 70), (200, 140, 30)
GRASS, DIRT = (90, 190, 90), (140, 90, 60)
STONE = (120, 120, 140)
WHITE, BLACK = (245, 245, 250), (20, 18, 30)
SLIME, SKIN = (110, 210, 150), (250, 210, 170)


def canvas(w, h):
    return pygame.Surface((w, h), pygame.SRCALPHA)


def save(surface, name):
    pygame.image.save(surface, IMG / name)


# --- Bounce Duel ------------------------------------------
ball = canvas(16, 16)
pygame.draw.circle(ball, WHITE, (8, 8), 8)
save(ball, "ball.png")

paddle = canvas(12, 80)
pygame.draw.rect(paddle, VIOLET, (0, 0, 12, 80),
                 border_radius=5)
save(paddle, "paddle.png")

# --- Star Courier -----------------------------------------
ship = canvas(40, 40)
pygame.draw.polygon(ship, DARK_VIOLET,
                    [(20, 2), (36, 36), (20, 28), (4, 36)])
pygame.draw.polygon(ship, VIOLET,
                    [(20, 6), (32, 32), (20, 25), (8, 32)])
pygame.draw.circle(ship, (170, 220, 255), (20, 17), 4)
save(ship, "ship.png")

crate = canvas(24, 24)
pygame.draw.rect(crate, CORAL, (0, 0, 24, 24),
                 border_radius=3)
pygame.draw.line(crate, DARK_CORAL, (3, 3), (20, 20), 2)
pygame.draw.line(crate, DARK_CORAL, (20, 3), (3, 20), 2)
save(crate, "crate.png")

random.seed(7)
rock = canvas(44, 44)
points = []
for i in range(11):
    angle = i / 11 * math.tau
    r = random.uniform(16, 21)
    points.append((22 + r * math.cos(angle),
                   22 + r * math.sin(angle)))
pygame.draw.polygon(rock, STONE, points)
pygame.draw.circle(rock, (90, 90, 110), (16, 16), 4)
pygame.draw.circle(rock, (90, 90, 110), (28, 26), 5)
save(rock, "asteroid.png")

sky = pygame.Surface((800, 600))
sky.fill((24, 22, 48))
for _ in range(200):
    x, y = random.randrange(800), random.randrange(600)
    shade = random.choice([110, 160, 230])
    sky.set_at((x, y), (shade, shade, shade))
save(sky, "starfield.png")

coins = canvas(16 * 6, 16)
for f in range(6):
    width = max(2, int(14 * abs(math.cos(f / 6 * math.pi))))
    rect = pygame.Rect(0, 0, width, 14)
    rect.center = (f * 16 + 8, 8)
    pygame.draw.ellipse(coins, GOLD, rect)
save(coins, "coin_sheet.png")

boom = canvas(48 * 8, 48)
for f in range(8):
    t = f / 7
    fade = int(255 * (1 - t))
    center = (f * 48 + 24, 24)
    pygame.draw.circle(boom, (*CORAL, fade), center,
                       int(6 + 18 * t))
    pygame.draw.circle(boom, (*GOLD, fade), center,
                       int(4 + 12 * t))
save(boom, "explosion_sheet.png")

# --- Lantern Run ------------------------------------------
def hero_frame(pose, f):
    s = canvas(32, 32)
    bob = 1 if pose == "idle" and f % 2 else 0
    step = [0, 2, 3, 2, 0, -1][f % 6] if pose == "run" else 0
    s.fill(DARK_VIOLET, (9, 12 + bob, 14, 12))
    s.fill(SKIN, (10, 3 + bob, 12, 10))
    s.fill(BLACK, (17, 7 + bob, 2, 3))
    s.fill(DARK_VIOLET, (9, 1 + bob, 14, 4))
    s.fill(BLACK, (11 + step, 24, 4, 7))
    s.fill(BLACK, (18 - step, 24, 4, 7))
    s.fill(GOLD, (24, 17 + bob, 5, 6))
    return s


hero = canvas(32 * 6, 32 * 3)
for f in range(4):
    hero.blit(hero_frame("idle", f), (f * 32, 0))
for f in range(6):
    hero.blit(hero_frame("run", f), (f * 32, 32))
for f in range(2):
    hero.blit(hero_frame("jump", f), (f * 32, 64))
save(hero, "hero_sheet.png")

tiles = canvas(32 * 6, 32)
tiles.fill(DIRT, (0, 0, 64, 32))           # 0 grass, 1 dirt
tiles.fill(GRASS, (0, 0, 32, 9))
tiles.fill(STONE, (64, 0, 32, 32))          # 2 stone
pygame.draw.rect(tiles, (80, 80, 100), (64, 0, 32, 32), 2)
tiles.fill(CORAL, (96, 0, 32, 8))           # 3 platform
for i in range(4):                          # 4 spikes
    x = 128 + i * 8
    pygame.draw.polygon(tiles, WHITE,
                        [(x, 32), (x + 4, 18), (x + 8, 32)])
tiles.fill((150, 70, 60), (160, 0, 32, 32))  # 5 brick
save(tiles, "tiles.png")

slimes = canvas(64, 32)
for f, height in enumerate((18, 15)):
    body = pygame.Rect(f * 32 + 3, 32 - height, 26, height)
    pygame.draw.ellipse(slimes, SLIME, body)
    slimes.fill(BLACK, (f * 32 + 11, 37 - height, 3, 4))
    slimes.fill(BLACK, (f * 32 + 18, 37 - height, 3, 4))
save(slimes, "slime_sheet.png")

lantern = canvas(16, 24)
pygame.draw.circle(lantern, (*GOLD, 70), (8, 14), 8)
lantern.fill(GOLD, (4, 6, 8, 12))
lantern.fill(DARK_GOLD, (5, 2, 6, 3))
save(lantern, "lantern.png")

night = pygame.Surface((960, 540))
for y in range(540):
    k = y / 540
    color = (int(24 + 40 * k), int(22 + 30 * k),
             int(48 + 50 * k))
    night.fill(color, (0, y, 960, 1))
save(night, "night_sky.png")

# --- Sounds -----------------------------------------------
RATE = 22050


def write_wav(name, samples):
    with wave.open(str(SND / name), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        data = b"".join(struct.pack("<h", int(s * 30000))
                        for s in samples)
        w.writeframes(data)


def beep(start_hz, end_hz, seconds, volume=0.3):
    n = int(RATE * seconds)
    phase, out = 0.0, []
    for i in range(n):
        t = i / n
        phase += (start_hz + (end_hz - start_hz) * t) / RATE
        square = 1 if math.sin(math.tau * phase) >= 0 else -1
        out.append(volume * (1 - t) ** 2 * square)
    return out


write_wav("bounce.wav", beep(520, 440, 0.07))
write_wav("jump.wav", beep(300, 700, 0.18))
write_wav("coin.wav", beep(900, 900, 0.06)
          + beep(1350, 1350, 0.14))
write_wav("hit.wav", beep(220, 80, 0.2))
noise = [random.uniform(-0.6, 0.6) * (1 - i / 11025) ** 2
         for i in range(11025)]
write_wav("explosion.wav", noise)

melody = [262, 330, 392, 523, 392, 330, 294, 349]
song = []
for k in range(32):
    song += beep(melody[k % 8], melody[k % 8], 0.25, 0.12)
write_wav("music.wav", song)

# --- Levels -----------------------------------------------
LEVEL_1 = """\
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
...........................................L................
..........L.....................L.........333...............
.........333..........L........333..........................
....................33333...........................L.......
..P..........L................S.......L...........3333....E.
00000000..0000000..00000000444000000000000..0000000000000000
11111111..1111111..11111111111111111111111..1111111111111111
"""
(LVL / "level1.txt").write_text(LEVEL_1, encoding="utf-8")

# Level 2 is designed in Chapter 20
LEVEL_2 = """\
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
............................................................
.....................................L.............L........
....................L...............333...........3333......
...................333..........333.....333.................
........L.....................................5.............
..P..........L.............S.L................55...S......E.
0000000040000000..00004440000000044444444000.000000000000000
1111111111111111..11111111111111111111111111.111111111111111
"""
(LVL / "level2.txt").write_text(LEVEL_2, encoding="utf-8")
print("Assets created in", Path("assets").resolve())
