The interpreter below runs a small language with functions: `fn p b` is a function with parameter `p` and body `b`, and `call f a` calls the function `f` with the argument `a`. A function value is a `closure`: it keeps its parameter, its body, and an environment.

The code compiles and runs, but it gives wrong answers for some programs. The rule is: **a function sees the names that were visible where it was written, not the names that happen to be visible where it is called.** For example, this program must give `6`, because the function `f` was written when `x` was `1`:

```text
let x = 1 in
let f = (fn y => x + y) in
let x = 10 in
f 5
```

Fix the interpreter so that the rule holds. Nothing else changes: errors, fuel and all other cases stay as they are.

The examples use three programs that are defined in the tests: `scopeDemo` is the program above, `curried` is `let add = (fn a => fn b => a + b) in (add 1) 2`, and `omega` is `(fn x => x x) (fn x => x x)`, which never stops. You do not have to define them.
