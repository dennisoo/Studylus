import pytest


def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("not enough money")
    return balance - amount


def test_withdraw():
    with pytest.raises(ValueError):
        withdraw(100, 101)
        assert withdraw(100, 30) == 70
        assert withdraw(100, 100) == 0
