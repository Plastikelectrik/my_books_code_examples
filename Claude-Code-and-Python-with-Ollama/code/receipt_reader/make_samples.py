"""Draw the invented tickets of a trip. It needs only Pillow."""

import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

FOLDER = Path(__file__).parent / "samples"

TICKETS = {
    "01_lunch": """       THE BLUE POT
     12 Harbour Street
  Date 14/05/2026  13:42
------------------------
2 Soup of the day   9.00
1 Grilled fish     13.50
1 Mineral water     1.80
------------------------
TOTAL EUR          24.30
Card               24.30
       Thank you!""",
    "02_taxi": """     TAXI LICENCE 418

2026-05-14        18:05
From  Central Station
To    Hotel Miramar

Fare              11.20
Luggage            1.50

TO PAY       EUR  12.70""",
    "03_hotel": """       HOTEL MIRAMAR
  Invoice 7731

Arrival     14 May 2026
Departure   16 May 2026

2 nights x 68.00  136.00
City tax            4.00
Deposit paid      -40.00
------------------------
Total             140.00
Outstanding   EUR 100.00
Invoice date 16 May 2026""",
    "04_museum": """    MUSEUM OF THE SEA
      15.05.2026

  1 adult        8,50 EUR
  1 audio guide  3,00 EUR

  Total         11,50 EUR""",
    "05_train": """       NORTH RAIL
  Miramar  -> Leith Bay
  16 May 2026   Coach 4
  Seat 22       2nd class

  PRICE          GBP 31.40

  Not refundable""",
    "06_parking": """    PARKING OLD TOWN
IN   15/05/26  10:02
OUT  15/05/26  12:47

        6.40 EUR
     PAID IN CASH
       20.00 EUR
CHANGE 13.60 EUR""",
    "07_dinner": """     CASA PEPA
  Table 7     15-05-2026

  Salad            7.50
  Rice with crab  17.00
  Wine             4.00
  -------------------
  SUM             28.50
  Tip not included
  EUR""",
}


def photograph(text, seed, blur=0.7, size=30):
    """A ticket on a table: turned, with noise and a shadow."""
    d = random.Random(seed)
    font = ImageFont.truetype("DejaVuSansMono.ttf", size)
    lines = text.splitlines()
    w = max(font.getlength(x) for x in lines) + 70
    h = len(lines) * int(size * 1.4) + 90
    paper = Image.new("L", (int(w), int(h)), 243)
    pen = ImageDraw.Draw(paper)
    for n, line in enumerate(lines):
        pen.text(
            (35, 45 + n * int(size * 1.4)),
            line,
            font=font,
            fill=45 + d.randrange(35),
        )
    table = Image.new(
        "L", (int(w) + 160, int(h) + 160), 105
    )
    turned = paper.rotate(
        d.uniform(-5, 5),
        expand=True,
        fillcolor=105,
        resample=3,
    )
    table.paste(turned, (60, 60))
    shade = Image.linear_gradient("L").resize(table.size)
    table = Image.blend(table, shade, 0.16)
    return table.filter(ImageFilter.GaussianBlur(blur))


if __name__ == "__main__":
    for n, (name, text) in enumerate(TICKETS.items()):
        photograph(text, n).save(
            FOLDER / f"{name}.jpg", quality=80
        )
    # the same lunch, photographed twice
    photograph(TICKETS["01_lunch"], 50).save(
        FOLDER / "08_again.jpg", quality=75
    )
    # a taxi ticket that is almost impossible to read
    photograph(TICKETS["02_taxi"], 9, blur=11).save(
        FOLDER / "09_blurred.jpg", quality=60
    )
