"""Amounts, dates, and proofs. No model here."""

import re
from dataclasses import dataclass, field
from datetime import date

MONTHS = (
    "jan feb mar apr may jun jul aug sep oct nov " "dec"
).split()
PAYMENT = re.compile(
    r"change|cash|paid|deposit|outstanding|card|"
    r"tip|pay",
    re.IGNORECASE,
)  # not items
SIGNS = {"EUR": r"EUR|€", "GBP": r"GBP|£", "USD": r"USD|\$"}


@dataclass
class Expense:
    file: str
    shop: str = ""
    day: date | None = None
    cents: int | None = None
    currency: str = ""
    category: str = "other"
    doubts: list[str] = field(default_factory=list)


def amounts(line):
    """All the amounts of a line, in cents: 8.50 is 850."""
    return [
        int(a.replace(".", "").replace(",", "") + b)
        for a, b in re.findall(
            r"(?<![\d.,:/-])(\d{1,3}(?:[.,]?\d{3})*)[.,]"
            r"(\d\d)(?![\d.,:/-])",
            line,
        )
    ]


def dates(line):
    """The possible dates of a line. 05/06 can be two days."""
    found = set()

    def add(y, m, d):
        try:
            found.add(
                date(y + 2000 if y < 100 else y, m, d)
            )
        except ValueError:
            pass

    for y, m, d in re.findall(
        r"\b(\d{4})-(\d\d)-(\d\d)\b", line
    ):
        add(int(y), int(m), int(d))
    for a, b, y in re.findall(
        r"\b(\d\d?)[/.-](\d\d?)[/.-](\d{4}|\d\d)\b", line
    ):
        add(int(y), int(b), int(a))
        add(int(y), int(a), int(b))
    for d, m, y in re.findall(
        r"\b(\d\d?) ([A-Za-z]{3})[a-z]* (\d{4})\b", line
    ):
        if m.lower() in MONTHS:
            add(int(y), MONTHS.index(m.lower()) + 1, int(d))
    return found


def currencies(text):
    return {
        name
        for name, sign in SIGNS.items()
        if re.search(sign, text)
    }


def proved(total, others):
    """Do other amounts of the ticket lead to this total?

    Only a repeat or a sum counts. A difference (a change) was
    tried too, and it "proved" an item price on the museum ticket.
    """
    if total in others:
        return True  # it is there twice
    for i in range(len(others)):
        run = others[i]
        for value in others[i + 1 :]:
            run += value
            if run == total:
                return True  # a sum
    return False  # a difference (a change) proved too much: removed


def to_expense(name, lines, places, start, end):
    """Everything that the person will see comes from here."""
    e = Expense(
        name,
        shop=lines.get(places.shop) or "?",
        category=places.category,
    )
    line = lines.get(places.total) or ""
    here = amounts(line)
    if len(here) == 1:
        e.cents = here[0]
        others = [
            a
            for n, x in enumerate(lines.lines, 1)
            if n != places.total and not PAYMENT.search(x)
            for a in amounts(x)
        ]
        if not proved(e.cents, others):
            e.doubts.append("nothing confirms the total")
    else:
        e.doubts.append("the total is not clear")
    money = currencies(line) or currencies(
        " ".join(lines.lines)
    )
    if len(money) == 1:
        e.currency = money.pop()
    else:
        e.doubts.append("which currency?")
    days = {d for x in lines.lines for d in dates(x)}
    pointed = dates(lines.get(places.date) or "")
    inside = {
        d for d in pointed or days if start <= d <= end
    }
    if len(inside) == 1:
        e.day = inside.pop()
    else:
        e.doubts.append("no clear date inside the trip")
    if "[?]" in line:
        e.doubts.append("a part cannot be read")
    return e


def mark_repeated(expenses):
    seen = {}
    for e in expenses:
        key = (e.day, e.cents, e.currency)
        if None not in key and key in seen:
            e.doubts.append(f"the same as {seen[key]}?")
        seen.setdefault(key, e.file)
