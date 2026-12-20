A **Church Boolean** is a function that chooses between two values of any type `α`: `CBool.tru` returns the first, `CBool.fls` returns the second. The types `Church` (Church numbers) and `CBool`, and the two values `tru` and `fls` are in the starter code. The starter also provides `CBool.toBool b`, which reads `b` as a Lean `Bool`, and `CBool.choose b x y`, which returns `x` when `b` is true and `y` otherwise. Write the six remaining functions. Every result of type `CBool` must work for **every** value type `α`, so build the results as functions of `α`, `t` and `e` and do not look at `α`.

1. `CBool.not b`: true when `b` is false and the other way round.
2. `CBool.and a b`, `CBool.or a b`: the usual "and" and "or".
3. `CBool.xor a b`: true when exactly one of `a` and `b` is true.
4. `Church.isZero n`: a Church Boolean that is true exactly when the Church number `n` is zero.
5. `Church.isEven n`: a Church Boolean that is true exactly when the Church number `n` is even (`0` is even).

For `isEven`, remember that `n` needs a type in `Type`, and `CBool` lives in `Type 1`. Think about swapping the two values of a pair of type `Prod α α` once per step. You can read its parts with `p.1` and `p.2`.

Work directly with the Church encodings. Only `CBool.toBool` converts to `Bool`. Do not convert Church numbers to `Nat` to compute with them.

Do not use pattern matching, `if`, `match`, `bif`, `cond` or the Boolean operators `&&`, `||` and `!`. The tests cannot detect every shortcut, so check that the Church Booleans themselves make each choice.

The tests read a Church Boolean with their own helper `obs`, and build Church numbers with `ch k`. You do not have to define them.
