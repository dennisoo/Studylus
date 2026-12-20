In the last chapter, `Logged` kept a list of notes next to a value. Here you build the version that sits **on top of another monad**. The starter has the type:

```lean
structure WithLog (m : Type -> Type) (α : Type) where
  run : m (α × List String)
```

A `WithLog m α` is a step of the inner monad `m` that gives a result **and** the notes that were written.

**Step 1.** Write `instance : Monad (WithLog m)`, for every monad `m`.

- `pure x` gives `x` and no notes.
- `bind a f` runs `a`, then `f` on its result. The notes of `a` come first, then the notes of the second step. Both steps are run in `m`, so an error or a state of `m` works as usual.

**Step 2.** `note text` is a step that writes the single note `text` and has the result `()`.

**Step 3.** Write the instance of `MonadLift`. A lifted step runs in `m` and writes no notes.

**Step 4.** `halve n` first writes the note `"halve "` followed by the number, for example `"halve 12"`. Then it uses the given function `checkEven n`, which fails for odd numbers. If that is fine, the result is `n / 2`.

**Step 5.** `halveTimes k n` halves `k` times in a row, starting with `n`, and gives the last number. `halveTimes 0 n` gives `n` and writes nothing.

For example `(halveTimes 2 12).run` is `.ok (3, ["halve 12", "halve 6"])`.
