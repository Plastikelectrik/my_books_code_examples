"""Check the ISBN-13 of a bibliography entry. The model points at the line, Python checks the digits."""

import re

from pydantic import BaseModel

from kit.model import Trouble

RULES = """You find the line of a bibliography entry that gives its ISBN, exactly as written.
Copy that one line. If the entry has no ISBN, return an empty string."""


class Line(BaseModel):
    line: str


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def find_line(entry, model):
    """Return (line, reason). The line is None when Python cannot confirm it."""
    try:
        reply = model.fill(Line, RULES, entry, longest=200)
    except Trouble as error:
        return None, str(error)
    line = flat(reply.line)
    if not line:
        return None, "no ISBN line"
    lines = [flat(text) for text in entry.splitlines() if text.strip()]
    if line not in lines:
        return None, f"not one line of the entry: {line[:40]!r}"
    if "ISBN" not in line:
        return None, f"does not name an ISBN: {line[:40]!r}"
    return line, ""


def digits_of(line):
    """The digits after the word ISBN, with hyphens and spaces removed."""
    after = line.split("ISBN", 1)[1] if "ISBN" in line else line
    return re.sub(r"[^0-9Xx]", "", after)


def valid_isbn13(number):
    """ISBN-13: thirteen digits, and the weighted sum (1, 3, 1, 3...) is a multiple of ten."""
    if len(number) != 13 or not number.isdigit():
        return False
    total = sum(int(d) * (1 if i % 2 == 0 else 3) for i, d in enumerate(number))
    return total % 10 == 0


def verdict(line):
    """valid or invalid, from the digits of the line."""
    return "valid" if valid_isbn13(digits_of(line)) else "invalid"
