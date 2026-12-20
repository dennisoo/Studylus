A tiny language has whole numbers (`num`), names (`var`), sums, products and `letIn x value body`, which means "let `x` be `value` in `body`". The code defines the type `Expr`. The **environment** `Env` is a list of pairs `(name, value)`. The newest binding is at the front.

1. `lookup env x` finds the value of the name `x`. The first pair with that name counts, so a newer binding hides an older one. If there is no such pair, the result is `none`.
2. `eval env e` calculates the value of `e`, or gives `none` if a name is not in the environment. For `letIn x v b`, calculate `v` with the environment you have, then calculate `b` with the pair `(x, result)` put in front. The binding is only used for `b`: after the `letIn` the environment is as before.
3. `evalAll env es` calculates every expression in the list `es` with the same environment. It gives `some` of the list of results, in the same order, if all of them work, and `none` if one of them fails. `evalAll env []` is `some []`.

```lean
def sample : Expr := .letIn "x" (.num 5) (.mul (.var "x") (.var "x"))
#eval eval [] sample
#eval eval [] (.var "x")
```

show `some 25` and `none`.

The examples and hints use four short programs that are defined in the tests: `e1` is `2 + 3 * 4`, `e2` is `let x = 5 in x * x`, `e3` is `let x = 1 in (let x = 2 in x) + x`, and `e5` is `(let x = 1 in x) + x`. You do not have to define them.
