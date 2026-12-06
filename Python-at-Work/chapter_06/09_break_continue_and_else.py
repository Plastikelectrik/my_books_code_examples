orders = ["A-100", "A-101", "", "A-103", "STOP", "A-105"]

for order in orders:
    if order == "STOP":
        print("Stop marker found")
        break
    if not order:
        continue          # skip blank rows
    print(f"Processing {order}")
