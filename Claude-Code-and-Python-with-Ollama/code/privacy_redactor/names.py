"""Names and addresses: the model quotes them, Python checks each quote."""

import re

from pydantic import BaseModel, Field

from kit.model import Trouble


class Quotes(BaseModel):
    items: list[str] = Field(
        max_length=8,
        description="exact words from "
        "the text that name a person or a home address",
    )


RULES = """Find the names of people and the home addresses in the text.
Copy each one exactly as it is written. Do not copy cities, streets,
squares, rooms, job titles or ordinary words such as Card or Phone.
Answer only with the items."""


def find(text, model):
    """Python keeps only the quotes that are really in the text."""
    found = model.fill(Quotes, RULES, text, longest=200)
    kept, doubts = [], []
    for item in found.items:
        item = item.strip()
        if item and item in text:
            kept.append(item)
        elif item:
            doubts.append(f"not in the text: {item!r}")
    return kept, doubts


def hide(text, items):
    """Longest first, so that a full name wins over its first word.

    Only the text between the labels is changed: a label such as [IBAN]
    is never touched.
    """
    parts = re.split(r"(\[[A-Z]+\])", text)
    for item in sorted(items, key=len, reverse=True):
        parts = [
            (
                p
                if p.startswith("[") and p.endswith("]")
                else p.replace(item, "[PERSON]")
            )
            for p in parts
        ]
    return "".join(parts)
