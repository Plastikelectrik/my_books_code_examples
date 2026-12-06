trauma = 0.6
for step in range(4):
    print(f"trauma {trauma:.1f} -> shake {trauma ** 2:.2f}")
    trauma = max(0.0, trauma - 0.2)
