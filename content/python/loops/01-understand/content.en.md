## Repeating with `for` and `range()`

Instead of writing the same step many times, a `for` loop repeats its indented block. You choose any variable name after `for` (such as `n`, `number`, or `step`), and Python assigns each next item to that name automatically.

Often you pair `for` with `range(...)`:

- `range(3)` produces `0, 1, 2` (starts at `0`, stops **before** `3`). When you only want to repeat `n` times and do not need the number itself, Python programmers often write `for _ in range(n):`.
- `range(1, 4)` produces `1, 2, 3` (starts at `1`, stops **before** `4`).
- `range(start, stop, step)` changes by `step` each round — for example `range(2, 7, 2)` gives `2, 4, 6`, and `range(3, 0, -1)` counts down `3, 2, 1`.

```figure
{"type":"cells","alt":"range(3) gives 0, 1, 2 and stops before 3. range(1, 4) gives 1, 2, 3 and stops before 4. range(2, 7, 2) gives 2, 4, 6.","rows":[{"label":"`range(3)`","items":[0,1,2,3],"dim":[3],"note":"stops before 3"},{"label":"`range(1, 4)`","items":[1,2,3,4],"dim":[3],"note":"stops before 4"},{"label":"`range(2, 7, 2)`","items":[2,4,6],"note":"two further each time"}]}
```

Every line indented inside the `for` block repeats on each round. A line back at the left edge runs once **after** the entire loop finishes:

```python
for n in range(1, 4):
    print(n)
print("done")
```

Output:

```text
1
2
3
done
```

## Updating variables with `+=` and `-=`

`total += number` is short for `total = total + number`, and `n -= 1` is short for `n = n - 1`. A running total like `total = 0` must be set **before** the loop begins — setting it inside the loop wipes out earlier rounds every time.

## Repeating with `while`

A `while` loop checks a condition before every round and keeps repeating as long as that condition is true. Make sure each round updates the checked variable so the loop reaches its end — otherwise it becomes an **infinite loop** (if that ever happens here, click **Stop**):

```python
n = 3
while n > 0:
    print(n)
    n -= 1
print("Go!")
```

Output:

```text
3
2
1
Go!
```

## Checking even numbers with `%`

The remainder operator `%` gives what is left over after whole-number division (`6 % 2` is `0`, while `7 % 2` is `1`). You can put an `if` inside a `for` loop (indented 4 spaces for `for`, and 8 spaces inside `if`) to filter numbers:

```python
for number in range(1, 7):
    if number % 2 == 0:
        print(number)
```

Output:

```text
2
4
6
```
