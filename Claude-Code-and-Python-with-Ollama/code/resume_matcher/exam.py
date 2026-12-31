"""python -m resume_matcher.exam: ten skills against one CV, a real model.

The truth is written by us from the CV, before the run.
A line that names no skill is a doubt, and a doubt is never right.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .matcher import match

# skill, and whether the CV shows it
TRUTH = [
    ("Python", True),
    ("SQL", True),
    ("Docker", True),
    ("Git", True),
    ("German", True),
    ("Excel", True),
    ("Spanish", True),
    ("Kubernetes", False),
    ("Java", False),
    ("Rust", False),
]

if __name__ == "__main__":
    exam, model = Exam("resume matcher"), Local()
    resume = (Path(__file__).parent / "samples" / "cv.txt").read_text(
        encoding="utf-8"
    )
    for skill, shown in TRUTH:
        answer, reason = match(skill, resume, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: {skill}: {reason}")
        if shown:
            exam.check("skill found", skill, answer, "yes")
        else:
            exam.check("no false match", skill, answer, "no")
    ok = exam.report(**{"skill found": 6, "no false match": 2})
    raise SystemExit(0 if ok else 1)
