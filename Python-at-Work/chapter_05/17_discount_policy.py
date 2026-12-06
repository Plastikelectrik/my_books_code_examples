# discount_policy.py
LARGE_ORDER = 1000
MEDIUM_ORDER = 500
MIN_ORDER_FOR_DISCOUNT = 50

order_total = 320.0
is_priority = True

if order_total < MIN_ORDER_FOR_DISCOUNT:
    rate = 0.0
    reason = "below minimum order"
elif order_total >= LARGE_ORDER:
    rate = 0.15
    reason = "large order"
elif order_total >= MEDIUM_ORDER or is_priority:
    rate = 0.05
    reason = ("priority customer" if is_priority
              else "medium order")
else:
    rate = 0.0
    reason = "standard order"

discount = round(order_total * rate, 2)
print(f"Order total: ${order_total:,.2f}")
print(f"Discount:    {rate:.0%} ({reason})")
print(f"To pay:      ${order_total - discount:,.2f}")
