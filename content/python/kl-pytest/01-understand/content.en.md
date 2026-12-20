## Code that checks code

You change a function, and somewhere else something breaks. A **test** notices that for you: it calls your function and compares the answer with the one you expect. You write it once and run it after every change.

With pytest, a test is a normal function whose name starts with `test`. The check is a plain `assert`: if the expression is true, nothing happens. If it is false, the test fails.

This shop promises free shipping **from 50 on**. The function has a bug:

```python
import pytest


def shipping_cost(total):
    return 0 if total > 50 else 5


def test_small_order():
    assert shipping_cost(20) == 5


def test_free_from_50():
    assert shipping_cost(50) == 0


if __name__ == "__main__":
    pytest.main(["-qq", __file__])
```

Output:

```text
.F                                                                       [100%]
=================================== FAILURES ===================================
______________________________ test_free_from_50 _______________________________

    def test_free_from_50():
>       assert shipping_cost(50) == 0
E       assert 5 == 0
E        +  where 5 = shipping_cost(50)

main.py:13: AssertionError
=========================== short test summary info ============================
FAILED main.py::test_free_from_50 - assert 5 == 0
```

`.` stands for a passed test and `F` for a failed one. The report shows the failing line and the value behind it: the function returned `5`, but the test expected `0`.

In a project, tests usually live in their own files named `test_*.py` or `*_test.py`, and you type `pytest` in the terminal. In this app there is only one file, so the last two lines start pytest from the program itself. `-qq` keeps the report short.

## Test the boundaries

`test_small_order` passes although the function is wrong. A passing test only tells you something about the values it tries:

```figure
{"type":"cells","alt":"Shipping cost for the totals 20, 49, 50, 51 and 80. Correct: 5, 5, 0, 0, 0. With the bug: 5, 5, 5, 0, 0. Only the total 50 gives a different answer.","caption":"Only one of these values shows the bug: the one on the boundary.","rows":[{"label":"total","items":[20,49,50,51,80],"on":[2]},{"label":"correct: `>= 50`","items":[5,5,0,0,0],"on":[2]},{"label":"bug: `> 50`","items":[5,5,5,0,0],"on":[2]}]}
```

So look for the places where the answer changes, and test **both sides** of each one. Other good candidates are `0`, negative numbers, and empty or one-element lists.

## Expect an error

Sometimes the right answer is an exception. `pytest.raises` passes if the block raises it, and fails if nothing is raised:

```python
import pytest


def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("not enough money")
    return balance - amount


def test_too_much():
    with pytest.raises(ValueError):
        withdraw(100, 101)


if __name__ == "__main__":
    pytest.main(["-qq", __file__])
```

Output:

```text
.                                                                        [100%]
```

Put only the one call into the block that should fail. The exception ends the block, so **lines after it inside the block never run**.

## Compare decimal numbers

`float` values are often slightly off. `pytest.approx` accepts a tiny difference, by default one millionth of the expected value:

```python
import pytest

print(0.1 + 0.2)
print(0.1 + 0.2 == pytest.approx(0.3))
```

Output:

```text
0.30000000000000004
True
```

## One test, many values

If several tests differ only in their values, write the test once and list the values. `@pytest.mark.parametrize` names the parameters, then gives one tuple per run:

```python
import pytest


def shipping_cost(total):
    return 0 if total >= 50 else 5


@pytest.mark.parametrize("total, expected", [(20, 5), (49, 5), (50, 0), (80, 0)])
def test_shipping_cost(total, expected):
    assert shipping_cost(total) == expected


if __name__ == "__main__":
    pytest.main(["-qq", __file__])
```

Output:

```text
....                                                                     [100%]
```

Four dots: each tuple counts as its own test. If one fails, the others still run.

## Fixtures: prepared test data

Several tests often need the same start, for example a filled cart. A **fixture** is a function that prepares it. A test asks for it by using its name as a parameter, and pytest passes in what the fixture returns:

```python
import pytest


@pytest.fixture
def cart():
    return ["pen"]


def test_add(cart):
    cart.append("book")
    assert cart == ["pen", "book"]


def test_remove(cart):
    cart.remove("pen")
    assert cart == []


if __name__ == "__main__":
    pytest.main(["-qq", __file__])
```

Output:

```text
..                                                                       [100%]
```

By default the fixture runs again for every test. So `test_remove` starts with a new list and never sees the book:

```figure
{"type":"cells","alt":"The fixture cart runs twice. test_add gets its own list with pen and adds book. test_remove gets a new list that holds only pen.","caption":"Each test gets its own cart, so one test cannot spoil the next.","rows":[{"label":"`test_add` gets","items":["pen"]},{"label":"after `append`","items":["pen","book"],"on":[1]},{"label":"`test_remove` gets","items":["pen"],"note":"a new list, without the book"}]}
```
