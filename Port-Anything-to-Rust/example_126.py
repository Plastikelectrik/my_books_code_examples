# Book: Port Anything to Rust — Example 126
def split_isbn(raw: str) -> list[str]:
    """Normalize an ISBN; split prefix, body, check."""
    s = raw.replace("-", "").replace(" ", "").upper()
    if len(s) == 13 and s.isdecimal():
        digits = [int(c) for c in s]
        total = sum(d * (3 if i % 2 else 1)
                    for i, d in enumerate(digits[:12]))
        if (10 - total % 10) % 10 != digits[12]:
            raise ValueError("bad check digit")
        return [s[:3], s[3:12], s[12]]
    if len(s) == 10 and s[:9].isdecimal() \
            and (s[9].isdecimal() or s[9] == "X"):
        vals = [int(c) for c in s[:9]]
        vals.append(10 if s[9] == "X" else int(s[9]))
        weighted = sum(v * (10 - i)
                       for i, v in enumerate(vals))
        if weighted % 11:
            raise ValueError("bad check digit")
        return ["", s[:9], s[9]]
    raise ValueError("not an ISBN")
