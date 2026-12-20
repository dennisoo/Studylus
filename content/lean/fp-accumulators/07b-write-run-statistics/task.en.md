A sensor delivers whole-number measurements (`Int`, so they can be negative) in a list that can be very long (the tests use 300000 entries). You want to know in **one pass** over the list: how many values there are, their sum, how far apart the smallest and the largest are, and the longest stretch in which every value is bigger than the one before. You carry all of this along as one value, the accumulator, and turn it into a report at the end.

A **rising run** is a stretch of values next to each other in which every value is **strictly** bigger than the one before it. A single value is a run of length 1. In `3, 1, 4, 1, 5, 9, 2, 6` the longest run is `1, 5, 9`, of length 3. Equal neighbours do not continue a run: `4, 4` is two runs of length 1.

The starter defines two structures. `Stats` is the state of the walk after some values were seen:

- `count`: how many values were seen.
- `total`: their sum.
- `smallest` and `largest`: the smallest and the largest value seen, or `none` while no value was seen.
- `last`: the value seen most recently, or `none` while there is none.
- `run`: the length of the rising run that ends at the most recent value, `0` while no value was seen.
- `longest`: the longest run so far, `0` while no value was seen.

`Report` is the answer at the end: `count`, `total`, `spread` (the largest value minus the smallest, `0` if there is none) and `longestRise`.

**Step 1.** `Stats.empty` is the state before any value was seen.

**Step 2.** `Stats.add s x` is the state after the value `x` was seen next, in the state `s`. The new `run` is `s.run + 1` if there was a most recent value that is smaller than `x`, and `1` otherwise. For example, adding `7` to the state after `5` gives `count := 2`, `total := 12`, `smallest := some 5`, `largest := some 7`, `last := some 7`, `run := 2`, `longest := 2`.

**Step 3.** `Stats.addAll s xs` is the state after all values of `xs` were seen, one after the other, starting in the state `s`. This is the walk. It has to work for a list with 300000 entries, so the recursive call must be the last thing it does.

**Step 4.** `Stats.report s` makes the `Report` out of a state. For the spread: `Int.toNat` turns an `Int` that is not negative into a `Nat`, for example `(5 : Int).toNat` is `5`. If `smallest` or `largest` is `none`, the spread is `0`.

**Step 5.** `analyse xs` is the report for the values of `xs`: walk from the empty state and then make the report.

**Step 6.** `Report.render r` is the report as text, in exactly this form: `3 values, total 15, spread 4, longest rise 2`. The word is always `values`, also for 1. `toString` turns a number into text (`toString (-3)` is `"-3"`), and `++` joins texts.

```lean
#eval analyse [3, 1, 4, 1, 5, 9, 2, 6]
#eval (analyse [2, 7]).render
```

show `{ count := 8, total := 31, spread := 8, longestRise := 3 }` and `"2 values, total 9, spread 5, longest rise 2"`.
