from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Price:
    amount: float
    currency: str = "USD"

p = Price(19.99)
cheaper = replace(p, amount=17.99)   # a modified copy
print(p, cheaper)
