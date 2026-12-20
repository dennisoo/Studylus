## Comparisons and `True` / `False`

Programs make decisions by comparing two values. A comparison always produces either `True` or `False`:

- `==` checks equality (`a == 10` asks whether `a` equals `10`; remember that a single `=` assigns a value instead).
- `!=` checks inequality (not equal).
- `<`, `<=`, `>`, `>=` compare order. Watch boundary values closely: `>=` includes the boundary, while `>` leaves it out.

```python
points = 50
print(points >= 50)
print(points > 50)
```

Output:

```text
True
False
```

## Colons and indentation

A colon `:` starts a conditional block. Every line indented by 4 spaces beneath it belongs to that branch and runs only when the condition is true. As soon as a line returns to the left edge (no indentation), the conditional block is over and that line runs regardless of which branch was chosen.

## `if`, `elif`, and `else`

With `if`, `elif` (*else if*), and `else`, Python checks conditions from top to bottom and runs **at most one** branch — the first one that is true:

```python
age = 20
if age >= 18:
    print("adult")
elif age >= 12:
    print("teen")
else:
    print("child")
print("checked")
```

Output:

```text
adult
checked
```

```figure
{"type":"flow","alt":"Is age at least 18? If True, print adult. If False, is age at least 12? If True, print teen. If False, print child.","caption":"For `age = 20`, the first check is already `True`. The others are skipped.","yes":"True","no":"False","steps":[{"ask":"age >= 18","then":"print(\"adult\")","on":true},{"ask":"age >= 12","then":"print(\"teen\")"}],"otherwise":"print(\"child\")"}
```

Because `elif` only runs when earlier checks were false, two separate `if` statements behave differently from `if ... elif` — each `if` is tested independently:

```python
number = 12
if number >= 10:
    print("big")
if number >= 12:
    print("very big")
```

Output:

```text
big
very big
```

## Combining conditions with `and`, `or`, and `not`

You can combine checks with `and` (both sides must be true), `or` (at least one side must be true), and `not` (flips `True` and `False`):

```python
temp = 20
print(temp > 0 and temp < 100)
print(temp <= 0 or temp >= 100)
print(not (temp == 0))
```

Output:

```text
True
False
True
```
