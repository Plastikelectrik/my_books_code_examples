try:
    qty = int(text)
except ValueError as err:
    print("bad number:", err)
else:
    print("ok")
finally:
    print("always")

raise ValueError("clear message with the bad value")

class AppError(Exception):
    """Base error for this application."""
