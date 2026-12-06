VALID_STATUSES = {"new", "processing", "shipped", "delivered"}
status = "Shipped"
if status.lower() not in VALID_STATUSES:
    print(f"Unknown status: {status!r}")
else:
    print("Status OK")
