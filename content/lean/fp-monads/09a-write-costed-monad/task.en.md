Some computations should report how much work they did. A value of type `Costed α` holds two things: a `cost`, which is a number of work steps, and a `value` of type `α`. The type is given, together with the empty frame of the `Monad` instance.

**Step 1.** Fill in the two fields of the instance.

- `pure x` is a result that needed no work: its cost is `0`.
- `bind a f` runs `a`, gives its value to `f`, and runs the result. The costs of both parts are added, and the value is the one that `f` produced.

**Step 2.** Write `spend n`. It is a step that costs `n` and has no interesting value (`Unit`).

**Step 3.** Write `position target xs`. It looks for `target` in `xs`, from the front, and returns the index of the first match (counting from `0`) as `some index`, or `none` if `target` is not in the list. Each element that is compared with `target` costs `1`. The search stops at the first match, so later elements are not compared and do not cost anything. Write it as a recursive function, and use `spend 1` for the work.

For example `position 3 [1, 2, 3, 4]` has cost `3` and value `some 2`: the elements `1`, `2` and `3` were compared. `position 9 [1, 2]` has cost `2` and value `none`. An empty list costs `0`.

You can write the functions with `do`, or with `>>=`, or with plain pattern matching on `Costed.mk`. The tests only look at the results.
