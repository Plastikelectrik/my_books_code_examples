"""A draft of the minutes. Each point carries its quotation."""

from .finder import agreements, open_points, promises

BEFORE = 2  # turns that are shown before the evidence


def quote(turns, number, before=0):
    first = max(1, number - before)
    return [
        f"  > {t.time} **{t.who}:** {t.text}"
        for t in turns[first - 1 : number]
    ]


def draft(turns, model, title="Meeting"):
    taken = promises(turns, model)
    pending = open_points(turns)
    agreed = agreements(turns, model, [*taken, *pending])
    people = sorted({t.who for t in turns})
    out = [
        f"# {title}",
        "",
        "DRAFT. Check each point and mark its box.",
        "",
        "People who speak: " + ", ".join(people),
        "",
        "## Agreements",
        "",
    ]
    for number, what in agreed:
        out += [
            f"- [ ] {what}",
            *quote(turns, number, BEFORE),
        ]
    out += ["", "## Who does what", ""]
    for number in sorted(taken):
        out += [
            f"- [ ] **{turns[number - 1].who}** ...",
            *quote(turns, number, 1),
        ]
    out += ["", "## Open", ""]
    for number in pending:
        out += ["- [ ] ...", *quote(turns, number, BEFORE)]
    return "\n".join(out) + "\n"


def final(text):
    """Only what a person has marked, without the quotations."""
    out, keep = [], True
    for line in text.splitlines():
        if line.startswith("DRAFT."):
            continue
        if line.startswith("- ["):
            keep = line.startswith(("- [x]", "- [X]"))
            line = "- " + line[5:].strip()
            if not keep:
                continue
        elif line.startswith("  >"):
            continue
        out.append(line)
    return "\n".join(out) + "\n"
