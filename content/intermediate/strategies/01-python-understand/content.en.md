## Greedy: sort first, then one loop

Most greedy solutions sort the data and then go through it once. The important part is **what** you sort by. `key` gets a function that returns the value to compare:

```python
meetings = [[13, 15], [9, 12], [10, 11]]
by_end = sorted(meetings, key=lambda meeting: meeting[1])
print(by_end)
```

Output:

```text
[[10, 11], [9, 12], [13, 15]]
```

`sorted` returns a new list, so the original stays unchanged.

## Divide and conquer: one call per part

```python
def largest(numbers):
    if len(numbers) == 1:
        return numbers[0]
    middle = len(numbers) // 2
    left = largest(numbers[:middle])
    right = largest(numbers[middle:])
    return max(left, right)


print(largest([3, 9, 4, 7]))
```

Output:

```text
9
```

This only shows the pattern. For the largest number, a simple loop does the same work, and Python has `max(numbers)`.

## Backtracking: choose, go on, undo

With one shared list, every choice has to be undone:

- **Choose:** add the number to `picked`.
- **Go on:** call the function for the next position.
- **Undo:** remove the number again. Now `picked` is exactly as it was before the choice.

If you want to keep a selection, store a **copy**. Otherwise all results are the same list, and it changes later:

```python
picked = [1, 2]
results = [picked, picked.copy()]
picked.pop()
print(results)
```

Output:

```text
[[1], [1, 2]]
```

The step-by-step example after this text prints every selection of three numbers. Watch how `picked` grows and shrinks.
