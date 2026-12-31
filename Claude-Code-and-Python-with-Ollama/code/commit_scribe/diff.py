"""Read a diff of Git. No model here."""

import re
from dataclasses import dataclass, field

SECRETS = {
    "a private key": r"-----BEGIN [A-Z ]*PRIVATE KEY-----",
    "a key of a service": r"\b(AKIA[0-9A-Z]{16}|gh[pos]_\w{30,}"
    r"|sk-[\w-]{20,})",
    "a password": r"(?i)(password|passwd|secret|token|api_?key)"
    r"[\"']?\s*[:=]\s*[\"'][^\"'\s]{8,}[\"']",
}


@dataclass
class FileChange:
    path: str
    state: str = "changed"  # or "new", or "deleted"
    added: list[str] = field(default_factory=list)
    removed: list[str] = field(default_factory=list)


def read_diff(text):
    files = []
    header = False
    for line in text.splitlines():
        if line.startswith("diff --git "):
            files.append(
                FileChange(line.split(" b/", 1)[1])
            )
            header = True
        elif not files:
            continue
        elif line.startswith("@@"):
            header = False
        elif header:
            if line.startswith("new file"):
                files[-1].state = "new"
            elif line.startswith("deleted file"):
                files[-1].state = "deleted"
        elif line.startswith("+"):
            files[-1].added.append(line[1:])
        elif line.startswith("-"):
            files[-1].removed.append(line[1:])
    return files


def secrets(files):
    """What must never enter the history of a project."""
    found = []
    for f in files:
        for line in f.added:
            for name, pattern in SECRETS.items():
                if re.search(pattern, line):
                    found.append(f"{f.path}: {name}")
    return found


def kind_by_rule(files):
    """Some kinds are decided by the names of the files."""
    paths = [f.path for f in files]
    if all(
        p.endswith((".md", ".txt", ".rst")) for p in paths
    ):
        return "docs"
    if all(
        re.search(r"(^|/)tests?(/|_)", p) for p in paths
    ):
        return "test"
    if all(
        p.endswith(
            (
                ".toml",
                ".lock",
                ".yml",
                ".yaml",
                "requirements.txt",
            )
        )
        for p in paths
    ):
        return "chore"
    return None
