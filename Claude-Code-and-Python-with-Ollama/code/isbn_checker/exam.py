"""python -m isbn_checker.exam: eight bibliography entries, a real model.

The truth is written by us: four ISBNs have a correct check digit, and four
have one digit changed, so that the check digit is wrong.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .isbn import find_line, verdict

# the ISBN of each entry (for the check digit), and whether it is right.
# The line the rules ask for is the whole entry, because each entry is one line.
TRUTH = [
    ("ISBN 978-0-306-40615-7", "valid"),
    ("ISBN 978-0-14-044913-6", "valid"),
    ("ISBN 978-0-306-40615-8", "invalid"),
    ("ISBN 978-0-480-23242-9", "valid"),
    ("ISBN 978-0-480-23242-0", "invalid"),
    ("ISBN 978-0-561-63109-7", "valid"),
    ("ISBN 978-0-751-90322-5", "valid"),
    ("ISBN 978-0-751-90322-6", "invalid"),
]

if __name__ == "__main__":
    exam, model = Exam("isbn checker"), Local()
    entries = (Path(__file__).parent / "samples" / "entries.txt").read_text(
        encoding="utf-8"
    ).split("\n---\n")
    for number, (entry, (isbn, truth)) in enumerate(zip(entries, TRUTH), start=1):
        line, reason = find_line(entry, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: entry {number}: {reason}")
        label = verdict(line) if line else "doubt"
        exam.check("line found", str(number), line, " ".join(entry.split()))
        exam.check("check digit right", str(number), label, truth)
    ok = exam.report(**{"line found": 7, "check digit right": 7})
    raise SystemExit(0 if ok else 1)
