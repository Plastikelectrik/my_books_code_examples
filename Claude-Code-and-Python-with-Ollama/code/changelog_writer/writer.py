"""Sort commit subjects into a changelog. The model picks a section, Python writes the page."""

from pydantic import BaseModel

from kit.model import Trouble

SECTIONS = ["Added", "Changed", "Fixed"]

RULES = """You sort one change into one section of a changelog.
Copy one word from this list, exactly as written: Added, Changed, Fixed.
Added: a new feature or a new option.
Changed: an existing behaviour is different, or something was removed or renamed.
Fixed: a bug or a mistake is corrected.
Answer with the word only."""


class Section(BaseModel):
    section: str


def clean(answer):
    """Python keeps only a word from the list. Anything else is a doubt."""
    word = answer.strip().strip(".").capitalize()
    return word if word in SECTIONS else "doubt"


def sort_one(subject, model):
    """Return (section, reason). A doubt has a reason."""
    try:
        reply = model.fill(Section, RULES, subject, longest=40)
    except Trouble as error:
        return "doubt", str(error)
    section = clean(reply.section)
    if section == "doubt":
        return section, f"not in the list: {reply.section!r}"
    return section, ""


def page(entries):
    """entries are (section, subject) pairs. Python writes the page, and keeps each subject as given."""
    lines = []
    for section in SECTIONS:
        items = [subject for name, subject in entries if name == section]
        if not items:
            continue
        lines.append(f"## {section}")
        lines += [f"- {item}" for item in items]
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"
