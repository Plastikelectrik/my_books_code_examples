def safe_ratio(a, b):
    try:
        return float(a) / float(b)
    except ZeroDivisionError:
        return None
    except (TypeError, ValueError):
        print(f"Bad input: {a!r}, {b!r}")
        return None

print(safe_ratio("9", "3"))
print(safe_ratio(5, 0))
print(safe_ratio("x", 2))
