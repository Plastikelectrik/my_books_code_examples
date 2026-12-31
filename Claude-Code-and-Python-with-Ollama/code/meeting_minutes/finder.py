"""Find promises, agreements, and open points."""

import re

from pydantic import BaseModel, Field

from kit.lines import Lines

WINDOW, OVERLAP = 16, 3


class Promise(BaseModel):
    turn: int = Field(
        description="number of the turn in which "
        "the person says it"
    )
    who: str
    what: str = Field(description="what they will do")


class Promises(BaseModel):
    promises: list[Promise]


class Agreement(BaseModel):
    turn: int = Field(
        description="number of the turn in which "
        "it is confirmed"
    )
    what: str = Field(
        description="what the group has agreed, "
        "in one short sentence"
    )


class Agreements(BaseModel):
    agreements: list[Agreement]


ASK_PROMISES = """You receive the numbered turns of a meeting.
List the promises: the turns in which a person says
"I will ..." or "I can do it". The person is the one who
speaks in that turn. A proposal ("we could ...") and a wish
are not promises."""

ASK_AGREEMENTS = """You receive the numbered turns of a meeting.
List what the group has agreed at the end: dates, prices,
quantities. A proposal is not an agreement. If they changed
their mind, only the last version counts. Something that is
left for another day is not an agreement."""

SAID = re.compile(
    r"\bI(?: will|'ll| can do it| am going to)\b"
)
OPEN = re.compile(
    r"(?i)\b(pending|another day|not (have to )?decide"
    r"|talk about (it|that|this) (at|in|on)|leave (it|that) for"
    r"|decide (it )?(when|later|tomorrow))"
)
CLOSED = re.compile(
    r"(?i)\b(it is decided|next meeting,? "
    r"(is|on|the))\b"
)
UNSURE = re.compile(
    r"(?i)\b(I will (not|never)|if I|maybe"
    r"|perhaps|I hope)\b"
)


def windows(turns):
    lines = Lines([f"{t.who}: {t.text}" for t in turns])
    return lines.parts(WINDOW, OVERLAP)


def promises(turns, model):
    """The model and a rule look for them. Both can add."""
    found = {}
    for piece in windows(turns):
        reply = model.fill(
            Promises, ASK_PROMISES, str(piece)
        )
        for p in reply.promises:
            if piece.get(p.turn) and SAID.search(
                turns[p.turn - 1].text
            ):
                found[p.turn] = "model"
    for t in turns:
        if SAID.search(t.text) and not UNSURE.search(
            t.text
        ):
            found.setdefault(t.number, "rule")
    return found


def open_points(turns):
    return [t.number for t in turns if OPEN.search(t.text)]


COMMON = {
    "this",
    "that",
    "will",
    "with",
    "from",
    "have",
    "before",
    "agreed",
    "group",
}


def words(text, names=()):
    found = re.findall(r"[a-z]+", text.lower())
    return {
        w
        for w in found
        if len(w) > 3 and w not in COMMON | set(names)
    }


def agreements(turns, model, taken=()):
    """In order. A later one replaces a near, similar one."""
    found = {}
    for piece in windows(turns):
        reply = model.fill(
            Agreements, ASK_AGREEMENTS, str(piece)
        )
        for a in reply.agreements:
            if piece.get(a.turn) and a.turn not in taken:
                found[a.turn] = a.what
    for t in turns:
        if CLOSED.search(t.text):
            found.setdefault(t.number, t.text)
    names = {t.who.lower() for t in turns}
    result = []
    for turn, what in sorted(found.items()):
        if result:
            before, text = result[-1]
            same = words(text, names) & words(what, names)
            if same and turn - before <= 4:
                result.pop()
        result.append((turn, what))
    return result
