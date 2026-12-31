"""python -m receipt_reader TRIP.toml: the expenses of a trip"""

import csv
import sys
import tomllib
from collections import Counter
from pathlib import Path

from kit.model import Local, Trouble

from .checks import Expense, mark_repeated, to_expense
from .reading import read_ticket


def read_trip(file, model):
    trip = tomllib.loads(Path(file).read_text())
    folder = Path(file).parent / trip["folder"]
    expenses = []
    for path in sorted(folder.glob("*.jp*g")):
        try:
            lines, places = read_ticket(path, model)
            expenses.append(
                to_expense(
                    path.name,
                    lines,
                    places,
                    trip["start"],
                    trip["end"],
                )
            )
        except Trouble as error:
            expenses.append(
                Expense(path.name, doubts=[str(error)])
            )
    mark_repeated(expenses)
    return trip, expenses


def report(trip, expenses):
    rates = {"EUR": 1.0, **trip.get("rates", {})}
    good = [
        e
        for e in expenses
        if not e.doubts and e.currency in rates
    ]
    out = [
        f"{trip['name']}: {len(good)} of "
        f"{len(expenses)} tickets are clear",
        "",
    ]
    totals = Counter()
    for e in good:
        euros = round(e.cents * rates[e.currency])
        totals[e.category] += euros
        out.append(
            f"{e.day:%d %b}  {e.shop[:22]:22}"
            f"{e.cents / 100:9.2f} {e.currency}"
        )
    out.append("")
    for category, cents in totals.most_common():
        out.append(f"{category:12}{cents / 100:9.2f} EUR")
    out.append(
        f"{'TOTAL':12}{totals.total() / 100:9.2f} EUR"
    )
    out += ["", "LOOK AT THESE (not in the total)"]
    for e in expenses:
        if e not in good:
            what = (
                "; ".join(e.doubts)
                or f"there is no rate for {e.currency}"
            )
            money = (
                ""
                if e.cents is None
                else f" {e.cents / 100:.2f} {e.currency}"
            )
            out.append(f"  {e.file}{money}: {what}")
    return "\n".join(out)


def save(expenses, path):
    with open(path, "w", newline="", encoding="utf-8") as f:
        out = csv.writer(f)
        out.writerow(
            [
                "file",
                "day",
                "shop",
                "amount",
                "currency",
                "category",
                "doubts",
            ]
        )
        for e in expenses:
            shop = e.shop
            if shop[:1] in "=+-@":  # not a formula
                shop = "'" + shop
            out.writerow(
                [
                    e.file,
                    e.day,
                    shop,
                    (
                        ""
                        if e.cents is None
                        else e.cents / 100
                    ),
                    e.currency,
                    e.category,
                    "; ".join(e.doubts),
                ]
            )


if __name__ == "__main__":
    trip, expenses = read_trip(sys.argv[1], Local())
    print(report(trip, expenses))
    save(expenses, Path(sys.argv[1]).with_suffix(".csv"))
