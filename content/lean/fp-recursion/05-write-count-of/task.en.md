Write `countOf target xs`: how many times does the number `target` appear in the list `xs`?

```lean
#eval countOf 2 [1, 2, 2, 3]
#eval countOf 5 []
```

Output:

```text
2
0
```

Use recursion on the list and follow the design recipe: one case for `[]`, one for `x :: rest`, and trust the recursive call for `rest`. The library functions `List.count` and `List.countP` are not allowed.
