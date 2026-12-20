import pytest


def shipping_cost(total):
    return 0 if total >= 50 else 5


def test_boundary():
    assert shipping_cost(49) == 5
    assert shipping_cost(50) == 0


test_boundary()

with pytest.raises(TypeError) as error:
    shipping_cost("50")
print("rejected with", error.type.__name__)
