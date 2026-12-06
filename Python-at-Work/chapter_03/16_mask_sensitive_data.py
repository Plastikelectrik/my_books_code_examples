card = "4111111111111111"
masked = "*" * (len(card) - 4) + card[-4:]
print(masked)
