products = ["Wrap", "Labels", "Boards"]
quantities = [12, 300, 45]
prices = [8.50, 0.04, 1.15]

for product, qty, price in zip(products, quantities, prices):
    line_total = qty * price
    print(f"{product:<8}{qty:>5} x {price:>5.2f}"
          f" = {line_total:>7.2f}")
