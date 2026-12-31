"""python -m receipt_reader.exam: nine invented tickets, a real model.

The truth is written here, by us, when we made the pictures.
"""

import sys
from datetime import date
from pathlib import Path

from kit.exam import Exam
from kit.model import Local, Trouble

from .checks import Expense, mark_repeated, to_expense
from .reading import read_ticket

TRUTH = {  # file: (should be clear, cents, currency, day)
    "01_lunch.jpg": (True, 2430, "EUR", date(2026, 5, 14)),
    "02_taxi.jpg": (True, 1270, "EUR", date(2026, 5, 14)),
    "03_hotel.jpg": (True, 14000, "EUR", date(2026, 5, 14)),
    "04_museum.jpg": (True, 1150, "EUR", date(2026, 5, 15)),
    "05_train.jpg": (None, 3140, "GBP", date(2026, 5, 16)),
    "06_parking.jpg": (None, 640, "EUR", date(2026, 5, 15)),
    "07_dinner.jpg": (True, 2850, "EUR", date(2026, 5, 15)),
    "08_again.jpg": (False, 2430, "EUR", date(2026, 5, 14)),
    "09_blurred.jpg": (False, None, "", None),
}
TRIP = {
    "start": date(2026, 5, 14),
    "end": date(2026, 5, 16),
}


def run(folder, model):
    expenses = []
    for path in sorted(folder.glob("*.jpg")):
        try:
            lines, places = read_ticket(path, model)
            expenses.append(
                to_expense(
                    path.name,
                    lines,
                    places,
                    TRIP["start"],
                    TRIP["end"],
                )
            )
        except Trouble as error:
            expenses.append(
                Expense(path.name, doubts=[str(error)])
            )
    mark_repeated(expenses)
    return expenses


if __name__ == "__main__":
    exam = Exam("receipt reader")
    folder = Path(__file__).parent / "samples"
    for e in run(folder, Local()):
        should, cents, currency, day = TRUTH[e.file]
        clear = not e.doubts and e.currency in (
            "EUR",
            "GBP",
            "USD",
        )
        right = (
            clear
            and e.cents == cents
            and e.day == day
            and e.currency == currency
        )
        print(
            f"{e.file:16}{'clear' if clear else 'doubt':7}"
            f"{(e.cents or 0) / 100:9.2f} {e.currency}  "
            f"{'; '.join(e.doubts)}"
        )
        if should is True:
            exam.check("clear", e.file, clear, True)
            exam.check("right amount", e.file, right, True)
        # a false clear is the worst mistake: count the
        # honest ones
        false_clear = clear and not right
        exam.check(
            "no false clear", e.file, false_clear, False
        )
    sys.exit(
        not exam.report(
            clear=5,
            **{"right amount": 5, "no false clear": 9},
        )
    )
