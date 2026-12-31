"""Makes an invented table of sales. Nothing real.

Run: python -m data_analyst.make_samples
"""

import csv
import random
from pathlib import Path

FOLDER = Path(__file__).parent / "samples"
REGIONS = ["North", "South", "East", "West"]
PRODUCTS = {"Tea": 2.5, "Coffee": 3.0, "Cake": 4.5}


def make(rows=60, seed=11):
    random.seed(seed)
    out = []
    for n in range(1, rows + 1):
        region = random.choice(REGIONS)
        product = random.choice(list(PRODUCTS))
        units = random.randint(1, 12)
        price = PRODUCTS[product]
        day = f"2026-{random.randint(5, 6):02d}-{random.randint(1, 28):02d}"
        out.append(
            [
                n,
                day,
                region,
                product,
                units,
                price,
                round(units * price, 2),
            ]
        )
    return out


if __name__ == "__main__":
    FOLDER.mkdir(exist_ok=True)
    with open(FOLDER / "sales.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(
            [
                "order",
                "date",
                "region",
                "product",
                "units",
                "price",
                "revenue",
            ]
        )
        w.writerows(make())
    print("samples/sales.csv written")
