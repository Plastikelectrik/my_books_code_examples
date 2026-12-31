"""python -m commit_scribe [--diff FILE | --hook FILE | --guard]

WHY="the reason" python -m commit_scribe ...
"""

import os
import subprocess
import sys
from pathlib import Path

from kit.model import Local, Trouble

from .diff import read_diff, secrets
from .scribe import propose


def staged():
    return subprocess.run(
        [
            "git",
            "diff",
            "--staged",
            "--no-color",
            "--no-ext-diff",
        ],
        capture_output=True,
        text=True,
        check=True,
    ).stdout


def main(args, model=None):
    from_file = args[:1] == ["--diff"]
    text = (
        Path(args[1]).read_text() if from_file else staged()
    )
    files = read_diff(text)
    why = os.environ.get("WHY", "")
    if not files:
        print("Nothing is staged. Use: git add")
        return 1
    if found := secrets(files):
        print("STOP. This change contains:")
        for line in found:
            print("  " + line)
        return 2
    if args[:1] == ["--guard"]:
        return 0
    try:
        message, doubts = propose(
            files, model or Local(), why
        )
    except Trouble as error:
        print(f"No proposal: {error}")
        return 0  # a commit never waits for a model
    note = "".join(f"# Look at this: {d}\n" for d in doubts)
    if args[:1] == ["--hook"]:
        file = Path(args[1])
        file.write_text(
            f"{message}\n\n{note}" + file.read_text()
        )
    else:
        print(message)
        print(note, end="")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
