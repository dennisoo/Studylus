Write `myFilter p xs`: it keeps the elements of the list `xs` for which the predicate `p` is `true`, in their original order.

```lean
#eval myFilter (fun x => x % 2 == 0) [1, 2, 3, 4]
```

shows `[2, 4]`. The function must work for lists of any element type. Do not use `List.filter`.
