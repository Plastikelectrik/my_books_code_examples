total_cents = 10_000
parts = 3
base, remainder = divmod(total_cents, parts)
shares = [base + 1 if i < remainder else base
          for i in range(parts)]
print([f"${s / 100:.2f}" for s in shares])
print(sum(shares) == total_cents)
