`Term.substList t env` replaces several free variables of `t` **at once**. `env` is a list of pairs `(name, term)`: every free occurrence of `name` in `t` becomes `term`. If a name is in the list more than once, the **first** pair counts. A name that is in no pair stays. You may assume that the terms in `env` are closed, so capture is not a problem here.

The helper `lookupName env x` finds the term for `x`, or `.var x` if there is none. In `λx. b`, the function binds `x`, so no pair for `x` applies inside `b`. The other pairs still apply to free occurrences of their names in `b`.

For example, with `env = [("x", λy. y), ("y", λz. z z)]`, the term `λx. x y` becomes `λx. x (λz. z z)`: the `x` is bound by the function and stays, the free `y` is replaced.

The code below compiles, but it gives wrong results for some terms. Fix `Term.substList`.

The tests build terms with three short helpers, `v x` for `Term.var x`, `lam x b` for `Term.lam x b` and `ap f a` for `Term.app f a`. Two terms have names in the tests: `idy` is `λy. y`, and `selfApp` is `λz. z z`. You do not have to define any of them.
