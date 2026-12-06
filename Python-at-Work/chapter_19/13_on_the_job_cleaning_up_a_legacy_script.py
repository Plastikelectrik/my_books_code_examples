"""Find customers whose balance exceeds a threshold."""
import csv
from pathlib import Path

VAT_FACTOR = 1.2  # UK standard rate, 20%

def customers_over(path: Path, threshold: float,
                   include_vat: bool = False) -> list[dict]:
    """Return customers with a balance above threshold."""
    factor = VAT_FACTOR if include_vat else 1.0
    result = []
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            balance = float(row["balance"])
            if balance > threshold:
                result.append({"id": row["id"],
                               "name": row["name"],
                               "balance": balance * factor})
    return result
