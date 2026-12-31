"""Subtitle files: the numbers and the times are kept, only the text changes."""

import re
from dataclasses import dataclass
from pathlib import Path

from kit.model import Trouble

TIME = re.compile(
    r"^\d\d:\d\d:\d\d,\d{3} --> \d\d:\d\d:\d\d,\d{3}$"
)


@dataclass
class Cue:
    number: str
    timing: str
    text: list  # the lines of the subtitle


def parse(text):
    cues = []
    for block in re.split(r"\n\s*\n", text.strip()):
        rows = block.strip().splitlines()
        if len(rows) < 3 or not TIME.match(rows[1].strip()):
            raise Trouble(
                f"A block is not a subtitle: {rows[:2]}"
            )
        cues.append(
            Cue(rows[0].strip(), rows[1].strip(), rows[2:])
        )
    if not cues:
        raise Trouble("The file has no subtitles.")
    return cues


def write(cues):
    return (
        "\n\n".join(
            f"{c.number}\n{c.timing}\n" + "\n".join(c.text)
            for c in cues
        )
        + "\n"
    )


def load(path):
    return parse(Path(path).read_text(encoding="utf-8"))
