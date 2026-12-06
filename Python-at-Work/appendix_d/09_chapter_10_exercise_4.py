def parse_percentage(text: str) -> float:
    cleaned = text.strip().rstrip("%")
    try:
        value = float(cleaned) / 100
    except ValueError:
        raise ValueError(f"not a percentage: {text!r}") from None
    if not 0 <= value <= 1:
        raise ValueError(f"out of range 0-100%: {text!r}")
    return value

print(parse_percentage("15%"))
