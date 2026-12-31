"""A table, its column names, and the operations that Python knows.

The model copies names from the list of columns. Python turns each
name into a column, and refuses a name that is not in the table.
"""

import csv
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, Field

from kit.model import Trouble

NONE = ""


class Plan(BaseModel):
    operation: Literal["sum", "mean", "count", "max", "min"]
    column: str = Field(
        max_length=30,
        description="the name of the "
        "column to work on, or empty for counting rows",
    )
    group_by: str = Field(
        max_length=30,
        description="the name of the "
        "column to group by, or empty",
    )
    filter_column: str = Field(
        max_length=30,
        description="the name of "
        "the column to filter on, or empty",
    )
    filter_value: str = Field(
        max_length=40,
        description="the value "
        "copied from the question, or empty",
    )


def clean(text):
    """A word that means nothing is empty: none, 0, a dash."""
    text = (text or "").strip()
    return (
        NONE
        if text.lower() in ("", "none", "0", "-", "no")
        else text
    )


def normalize(plan, question):
    """Three definitions, applied by Python. None of them adds a value.

    A count of rows has no column. Grouping by the column that is
    filtered is not a group: the filter already picks one value. A
    filter counts only when its value is written in the question.
    """
    column = clean(plan.column)
    group = clean(plan.group_by)
    fcol = clean(plan.filter_column)
    value = clean(plan.filter_value)
    if plan.operation == "count":
        column = NONE
    if fcol and value.lower() not in question.lower():
        fcol = value = NONE
    if group and group == fcol:
        group = NONE
    return Plan(
        operation=plan.operation,
        column=column,
        group_by=group,
        filter_column=fcol,
        filter_value=value,
    )


class Table:
    def __init__(self, header, rows):
        self.header = header
        self.rows = rows

    @classmethod
    def load(cls, path):
        with open(
            Path(path), newline="", encoding="utf-8"
        ) as f:
            lines = list(csv.reader(f))
        if len(lines) < 2:
            raise Trouble("The table has no rows.")
        return cls(lines[0], lines[1:])

    def names(self):
        return "\n".join(self.header)

    def resolve(self, plan):
        """Names to positions. Refuses a name that is not in the table."""
        found = {}
        for part in ("column", "group_by", "filter_column"):
            name = clean(getattr(plan, part))
            if name and name not in self.header:
                raise Trouble(
                    f"There is no column called {name!r}."
                )
            found[part] = name
        if (
            plan.operation != "count"
            and not found["column"]
        ):
            raise Trouble("This operation needs a column.")
        if found["filter_column"]:
            i = self.header.index(found["filter_column"])
            values = {row[i] for row in self.rows}
            if clean(plan.filter_value) not in values:
                raise Trouble(
                    f"{plan.filter_value!r} is not in "
                    f"{found['filter_column']}."
                )
        return found

    def compute(self, plan):
        """Python does the work. The answer is a number or a dict."""
        found = self.resolve(plan)
        rows = self.rows
        if found["filter_column"]:
            i = self.header.index(found["filter_column"])
            rows = [
                r
                for r in rows
                if r[i] == clean(plan.filter_value)
            ]
        key = (
            self.header.index(found["group_by"])
            if found["group_by"]
            else None
        )
        groups = {}
        for row in rows:
            groups.setdefault(
                row[key] if key is not None else "all", []
            ).append(row)
        out = {
            k: self._reduce(plan, items, found)
            for k, items in groups.items()
        }
        return (
            out if found["group_by"] else out.get("all", 0)
        )

    def _reduce(self, plan, items, found):
        if plan.operation == "count":
            return len(items)
        i = self.header.index(found["column"])
        values = [float(r[i]) for r in items]
        if not values:
            return 0.0
        if plan.operation == "sum":
            return round(sum(values), 2)
        if plan.operation == "mean":
            return round(sum(values) / len(values), 2)
        if plan.operation == "max":
            return max(values)
        return min(values)
