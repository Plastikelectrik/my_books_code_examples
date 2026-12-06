# stock_value.py
# Weekly stock valuation for one warehouse.

DAMAGE_RATE = 0.03  # agreed with finance, Jan 2026

warehouse = input("Warehouse name: ")
pallet_count = int(input("Pallet count: "))
price_per_pallet = float(input("Price per pallet: "))

gross_value = pallet_count * price_per_pallet
allowance = gross_value * DAMAGE_RATE
net_value = gross_value - allowance

print()
print("Stock valuation -", warehouse)
print("Gross value:     ", round(gross_value, 2))
print("Damage allowance:", round(allowance, 2))
print("Net value:       ", round(net_value, 2))
