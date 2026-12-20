Two terms of the lambda calculus are **alpha-equivalent** if one becomes the other by renaming bound variables: a binder `λx` and all the occurrences it binds may be renamed together, as long as it is done consistently. Free variables may **not** be renamed: they have to have the same name in both terms. Names do not matter for what a bound variable refers to, only the binder it belongs to: the nearest binder with that name around it.

Write `Term.alphaEq a b : Bool`, which is `true` exactly when `a` and `b` are alpha-equivalent. The type `Term` is in the starter code. You may define helper functions.

Some examples, written with `λ`:

| `a` | `b` | result |
|---|---|---|
| `λx. x` | `λy. y` | `true` |
| `λx. λy. x` | `λy. λx. y` | `true` |
| `λx. λy. x` | `λx. λy. y` | `false` |
| `λx. y` | `λy. y` | `false` (the free `y` is not the same as the bound one) |
| `x` | `y` | `false` |

The tests build terms with three short helpers, `v x` for `Term.var x`, `lam x b` for `Term.lam x b` and `ap f a` for `Term.app f a`. You do not have to define them.
