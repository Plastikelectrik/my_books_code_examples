# test_pricing.py
from pricing import discount_rate

def test_large_order_gets_15_percent():
    assert discount_rate(1500, is_priority=False) == 0.15

def test_priority_customer_gets_5_percent():
    assert discount_rate(320, is_priority=True) == 0.05

def test_small_order_gets_nothing_even_if_priority():
    assert discount_rate(40, is_priority=True) == 0.0
