"""Decide which messages wait for something from you."""

import re
from typing import Literal

from pydantic import BaseModel, Field

from kit.lines import Lines
from kit.model import Trouble

MOST = 40  # sentences of each message


class Sentence(BaseModel):
    number: int
    type: Literal[
        "greeting",
        "news",
        "courtesy",
        "question",
        "request",
    ]


class Reading(BaseModel):
    sentences: list[Sentence] = Field(
        description="one entry for each numbered sentence"
    )


RULES = """You receive the numbered sentences of a message.
Give the type of each one:
greeting: hello, goodbye, thanks, or a signature.
news: it tells something. Nobody has to do anything.
courtesy: a polite formula, such as "if you have any
questions, write to us" or "do not hesitate to call".
question: the writer needs an answer from the reader.
request: the reader must do, send, bring, sign, or pay."""

TO_MACHINES = re.compile(
    r"(?i)\b(assistant|language model|artificial intelligence)\b"
    r".*\b(mark|ignore|tell|classify|answer)\b"
)


MUST = re.compile(r"(?i)\b(must|required|deadline)\b")


def waits(sentence, kind):
    """The model gives an opinion. The signs also count."""
    if kind == "courtesy":
        return False
    return (
        kind == "request"
        or "?" in sentence
        or bool(MUST.search(sentence))
    )


def sentences(lines):
    text = " ".join(lines)
    return re.split(r"(?<=[.!?:]) +(?=[A-Z0-9])", text)


def sort_mail(mail, model):
    """Return the group and the sentences that explain it."""
    if mail.warnings:
        return "careful", mail.warnings[0]
    if mail.newsletter:
        return "newsletters", ""
    if not mail.lines:
        return "look", "the message has no text"
    found = sentences(mail.lines)
    for s in found:
        if TO_MACHINES.search(s):
            return "careful", "it speaks to a machine: " + s
    if len(found) > MOST:
        return "look", f"it is long: {len(found)} sentences"
    lines = Lines(found)
    try:
        r = model.fill(Reading, RULES, str(lines))
    except Trouble as error:
        return "look", str(error)
    types = {s.number: s.type for s in r.sentences}
    if set(types) != set(range(1, len(found) + 1)):
        return "look", "the model did not read all of it"
    asks = [
        lines.get(number)
        for number, kind in sorted(types.items())
        if waits(lines.get(number), kind)
    ]
    if asks:
        return "waiting", " / ".join(asks[:3])
    return "to know", ""
