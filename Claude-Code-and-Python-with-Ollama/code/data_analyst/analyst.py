"""The model chooses the plan. Python does the arithmetic."""

from .table import Plan, Table, normalize

RULES = """You help with a table. You receive the names of its columns,
and a question. Fill in the fields, copying names exactly as they are
in the list.
- operation: what the question asks (total = sum, average = mean,
  how many = count, largest = max, smallest = min).
- column: the column that the number is about. For count, write none.
- group_by: only when the question says by, per or each. Otherwise none.
- filter_column and filter_value: only when the question names a value
  of the table, such as Tea or North. Otherwise both are none.
Never put the same column in two fields unless the question says so.
Answer only with the fields."""


def ask(question, table, model):
    """A plan from the question, checked by Python. The model never adds."""
    plan = model.fill(
        Plan,
        RULES,
        f"Columns:\n{table.names()}\n\nQuestion: {question}",
        longest=200,
    )
    plan = normalize(plan, question)
    return plan, table.compute(plan)
