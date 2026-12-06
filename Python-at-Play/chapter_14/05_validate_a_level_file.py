ALLOWED = set(".012345PLSE")


def validate(rows):
    problems = []
    width = len(rows[0])
    for r, line in enumerate(rows):
        if len(line) != width:
            problems.append(f"row {r}: length {len(line)}")
        for c, char in enumerate(line):
            if char not in ALLOWED:
                problems.append(f"row {r}, col {c}: {char!r}")
    if sum(line.count("P") for line in rows) != 1:
        problems.append("level needs exactly one P")
    return problems


print(validate(["..P.", "0X00", "000"]))
