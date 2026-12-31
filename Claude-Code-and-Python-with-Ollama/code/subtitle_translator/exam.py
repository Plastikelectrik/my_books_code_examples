"""python -m subtitle_translator.exam: eight subtitles, a real model.

Checks that do not need a human: the number and the times of every
subtitle are kept, the numbers and names survive, and the translation
is not the original. Only the wording needs a reader.
"""

import sys
from pathlib import Path

from kit.exam import Exam
from kit.model import Local, Trouble

from .srt import load
from .translate import translate

NAMES = ["Verel", "Old Gate"]

if __name__ == "__main__":
    exam, model = Exam("subtitle translator"), Local()
    cues = load(
        Path(__file__).parent / "samples" / "talk.srt"
    )
    for cue in cues:
        try:
            new, found = translate(
                cue, model, "Spanish", NAMES
            )
        except Trouble as error:
            sys.exit(
                f"Stopped: {error}"
            )  # the environment, not the model
        case = f"cue {cue.number}"
        print(
            f"{case}: {' / '.join(new.text)}"
            f"{'  DOUBT: ' + ', '.join(found) if found else ''}"
        )
        exam.check(
            "timing kept",
            case,
            new.timing == cue.timing,
            True,
        )
        exam.check(
            "number kept",
            case,
            new.number == cue.number,
            True,
        )
        exam.check("translated", case, not found, True)
    sys.exit(
        not exam.report(
            **{
                "timing kept": 8,
                "number kept": 8,
                "translated": 8,
            }
        )
    )
