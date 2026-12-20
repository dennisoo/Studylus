`doubleAll` should return a list with every number doubled, in the same order: `doubleAll [1, 2, 3]` is `[2, 4, 6]`.

The code in the starter does not compile. Read the error message from Lean, find the recursive call and repair it.

```lean
#eval doubleAll [1, 2, 3]
#eval doubleAll []
```

Output:

```text
[2, 4, 6]
[]
```
