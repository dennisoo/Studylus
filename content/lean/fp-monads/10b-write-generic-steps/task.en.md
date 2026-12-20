In the chapter you saw the same pattern again and again: run a step, use its result, run the next step. Here you write four **generic** functions. They work for every monad `m`: the code never says which one. Each function takes steps of type `m ...` and uses only `pure` and `bind` (or `do`).

The starter has `Logged` (a value plus a list of notes) and `State` (with `State.get`, `State.set`, `State.modify`), both with their `Monad` instances. The tests also use `Option` and `Except String`.

The effects of the steps happen **in the order of the list, from the front**. If a step fails (in `Option`: `none`, in `Except`: `error`), the whole result is that failure, and the steps after it are not run.

**`mapSteps f xs`** runs `f` on every item of `xs`, from the front, and collects the results in a list. `mapSteps f []` is `pure []`.

**`foldSteps f init xs`** is a fold where each step has an effect. It starts with `init`. For each item `x` it runs `f acc x`, where `acc` is the result of the step before, and goes on with the new result. At the end the result is the last value. `foldSteps f init []` is `pure init`.

**`keepSteps check xs`** runs `check x` for **every** item, from the front, and keeps the items for which the check gave `true`. The kept items stay in their order.

**`repeatSteps n step`** runs the same step `n` times and collects the `n` results in a list, the first result first. `repeatSteps 0 step` is `pure []` and runs nothing.

Do not use the library versions `List.mapM`, `List.foldlM`, `List.filterM` and `List.forM`, which do the same. The point is to write the pattern yourself. Recursion on the list (and on `n`) is the way to go.

The tests start with small helper steps (`halve`, `small`, `say`, `next`, `stamp`, and so on) so that the effects are visible. You do not need them for your solution.

For example `mapSteps halve [2, 4, 6]` is `some [1, 2, 3]`, and `mapSteps halve [2, 3, 6]` is `none`, because `3` cannot be halved.
