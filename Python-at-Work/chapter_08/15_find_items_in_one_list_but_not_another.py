invoiced = ["INV-1", "INV-2", "INV-3", "INV-4"]
paid = ["INV-2", "INV-4", "INV-9"]

unpaid = sorted(set(invoiced) - set(paid))
unexpected = sorted(set(paid) - set(invoiced))
print("Unpaid:", unpaid)
print("Unexpected:", unexpected)
