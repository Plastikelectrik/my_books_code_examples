"""Check the files an email says are attached. The model copies the names, Python checks them."""

import re

from pydantic import BaseModel

from kit.model import Trouble

RULES = """You find the file names that the body of an email says are attached.
Copy each file name exactly as the body writes it. A file named only as being in a folder
or as not attached is not attached. If no file is said to be attached, return an empty list."""


FILE = re.compile(r"^\S+\.[A-Za-z0-9]{2,5}$")


class Names(BaseModel):
    names: list[str]


def header_files(email):
    """The names listed after 'Attachments:' in the first line, or [] for none."""
    first = email.splitlines()[0]
    listed = first.split(":", 1)[1].strip() if ":" in first else ""
    if listed.lower() in ("", "none"):
        return []
    return [name.strip() for name in listed.split(",")]


def body_of(email):
    """Everything after the first line."""
    return "\n".join(email.splitlines()[1:])


def check(email, model):
    """Return (mentioned, missing, doubts). Mentioned names must be in the body."""
    try:
        reply = model.fill(Names, RULES, body_of(email), longest=400)
    except Trouble as error:
        return [], [], [str(error)]
    body = " ".join(body_of(email).split())
    mentioned, doubts = [], []
    for name in reply.names:
        name = name.strip()
        if not FILE.match(name):
            doubts.append(f"not a file name: {name!r}")
            continue
        if not name or name not in body:
            doubts.append(f"not in the body: {name!r}")
            continue
        if name not in mentioned:
            mentioned.append(name)
    listed = header_files(email)
    missing = [name for name in mentioned if name not in listed]
    return sorted(mentioned), sorted(missing), doubts
