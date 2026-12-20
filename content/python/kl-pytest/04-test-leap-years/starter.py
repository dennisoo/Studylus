import pytest


def is_leap(year):
    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)


def test_is_leap(year, expected):
    pass
