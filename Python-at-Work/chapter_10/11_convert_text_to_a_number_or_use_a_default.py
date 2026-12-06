def to_int(text, default=None):
    try:
        return int(str(text).strip())
    except ValueError:
        return default

print(to_int(" 42 "), to_int(""), to_int("n/a", 0))
