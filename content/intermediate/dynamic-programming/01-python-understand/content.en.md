## A dict as memo

In Python, a `dict` fits well as a memo. The key is the question, the value is the answer:

```python
memo = {}


def ways(n):
    if n <= 1:
        return 1
    if n not in memo:
        memo[n] = ways(n - 1) + ways(n - 2)
    return memo[n]


print(ways(40))
```

Output:

```text
165580141
```

If a question consists of several numbers, use a tuple as the key, such as `memo[(row, column)]`.

Python also has a ready-made memo. `@cache` from `functools` stores the result for the arguments of each call:

```python
from functools import cache


@cache
def ways(n):
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)


print(ways(40))
```

Output:

```text
165580141
```

The arguments have to be hashable: numbers and strings work, lists do not.

A memo does not make the recursion less deep. By default, Python allows about 1000 nested calls, so a large number such as `ways(5000)` ends with a `RecursionError`. A table does not have this problem.

## A list as table

For one direction, a single list is enough. It has one cell more than the largest number, because it starts at 0:

```python
n = 6
table = [1] * (n + 1)
for step in range(2, n + 1):
    table[step] = table[step - 1] + table[step - 2]
print(table)
```

Output:

```text
[1, 1, 2, 3, 5, 8, 13]
```

## A list of lists

A table with rows and columns is a list of lists. Create a **new** list for every row:

```python
table = [[0] * 3 for _ in range(2)]
table[0][0] = 5
print(table)

shared = [[0] * 3] * 2
shared[0][0] = 5
print(shared)
```

Output:

```text
[[5, 0, 0], [0, 0, 0]]
[[5, 0, 0], [5, 0, 0]]
```

`[[0] * 3] * 2` contains the same row twice. If you change one, you change "both":

```figure
{"type":"cells","alt":"table[0] and table[1] point to two different lists. shared[0] and shared[1] point to the same one.","rows":[{"names":["table[0]"],"items":[5,0,0],"on":[0]},{"names":["table[1]"],"items":[0,0,0]},{"names":["shared[0]","shared[1]"],"items":[5,0,0],"on":[0]}]}
```

The step-by-step example after this text counts the paths of the robot from the general lesson. Watch how the table fills, row by row.
