"""Send one support ticket to one queue from a fixed list."""

from pydantic import BaseModel

from kit.model import Trouble

QUEUES = ["billing", "technical", "account", "other"]

RULES = """You send one support ticket to one queue.
Copy one word from this list, exactly as written:
billing, technical, account, other.
billing: money, invoices, refunds, charges.
technical: the product does not work, errors, crashes.
account: login, password, email address, profile.
Use other when none of the first three fits.
Answer with the word only."""


class Route(BaseModel):
    queue: str


def clean(answer):
    """Python keeps only a word from the list. Anything else is a doubt."""
    word = answer.strip().lower().rstrip(".")
    return word if word in QUEUES else "doubt"


def route(ticket, model):
    """Return (queue, reason). A doubt has a reason."""
    try:
        reply = model.fill(Route, RULES, ticket, longest=400)
    except Trouble as error:
        return "doubt", str(error)
    queue = clean(reply.queue)
    if queue == "doubt":
        return queue, f"not in the list: {reply.queue!r}"
    return queue, ""
