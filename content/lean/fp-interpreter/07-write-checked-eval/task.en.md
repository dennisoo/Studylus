In this language a program can go wrong, and the interpreter has to say how. A program can use a name that is not defined, or it can use a number where a truth value is needed, or the other way round. The code below defines the types `Expr` and `Value` and the function `lookup`. A `Value` is a number or a truth value. Write

```lean
def eval (env : Env) (e : Expr) : Except String Value
```

The result is `Except.ok v` if the program works and `Except.error text` if it does not. These are the rules:

- `num` and `bool` give their value. `var x` gives the value of `x` (the first pair in `env` with that name). If there is none, the error is `"unknown variable "` followed by the name, for example `"unknown variable y"`.
- `add a b` and `less a b`: first evaluate `a`, then `b`. If one of them fails, that error is the result (the error of `a` if both fail). Only then look at the values: if both are numbers, `add` gives their sum and `less` gives `true` if the first is smaller, otherwise `false`. If one of them is not a number, the error is `"expected a number"`.
- `ifElse c t f`: first evaluate `c`. If that fails, its error is the result. If the value is not a truth value, the error is `"expected a boolean"`. Otherwise evaluate **only** the branch that is chosen. An error in the other branch does not matter.
- `letIn x v b`: evaluate `v`. If that fails, its error is the result. Otherwise evaluate `b` in the environment with the pair `(x, value)` in front.

```lean
#eval eval [] (Expr.add (Expr.num 1) (Expr.num 2))
#eval eval [] (Expr.add (Expr.bool true) (Expr.var "q"))
```

show `Except.ok (Value.num 3)` and `Except.error "unknown variable q"`: both sides are evaluated before the kinds are looked at.
