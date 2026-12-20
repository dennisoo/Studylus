def shipping_cost(total):
    return 0 if total >= 50 else 5


def test_shipping_cost():
    assert shipping_cost(49) == 5
    assert shipping_cost(50) == 0
