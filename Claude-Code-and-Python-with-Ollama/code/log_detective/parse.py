"""Reads the lines of a log. Python counts, the model does not."""

import re
from collections import Counter
from dataclasses import dataclass
from pathlib import Path

ROW = re.compile(
    r"^(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d) (INFO|WARN|ERROR) "
    r"(\w+): (.*)$"
)


@dataclass
class Entry:
    number: int
    time: str
    level: str
    service: str
    message: str


def read(path):
    entries = []
    for number, line in enumerate(
        Path(path).read_text(encoding="utf-8").splitlines(),
        1,
    ):
        m = ROW.match(line)
        if m:
            entries.append(Entry(number, *m.groups()))
    return entries


def errors(entries):
    return [e for e in entries if e.level == "ERROR"]


def template(message):
    """Numbers become N, so that 'request 4411' and 'request 4412' are one."""
    return re.sub(r"\d+", "N", message)


def top_errors(entries, count=3):
    return Counter(
        template(e.message) for e in errors(entries)
    ).most_common(count)
