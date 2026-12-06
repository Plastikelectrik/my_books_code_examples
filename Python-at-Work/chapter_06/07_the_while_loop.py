stock = 100
daily_sales = 18
days = 0

while stock > 0:
    stock -= daily_sales
    days += 1

print(f"Stock runs out after {days} days")
