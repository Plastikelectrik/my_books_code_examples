"""python -m log_detective FILE.log : the first error, the count, the likely cause."""

import sys

from kit.model import Local, Trouble

from .cause import find
from .parse import errors, read, top_errors

if __name__ == "__main__":
    entries = read(sys.argv[1])
    errs = errors(entries)
    print(
        f"Lines read: {len(entries)}. Errors: {len(errs)}."
    )
    if errs:
        print(f"First error: {errs[0].time}")
    print("Most common errors:")
    for text, n in top_errors(entries):
        print(f"  {n} x {text}")
    try:
        line, quote = find(entries, Local())
        print(
            f"Likely cause, line {line.number}: {quote!r}"
        )
        print(f'  "{line.message}"')
    except Trouble as error:
        print(f"Cause: doubt. {error}")
