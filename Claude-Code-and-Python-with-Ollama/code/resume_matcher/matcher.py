"""Check whether a CV shows one skill. The model points, Python checks."""

import re

from pydantic import BaseModel

from kit.model import Trouble

RULES = """You find the line of a CV that shows a skill.
Copy the one line that shows the candidate has this skill, exactly as written.
If no line shows the skill, return an empty string.
A line that says the candidate lacks the skill does not show the skill."""


class Line(BaseModel):
    line: str


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def shows(skill, line):
    """True when the skill is named as a whole word, in any case."""
    return re.search(rf"\b{re.escape(skill)}\b", line, re.IGNORECASE) is not None


def match(skill, resume, model):
    """Return (answer, reason). The reason is set only for a doubt."""
    text = f"Skill: {skill}\n\nCV:\n{resume}"
    try:
        reply = model.fill(Line, RULES, text, longest=300)
    except Trouble as error:
        return "doubt", str(error)
    line = flat(reply.line)
    if not line:
        return "no", ""
    if line not in flat(resume):
        return "doubt", f"not in the CV: {line[:40]!r}"
    if not shows(skill, line):
        return "doubt", f"does not name {skill}: {line[:40]!r}"
    return "yes", ""
