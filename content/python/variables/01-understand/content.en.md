## How a Python program runs

Python reads your code from top to bottom, one line at a time. To show text or results on the screen, call `print(...)` with parentheses around what you want to display.

Lines that start with `#` are **comments**: short notes for human readers that Python completely skips when running the program.

```python
# Print a greeting and a quick calculation.
print("Starting")
print(2 + 3)
```

Output:

```text
Starting
5
```

## Storing values under names

With `=`, you give a value a name (a **variable**) so later lines can reuse it. In Python, `=` means *assign* ("store this value under this name"), not a math equation.

Variable names can use letters, digits, and underscores (`_`), cannot contain spaces, and cannot start with a digit. Uppercase and lowercase matter (`score` and `Score` are two different names).

```python
score = 10
bonus = 5
total = score + bonus
print(total)
```

Output:

```text
15
```

```figure
{"type":"cells","alt":"The name score refers to 10, bonus to 5 and total to 15.","rows":[{"names":["score"],"items":[10]},{"names":["bonus"],"items":[5]},{"names":["total"],"items":[15],"on":[0],"note":"10 + 5"}]}
```

When a line calculates with names, Python looks up their current values at that exact moment and stores the result. Changing a variable later with another `=` does **not** rewrite results that were already calculated earlier.

## Math and order of operations

In math expressions, `+` adds, `-` subtracts, and `*` multiplies. Just like in school math, Python multiplies before adding unless you group parts with parentheses `(...)`. Whole numbers (without a decimal point) are called `int`; numbers with a decimal point like `3.5` are called `float`.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
```

Output:

```text
14
20
```
