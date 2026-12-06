# depot-delays

Turns weekly depot CSV exports into an Excel report with
late-delivery rates, so managers spot problem depots in
seconds instead of an afternoon.

## Example
    depot-delays report data/2026-W10 --out report.xlsx

## Features
- Validates every row and lists bad rows by line number
- Formulas in the workbook, so finance can audit figures
- 27 tests, run on every push (GitHub Actions)

## Setup
    python -m venv .venv && source .venv/bin/activate
    python -m pip install -e ".[dev]"
