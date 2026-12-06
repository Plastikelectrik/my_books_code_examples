def price_of(order):
    try:
        return order["price"]
    except KeyError as err:
        raise ValueError(
            f"order {order.get('id', '?')} has no price"
        ) from err

try:
    price_of({"id": "A-77"})
except ValueError as err:
    print(err)
