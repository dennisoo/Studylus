import pytest


def is_leap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)


@pytest.mark.parametrize(
    "year, expected",
    [(2024, True), (2023, False), (1900, False), (2000, True)],
)
def test_is_leap(year, expected):
    assert is_leap(year) == expected
