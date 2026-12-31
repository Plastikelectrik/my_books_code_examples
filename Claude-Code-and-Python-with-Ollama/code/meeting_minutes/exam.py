"""python -m meeting_minutes.exam: two meetings, a real model"""

import sys
from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .finder import agreements, open_points, promises
from .transcript import read_transcript

# For each point, the turns that are good evidence of it
RIGHT = {
    "fair": {
        "promises": [{14}, {16}, {30}, {36}, {37}, {41}],
        "agreements": [
            {7, 10},
            {19, 20, 21, 22, 23, 24},
            {43, 44, 45},
            {46},
        ],
        "open": [{28}, {40}],
    },
    "office": {
        "promises": [{9}, {12}, {22}, {27}],
        "agreements": [{6, 8}, {17, 18, 19, 20}, {31}],
        "open": [{26}],
    },
    # Written after the program was finished
    "sealed": {
        "promises": [{7}, {11}, {17}],
        "agreements": [{5, 6}, {20, 21}],
        "open": [{18}],
    },
}


def main(names):
    exam, model = Exam("meeting minutes"), Local()
    folder = Path(__file__).parent / "samples"
    extra = 0
    for name in names:
        turns = read_transcript(
            (folder / f"{name}.txt").read_text()
        )
        p = promises(turns, model)
        found = {
            "promises": list(p),
            "agreements": [
                t
                for t, _ in agreements(
                    turns, model, [*p, *open_points(turns)]
                )
            ],
            "open": open_points(turns),
        }
        for subject, points in RIGHT[name].items():
            for good in points:
                exam.check(
                    subject,
                    name + str(sorted(good)),
                    bool(good & set(found[subject])),
                    True,
                )
            all_good = set().union(*points)
            for t in found[subject]:
                if t not in all_good:
                    extra += 1
                    print(
                        f"  extra, {name} {subject}: "
                        f"{turns[t - 1].text[:44]}"
                    )
    print("extra points:", extra)
    return exam.report()


if __name__ == "__main__":
    sys.exit(not main(sys.argv[1:] or ["fair", "office"]))
