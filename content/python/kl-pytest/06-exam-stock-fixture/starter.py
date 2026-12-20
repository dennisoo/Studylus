import pytest


def sell(stock, item):
    if item not in stock:
        raise KeyError(item)
    stock[item] -= 1
    if stock[item] == 0:
        del stock[item]


def test_sell_one(stock):
    pass


def test_sell_last(stock):
    pass


def test_sell_unknown(stock):
    pass
