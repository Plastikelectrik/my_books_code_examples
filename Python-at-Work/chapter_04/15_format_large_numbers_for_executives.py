value = 2_450_000
if value >= 1_000_000:
    label = f"{value / 1_000_000:.2f}M"
elif value >= 1_000:
    label = f"{value / 1_000:.1f}K"
else:
    label = str(value)
print(label)
