# log_summary.py
from collections import Counter
from pathlib import Path

Path("server.log").write_text(
    "08:00:01 INFO service started\n"
    "08:03:12 ERROR db timeout\n"
    "08:03:40 WARNING slow response\n"
    "09:15:02 ERROR db timeout\n"
    "10:41:55 ERROR disk full\n"
    "10:42:00 INFO retry ok\n",
    encoding="utf-8")

def parse(path):
    with open(path, encoding="utf-8") as f:
        for line in f:
            time, level, message = line.rstrip().split(" ", 2)
            yield time, level, message

def summarize(records):
    levels = Counter()
    errors = Counter()
    first = last = None
    for time, level, message in records:
        levels[level] += 1
        if level == "ERROR":
            errors[message] += 1
            first = first or time
            last = time
    return levels, errors, first, last

levels, errors, first, last = summarize(parse("server.log"))
print("Levels:", dict(levels))
print("Top errors:", errors.most_common(2))
print(f"Errors between {first} and {last}")
