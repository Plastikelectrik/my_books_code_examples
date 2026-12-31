"""Find the sentence that defines a term in a text. The model points, Python checks."""

import re

from pydantic import BaseModel

from kit.model import Trouble

RULES = """You find the sentence that defines a term in a manual.
Copy the one sentence that says what the term is or means, exactly as written.
If the text does not define the term, return an empty string."""


class Definition(BaseModel):
    sentence: str


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def defines(term, sentence):
    """True when the term is named, and a verb of definition follows it."""
    named = re.search(rf"\b{re.escape(term)}\b", sentence, re.IGNORECASE)
    if named is None:
        return False
    return re.search(r"\b(is|are|means)\b", sentence[named.end():]) is not None


def define(term, text, model):
    """Return (answer, detail). The answer is "defined", "none" or "doubt"."""
    try:
        reply = model.fill(Definition, RULES, f"Term: {term}\n\n{text}", longest=300)
    except Trouble as error:
        return "doubt", str(error)
    sentence = flat(reply.sentence)
    if not sentence:
        return "none", ""
    if sentence not in flat(text):
        return "doubt", f"not in the manual: {sentence[:40]!r}"
    if not defines(term, sentence):
        return "doubt", f"does not define {term}: {sentence[:40]!r}"
    return "defined", sentence
