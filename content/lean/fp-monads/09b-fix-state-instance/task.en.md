The code below defines a small `State` type for computations that carry a state of type `σ` and produce a value of type `α`. It has a `Monad` instance, the operations `get`, `set` and `modify`, a counter step `State.fresh`, and four functions that use them. In short:

- `State.fresh` returns the current counter and adds `1` to the state.
- `labelPair a b` gives two strings consecutive numbers from the counter.
- `labelAll` does the same for a whole list.
- `total` adds every number of a list to the state.
- `bump` adds `10` to the state and returns the new state.

The code compiles, but two defects in different places lead to wrong numbers and an incorrect final state. The four functions `labelPair`, `labelAll`, `total` and `bump` are already correct.

Find the defects by running small examples, and fix them. Change as little as you can.

For example, `(labelPair "x" "y").run 0` has to be `(("x0", "y1"), 2)`: the first label gets `0`, the second gets `1`, and the final state is `2`. And `(State.modify (fun n => n * 2) >>= fun _ => State.modify (fun n => n + 1)).run 5` has to end in the state `11`.
