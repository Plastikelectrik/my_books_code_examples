from datetime import date

def is_overdue(due: date, today: date | None = None) -> bool:
    today = today or date.today()
    return today > due

def test_is_overdue():
    assert is_overdue(date(2026, 3, 1), today=date(2026, 3, 2))
    assert not is_overdue(date(2026, 3, 2),
                          today=date(2026, 3, 2))
