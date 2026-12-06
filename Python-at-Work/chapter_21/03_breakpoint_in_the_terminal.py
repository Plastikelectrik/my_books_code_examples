def total(rows):
    result = 0
    for row in rows:
        breakpoint()          # pause here on every row
        result += row["qty"]
    return result
