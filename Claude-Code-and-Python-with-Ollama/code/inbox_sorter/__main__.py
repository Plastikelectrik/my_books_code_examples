"""python -m inbox_sorter FOLDER"""

import sys
from pathlib import Path

from kit.model import Local

from .letters import read_mail
from .sorter import sort_mail

TITLES = {
    "careful": "CAREFUL WITH THESE",
    "waiting": "THEY WAIT FOR YOU",
    "look": "LOOK AT THEM YOURSELF",
    "to know": "TO KNOW",
    "newsletters": "NEWSLETTERS",
}


def sort_folder(folder, model):
    groups = {name: [] for name in TITLES}
    for file in sorted(Path(folder).glob("*.eml")):
        try:
            mail = read_mail(file.read_bytes())
        except Exception as error:  # one broken message
            groups["look"].append(
                (
                    None,
                    f"{file.name}: "
                    f"{type(error).__name__}",
                )
            )
            continue
        group, line = sort_mail(mail, model)
        groups[group].append((mail, line))
    return groups


def show(groups):
    out = []
    for name, title in TITLES.items():
        if groups[name]:
            out.append(f"{title} ({len(groups[name])})")
        for mail, line in groups[name]:
            if mail is None:
                out.append(f"  {line}")
                continue
            out.append(
                f"  {mail.day}  {mail.sender}: "
                f"{mail.subject}"
            )
            if line:
                out.append(f"          {line}")
    return "\n".join(out)


if __name__ == "__main__":
    print(show(sort_folder(sys.argv[1], Local())))
