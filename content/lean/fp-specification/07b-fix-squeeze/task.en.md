`squeeze` collapses every run of equal neighbours into a single value: `squeeze [2, 1, 1, 2, 2, 2]` should be `[2, 1, 2]`. Two equal values that are **not** neighbours both stay: `squeeze [1, 2, 1]` is `[1, 2, 1]`.

The starter has a version of `squeeze`, and a property check below it: *every value of the input is still in the result*. Run the code. Lean prints a counterexample:

```text
===================
Found a counter-example!
xs := [6, 6, 6, 6]
issue: false does not hold
(1 shrinks)
-------------------
```

(The `randomSeed` in the check makes the run repeatable, so you see the same list.) The function drops values it should keep. Find the mistake and fix `squeeze`. When it is right, the check prints `Unable to find a counter-example`, and the tests pass. Keep the type `List Nat -> List Nat`.
