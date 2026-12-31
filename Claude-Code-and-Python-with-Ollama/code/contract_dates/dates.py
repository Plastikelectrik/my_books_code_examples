"""Read a date written in a contract, and count the days to it."""

import re
from datetime import date, datetime

DATE = re.compile(
    r"\d{1,2} [A-Za-z]+ \d{4}|\d{4}-\d{2}-\d{2}|\d{1,2}/\d{1,2}/\d{4}"
)
FORMATS = ["%d %B %Y", "%Y-%m-%d", "%d/%m/%Y"]


def read_date(text):
    """Return the date, or None when no format fits."""
    for form in FORMATS:
        try:
            return datetime.strptime(text.strip(), form).date()
        except ValueError:
            pass
    return None


def days_left(day, today):
    """Days from today to the day. Negative when it has passed."""
    return (day - today).days


def first_date(text):
    """The first date written in a text, read, or None."""
    found = DATE.search(text)
    return read_date(found.group(0)) if found else None
