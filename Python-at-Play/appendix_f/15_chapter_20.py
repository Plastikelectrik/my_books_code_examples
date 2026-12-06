SOLID = "01235"


def high_lanterns(rows, max_height=4):
    problems = []
    for r, row in enumerate(rows):
        for c, char in enumerate(row):
            if char != "L":
                continue
            below = next((rr for rr in range(r + 1, len(rows))
                          if rows[rr][c] in SOLID), None)
            if below is None or below - r > max_height:
                problems.append(f"lantern at column {c} is too high")
    return problems


level = ["..L....", ".......", ".......", ".......",
         ".......", "....L..", "0000000"]
print(high_lanterns(level))
