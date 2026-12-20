Write `Term.freeVars`, which lists the **free variables** of a term. The type `Term` is in the starter code.

A variable is free if no function around it has the parameter of the same name, as you learned in the lesson about bound and free variables. The result list has to follow two rules, so that there is only one right answer:

- **each name appears once**, even if it is free in several places;
- the names are in the **order of their first free occurrence**, reading the term from left to right as it is written. In an application `f a`, the function part `f` comes first, then the argument `a`.

Some examples, written with `λ`:

| term | result |
|---|---|
| `λx. x y` | `["y"]` |
| `(λx. x) x` | `["x"]` (the last `x` is outside the function) |
| `b (a b)` | `["b", "a"]` |
| `λx. (λx. x) x` | `[]` |

The tests build terms with three short helpers, `v x` for `Term.var x`, `lam x b` for `Term.lam x b` and `ap f a` for `Term.app f a`. You do not have to define them.
