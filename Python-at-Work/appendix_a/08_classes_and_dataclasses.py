class Truck:
    MAX = 26
    def __init__(self, plate):
        self.plate = plate
    def __repr__(self):
        return f"Truck({self.plate!r})"

from dataclasses import dataclass, field

@dataclass(frozen=True)
class Price:
    amount: float
    currency: str = "USD"
    tags: list[str] = field(default_factory=list)

from enum import Enum
class Status(Enum):
    NEW = "new"
    SHIPPED = "shipped"
