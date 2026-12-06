import rates  # module with get_rate(currency) -> float

def convert(amount, currency):
    return round(amount * rates.get_rate(currency), 2)

def test_convert_uses_rate(monkeypatch):
    monkeypatch.setattr(rates, "get_rate", lambda c: 1.25)
    assert convert(100, "EUR") == 125.0
