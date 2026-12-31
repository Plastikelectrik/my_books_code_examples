"""python -m price_comparator.exam: eight products against one shop list, a real model.

The truth is written by us from the list, before the run.
The two products that are not on the list are "Chickpeas" and "Milk".
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .comparator import find_line, unit_price

# product, the line that gives its price, and the price per kilogram or litre
TRUTH = [
    ("Rice", "Rice, 1 kg, 2.40 EUR", "2.40 per kg"),
    ("Rice noodles", "Rice noodles, 500 g, 1.80 EUR", "3.60 per kg"),
    ("Oat milk", "Oat milk, 1 l, 1.35 EUR", "1.35 per l"),
    ("Apples", "Apples, 1 kg, 2.10 EUR", "2.10 per kg"),
    ("Dark chocolate", "Dark chocolate, 200 g, 2.30 EUR", "11.50 per kg"),
    ("Lentils", "Lentils, 500 g, 1.25 EUR", "2.50 per kg"),
    ("Chickpeas", None, None),
    ("Milk", None, None),
]

if __name__ == "__main__":
    exam, model = Exam("price comparator"), Local()
    shop = (Path(__file__).parent / "samples" / "shop.txt").read_text(
        encoding="utf-8"
    )
    for product, truth_line, truth_price in TRUTH:
        line, reason = find_line(product, shop, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: {product}: {reason}")
        price = None
        if line:
            value, base = unit_price(line)
            price = f"{value} per {base}" if value is not None else None
        exam.check("price line", product, line, truth_line)
        exam.check("unit price", product, price, truth_price)
    ok = exam.report(**{"price line": 6, "unit price": 6})
    raise SystemExit(0 if ok else 1)
