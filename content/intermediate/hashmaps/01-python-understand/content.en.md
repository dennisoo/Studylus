## dict and set

In Python, the hash map is called `dict` (short for dictionary), and the set is called `set`. Both use the idea from the concept lesson: a key is turned into a number by a hash function, and the number leads to the place where the key is stored.

```python
stock = {"fig": 3, "kiwi": 5}
stock["plum"] = 4
print(stock["fig"])
print(len(stock))
```

Output:

```text
3
3
```

## Missing keys

`key in stock` checks the **keys** of a dict, not the values. Reading `stock[key]` for a key that is missing raises a `KeyError`. `stock.get(key, default)` gives the default instead and does not change the dict.

```python
stock = {"fig": 3}
print("fig" in stock)
print(3 in stock)
print(stock.get("plum", 0))
print(len(stock))

try:
    print(stock["plum"])
except KeyError:
    print("KeyError")
```

Output:

```text
True
False
0
1
KeyError
```

## Which keys are allowed

A key must be **hashable**: its hash must never change while it is in use. Immutable values such as numbers, strings and tuples of hashable values are hashable. Lists, dicts and sets are not, because you can change them.

```python
lookup = {}
lookup[(2, 3)] = "start"
print(lookup)

try:
    lookup[[2, 3]] = "end"
except TypeError:
    print("TypeError")
```

Output:

```text
{(2, 3): 'start'}
TypeError
```

## Order

A `dict` keeps the order in which its keys were first added. A `set` does not promise any order, so do not rely on one. When you need a fixed order, use `sorted(some_set)`, which gives a list.

```python
order = {}
order["b"] = 1
order["a"] = 2
order["b"] = 3
print(order)

letters = {"c", "a", "b"}
print(sorted(letters))
```

Output:

```text
{'b': 3, 'a': 2}
['a', 'b', 'c']
```

Changing the value of an existing key does not move the key.

## Empty ones

`{}` is an empty **dict**. An empty **set** must be written `set()`.

```python
print(type({}).__name__)
print(type(set()).__name__)
```

Output:

```text
dict
set
```

## Why use them: speed

`x in some_list` looks at the items one by one, so it takes **O(n)** time. `x in some_set` and `key in some_dict` take **O(1)** time on average, because the hash leads straight to the place where the item belongs. Checking a thousand names against a list of a thousand names is a lot of work. Checking them against a set is one quick lookup each. The worst case for a set or dict can be slower, but with a good hash function it is rare.
