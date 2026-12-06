class InsufficientStockError(Exception):
    """Raised when an order asks for more than is in stock."""

def reserve(stock: int, requested: int) -> int:
    if requested > stock:
        raise InsufficientStockError(
            f"requested {requested}, only {stock} available")
    return stock - requested

try:
    reserve(stock=5, requested=8)
except InsufficientStockError as err:
    print("Cannot reserve:", err)
