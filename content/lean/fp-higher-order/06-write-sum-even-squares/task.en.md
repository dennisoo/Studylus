Write `sumEvenSquares xs`: the sum of the squares of all even numbers in the list. Odd numbers are ignored.

```lean
#eval sumEvenSquares [1, 2, 3, 4]
```

shows `20`, because `2 * 2 + 4 * 4 = 20`. For `[]` and for a list without even numbers the result is `0`.

Build it from `filter`, `map` and a fold, one step after the other. Do not use `List.sum`.
