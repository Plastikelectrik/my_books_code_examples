"""Convert a meeting time to another zone. The model points at the line, Python converts."""

import re
from datetime import datetime
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from pydantic import BaseModel

from kit.model import Trouble

RULES = """You find the line of a meeting invitation that gives the start time and its time zone.
Copy that one line, exactly as it is written. If the invitation has no start time, return an empty string."""

TIME = re.compile(r"\b(\d{2}):(\d{2})\b")
ZONE = re.compile(r"\b([A-Za-z]+/[A-Za-z_]+)\b")


class Line(BaseModel):
    line: str


def flat(text):
    """One line, with single spaces: the form we compare with."""
    return " ".join(text.split())


def find_line(invitation, model):
    """Return (line, reason). The line is None when Python cannot confirm it."""
    try:
        reply = model.fill(Line, RULES, invitation, longest=200)
    except Trouble as error:
        return None, str(error)
    line = flat(reply.line)
    if not line:
        return None, "no start time"
    lines = [flat(text) for text in invitation.splitlines() if text.strip()]
    if line not in lines:
        return None, f"not one line of the invitation: {line[:40]!r}"
    return line, ""


def convert(line, day, target):
    """Return (time in the target zone as HH:MM, reason). The day is the date of the meeting."""
    time = TIME.search(line)
    zone = ZONE.search(line)
    if time is None or zone is None:
        return None, "no time or no zone"
    try:
        source = ZoneInfo(zone.group(1))
    except ZoneInfoNotFoundError:
        return None, f"unknown zone: {zone.group(1)}"
    start = datetime.strptime(day, "%Y-%m-%d").replace(
        hour=int(time.group(1)), minute=int(time.group(2)), tzinfo=source
    )
    return start.astimezone(ZoneInfo(target)).strftime("%H:%M"), ""
