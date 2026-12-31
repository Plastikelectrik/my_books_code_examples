"""Give one shop product one category from a fixed list."""

from pydantic import BaseModel

from kit.model import Trouble

CATEGORIES = ["fruit", "dairy", "bakery", "drinks", "other"]

RULES = """You sort one shop product into one category.
Copy one word from this list, exactly as written:
fruit, dairy, bakery, drinks, other.
Use other when none of the first four fits.
Answer with the word only."""


class Label(BaseModel):
    category: str


def clean(answer):
    """Python keeps only a word from the list. Anything else is a doubt."""
    word = answer.strip().lower()
    return word if word in CATEGORIES else "doubt"


def label(line, model):
    """Return (category, reason). A doubt has a reason."""
    try:
        reply = model.fill(Label, RULES, line, longest=40)
    except Trouble as error:
        return "doubt", str(error)
    category = clean(reply.category)
    if category == "doubt":
        return category, f"not in the list: {reply.category!r}"
    return category, ""
