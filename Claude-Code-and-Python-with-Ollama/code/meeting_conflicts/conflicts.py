"""Find the meetings that overlap. The model points at each time line, Python does the arithmetic."""

import re

from pydantic import BaseModel

from kit.model import Trouble

RULES = """You find the line of a schedule that gives the time of one meeting.
Copy the one line that gives this meeting's start and end, exactly as written.
If the schedule has no such meeting, return an empty string."""

RANGE = re.compile(r"(\d{2}):(\d{2})-(\d{2}):(\d{2})")


class Line(BaseModel):
    line: str


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def find_line(meeting, schedule, model):
    """Return (line, reason). The line is None when Python cannot confirm it."""
    try:
        reply = model.fill(Line, RULES, f"Meeting: {meeting}\n\n{schedule}", longest=200)
    except Trouble as error:
        return None, str(error)
    line = flat(reply.line)
    if not line:
        return None, "not listed"
    lines = [flat(text) for text in schedule.splitlines() if text.strip()]
    if line not in lines:
        return None, f"not one line of the schedule: {line[:40]!r}"
    if not line.startswith(meeting):
        return None, f"does not start with {meeting}: {line[:40]!r}"
    return line, ""


def span(line):
    """The start and end of a meeting, in minutes after midnight, or None."""
    found = RANGE.search(line)
    if found is None:
        return None
    h1, m1, h2, m2 = (int(part) for part in found.groups())
    return h1 * 60 + m1, h2 * 60 + m2


def overlaps(first, second):
    """Two meetings overlap when each starts before the other ends. Touching is not overlap."""
    return first[0] < second[1] and second[0] < first[1]


def conflicts(meetings):
    """meetings is a dict of name -> (start, end). Return the sorted pairs that overlap."""
    names = sorted(meetings)
    pairs = []
    for i, a in enumerate(names):
        for b in names[i + 1:]:
            if overlaps(meetings[a], meetings[b]):
                pairs.append((a, b))
    return pairs
