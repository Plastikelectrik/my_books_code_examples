"""python -m keyword_tagger.exam: eight notes, a real model.

The truth is written by us from the notes, before the run.
A note is right when its tags are exactly the truth.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .tagger import tag

TRUTH = [
    {"health"},
    {"money"},
    {"travel"},
    {"family"},
    {"work"},
    {"home"},
    {"health"},
    {"money", "family"},
]

if __name__ == "__main__":
    exam, model = Exam("keyword tagger"), Local()
    notes = (Path(__file__).parent / "samples" / "notes.txt").read_text(
        encoding="utf-8"
    ).splitlines()
    for number, (note, truth) in enumerate(zip(notes, TRUTH), start=1):
        tags, doubts = tag(note, model)
        if any("Ollama" in doubt for doubt in doubts):
            raise SystemExit("Stopped: Ollama is not running.")
        for doubt in doubts:
            print(f"  doubt: note {number}: {doubt}")
        exam.check("exact tags", str(number), set(tags), truth)
    ok = exam.report(**{"exact tags": 6})
    raise SystemExit(0 if ok else 1)
