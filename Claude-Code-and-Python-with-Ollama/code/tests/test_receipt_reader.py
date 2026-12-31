from datetime import date

import pytest
from pydantic import BaseModel

from kit.lines import Lines
from kit.model import Prepared, Trouble
from receipt_reader.checks import (
    amounts,
    currencies,
    dates,
    mark_repeated,
    proved,
    to_expense,
    Expense,
)
from receipt_reader.reading import Copy, Places, read_ticket

TRIP = (date(2026, 5, 14), date(2026, 5, 16))


def test_amounts_read_both_separators():
    assert amounts("TOTAL EUR          24.30") == [2430]
    assert amounts("Museum 11,50 EUR") == [1150]
    assert amounts("Hotel 1.240,00") == [124000]


def test_dates_are_not_amounts():
    assert amounts("Date 14/05/2026 13:42") == []
    assert dates("Date 14/05/2026 13:42") == {
        date(2026, 5, 14)
    }
    assert date(2026, 5, 14) in dates("14 May 2026")


def test_a_day_and_month_can_swap():
    assert dates("05/06/2026") == {
        date(2026, 6, 5),
        date(2026, 5, 6),
    }


def test_currency_signs():
    assert currencies("TOTAL EUR 24.30") == {"EUR"}
    assert currencies("PRICE GBP 31.40") == {"GBP"}


def test_a_repeat_proves_the_total():
    assert proved(2430, [2430, 900])


def test_a_sum_proves_the_total():
    assert proved(2850, [750, 1700, 400])


def test_a_difference_proves_nothing():
    # 11.50 minus 3.00 is 8.50: the museum trap
    assert not proved(850, [300, 1150])


def test_an_item_alone_is_not_a_total():
    assert not proved(640, [2000, 1360])


def test_the_model_points_and_python_reads():
    copy = Copy(
        lines=[
            "THE BLUE POT",
            "Date 14/05/2026 13:42",
            "Soup 9.00",
            "Fish 13.50",
            "Water 1.80",
            "TOTAL EUR 24.30",
            "Card 24.30",
        ]
    )
    places = Places(
        shop=1, date=2, total=7, category="food"
    )
    lines = Lines(copy.lines)
    e = to_expense("x.jpg", lines, places, *TRIP)
    assert e.shop == "THE BLUE POT"
    assert e.cents == 2430
    assert e.currency == "EUR"
    assert e.day == date(2026, 5, 14)
    assert e.doubts == []


def test_a_repeating_copy_is_unreadable(tmp_path):
    picture = tmp_path / "blur.jpg"
    from PIL import Image

    Image.new("L", (400, 400), 200).save(picture)
    copy = Copy(
        lines=[
            "10:00 AM",
            "10/23/2024",
            "10:00 AM",
            "10/23/2024",
            "10:00 AM",
            "10/23/2024",
        ]
    )
    with pytest.raises(Trouble, match="repeats itself"):
        read_ticket(picture, Prepared(copy))


def test_a_copy_too_short_is_unreadable(tmp_path):
    picture = tmp_path / "small.jpg"
    from PIL import Image

    Image.new("L", (400, 400), 200).save(picture)
    with pytest.raises(Trouble, match="Almost nothing"):
        read_ticket(
            picture, Prepared(Copy(lines=["a", "b"]))
        )


def test_a_total_that_is_not_on_the_ticket_is_a_doubt():
    lines = Lines(["SHOP", "Soup 9.00", "TOTAL 99.99"])
    places = Places(
        shop=1, date=0, total=3, category="food"
    )
    e = to_expense("y.jpg", lines, places, *TRIP)
    assert e.doubts


def test_repeated_tickets_are_marked():
    a = Expense(
        "a.jpg",
        day=date(2026, 5, 14),
        cents=2430,
        currency="EUR",
    )
    b = Expense(
        "b.jpg",
        day=date(2026, 5, 14),
        cents=2430,
        currency="EUR",
    )
    mark_repeated([a, b])
    assert b.doubts == ["the same as a.jpg?"]
    assert a.doubts == []


def test_payment_lines_are_not_proof():
    # 20.00 paid minus 13.60 change is 6.40: a payment, not an item
    lines = Lines(
        [
            "PARKING",
            "15/05/2026",
            "6.40 EUR",
            "PAID IN CASH",
            "20.00 EUR",
            "CHANGE 13.60 EUR",
        ]
    )
    places = Places(
        shop=1, date=2, total=5, category="transport"
    )
    e = to_expense("p.jpg", lines, places, *TRIP)
    assert e.cents == 2000
    assert e.doubts == ["nothing confirms the total"]
