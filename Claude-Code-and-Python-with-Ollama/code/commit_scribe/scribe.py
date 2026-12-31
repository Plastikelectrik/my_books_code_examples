"""Propose a commit message, and check it."""

import re
from typing import Literal

from pydantic import BaseModel, Field

from .diff import kind_by_rule

LONGEST = 60
MOST_LINES = 60  # of each file, for the model


class Draft(BaseModel):
    before: str = Field(
        description="what the program did "
        "before, in a few words"
    )
    after: str = Field(description="what it does now")
    kind: Literal["feat", "fix", "refactor", "chore"]
    subject: str = Field(
        description="one line that begins "
        "with a verb: add, fix, remove, ..."
    )


RULES = """You read a change in a program and describe it.
Lines with - were removed. Lines with + were added.
Kinds:
feat: the person can do something new.
fix: something was wrong, and now it is right.
refactor: the code is different, and it does the same.
chore: versions, settings, or tools.
The subject says what changes, in at most 8 words."""


def for_model(files):
    parts = []
    for f in files:
        lines = ["- " + x for x in f.removed]
        lines += ["+ " + x for x in f.added]
        if len(lines) > MOST_LINES:
            left = len(lines) - MOST_LINES
            lines = [
                *lines[:MOST_LINES],
                f"({left} more lines)",
            ]
        parts.append(
            f"FILE {f.path} ({f.state})\n"
            + "\n".join(lines)
        )
    return "\n\n".join(parts)


def names_in(text):
    """Words that look like code: a_b, a.b, or a()."""
    return set(
        re.findall(r"\w+(?:[_.]\w+)+|\w+(?=\(\))", text)
    )


def problems(subject, files):
    found = []
    if len(subject) > LONGEST:
        found.append(f"it has {len(subject)} characters")
    everything = for_model(files)
    for name in sorted(names_in(subject)):
        if name not in everything:
            found.append(f"{name} is not in the change")
    if re.search(
        r"(?i)\b(various|several|some) "
        r"(changes|updates|improvements)",
        subject,
    ):
        found.append("it does not say anything")
    return found


VERBS = {
    "added": "add",
    "adds": "add",
    "fixed": "fix",
    "fixes": "fix",
    "removed": "remove",
    "renamed": "rename",
    "updated": "update",
    "moved": "move",
    "changed": "change",
    "improved": "improve",
    "imported": "import",
}


def clean(subject):
    first = subject.strip().splitlines()[0].rstrip(". ")
    first = re.sub(
        r"^(feat|fix|docs|test|refactor|chore)"
        r"(\([^)]*\))?:\s*",
        "",
        first,
    )
    verb, _, rest = first.partition(" ")
    verb = VERBS.get(verb.lower(), verb.lower())
    return f"{verb} {rest}".strip()


def propose(files, model, why=""):
    """Return the message, and the doubts about it."""
    text = for_model(files)
    if why:
        text = (
            f"REASON, said by the author: {why}\n\n{text}"
        )
    draft = model.fill(Draft, RULES, text)
    subject = clean(draft.subject)
    kind = kind_by_rule(files) or draft.kind
    return f"{kind}: {subject}", problems(subject, files)
