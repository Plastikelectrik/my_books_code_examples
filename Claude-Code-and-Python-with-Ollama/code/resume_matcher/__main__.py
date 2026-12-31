"""python -m resume_matcher CV_FILE SKILL [SKILL ...] : one answer per skill."""

import sys
from pathlib import Path

from kit.model import Local

from .matcher import match

if __name__ == "__main__":
    model = Local()
    resume = Path(sys.argv[1]).read_text(encoding="utf-8")
    for skill in sys.argv[2:]:
        answer, reason = match(skill, resume, model)
        print(f"{skill:14} {answer:7}" + (f"  ({reason})" if reason else ""))
