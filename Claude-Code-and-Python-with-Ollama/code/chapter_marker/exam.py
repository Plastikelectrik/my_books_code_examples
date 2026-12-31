"""python -m chapter_marker.exam: one talk, a real model.

The truth is written by us from the talk, before the run:
four topics start at 00:00, 01:10, 02:40 and 04:30.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .markers import mark

TRUTH = ["00:00", "01:10", "02:40", "04:30"]

if __name__ == "__main__":
    exam, model = Exam("chapter marker"), Local()
    transcript = (Path(__file__).parent / "samples" / "talk.txt").read_text(
        encoding="utf-8"
    )
    kept, doubts = mark(transcript, model)
    if any("Ollama" in doubt for doubt in doubts):
        raise SystemExit("Stopped: Ollama is not running.")
    for doubt in doubts:
        print("  doubt:", doubt)
    found = [time for time, _ in kept]
    for time in TRUTH:
        exam.check("start found", time, time in found, True)
    exam.check("no invented time", "all", len(doubts), 0)
    ok = exam.report(**{"start found": 3, "no invented time": 1})
    raise SystemExit(0 if ok else 1)
