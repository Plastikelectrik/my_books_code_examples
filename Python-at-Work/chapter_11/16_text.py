# brightline/text.py
"""Text cleaning helpers shared by Brightline scripts."""

def clean_name(raw: str) -> str:
    """Collapse spaces and use title case."""
    return " ".join(raw.split()).title()

def digits_only(raw: str) -> str:
    """Keep only the digits of a phone or ID number."""
    return "".join(ch for ch in raw if ch.isdigit())
