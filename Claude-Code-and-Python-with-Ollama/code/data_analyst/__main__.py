"""python -m data_analyst FILE.csv "question" """

import sys

from kit.model import Local, Trouble

from .analyst import ask
from .table import Table, clean

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(2)
    table = Table.load(sys.argv[1])
    question = " ".join(sys.argv[2:])
    try:
        plan, answer = ask(question, table, Local())
    except Trouble as error:
        print(f"Doubt: {error}")
        sys.exit(1)
    print(
        f"Plan: {plan.operation} of {clean(plan.column) or 'rows'}"
        f", by {clean(plan.group_by) or 'nothing'}"
        f", where {clean(plan.filter_column) or 'anything'}"
        f" = {clean(plan.filter_value) or '-'}"
    )
    print(f"Answer: {answer}")
