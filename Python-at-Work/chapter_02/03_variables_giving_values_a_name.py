gross_value = pallets * price_per_pallet
allowance = gross_value * damage_rate
net_value = gross_value - allowance
print(net_value)
