"""Read a transcript: who, when, and what. No model here."""

import re
from dataclasses import dataclass

LINE = re.compile(
    r"^\[?(\d{1,2}:\d{2}(?::\d{2})?)(?:\.\d+)?\]?\s+"
    r"([^:]{1,40}):\s+(.+)$"
)


@dataclass(frozen=True)
class Turn:
    number: int
    time: str
    who: str
    text: str


def read_transcript(text):
    """One turn for each line. No name: it continues."""
    turns = []
    for line in text.splitlines():
        line = line.strip()
        if not line:
            continue
        if m := LINE.match(line):
            turns.append([m[1], m[2].strip(), m[3]])
        elif turns:
            turns[-1][2] += " " + line
        else:
            raise ValueError(f"Not a transcript: {line!r}")
    return [Turn(n, *t) for n, t in enumerate(turns, 1)]
