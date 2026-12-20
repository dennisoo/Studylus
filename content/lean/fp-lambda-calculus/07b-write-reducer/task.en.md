Build a small **call-by-value** reducer, as in the lesson about strategies. The starter code gives you the type `Term` and the tools of the lessons: `render`, `freeVars`, and the capture-avoiding `subst t x r`. You write five functions, each one built on the one before. Solve the steps in order.

**Step 1.** `Term.isValue t`: `true` for a function `λx. b` (whatever its body), `false` for a variable and for an application.

**Step 2.** `Term.step t : Option Term` does **one** call-by-value step, or gives `none` if there is no step. The rules, with the first one that fits:

1. A variable or a function has no step: call by value does not reduce inside a function.
2. An application `f a` where `f` is a function `λx. b`: if `a` is a value, the step is `b[x := a]` (use `subst`). If `a` is not a value, take one step in `a`: the result is `f a'`. If `a` has no step, then `f a` has none.
3. Any other application `f a` (so `f` is not a function): take one step in `f`, the result is `f' a`. If `f` has no step, then `f a` has none, even if `a` could step.

So the function part goes first, then the argument, and then the call is made. `(λx. x) z` has no step, because `z` is not a value and cannot step.

**Step 3.** `Term.run fuel t : Option Term` makes steps while there are any, but **at most `fuel` steps**. If it reaches a term without a step, the answer is `some` of that term (this can also be a term that is stuck, like a free variable). If there is still a step after `fuel` steps, the answer is `none`. So `run 0 t` is `some t` if `t` has no step and `none` if it has one.

**Step 4.** `Term.steps fuel t : Option Nat`: how many steps `run` makes, with the same rules as `run`: `none` if more than `fuel` steps are needed.

**Step 5.** `Term.trace fuel t : List String`: the terms rendered with `render`, the start term first and then the term after every step, until a term has no step or `fuel` steps are done. For a term without a step the list has one entry.

For example, with `idy = λy. y`: `Term.step (ap idy idy)` is `some idy`, and `Term.trace 5 (ap idy idy)` is `["((fun y => y) (fun y => y))", "(fun y => y)"]`.

Call by value does not reach a normal form for `(λx. z) Ω`: `run 20` gives `none`.

The tests build terms with three short helpers, `v x` for `Term.var x`, `lam x b` for `Term.lam x b` and `ap f a` for `Term.app f a`. Some terms have names in the tests: `idy` is `λy. y`, `kT` is `λx. λy. x`, `w` is `λx. x x`, `omega` is `w w`, `oneT` is the Church number 1, `succT` is the Church successor, `addT` is the Church addition. You do not have to define any of them.
