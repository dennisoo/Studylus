## Defining and calling a function

A function lets you name a piece of logic once with `def` and reuse it with different inputs (called **parameters**, separated by commas and matched in order). Defining a function only records it — nothing inside its body runs until you **call** it with parentheses `(...)`.

If you run a file that only defines a function without calling it, nothing is printed; **Check** calls your function with test cases automatically. In starter code, you will see `pass` inside empty functions — `pass` is Python's do-nothing placeholder for an empty indented block until you replace it with your own code.

```python
def add(a, b):
    return a + b


print(add(2, 5))
```

Output:

```text
7
```

## Local variables

Variables created inside a function — including its parameters — live only inside that call's own frame. Changing a parameter like `x` inside a function never alters a variable named `x` outside it.

## `return` vs. `print()` (and `None`)

`return` hands a finished value back to the code that called the function and **ends the function immediately**. Because `return` leaves the function at once, you can use multiple `return` lines for different branches — and never put `return` inside a loop unless you truly mean to stop on the very first match:

```python
def label_sign(n):
    if n > 0:
        return "positive"
    if n < 0:
        return "negative"
    return "zero"


print(label_sign(4))
print(label_sign(0))
```

Output:

```text
positive
zero
```

By contrast, `print(...)` only shows text on the screen. If a function reaches its end without hitting a `return` with a value, Python automatically returns `None` (a special value meaning "nothing").

## Returning `True` or `False`

Booleans (`True` and `False`, capitalized and without quotes) are values of type `bool`, not text strings like `"True"`. A function can return a comparison directly:

```python
def is_positive(number):
    return number > 0


print(is_positive(4))
print(is_positive(-1))
```

Output:

```text
True
False
```
