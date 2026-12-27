def parse(text):
    hours, minutes = text.split(":")
    hours, minutes = int(hours), int(minutes)
    if hours > 23 or minutes > 59:
        raise ValueError(f"{text} is not a time")
    return hours * 60 + minutes

print(parse("09:30"))
for bad in ["930", "24:10"]:
    try:
        parse(bad)
    except ValueError as problem:
        print("not valid:", problem)
