monday = {"Ana", "Ben", "Cleo", "Dev"}
tuesday = {"Ben", "Dev", "Eva"}

print(sorted(monday & tuesday))   # worked both days
print(sorted(monday | tuesday))   # worked either day
print(sorted(monday - tuesday))   # Monday only
print(sorted(monday ^ tuesday))   # exactly one day
