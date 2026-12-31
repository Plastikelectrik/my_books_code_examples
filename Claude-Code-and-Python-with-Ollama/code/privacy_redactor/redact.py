"""One line in, one line out: the fixed items first, then the names.

The model only proposes names. A person can keep any of them visible
with review(). By default every proposed name is hidden, because a
leak is worse than a word that was hidden by mistake.
"""

from .names import find, hide
from .rules import fixed


def propose(line, model):
    """Returns the line with the fixed items hidden, the proposed names,
    and the doubts about the proposals."""
    text, log = fixed(line)
    names, doubts = find(text, model)
    return text, names, log, doubts


def redact(line, model, keep=()):
    """Hide everything proposed, except the names in keep."""
    text, names, log, doubts = propose(line, model)
    hidden = [n for n in names if n not in keep]
    text = hide(text, hidden)
    log += [("PERSON", n) for n in hidden]
    return text, log, doubts
