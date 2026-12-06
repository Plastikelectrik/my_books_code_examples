def add_vat(net: float, rate: float = 0.21) -> float:
    """Return the gross price for a net price.

    The rate is a fraction, so 21% is 0.21.
    """
    return net * (1 + rate)

help(add_vat)
