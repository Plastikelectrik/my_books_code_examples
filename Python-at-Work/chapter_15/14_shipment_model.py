# shipment_model.py
from dataclasses import dataclass, field
from datetime import date
from enum import Enum

class Status(Enum):
    NEW = "new"
    SHIPPED = "shipped"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"

ALLOWED: dict[Status, set[Status]] = {
    Status.NEW: {Status.SHIPPED, Status.CANCELLED},
    Status.SHIPPED: {Status.DELIVERED},
    Status.DELIVERED: set(),
    Status.CANCELLED: set(),
}

@dataclass
class Shipment:
    id: str
    destination: str
    pallets: int
    status: Status = Status.NEW
    history: list[tuple[date, Status]] = field(
        default_factory=list)

    def __post_init__(self) -> None:
        if not 1 <= self.pallets <= 26:
            raise ValueError(f"{self.id}: 1-26 pallets allowed")

    def move_to(self, new: Status, when: date) -> None:
        if new not in ALLOWED[self.status]:
            raise ValueError(f"{self.id}: cannot go from "
                             f"{self.status.value} to {new.value}")
        self.history.append((when, new))
        self.status = new

sh = Shipment("SH-0042", "York", pallets=8)
sh.move_to(Status.SHIPPED, date(2026, 3, 2))
sh.move_to(Status.DELIVERED, date(2026, 3, 3))
print(sh.status.value, len(sh.history))

try:
    sh.move_to(Status.CANCELLED, date(2026, 3, 4))
except ValueError as err:
    print(err)
