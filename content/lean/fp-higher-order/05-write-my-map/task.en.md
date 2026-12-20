Write `myMap f xs`: it applies the function `f` to every element of the list `xs` and returns the list of the results, in the same order.

```lean
#eval myMap (fun x => x * 2) [1, 2, 3]
```

shows `[2, 4, 6]`, and `myMap (fun x => x % 2 == 0) [1, 2, 3]` shows `[false, true, false]`. The new list may have another element type than the old one.

Do not use `List.map`. Write the recursion yourself, or use a fold.
