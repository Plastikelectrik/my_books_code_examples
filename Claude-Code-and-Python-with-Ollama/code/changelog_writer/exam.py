"""python -m changelog_writer.exam: ten commit subjects, a real model.

The truth is written by us from the subjects, before the run.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .writer import SECTIONS, sort_one

TRUTH = [
    ("Add dark mode to the settings page", "Added"),
    ("Fix crash when the file is empty", "Fixed"),
    ("Rename the config key to timeout", "Changed"),
    ("Support Python 3.13", "Added"),
    ("Correct the spelling of the error message", "Fixed"),
    ("Remove the old upload API", "Changed"),
    ("Update the dependencies", "Changed"),
    ("Add a retry to the upload", "Added"),
    ("Stop logging the password in debug mode", "Fixed"),
    ("Add an option for the default port", "Added"),
]

if __name__ == "__main__":
    exam, model = Exam("changelog writer"), Local()
    subjects = (Path(__file__).parent / "samples" / "commits.txt").read_text(
        encoding="utf-8"
    ).splitlines()
    for subject, (text, truth) in zip(subjects, TRUTH):
        section, reason = sort_one(subject, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: {subject}: {reason}")
        exam.check("in the list", subject, section in SECTIONS, True)
        exam.check("right section", subject, section, truth)
    ok = exam.report(**{"in the list": 10, "right section": 8})
    raise SystemExit(0 if ok else 1)
