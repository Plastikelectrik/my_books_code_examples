"""Find the sentences that give a deadline, and read their date."""

from pydantic import BaseModel

from kit.model import Trouble

from .dates import first_date

RULES = """You find the deadlines in a contract.
Copy each sentence that gives a deadline, exactly as it is written.
Copy nothing else. If there is no deadline, return an empty list."""


class Quotes(BaseModel):
    quotes: list[str]


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def find(text, model):
    """Return (deadlines, doubts). A deadline is (sentence, date)."""
    try:
        reply = model.fill(Quotes, RULES, text, longest=600)
    except Trouble as error:
        return [], [str(error)]
    deadlines, doubts = [], []
    for quote in reply.quotes:
        sentence = flat(quote)
        if sentence not in flat(text):
            doubts.append(f"not in the contract: {quote[:40]!r}")
            continue
        day = first_date(sentence)
        if day is None:
            doubts.append(f"no date read: {quote[:40]!r}")
            continue
        deadlines.append((sentence, day))
    return deadlines, doubts
