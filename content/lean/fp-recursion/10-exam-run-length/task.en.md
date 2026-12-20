A **run-length code** stores a list in which equal numbers sit next to each other in a short form: instead of every number, it stores a *run*: how often a number is repeated, and the number. The list `[1, 1, 2, 2, 2, 1]` has three runs: two 1s, then three 2s, then one 1.

```figure
{"type":"cells","alt":"The list 1, 1, 2, 2, 2, 1 split into three runs: two times 1, three times 2, one time 1.","rows":[{"label":"list","items":[1,1,2,2,2,1],"above":["run 1","","run 2","","","run 3"]},{"label":"runs","items":["2 x 1","3 x 2","1 x 1"],"on":[1]}],"caption":"Only numbers that are next to each other form a run. The two 1s at the front and the 1 at the end are two different runs."}
```

A run is a structure, defined in the starter:

```lean
structure Run where
  count : Nat
  value : Nat
  deriving Repr, BEq
```

Write these four functions. They build on each other, so go in order. The library functions `List.replicate`, `List.map`, `List.flatMap`, `List.foldr`, `List.foldl` and `List.max?` are not allowed.

**1. `repeatItem n x`** gives a list with `n` copies of `x`: `repeatItem 3 7` is `[7, 7, 7]`, and `repeatItem 0 7` is `[]`. Recursion on the number.

**2. `decode runs`** turns the runs back into the list. Each run gives `count` copies of `value`, one run after the other. `decode []` is `[]`.

**3. `encode xs`** turns a list into its runs. Numbers that are next to each other and equal belong to the same run. A good way to think: pretend that `encode xs` already works for the rest of the list. The new first number `x` either joins the first run of that answer (if the run has the value `x`), or starts a new run of its own. Do not forget that the rest may be empty.

```lean
#eval encode [1, 1, 2, 2, 2, 1]
#eval decode (encode [1, 1, 2, 2, 2, 1])
```

Output:

```text
[{ count := 2, value := 1 }, { count := 3, value := 2 }, { count := 1, value := 1 }]
[1, 1, 2, 2, 2, 1]
```

**4. `longestRun xs`** is the length of the longest run in `xs`: for `[1, 1, 2, 2, 2, 1]` it is `3`, and for `[]` it is `0`. Use `encode` and write a helper function that finds the biggest `count` in a list of runs.

You may add helper functions. The tests check each function on its own, and also that `decode` undoes `encode`.
