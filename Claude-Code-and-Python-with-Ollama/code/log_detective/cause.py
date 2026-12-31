"""The model points to the line that explains the first error. Python checks it."""

from pydantic import BaseModel, Field

from kit.model import Trouble
from .parse import Entry


class Cause(BaseModel):
    line: int = Field(
        ge=1,
        description="number of the line that explains "
        "the failure",
    )
    quote: str = Field(
        max_length=120,
        description="exact words from that "
        "line that name the cause",
    )


RULES = """You read the log lines that came before the first error.
Find the one line that explains the failure. Copy the words that name
the cause exactly from that line. Answer only with the number and the words."""


def before_first_error(entries, first):
    return [
        e
        for e in entries
        if e.time < first.time and e.level != "ERROR"
    ]


def find(entries, model):
    errs = [e for e in entries if e.level == "ERROR"]
    if not errs:
        raise Trouble("No error in this log.")
    first = errs[0]
    earlier = before_first_error(entries, first)
    shown = "\n".join(
        f"{e.number}. {e.time} {e.level} {e.service}: "
        f"{e.message}"
        for e in earlier
    )
    cause = model.fill(Cause, RULES, shown, longest=120)
    by_number = {e.number: e for e in earlier}
    if cause.line not in by_number:
        raise Trouble(
            f"Line {cause.line} is not before the first error."
        )
    if (
        cause.quote.strip()
        not in by_number[cause.line].message
    ):
        raise Trouble("The quote is not in that line.")
    return by_number[cause.line], cause.quote.strip()
