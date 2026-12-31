"""python -m glossary_builder.exam: ten terms against one manual, a real model.

The truth is written by us from the manual, before the run.
A definition is right when the model finds the sentence that defines the term.
For a term the manual does not define, the right answer is "none".
A doubt is never right.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .builder import define

# term, and whether the manual defines it
TRUTH = [
    ("router", True),
    ("Firmware", True),
    ("subnet", True),
    ("DHCP", True),
    ("gateway", True),
    ("Bandwidth", True),
    ("ping", True),
    ("firewall", True),
    ("Mesh", False),
    ("VPN", False),
]

if __name__ == "__main__":
    exam, model = Exam("glossary builder"), Local()
    text = (Path(__file__).parent / "samples" / "manual.txt").read_text(
        encoding="utf-8"
    )
    for term, defined in TRUTH:
        answer, detail = define(term, text, model)
        if "Ollama" in detail:
            raise SystemExit("Stopped: Ollama is not running.")
        if answer == "doubt":
            print(f"  doubt: {term}: {detail}")
        if defined:
            exam.check("definition found", term, answer, "defined")
        else:
            exam.check("no invented definition", term, answer, "none")
    ok = exam.report(**{"definition found": 7, "no invented definition": 2})
    raise SystemExit(0 if ok else 1)
