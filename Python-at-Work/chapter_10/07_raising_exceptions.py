def set_discount(rate):
    if not 0 <= rate <= 0.5:
        raise ValueError(
            f"discount must be between 0 and 0.5, got {rate}")
    return rate

set_discount(0.15)
set_discount(1.5)
