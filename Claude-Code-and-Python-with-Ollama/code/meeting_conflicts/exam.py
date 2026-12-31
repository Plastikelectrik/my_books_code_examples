"""python -m meeting_conflicts.exam: eight meetings, a real model.

The truth is written by us from the schedule, before the run.
Touching meetings (one ends when the next starts) do not overlap.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .conflicts import conflicts, find_line, span

MEETINGS = [
    "Budget review",
    "Client call",
    "Design sync",
    "Lunch with Ana",
    "Hiring panel",
    "Team retro",
    "Office move briefing",
    "Expenses",
]

TRUTH_LINES = {
    "Budget review": "Budget review: 09:00-10:00",
    "Client call": "Client call: 09:30-10:15",
    "Design sync": "Design sync: 10:15-11:00",
    "Lunch with Ana": "Lunch with Ana: 13:00-14:00",
    "Hiring panel": "Hiring panel: 13:30-14:30",
    "Team retro": "Team retro: 16:00-16:45",
    "Office move briefing": "Office move briefing: 16:30-17:00",
    "Expenses": "Expenses: 17:00-17:30",
}

TRUTH_PAIRS = [
    ("Budget review", "Client call"),
    ("Hiring panel", "Lunch with Ana"),
    ("Office move briefing", "Team retro"),
]

if __name__ == "__main__":
    exam, model = Exam("meeting conflicts"), Local()
    schedule = (Path(__file__).parent / "samples" / "schedule.txt").read_text(
        encoding="utf-8"
    )
    found = {}
    for meeting in MEETINGS:
        line, reason = find_line(meeting, schedule, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: {meeting}: {reason}")
        exam.check("line found", meeting, line, TRUTH_LINES[meeting])
        if line and span(line):
            found[meeting] = span(line)
    pairs = conflicts(found)
    exam.check("pairs right", "all", sorted(pairs), sorted(TRUTH_PAIRS))
    ok = exam.report(**{"line found": 7, "pairs right": 1})
    raise SystemExit(0 if ok else 1)
