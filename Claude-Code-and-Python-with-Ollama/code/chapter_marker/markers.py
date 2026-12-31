"""Mark the chapters of a talk. The model picks the starts, Python checks every time."""

import re

from pydantic import BaseModel

from kit.model import Trouble

STAMP = re.compile(r"\[(\d{2}:\d{2})\]")

RULES = """You mark the chapters of a talk.
For each new topic, copy the time of its first line, exactly as it is written in square brackets,
and give the topic a short title. The first chapter starts at the first time in the transcript.
Answer with the times and titles only."""


class Chapter(BaseModel):
    time: str
    title: str


class Chapters(BaseModel):
    chapters: list[Chapter]


def check(chapters, transcript):
    """Return (kept, doubts). A chapter is kept when its time is in the transcript,
    its title is not empty, and its time is later than the one before."""
    known = set(STAMP.findall(transcript))
    kept, doubts, last = [], [], ""
    for chapter in chapters:
        time = chapter.time.strip().strip("[]")
        title = chapter.title.strip()
        if time not in known:
            doubts.append(f"time not in the transcript: {time}")
        elif not title:
            doubts.append(f"empty title at {time}")
        elif time <= last:
            doubts.append(f"time does not rise: {time}")
        else:
            kept.append((time, title))
            last = time
    return kept, doubts


def mark(transcript, model):
    """Return (kept, doubts) for the whole transcript."""
    try:
        reply = model.fill(Chapters, RULES, transcript, longest=1200)
    except Trouble as error:
        return [], [str(error)]
    return check(reply.chapters, transcript)
