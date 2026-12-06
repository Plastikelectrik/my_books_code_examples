def add_vat(net: float, rate: float = 0.21) -> float:
    """Return the gross price."""
    return net * (1 + rate)

add_vat(100)                 # positional
add_vat(net=100, rate=0.1)   # keyword
def total(*args, **kwargs): ...
square = lambda x: x * x
