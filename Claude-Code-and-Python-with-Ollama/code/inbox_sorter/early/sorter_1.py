"""Decide which messages wait for something from you."""

from typing import Literal

from pydantic import BaseModel, Field

from kit.lines import Lines
from kit.model import Trouble

MOST_LINES = 60


class Reading(BaseModel):
    line: int = Field(
        description="number of the line with the "
        "request or question, or 0 if none"
    )
    asks: Literal["answer", "action", "nothing"]


RULES = """You read a message that a person has received.
Does the writer wait for something from this person?
answer: the writer asks a question and waits for a reply.
action: the person must do, send, pay, or sign something.
nothing: it only informs, thanks, or offers.
"Do not hesitate to write" and "let us know" are courtesy:
nothing. Give the number of the line that asks."""


def sort_mail(mail, model):
    """Return the group and the line that explains it."""
    if mail.warnings:
        return "careful", mail.warnings[0]
    if mail.newsletter:
        return "newsletters", ""
    if not mail.lines:
        return "look", "the message has no text"
    lines = Lines(
        [mail.subject] + mail.lines[:MOST_LINES], 0
    )
    try:
        r = model.fill(Reading, RULES, str(lines))
    except Trouble as error:
        return "look", str(error)
    if r.asks == "nothing":
        return "to know", ""
    line = lines.get(r.line)
    if line is None:
        return "look", "it asks for something, but where?"
    return ("answer" if r.asks == "answer" else "do"), line
