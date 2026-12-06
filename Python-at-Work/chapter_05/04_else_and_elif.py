order_total = 720

if order_total >= 1000:
    discount = 0.15
elif order_total >= 500:
    discount = 0.05
else:
    discount = 0.0

print(f"Discount: {discount:.0%}")
