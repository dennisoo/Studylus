A program is **closed** if it does not need anything from outside: every name it uses is bound by a `letIn` around it. The code below defines the type `Expr` from the last tasks and two finished functions `lookup` and `eval`. A name is *used* where `var` appears. A `letIn x v b` *binds* `x`, but only inside its body `b`, not inside the value `v`.

1. `usedNames e` is the list of names that `e` uses but does not bind itself. These are the names that must come from outside. Every name is listed once, in the order in which its first use appears when you read the expression from left to right (for `letIn x v b` first `v`, then `b`). For `Expr.add (Expr.var "b") (Expr.var "a")` the result is `["b", "a"]`.
2. `isClosed e` is `true` if `e` needs no name from outside.
3. `missing env e` lists the names from `usedNames e` that have **no** pair in the environment `env`, in the same order.

Example: in `let x = 1 in x + z` the name `x` is bound and `z` is not, so `usedNames` gives `["z"]`. In `let x = x in x`, the `x` in the value comes from outside, so the result is `["x"]`.

The last tests check a law that connects the three parts with `eval`: it finds a value exactly when nothing is missing.

The examples and hints use four programs that are defined in the tests: `p1` is `x + y * x`, `p2` is `let x = 1 in x + z`, `p3` is `let x = x in x`, and `p6` is `let x = 1 in let y = x in y * x`. You do not have to define them.
