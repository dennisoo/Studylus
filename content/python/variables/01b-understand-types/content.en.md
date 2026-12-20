## Numbers (`int`) vs. text (`str`)

Python distinguishes between whole numbers (called `int`, short for *integer*, written without quotes) and text (called `str`, short for *string*, written inside quotes like `"hello"` or `'3'`).

With numbers, `+` adds. With strings, `+` glues the two pieces of text side by side:

```python
print(3 + 4)
print("3" + "4")
```

Output:

```text
7
34
```

## Converting with `int()` and `str()`

Python refuses to add a string and a number directly with `+`: writing `"Total: " + 12` raises a `TypeError` instead of guessing what you meant. When you have digits inside text, `int(...)` turns that text into a whole number. When you need a number as text, `str(...)` turns it into a string:

```python
price = int("4")
total = price * 3
print("Total: " + str(total))
```

Output:

```text
Total: 12
```

For printing or formatting text that contains variables, Python also offers two shorter ways that avoid calling `str(...)` by hand: passing comma-separated values to `print(...)` (which places a space between them), or placing `{variable}` inside an **f-string** (`f"..."`):

```python
name = "Ada"
points = 12
print("Total:", points)
print(f"Hello, {name}!")
```

Output:

```text
Total: 12
Hello, Ada!
```

## Reading user input with `input()`

To ask the user for a line of text, call `input()`. It pauses the program, waits for the user to press Enter, and returns what they typed.

Crucially, `input()` **always returns a `str`**, even when the user types digits like `25`. Whenever you want to calculate with what the user typed, wrap `input()` in `int(...)` right away, for example `age = int(input())`.

When practicing here, **Run** lets you type input yourself in the Output tab, while **Check** feeds several test inputs automatically to verify your program.

## Reading error messages

If Python cannot carry out a line (for instance when joining text and a number with `+`, or passing `"abc"` to `int(...)`), it stops and prints the error kind (like `TypeError` or `ValueError`) together with the exact line number where it happened. That message is a signpost pointing straight to the line to inspect.
