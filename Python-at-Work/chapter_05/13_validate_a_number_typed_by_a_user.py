text = "1200"
if not text.isdigit():
    print("Please enter a whole number.")
else:
    quantity = int(text)
    if 1 <= quantity <= 999:
        print(f"Ordering {quantity} units")
    else:
        print("Quantity must be between 1 and 999.")
