"""The model translates one subtitle. Python checks what must survive."""

import re
import textwrap

from kit.model import Trouble

from .srt import Cue

NBSP = "\u00a0"
WIDTH = (
    42  # characters per line, the usual limit for subtitles
)


def rules(target, names):
    keep = ", ".join(names) if names else "names"
    return (
        f"Translate the subtitle into {target}. Keep every [N] mark "
        "exactly as it is, the numbers and the line breaks. Answer only "
        "with the translation."
    )


def numbers(text):
    return set(re.findall(r"\d+", text))


def problems(source, translated, names):
    """What is wrong with a translation. An empty list means it is fine."""
    found = []
    if not translated.strip():
        return ["empty"]
    if translated.strip() == source.strip():
        found.append("not translated")
    if numbers(source) != numbers(translated):
        found.append("the numbers changed")
    for name in names:
        if name in source and name not in translated:
            found.append(f"the name {name} is missing")
    if any(
        len(line) > WIDTH
        for line in translated.splitlines()
    ):
        found.append("a line is too long")
    return found


def wrap(text):
    """Long lines are cut at a word, as subtitle programs do."""
    out = []
    for line in text.splitlines():
        out += textwrap.wrap(line, WIDTH) or [""]
    return "\n".join(out)


def protect(text, names):
    """Names become [N1], [N2]... so that the model cannot translate them."""
    marks = {}
    for i, name in enumerate(names, 1):
        if name in text:
            marks[f"[N{i}]"] = name
            text = text.replace(name, f"[N{i}]")
    return text, marks


def restore(text, marks):
    for mark, name in marks.items():
        text = text.replace(mark, name)
    return text


def translate(cue, model, target, names, tries=2):
    """The translated cue, or the original with the doubts.

    Names are protected before the model sees the text, and restored
    after. A translation that fails a check is asked again once, with a
    request for shorter lines. Python keeps the first one that passes.
    """
    source = "\n".join(cue.text)
    shielded, marks = protect(source, names)
    found = []
    for attempt in range(tries):
        extra = (
            f" Keep each line under {WIDTH} characters."
            if attempt
            else ""
        )
        raw = model.write(
            rules(target, names) + extra,
            shielded,
            longest=120,
        )
        glued = restore(raw, marks)
        for name in names:  # a name is never cut
            glued = glued.replace(
                name, name.replace(" ", NBSP)
            )
        translated = wrap(glued).replace(NBSP, " ")
        found = problems(source, translated, names)
        if len(translated.splitlines()) > 2:
            found.append("more than two lines")
        if not found:
            return (
                Cue(
                    cue.number,
                    cue.timing,
                    translated.splitlines(),
                ),
                [],
            )
    return Cue(cue.number, cue.timing, cue.text), found
