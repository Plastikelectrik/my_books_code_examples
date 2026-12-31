"""python -m data_analyst.exam: eleven questions, a real model.

The answers are worked out here by a second, plain loop over the file,
so the exam does not trust the code that it tests.
"""

import csv
import sys
from pathlib import Path

from kit.exam import Exam
from kit.model import Local, Trouble

from .analyst import ask
from .table import Table, clean

FILE = Path(__file__).parent / "samples" / "sales.csv"

QUESTIONS = [  # question, operation, column, group, filter column, value
    (
        "What is the total revenue?",
        "sum",
        "revenue",
        "",
        "",
        "",
    ),
    ("How many orders are there?", "count", "", "", "", ""),
    (
        "What is the average price?",
        "mean",
        "price",
        "",
        "",
        "",
    ),
    (
        "What is the total units sold in the North region?",
        "sum",
        "units",
        "",
        "region",
        "North",
    ),
    (
        "What is the total revenue for Tea?",
        "sum",
        "revenue",
        "",
        "product",
        "Tea",
    ),
    (
        "How many orders are for Coffee?",
        "count",
        "",
        "",
        "product",
        "Coffee",
    ),
    (
        "What is the largest revenue of a single order?",
        "max",
        "revenue",
        "",
        "",
        "",
    ),
    (
        "What is the smallest price?",
        "min",
        "price",
        "",
        "",
        "",
    ),
    (
        "What is the average units per order in the East?",
        "mean",
        "units",
        "",
        "region",
        "East",
    ),
    (
        "Total revenue by region",
        "sum",
        "revenue",
        "region",
        "",
        "",
    ),
    (
        "How many orders per product?",
        "count",
        "",
        "product",
        "",
        "",
    ),
]


def truth(operation, column, group, fcol, value):
    """A second, plain reading of the file. Returns the expected answer."""
    with open(FILE, newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    if fcol:
        rows = [r for r in rows if r[fcol] == value]
    groups = {}
    for r in rows:
        groups.setdefault(
            r[group] if group else "all", []
        ).append(r)
    out = {}
    for key, items in groups.items():
        if operation == "count":
            out[key] = len(items)
            continue
        vals = [float(r[column]) for r in items]
        result = {
            "sum": sum(vals),
            "mean": sum(vals) / len(vals),
            "max": max(vals),
            "min": min(vals),
        }[operation]
        out[key] = round(result, 2)
    return out if group else out["all"]


def same(got, right):
    """Numbers agree within a cent; groups agree key by key."""
    if isinstance(right, dict):
        return (
            isinstance(got, dict)
            and got.keys() == right.keys()
            and all(same(got[k], right[k]) for k in right)
        )
    return (
        isinstance(got, (int, float))
        and abs(got - right) < 0.01
    )


if __name__ == "__main__":
    exam, model = Exam("data analyst"), Local()
    table = Table.load(FILE)
    for n, (
        question,
        op,
        col,
        group,
        fcol,
        value,
    ) in enumerate(QUESTIONS, 1):
        case = f"Q{n:02d}"
        try:
            plan, got = ask(question, table, model)
        except Trouble as error:
            if "Ollama" in str(
                error
            ):  # the environment, not the model
                sys.exit(f"Stopped: {error}")
            print(f"{case} doubt: {error}")
            exam.check("plan", case, None, op)
            exam.check("answer", case, False, True)
            continue
        got_plan = {
            "operation": plan.operation,
            "column": clean(plan.column),
            "group_by": clean(plan.group_by),
            "filter_column": clean(plan.filter_column),
            "filter_value": (
                clean(plan.filter_value)
                if clean(plan.filter_column)
                else ""
            ),
        }
        want_plan = {
            "operation": op,
            "column": col,
            "group_by": group,
            "filter_column": fcol,
            "filter_value": value,
        }
        exam.check("plan", case, got_plan, want_plan)
        exam.check(
            "answer",
            case,
            same(got, truth(op, col, group, fcol, value)),
            True,
        )
        print(f"{case} {question} -> {got}")
    sys.exit(not exam.report(plan=10, answer=10))
