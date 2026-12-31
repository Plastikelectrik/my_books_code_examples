"""An exam: cases with a known answer, and limits."""

import time


class Exam:
    def __init__(self, name):
        self.name = name
        self.marks = {}  # subject -> [right, total]
        self.wrong = []
        self.start = time.perf_counter()

    def check(self, subject, case, got, expected):
        mark = self.marks.setdefault(subject, [0, 0])
        mark[1] += 1
        if got == expected:
            mark[0] += 1
        else:
            self.wrong.append(
                f"{case}, {subject}: "
                f"{got!r}, not {expected!r}"
            )

    def report(self, **limits):
        """Print the marks. True if all the limits are kept."""
        good = True
        print(f"EXAM {self.name}")
        for subject, (right, total) in self.marks.items():
            limit = limits.get(subject)
            ok = limit is None or right >= limit
            good = good and ok
            note = (
                ""
                if limit is None
                else f"   limit {limit}: {'yes' if ok else 'NO'}"
            )
            print(
                f"  {subject:14}{right:3} of {total}{note}"
            )
        for line in self.wrong:
            print("  -", line)
        seconds = time.perf_counter() - self.start
        print(f"  {seconds:.0f} seconds")
        return good
