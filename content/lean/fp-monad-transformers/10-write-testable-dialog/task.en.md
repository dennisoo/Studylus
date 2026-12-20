A program talks to a person: it shows lines and asks for lines. If it is written in `IO`, a test cannot check it. So this program asks for an ability instead:

```lean
class Console (m : Type -> Type) where
  say : String -> m Unit
  ask : m (Option String)
```

`say` shows a line. `ask` waits for a line and gives `none` if the input is over. For the tests there is a pure console. Its state is a `Script`: the lines that the person will type, and the lines that the program has shown.

**Step 1.** Write `instance : Console (StateM Script)`. `say text` adds the text at the **end** of `output`. `ask` takes the **first** line out of `input` and gives it. If `input` is empty, it gives `none` and changes nothing.

**Step 2.** Write the instance that carries the console through a state layer: if `m` has a console, `StateT σ m` has one, too. Use `liftM`, and write the type of the inner step, as in `(Console.say text : m Unit)`.

**Step 3.** `askNumber tries` asks for a number, at most `tries` times. A line that is not a number is answered with, for example, `"abc is not a number"`, and the next try follows. The result is `some n` for the first number, and `none` if there are no tries left or the input is over. `line.toNat?` reads a number. With `0` tries it does not ask at all.

**Step 4.** `addRounds rounds` has a state, the total. In each round it calls `askNumber 2`. If it gets a number, it adds it to the total and says, for example, `"total 12"`. If it gets `none`, it says `"skipped"`. It does exactly `rounds` rounds.

The tests run `addRounds` with a `StateT Nat` on top of the pure console. In a real program, an instance for `IO` is enough to run the same code with a person.
