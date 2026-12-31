"""Check the postal code of an address. The model points at the line, Python checks the code."""

from pydantic import BaseModel

from kit.model import Trouble

RULES = """You find the line of an address that gives the postal code and the town.
Copy that one line, exactly as it is written.
If the address has no such line, return an empty string."""


class Line(BaseModel):
    line: str


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def find_line(address, model):
    """Return (line, reason). The line is None when Python cannot confirm it."""
    try:
        reply = model.fill(Line, RULES, address, longest=200)
    except Trouble as error:
        return None, str(error)
    line = flat(reply.line)
    if not line:
        return None, "no postal line"
    lines = [flat(text) for text in address.splitlines() if text.strip()]
    if line not in lines:
        return None, f"not one line of the address: {line[:40]!r}"
    return line, ""


def verdict(line):
    """Spanish postal codes have five digits, and the first two give a province from 01 to 52."""
    first = line.split()[0] if line.split() else ""
    if len(first) == 5 and first.isdigit() and 1 <= int(first[:2]) <= 52:
        return "valid"
    return "invalid"
