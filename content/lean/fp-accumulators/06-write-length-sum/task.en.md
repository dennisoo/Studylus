Two small functions on a list of numbers. Both must also work for a list with a **million** items.

1. `myLength xs`: the number of items of `xs`.
2. `mySum xs`: the sum of the items of `xs`.

Write each one with a helper that has an accumulator (an extra argument that carries the result so far), so that the recursive call is the **last thing** the function does. The helper can be a second `def` or a local one after `where`. A version that still has to do something after the recursive call, such as `1 + myLength rest`, stops with "deep recursion" on the big lists. Then all the results of the run are lost, you see no test result at all. So if every test fails with that message, look at the calls that wait.

```lean
#eval myLength [4, 4, 4]
#eval mySum [4, 5, 6]
```

show `3` and `15`. The empty list has length `0` and sum `0`.
