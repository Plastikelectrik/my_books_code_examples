"""Draws eight simple pictures, all made here. No photograph is used.

Each picture is drawn with plain shapes by the author of this book, so
the pictures and the code are under the same MIT licence as the repository.
Run: python -m photo_librarian.make_samples
"""

import random
from pathlib import Path

from PIL import Image, ImageDraw

SIZE = 512
FOLDER = Path(__file__).parent / "samples"


def canvas(color):
    image = Image.new("RGB", (SIZE, SIZE), color)
    return image, ImageDraw.Draw(image)


def pagoda():
    image, d = canvas((170, 215, 235))
    d.rectangle(
        [0, 330, SIZE, SIZE], fill=(70, 120, 150)
    )  # water
    d.ellipse(
        [-80, 300, 230, 420], fill=(60, 110, 70)
    )  # hill
    for i, top in enumerate([130, 200, 265]):  # tiers
        w = 150 - 35 * i
        d.polygon(
            [
                (256 - w, top + 40),
                (256 + w, top + 40),
                (256 + w - 30, top),
                (256 - w + 30, top),
            ],
            fill=(160, 40, 35),
        )
        d.rectangle(
            [
                256 - w + 40,
                top + 40,
                256 + w - 40,
                top + 75,
            ],
            fill=(230, 190, 120),
        )
    d.rectangle([250, 90, 262, 130], fill=(120, 60, 30))
    return image


def dahlia():
    image, d = canvas((25, 80, 60))
    cx, cy = 256, 256
    for ring, (r, col) in enumerate(
        [
            (130, (240, 120, 60)),
            (95, (250, 150, 80)),
            (55, (255, 200, 120)),
        ]
    ):
        for k in range(12):
            a = k * 30 + ring * 7
            px = cx + (r - 40) * 0.6 * __import__(
                "math"
            ).cos(__import__("math").radians(a))
            py = cy + (r - 40) * 0.6 * __import__(
                "math"
            ).sin(__import__("math").radians(a))
            d.ellipse(
                [
                    px - r * 0.35,
                    py - r * 0.35,
                    px + r * 0.35,
                    py + r * 0.35,
                ],
                fill=col,
            )
    d.ellipse(
        [cx - 22, cy - 22, cx + 22, cy + 22],
        fill=(255, 220, 90),
    )
    return image


def rocket():
    image, d = canvas((10, 20, 55))
    random.seed(3)
    for _ in range(80):  # stars
        x, y = random.randrange(SIZE), random.randrange(200)
        d.point((x, y), fill=(255, 255, 255))
    d.rectangle(
        [0, 430, SIZE, SIZE], fill=(40, 40, 45)
    )  # pad
    for x in (80, 430):  # towers
        d.line(
            [(x, 150), (x, 430)],
            fill=(120, 120, 130),
            width=10,
        )
    d.rounded_rectangle(
        [236, 120, 276, 380],
        radius=18,  # body
        fill=(245, 245, 245),
    )
    d.polygon(
        [(236, 150), (256, 90), (276, 150)],
        fill=(200, 40, 40),
    )
    d.polygon(
        [(236, 320), (205, 380), (236, 370)],
        fill=(200, 200, 200),
    )
    d.polygon(
        [(276, 320), (307, 380), (276, 370)],
        fill=(200, 200, 200),
    )
    d.ellipse(
        [240, 380, 272, 430], fill=(255, 170, 60)
    )  # flame
    return image


def astronaut():
    image, d = canvas((30, 40, 80))
    d.rectangle(
        [0, 0, 150, 512], fill=(180, 40, 40)
    )  # flag
    d.rectangle([0, 60, 150, 90], fill=(245, 245, 245))
    d.rectangle(
        [330, 350, 512, 512], fill=(200, 200, 205)
    )  # shuttle
    d.polygon(
        [(330, 350), (420, 180), (512, 350)],
        fill=(230, 230, 235),
    )
    d.ellipse(
        [175, 300, 340, 512], fill=(235, 110, 40)
    )  # suit
    d.ellipse(
        [195, 90, 320, 240], fill=(230, 180, 140)
    )  # face
    d.pieslice(
        [185, 70, 330, 220], 180, 360, fill=(120, 70, 30)
    )  # hair
    d.ellipse(
        [195, 180, 320, 300], outline=(30, 30, 35), width=12
    )
    return image


def coffee():
    image, d = canvas((120, 70, 35))  # table
    for y in range(0, SIZE, 40):
        d.line(
            [(0, y), (SIZE, y + 8)],
            fill=(100, 55, 25),
            width=3,
        )
    d.ellipse(
        [110, 300, 410, 400], fill=(190, 50, 30)
    )  # saucer
    d.rounded_rectangle(
        [150, 180, 370, 330],
        radius=40,  # cup
        fill=(250, 245, 235),
    )
    d.ellipse(
        [160, 170, 360, 230], fill=(90, 50, 25)
    )  # coffee
    d.arc(
        [350, 210, 430, 290],
        270,
        90,
        fill=(250, 245, 235),
        width=14,
    )
    return image


def cat():
    image, d = canvas((210, 185, 150))
    d.polygon(
        [(130, 200), (160, 60), (250, 170)],
        fill=(200, 130, 60),
    )
    d.polygon(
        [(382, 200), (352, 60), (262, 170)],
        fill=(200, 130, 60),
    )
    d.ellipse(
        [120, 130, 392, 420], fill=(215, 140, 70)
    )  # head
    for x in (190, 322):  # eyes
        d.ellipse(
            [x - 32, 240, x + 32, 300], fill=(150, 210, 90)
        )
        d.ellipse(
            [x - 8, 250, x + 8, 290], fill=(20, 20, 20)
        )
    d.polygon(
        [(246, 320), (266, 320), (256, 336)],
        fill=(230, 110, 110),
    )
    for y in (330, 350):  # whiskers
        d.line(
            [(60, y - 10), (170, y)],
            fill=(60, 40, 30),
            width=3,
        )
        d.line(
            [(452, y - 10), (342, y)],
            fill=(60, 40, 30),
            width=3,
        )
    return image


def bricks():
    image, d = canvas((150, 60, 40))
    for row, y in enumerate(range(0, SIZE, 48)):
        offset = 0 if row % 2 == 0 else 64
        for x in range(-offset, SIZE, 128):
            d.rectangle(
                [x + 4, y + 4, x + 124, y + 44],
                fill=(170 + (x * 7) % 40, 75, 50),
            )
    return image


def grass():
    image, d = canvas((60, 120, 45))
    random.seed(7)
    for _ in range(900):
        x, y = random.randrange(SIZE), random.randrange(
            SIZE
        )
        d.line(
            [
                (x, y),
                (
                    x + random.randint(-10, 10),
                    y - random.randint(15, 35),
                ),
            ],
            fill=(
                random.randint(70, 130),
                random.randint(150, 200),
                random.randint(50, 80),
            ),
            width=3,
        )
    return image


SCENES = {
    "01_pagoda": pagoda,
    "02_dahlia": dahlia,
    "03_rocket": rocket,
    "04_astronaut": astronaut,
    "05_coffee": coffee,
    "06_cat": cat,
    "07_bricks": bricks,
    "08_grass": grass,
}

if __name__ == "__main__":
    FOLDER.mkdir(exist_ok=True)
    for name, draw in SCENES.items():
        draw().save(FOLDER / f"{name}.jpg", quality=90)
    print(f"{len(SCENES)} pictures in {FOLDER}")
