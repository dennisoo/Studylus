import pytest


def sell(stock, item):
    if item not in stock:
        raise KeyError(item)
    stock[item] -= 1
    if stock[item] == 0:
        del stock[item]


@pytest.fixture
def stock():
    return {"pen": 3, "book": 1}


def test_sell_one(stock):
    sell(stock, "pen")
    assert stock == {"pen": 2, "book": 1}


def test_sell_last(stock):
    sell(stock, "book")
    assert stock == {"pen": 3}


def test_sell_unknown(stock):
    with pytest.raises(KeyError):
        sell(stock, "cup")
