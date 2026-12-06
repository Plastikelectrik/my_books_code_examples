from decimal import Decimal

def to_cents(amount: Decimal) -> Decimal:
    return amount.quantize(Decimal("0.01"), "ROUND_HALF_UP")

def test_to_cents_rounds_half_up():
    # Arrange
    amount = Decimal("2.675")

    # Act
    result = to_cents(amount)

    # Assert
    assert result == Decimal("2.68")
