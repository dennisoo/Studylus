In the interpreter chapter, the environment was an argument that every call had to pass on. Here it is the settings layer of a stack. The evaluator also has a **budget**: every call of `eval` costs one step, and when the budget is used up, it stops.

```lean
abbrev Eval := ReaderT Env (StateT Nat (Except String))
```

- The **settings** are the environment, a list of names and values. The newest is in front.
- The **state** is the number of steps that are left.
- The **error** is a text.

**Step 1.** `spend` takes one step from the budget. If there are `0` left, it fails with `"out of steps"`.

**Step 2.** `eval term` starts with `spend`, for **every** term. Then:

- `num n` is `n`.
- `var x` is the value of `x` in the environment. If there is none, it fails with `"unknown variable x"` (with the name). `env.lookup x` searches a list of pairs from the front.
- `add a b` evaluates `a`, then `b`, and adds.
- `letIn x value body` evaluates `value`, and then `body` in an environment in which `x` has this value, in front of the old ones. The change holds for `body` only. Use `withReader`.

**Step 3.** `runTerm budget term` evaluates `term` in the empty environment with this budget. The result is the value and the number of steps that were **used**.

For example `runTerm 10 (.add (.num 1) (.num 2))` is `.ok (3, 3)`: three terms, three steps.
