"""Things with a fixed shape: Python finds them, the model does not."""

import re

PATTERNS = [
    ("EMAIL", r"[\w.+-]+@[\w-]+(?:\.[A-Za-z]{2,})+"),
    ("PHONE", r"\+34 ?\d{3} ?\d{3} ?\d{3}"),
    ("IBAN", r"\bES\d{2}(?: ?\d{4}){5}\b"),
    ("ID", r"\b\d{8}[A-Z]\b"),
    ("CARD", r"\b\d{4}(?: \d{4}){3}\b"),
]


def fixed(text):
    """Replace each fixed-shape item with a label. Returns text and a log."""
    log = []
    for label, pattern in PATTERNS:

        def swap(match, label=label):
            log.append((label, match.group(0)))
            return f"[{label}]"

        text = re.sub(pattern, swap, text)
    return text, log
