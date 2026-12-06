from dataclasses import dataclass

@dataclass
class OrderLine:
    code: str
    qty: int
    unit_price: float

    def __post_init__(self):
        if self.qty <= 0:
            raise ValueError(f"qty must be positive: {self.qty}")
        self.code = self.code.strip().upper()

    @property
    def total(self) -> float:
        return self.qty * self.unit_price

line = OrderLine(" wrap-500 ", 12, 8.50)
print(line.code, line.total)
