# tests/test_invoices.py
from decimal import Decimal

import pytest

from invoice_bot.invoices import net_total, to_cents, vat_for

D = Decimal

@pytest.fixture
def lines():
    return [("Pallet wrap", 12, D("8.50")),
            ("Shipping labels", 300, D("0.04")),
            ("Corner boards", 45, D("1.15"))]

def test_net_total(lines):
    assert net_total(lines) == D("165.75")

def test_net_total_of_no_lines_is_zero():
    assert net_total([]) == D("0")

def test_vat_is_rounded_to_cents(lines):
    assert vat_for(net_total(lines)) == D("34.81")

@pytest.mark.parametrize(("amount", "expected"), [
    ("2.675", "2.68"),
    ("2.665", "2.67"),
    ("0.004", "0.00"),
    ("-1.005", "-1.01"),
])
def test_to_cents_rounds_half_up(amount, expected):
    assert to_cents(D(amount)) == D(expected)
