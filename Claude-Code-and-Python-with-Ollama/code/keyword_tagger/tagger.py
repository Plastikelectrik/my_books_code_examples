"""Tag a note from a fixed list. The model gives a tag with a quote, Python keeps what it can check."""

from pydantic import BaseModel

from kit.model import Trouble

TAGS = ["work", "health", "money", "family", "travel", "home"]

RULES = """You tag a personal note with words from a fixed list.
Give each tag from this list only: work, health, money, family, travel, home.
For each tag, copy the words of the note that show it, exactly as written.
Use no tag that the note does not show. If no tag fits, return an empty list."""


class Evidence(BaseModel):
    tag: str
    quote: str


class Tags(BaseModel):
    tags: list[Evidence]


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def check(items, note):
    """Keep a tag when it is in the list and its quote is in the note. Return (tags, doubts)."""
    kept, doubts = [], []
    for item in items:
        tag = item.tag.strip().lower()
        quote = flat(item.quote)
        if tag not in TAGS:
            doubts.append(f"tag not in the list: {item.tag!r}")
            continue
        if not quote or quote not in flat(note):
            doubts.append(f"quote not in the note: {quote[:40]!r}")
            continue
        if tag not in kept:
            kept.append(tag)
    return sorted(kept), doubts


def tag(note, model):
    """Return (tags, doubts) for one note."""
    try:
        reply = model.fill(Tags, RULES, note, longest=400)
    except Trouble as error:
        return [], [str(error)]
    return check(reply.tags, note)
