from pytest import approx

def add_vat(net: float, rate: float = 0.21) -> float:
    return net * (1 + rate)

def test_add_vat():
    assert add_vat(100.0) == approx(121.0)
    assert add_vat(0.1 + 0.2, 0.0) == approx(0.3)
