# Book: Port Anything to Rust — Example 70
# before
# from shelfkit.pricing import invoice_total

# during the shadow period
from shelfkit_shadow import invoice_total

total = invoice_total([[2, 1999], [1, 500]], 2100)
print(total)
