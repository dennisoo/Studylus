This task builds a small but complete interpreter in six steps. Every step uses the ones before it. The code defines the types:

- `Expr`: numbers, truth values, names (`var`), sum (`add`), comparison (`less`), `ifElse`, `letIn`, a function `fn param body` with one parameter, and a call `call f arg`.
- `Value`: a number, a truth value, or a `closure param body env`, which is a function together with the environment of the place where it was written.
- `Outcome`: `ok v` for a result, `error msg` when the program is wrong, and `outOfFuel` when the evaluation used up its fuel.
- `Env`: a list of pairs `(name, value)`, the newest first.

**Step 1.** `lookup env x` gives `some value` for the first pair named `x`, or `none`.

**Step 2.** `eval fuel env e` for programs without functions. (`match` needs all arms, so write `| .fn _ _ => sorry` and `| .call _ _ => sorry` until step 3.) **Fuel**: `eval 0 env e` is `Outcome.outOfFuel` for every `e`. For `eval (n + 1) env e`, every evaluation of a part of `e` uses the smaller fuel `n`. Because of this, `eval 1 [] (Expr.num 1)` works, but `eval 1 [] (Expr.add (Expr.num 1) (Expr.num 2))` runs out of fuel and `eval 2` works. The other rules:
- `num` and `bool` give themselves. `var x` gives the value of `x`, or `Outcome.error ("unknown variable " ++ x)`.
- `add a b` and `less a b`: first `a`, then `b`. The first `error` or `outOfFuel` that occurs is the result. Only after both evaluations succeed, check whether both values are numbers. If they are, `add` gives the sum and `less` gives a truth value. Otherwise the result is `Outcome.error "expected a number"`.
- `ifElse c t f`: evaluate `c` (a failure of `c` is the result). If its value is not a truth value, the result is `Outcome.error "expected a boolean"`. Then evaluate only the chosen branch.
- `letIn x v b`: evaluate `v`, then `b` in the environment with `(x, value)` in front.

**Step 3.** Add the two arms for functions to `eval`:
- `fn p b` gives `ok (closure p b env)`: the closure keeps the environment of this place.
- `call f a`: evaluate `f`, then `a` (the first failure is the result). Only after both evaluations succeed, check whether the value of `f` is a closure. If it is, evaluate its body in **the environment of the closure** with the pair `(parameter, value of a)` in front. Otherwise the result is `Outcome.error "expected a function"`. All three evaluations use the fuel `n`.

**Step 4.** A function with two parameters is a function that returns a function. `fn2 p q body` is `fn p (fn q body)`, and `call2 f a b` is `call (call f a) b`.

**Step 5.** `Outcome.show` writes an outcome as text: a number as `toString` does (`"3"`, `"-3"`), a truth value as `"true"` or `"false"`, a closure as `"<function>"`, `error m` as `"error: "` followed by `m`, and `outOfFuel` as `"out of fuel"`.

**Step 6.** `runProgram e` evaluates `e` with the fuel `100` and the empty environment and gives the outcome as text.

The examples and hints use some programs that are defined in the tests. `inc` is `fn x => x + 1`, and `before` is `fn2 a b => a < b`. `staticDemo` is `let x = 1 in let f = (fn y => x + y) in let x = 10 in f 5`. `twiceDemo` is `let twice = (fn f => fn x => f (f x)) in twice inc 10`. `omega` is `(fn x => x x) (fn x => x x)`, which never stops. `sumTo n` is a program for the whole number `n`: `let sum = (fn self => fn n => if n < 1 then 0 else n + (self self) (n + -1)) in sum sum n`. It adds the numbers from 1 to `n` with a function that calls itself through its argument. You do not have to define any of them.
