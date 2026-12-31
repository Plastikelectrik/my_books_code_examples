"""python -m contract_dates FILE TODAY : the deadlines and the days left.

TODAY is a date such as 2027-01-10.
"""

import sys
from datetime import date
from pathlib import Path

from kit.model import Local

from .dates import days_left
from .finder import find

if __name__ == "__main__":
    today = date.fromisoformat(sys.argv[2])
    text = Path(sys.argv[1]).read_text(encoding="utf-8")
    deadlines, doubts = find(text, Local())
    for sentence, day in sorted(deadlines, key=lambda d: d[1]):
        print(f"{days_left(day, today):5} days  {day}  {sentence}")
    for doubt in doubts:
        print("doubt:", doubt)
