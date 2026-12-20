`isOverdue deadline today` should be `true` when `today` is *after* `deadline`, and `false` on the deadline day or before it. Both are day numbers.

```lean
#eval isOverdue 10 15
#eval isOverdue 10 10
```

These should show `true` and `false`.

The code compiles, but it gives the wrong answer. Find out why and fix it.
