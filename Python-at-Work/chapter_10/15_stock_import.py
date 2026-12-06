# stock_import.py
stock = {"WRAP-500": 40, "LABEL-A6": 2000, "TAPE-48": 15}

rows = [
    "WRAP-500,12",
    "LABEL-A6,twelve",
    "TAPE-48,-3",
    "PALLET-X,5",
    "TAPE-48,20",
    "BOARD-1M",
]

class UnknownProductError(Exception):
    pass

def parse_row(row: str) -> tuple[str, int]:
    if row.count(",") != 1:
        raise ValueError("expected 'code,quantity'")
    code, qty_text = row.split(",")
    if not qty_text.strip().lstrip("-").isdigit():
        raise ValueError(
            f"quantity {qty_text!r} is not a number")
    qty = int(qty_text)
    if qty < 0:
        raise ValueError(f"negative quantity {qty}")
    return code, qty

def apply(code: str, qty: int) -> None:
    if code not in stock:
        raise UnknownProductError(code)
    stock[code] += qty

bad_rows, unknown = [], []
for line_no, row in enumerate(rows, start=1):
    try:
        code, qty = parse_row(row)
        apply(code, qty)
    except UnknownProductError as err:
        unknown.append((line_no, str(err)))
    except ValueError as err:
        bad_rows.append((line_no, row, str(err)))

print("Stock now:", stock)
print(f"{len(rows) - len(bad_rows) - len(unknown)} rows OK")
for line_no, row, reason in bad_rows:
    print(f"  line {line_no}: {row!r} -> {reason}")
for line_no, code in unknown:
    print(f"  line {line_no}: unknown product {code}")
