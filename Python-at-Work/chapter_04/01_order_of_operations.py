price = 100
discount = 10
vat_rate = 0.21

wrong = price - discount * 1 + vat_rate
right = (price - discount) * (1 + vat_rate)
print(wrong)
print(right)
