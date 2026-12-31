"""Scale one ingredient line of a recipe. The model points, Python multiplies."""

import re
from decimal import Decimal

from pydantic import BaseModel

from kit.model import Trouble

RULES = """You find the line of a recipe that gives the amount of one ingredient.
Copy the one line that gives this ingredient's amount, exactly as written.
If the recipe does not list the ingredient, return an empty string."""

AMOUNT = re.compile(r"(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|tbsp|tsp)?\b")


class Line(BaseModel):
    line: str


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def find_line(ingredient, recipe, model):
    """Return (line, reason). The line is None when Python cannot confirm it."""
    text = f"Ingredient: {ingredient}\n\n{recipe}"
    try:
        reply = model.fill(Line, RULES, text, longest=200)
    except Trouble as error:
        return None, str(error)
    line = flat(reply.line)
    if not line:
        return None, "not listed"
    if line not in flat(recipe):
        return None, f"not in the recipe: {line[:40]!r}"
    if ingredient.lower() not in line.lower():
        return None, f"does not name {ingredient}: {line[:40]!r}"
    return line, ""


def scaled(line, before, after):
    """The amount of the line for another number of people, as text."""
    found = AMOUNT.search(line)
    if found is None:
        return None
    value = Decimal(found.group(1).replace(",", "."))
    new = value * Decimal(after) / Decimal(before)
    number = format(new.quantize(Decimal("0.01")).normalize(), "f")
    unit = found.group(2) or ""
    return f"{number} {unit}".strip()
