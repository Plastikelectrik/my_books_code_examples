text = "twelve"
try:
    quantity = int(text)
except ValueError:
    print(f"Not a number: {text!r}")
    quantity = 0

print("Quantity is", quantity)
