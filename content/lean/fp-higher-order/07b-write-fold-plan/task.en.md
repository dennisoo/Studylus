A plan is built from tasks. A `task` takes some hours. `seq a b` runs `a` and then `b`. `par a b` runs `a` and `b` at the same time.

Do this in two steps.

1. Write the fold `Plan.fold`. It has one parameter for each of the three constructors, in the order `task`, `seq`, `par`. The two plans inside `seq` and `par` are replaced by their results.
2. Use `Plan.fold` to define three functions. They must not call themselves or use `match`: the fold does the walking.
   - `Plan.duration p`: how many hours the whole plan takes. After each other the hours add up, side by side the longer one counts.
   - `Plan.workload p`: the sum of all hours of all tasks, whether they run in parallel or not.
   - `Plan.taskCount p`: how many tasks the plan has.

```lean
#eval (Plan.seq (.task 2) (.par (.task 4) (.task 1))).duration
```

shows `6`, because `2 + max 4 1`. A single `task 3` has the duration `3`, the workload `3` and the task count `1`.
