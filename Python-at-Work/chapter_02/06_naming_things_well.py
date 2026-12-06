# Hard to read
a = 340
b = 1280
c = a * b * 0.97

# Easy to read
DAMAGE_RATE = 0.03
pallet_count = 340
price_per_pallet_usd = 1280
stock_value_usd = pallet_count * price_per_pallet_usd
net_value_usd = stock_value_usd * (1 - DAMAGE_RATE)
