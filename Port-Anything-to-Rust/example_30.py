# Book: Port Anything to Rust — Example 30
import random
from shelfkit.pricing import invoice_total

random.seed(7)
invoices = [
    [[random.randint(1, 5), random.randint(99, 9999)]
     for _ in range(40)]
    for _ in range(20_000)
]
total = sum(invoice_total(inv, 2100) for inv in invoices)
print(total)
