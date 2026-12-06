import pytest

def set_discount(rate: float) -> float:
    if not 0 <= rate <= 0.5:
        raise ValueError(f"discount out of range: {rate}")
    return rate

def test_rejects_discount_above_half():
    with pytest.raises(ValueError, match="out of range"):
        set_discount(0.9)
