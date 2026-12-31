"""python -m timezone_converter.exam: eight invitations, a real model, converted to Asia/Tokyo.

The truth is written by us: each time is converted by hand from its UTC offset
on 15 March 2027, when no zone in the list has changed its clocks.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .convert import convert, find_line

DAY = "2027-03-15"
TARGET = "Asia/Tokyo"

# the line of each invitation, and the time in Tokyo
TRUTH = [
    ("Team sync starts at 09:30 Europe/Madrid, room 4.", "17:30"),
    ("Board call: 08:00 Europe/London, dial-in attached.", "17:00"),
    ("Sales review at 10:00 America/New_York, please be on time.", "23:00"),
    ("Support hand-over 06:00 America/Los_Angeles on the shared drive.", "22:00"),
    ("Workshop begins 15:00 Asia/Kolkata, bring a laptop.", "18:30"),
    ("Planning day starts 07:00 Australia/Sydney, lunch after.", "05:00"),
    ("Client demo at 11:00 Europe/Berlin in the big room.", "19:00"),
    ("Finance close 09:00 America/Sao_Paulo, from home.", "21:00"),
]

if __name__ == "__main__":
    exam, model = Exam("timezone converter"), Local()
    invitations = (Path(__file__).parent / "samples" / "invitations.txt").read_text(
        encoding="utf-8"
    ).splitlines()
    for number, (invitation, (line_truth, time_truth)) in enumerate(
        zip(invitations, TRUTH), start=1
    ):
        line, reason = find_line(invitation, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: invitation {number}: {reason}")
        exam.check("line found", str(number), line, line_truth)
        time, why = convert(line, DAY, TARGET) if line else (None, reason)
        exam.check("tokyo time", str(number), time, time_truth)
    ok = exam.report(**{"line found": 7, "tokyo time": 7})
    raise SystemExit(0 if ok else 1)
