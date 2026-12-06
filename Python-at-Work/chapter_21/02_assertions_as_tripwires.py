def apply_discount(total, rate):
    assert 0 <= rate <= 0.5, f"suspicious rate {rate}"
    return total * (1 - rate)
