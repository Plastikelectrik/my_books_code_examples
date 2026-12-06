import pytest

@pytest.fixture
def stock():
    return {"WRAP-500": 40, "TAPE-48": 15}

def reserve(stock, code, qty):
    if stock.get(code, 0) < qty:
        raise ValueError("not enough stock")
    stock[code] -= qty

def test_reserve_reduces_stock(stock):
    reserve(stock, "TAPE-48", 5)
    assert stock["TAPE-48"] == 10

def test_reserve_too_much_raises(stock):
    with pytest.raises(ValueError):
        reserve(stock, "TAPE-48", 99)
