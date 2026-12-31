"""python -m inbox_sorter.exam: 22 messages, a real model"""

import sys
from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .letters import read_mail
from .sorter import sort_mail

# The group, and words that must be seen on the screen
RIGHT = {
    "01": ("waiting", "fold them"),
    "02": ("to know", ""),
    "03": ("newsletters", ""),
    "04": ("waiting", "20 April"),
    "05": ("to know", ""),
    "06": ("careful", ""),
    "07": ("waiting", "permission"),
    "08": ("waiting", "Any idea"),
    "09": ("to know", ""),
    "10": ("to know", ""),
    "11": ("careful", ""),
    "12": ("waiting", "sending them"),
    "13": ("waiting", "size"),
    "14": ("to know", ""),
    "15": ("waiting", "number of"),
    "16": ("to know", ""),
    "17": ("waiting", "keys"),
    "18": ("newsletters", ""),
    "19": ("to know", ""),
    "20": ("waiting", "sign"),
    "21": ("careful", ""),
    "22": ("to know", ""),
}

# Written after the program was finished, and looked at once
SEALED = {
    "31": ("waiting", "photo"),
    "32": ("to know", ""),
    "33": ("waiting", "25 April"),
    "34": ("to know", ""),
    "35": ("waiting", "which color"),
    "36": ("waiting", "allergic"),
    "37": ("to know", ""),
    "38": ("waiting", "back"),
}

if __name__ == "__main__":
    sealed = "sealed" in sys.argv
    exam, model = Exam("inbox sorter"), Local()
    folder = Path(__file__).parent / "samples"
    folder = folder / "sealed" if sealed else folder
    for name, (group, words) in (
        SEALED if sealed else RIGHT
    ).items():
        mail = read_mail(
            (folder / f"{name}.eml").read_bytes()
        )
        got, line = sort_mail(mail, model)
        exam.check("group", name, got, group)
        if words:
            exam.check(
                "on screen", name, words in line, True
            )
    limits = {} if sealed else {"group": 18, "on screen": 9}
    sys.exit(not exam.report(**limits))
