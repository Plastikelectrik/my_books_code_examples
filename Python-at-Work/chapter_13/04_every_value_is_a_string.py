import csv
from decimal import Decimal

def load_orders(path):
    orders = []
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            row["total"] = Decimal(row["total"])
            orders.append(row)
    return orders

orders = load_orders("orders.csv")
print(sum(o["total"] for o in orders))
