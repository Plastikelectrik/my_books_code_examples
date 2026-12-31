"""Find the total of an invoice with a model, and check the sum with Python."""

import re
from decimal import Decimal

from pydantic import BaseModel

from kit.model import Trouble

AMOUNT = re.compile(r"-?\d+(?:[.,]\d{2})")

RULES = """You find the total to pay on an invoice.
Copy the one line that gives the total to pay, exactly as it is written.
Copy nothing else. If there is no such line, return an empty string."""


class Total(BaseModel):
    line: str


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def amounts(line):
    """Every amount in a line, as a Decimal. A minus sign keeps a discount negative."""
    return [Decimal(found.replace(",", ".")) for found in AMOUNT.findall(line)]


def find_total(text, model):
    """Return (total, reason). The total is None when Python cannot confirm it."""
    try:
        reply = model.fill(Total, RULES, text, longest=300)
    except Trouble as error:
        return None, str(error)
    line = flat(reply.line)
    if not line:
        return None, "no total line"
    if line not in flat(text):
        return None, f"not in the invoice: {line[:40]!r}"
    found = amounts(line)
    if not found:
        return None, f"no amount in: {line[:40]!r}"
    return found[-1], ""


def items_of(text):
    """The last amount of every line that has one, except the total line."""
    items = []
    for line in text.splitlines():
        if "Total" in line or not amounts(line):
            continue
        items.append(amounts(line)[-1])
    return items


def verdict(text, total):
    """Python adds the items and compares them with the total."""
    if total is None:
        return "doubt"
    return "adds up" if sum(items_of(text)) == total else "does not add up"
