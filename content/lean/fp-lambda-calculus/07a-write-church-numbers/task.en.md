Church numbers from the lesson: the number `n` is a function that applies a step function `f` exactly `n` times to a start value `z`. The type `Church` and the two helpers `toNat` and `zero` are in the starter code. Build each new Church number by applying the given Church numbers to `α`, `f` and `z` or to functions you build from them. Use `toNat` only to check your answers. The tests can pass even if you convert to `Nat` to do the arithmetic, which defeats the purpose of this exercise.

1. `Church.succ n`: one more than `n`. Add one more `f`.
2. `Church.add m n`: the sum. First apply `f` `n` times to `z`, then `m` more times.
3. `Church.mul m n`: the product. Do "apply `f` `n` times" `m` times.
4. `Church.pow b e`: `b` to the power `e` (so `pow b zero` is the number 1, also for `b = zero`). The value type for `e` must live in `Type`, so `Church` itself, which lives in `Type 1`, cannot be that type. The number `e` can apply **any** step function `e` times, also a step function that works on functions: its value type can be `α -> α`. Which step turns a function `f` into the function that applies `f` `b` times?
5. `Church.isZero n`: `true` if `n` is the number 0, otherwise `false`. Run `n` with a step function that gives `false` and a start value `true`.

For example `(Church.add two three).toNat` is `5` if `two` and `three` are the numbers 2 and 3.

The tests build numbers with a helper `ch k` for the Church number of the normal number `k`. You do not have to define it.
