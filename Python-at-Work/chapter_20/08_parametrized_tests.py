import pytest
from pricing import discount_rate

@pytest.mark.parametrize(
    ("total", "is_priority", "expected"),
    [
        (40, True, 0.0),
        (320, False, 0.0),
        (320, True, 0.05),
        (750, False, 0.05),
        (1000, False, 0.15),
        (1500, True, 0.15),
    ],
)
def test_discount_rate(total, is_priority, expected):
    assert discount_rate(total, is_priority) == expected
