Build the transformer that adds errors to **any** monad, without the library version. The starter has the type:

```lean
structure WithError (ε : Type) (m : Type -> Type) (α : Type) where
  run : m (Except ε α)
```

A `WithError ε m α` is a step of the inner monad `m`. Its result is either `.error e` or `.ok x`. Do not use `ExceptT` in your solution.

**Step 1.** Write `instance : Monad (WithError ε m)`. `pure x` succeeds with `x` and does nothing in `m`. `bind a f` runs `a` in `m`. If the result is an error, that error is the result, and `f` is not run. Otherwise `f` is run on the value.

**Step 2.** `WithError.fail e` is a step that fails with `e`. Write the instance of `MonadLift` as well: a lifted step of `m` always succeeds.

**Step 3.** `recover step handler` runs `step`. If it fails with `e`, it runs `handler e` instead. If it succeeds, the handler is not run. What `step` has done in `m` stays.

**Step 4.** `always step cleanup` runs `step` and then `cleanup`, a step of the **inner** monad, whether `step` has failed or not. The result is the result of `step`: its value or its error.

**Step 5.** `failures check items` is a step of the **inner** monad. It runs `check` on every item, from the front, also after errors, and gives the list of all errors in the order of the items.

The tests use `StateM (List String)` as the inner monad. The state is a log, and the step `say text` adds a line to it. So the log shows which steps were run, and in which order.
