def parse_quantity(text):
    return int(text)

def load_row(row):
    return parse_quantity(row[2])

load_row(["A-1", "Leeds", "twelve"])
