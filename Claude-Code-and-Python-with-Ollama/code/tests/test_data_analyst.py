import pytest

from data_analyst.table import Plan, Table, normalize
from kit.model import Trouble

HEADER = ["order", "region", "product", "units", "revenue"]
ROWS = [
    ["1", "North", "Tea", "2", "5.0"],
    ["2", "North", "Coffee", "3", "9.0"],
    ["3", "East", "Tea", "4", "10.0"],
]


def P(**kw):
    """A complete plan: the model must fill every field, so the tests do too."""
    base = dict(
        operation="sum",
        column="",
        group_by="",
        filter_column="",
        filter_value="",
    )
    base.update(kw)
    return Plan(**base)


def table():
    return Table(HEADER, ROWS)


def test_sum_of_a_column():
    p = P(operation="sum", column="revenue")
    assert table().compute(p) == 24.0


def test_a_filter_selects_rows():
    p = P(
        operation="sum",
        column="units",
        filter_column="region",
        filter_value="North",
    )
    assert (
        table().compute(normalize(p, "units in the North"))
        == 5.0
    )


def test_groups():
    p = P(
        operation="sum", column="revenue", group_by="region"
    )
    assert table().compute(p) == {
        "North": 14.0,
        "East": 10.0,
    }


def test_a_name_that_is_not_a_column_is_a_doubt():
    with pytest.raises(Trouble, match="no column"):
        table().compute(P(operation="sum", column="price"))


def test_a_value_that_is_not_in_the_table_is_a_doubt():
    p = P(
        operation="count",
        filter_column="region",
        filter_value="West",
    )
    with pytest.raises(Trouble, match="is not in"):
        table().compute(normalize(p, "orders in the West"))


def test_count_has_no_column():
    p = normalize(
        P(operation="count", column="order"), "how many"
    )
    assert p.column == ""


def test_grouping_by_the_filtered_column_is_no_group():
    p = normalize(
        P(
            operation="sum",
            column="units",
            group_by="region",
            filter_column="region",
            filter_value="North",
        ),
        "units in the North region",
    )
    assert p.group_by == ""


def test_a_filter_not_written_in_the_question_is_removed():
    p = normalize(
        P(
            operation="sum",
            column="revenue",
            filter_column="region",
            filter_value="all",
        ),
        "Total revenue by region",
    )
    assert (p.filter_column, p.filter_value) == ("", "")


def test_none_words_are_empty():
    p = normalize(
        P(
            operation="sum",
            column="revenue",
            group_by="none",
            filter_column="None",
            filter_value="none",
        ),
        "total",
    )
    assert p.group_by == "" and p.filter_column == ""
