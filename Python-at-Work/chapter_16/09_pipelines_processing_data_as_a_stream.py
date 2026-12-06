from pathlib import Path

Path("app.log").write_text(
    "INFO start\nERROR db timeout\nINFO ok\n"
    "ERROR db timeout\nWARNING slow\nERROR disk full\n",
    encoding="utf-8")

def read_lines(path):
    with open(path, encoding="utf-8") as f:
        for line in f:
            yield line.rstrip("\n")

def only_errors(lines):
    return (ln for ln in lines if ln.startswith("ERROR"))

def messages(lines):
    return (ln.removeprefix("ERROR ") for ln in lines)

from collections import Counter
counts = Counter(messages(only_errors(read_lines("app.log"))))
print(counts.most_common())
