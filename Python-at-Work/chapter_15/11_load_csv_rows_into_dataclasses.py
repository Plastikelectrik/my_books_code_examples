import csv
from dataclasses import dataclass
from decimal import Decimal

@dataclass
class Order:
    order_id: str
    customer: str
    city: str
    total: Decimal

    @classmethod
    def from_row(cls, row: dict[str, str]) -> "Order":
        return cls(row["order_id"], row["customer"],
                   row["city"], Decimal(row["total"]))

with open("orders.csv", newline="", encoding="utf-8") as f:
    orders = [Order.from_row(r) for r in csv.DictReader(f)]
print(orders[0].customer, orders[0].total)
