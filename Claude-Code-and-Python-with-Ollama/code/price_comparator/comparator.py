"""Find the price line of a product, and compare it per kilogram or per litre."""

import re
from decimal import Decimal

from pydantic import BaseModel

from kit.model import Trouble

PACK = re.compile(r"(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l)\b", re.IGNORECASE)
PRICE = re.compile(r"(\d+(?:[.,]\d{1,2}))\s*EUR", re.IGNORECASE)
# unit: (base unit, how many base units one unit is)
BASE = {
    "g": ("kg", Decimal("0.001")),
    "kg": ("kg", Decimal(1)),
    "ml": ("l", Decimal("0.001")),
    "l": ("l", Decimal(1)),
}

RULES = """You find the line of a shop list that gives the price of one product.
Copy the one line that gives this product's price, exactly as written.
If the list does not have this product, return an empty string."""


class Line(BaseModel):
    line: str


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def find_line(product, shop, model):
    """Return (line, reason). The line is None when Python cannot confirm it."""
    try:
        reply = model.fill(Line, RULES, f"Product: {product}\n\n{shop}", longest=200)
    except Trouble as error:
        return None, str(error)
    line = flat(reply.line)
    if not line:
        return None, "not listed"
    if line not in flat(shop):
        return None, f"not in the shop list: {line[:40]!r}"
    if product.lower() not in line.lower():
        return None, f"does not name {product}: {line[:40]!r}"
    return line, ""


def unit_price(line):
    """Return (price, unit) per kilogram or per litre, or (None, reason)."""
    pack = PACK.search(line)
    price = PRICE.search(line)
    if pack is None or price is None:
        return None, "no price or pack size"
    base, factor = BASE[pack.group(2).lower()]
    amount = Decimal(pack.group(1).replace(",", ".")) * factor
    cost = Decimal(price.group(1).replace(",", "."))
    return (cost / amount).quantize(Decimal("0.01")), base
