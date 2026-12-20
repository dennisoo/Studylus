## A function that pauses

A normal function calculates everything and then returns once. A function with `yield` hands over **one value and pauses**. When the next value is needed, it goes on right after the `yield`, with all its variables still there:

```python
def countdown(n):
    while n > 0:
        yield n
        n -= 1


for number in countdown(3):
    print(number)
```

Output:

```text
3
2
1
```

Calling `countdown(3)` does not run the code yet. It creates a **generator**, and the loop asks it for values one by one.

```figure
{"type":"cells","alt":"Three rounds of the generator countdown of 3. In each round one value is handed over: first 3, then 2, then 1. Between the rounds the function is paused.","caption":"One value per round. In between, the function waits at `yield`.","rows":[{"label":"1st `next`","items":[3,2,1],"on":[0],"dim":[1,2],"note":"then pause"},{"label":"2nd `next`","items":[3,2,1],"on":[1],"dim":[0,2],"note":"then pause"},{"label":"3rd `next`","items":[3,2,1],"on":[2],"dim":[0,1],"note":"then pause"}]}
```

## Only as much as you need

A generator does not store all its values. So it can describe a stream that never ends, as long as you take only a part of it. `islice` from `itertools` does that:

```python
from itertools import islice


def even_numbers():
    n = 0
    while True:
        yield n
        n += 2


print(list(islice(even_numbers(), 4)))
```

Output:

```text
[0, 2, 4, 6]
```

For short cases there is a **generator expression**. It looks like a list comprehension with round brackets: `(n * n for n in numbers)`.

Every generator can be used **only once**. When it has run to the end, it stays empty:

```python
squares = (n * n for n in [1, 2, 3])
print(sum(squares))
print(sum(squares))
```

Output:

```text
14
0
```

If you need the values twice, store them in a list.

## A function around a function

In Python, functions are values. You can pass a function to another function, and you can return one. A **decorator** uses both: it takes a function and returns a new one that wraps it.

```python
from functools import wraps


def logged(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        result = function(*args, **kwargs)
        print(function.__name__, args, "->", result)
        return result

    return wrapper


@logged
def add(a, b):
    return a + b


add(2, 3)
print(add.__name__)
```

Output:

```text
add (2, 3) -> 5
add
```

`@logged` above `def add` is a short way to write `add = logged(add)`. From then on, the name `add` means the wrapper:

```figure
{"type":"stack","alt":"Two layers. On the outside is wrapper, which the name add now refers to. Inside is the original add function, which wrapper calls.","caption":"A call to `add(2, 3)` reaches the wrapper first. The wrapper calls the original.","items":[{"text":"wrapper","note":"this is what the name add means now","on":true},{"text":"original add","note":"called by the wrapper as function(...)"}]}
```

- `*args, **kwargs` accept any arguments and pass them on, so the decorator fits every function.
- `return result` is easy to forget. Without it, every decorated function returns `None`.
- `@wraps(function)` copies the name and the docstring of the original. Without it, `add.__name__` would be `"wrapper"`.

## A decorator with a setting

If the decorator itself needs a value, put one more function around it. `repeat(2)` runs first and returns the actual decorator:

```python
from functools import wraps


def repeat(times):
    def decorator(function):
        @wraps(function)
        def wrapper(*args, **kwargs):
            result = None
            for _ in range(times):
                result = function(*args, **kwargs)
            return result

        return wrapper

    return decorator


@repeat(2)
def greet(name):
    print("hi", name)


greet("Ada")
```

Output:

```text
hi Ada
hi Ada
```

## A ready-made decorator: cache

`functools.cache` remembers the result for each combination of arguments. The second call with the same arguments does not run the function again:

```python
from functools import cache


@cache
def square(n):
    print("calculating")
    return n * n


print(square(4))
print(square(4))
```

Output:

```text
calculating
16
16
```

Use it only if the same arguments always give the same result. The arguments must be hashable, so a list does not work.
