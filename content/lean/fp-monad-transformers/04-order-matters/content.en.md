## Same steps, two results

A state and an error can be stacked in two ways. Here is the same program in both. It adds to a number and then fails if the amount was too large:

```lean
abbrev Undo := StateT Nat (Except String)
abbrev Keep := ExceptT String (StateM Nat)

def riskyUndo (n : Nat) : Undo Unit := do
  modify (fun s => s + n)
  if n > 3 then throw "too much"

def riskyKeep (n : Nat) : Keep Unit := do
  modify (fun s => s + n)
  if n > 3 then throw "too much"

#eval (riskyUndo 2).run 10
#eval (riskyKeep 2).run.run 10
#eval (riskyUndo 5).run 10
#eval (riskyKeep 5).run.run 10
```

Output:

```text
Except.ok ((), 12)
(Except.ok (), 12)
Except.error "too much"
(Except.error "too much", 15)
```

Without an error, both give the result `()` and the state `12`. With an error they differ: the first one gives only the error, the second one the error **and** the state `15`.

You do not have to learn this by heart. Unfold the types:

```text
StateT Nat (Except String) α     is     Nat -> Except String (α × Nat)
ExceptT String (StateM Nat) α    is     Nat -> Except String α × Nat
```

In the first type, the state is inside the `Except`, and an error has no room for it. In the second type, the pair is on the outside. There is **always** a state, whatever happened.

## After a catch

The difference matters as soon as a program **handles** an error and goes on. `try ... catch` is the `do` form for that: the first block is run, and if it throws, the `catch` block runs. The name after `catch` is the error, or `_` if you do not need it.

```lean
abbrev Undo := StateT Nat (Except String)
abbrev Keep := ExceptT String (StateM Nat)

def riskyUndo (n : Nat) : Undo Unit := do
  modify (fun s => s + n)
  if n > 3 then throw "too much"

def riskyKeep (n : Nat) : Keep Unit := do
  modify (fun s => s + n)
  if n > 3 then throw "too much"

def undo : Undo Nat := do
  try
    riskyUndo 5
  catch _ =>
    modify (fun s => s + 100)
  get

def keep : Keep Nat := do
  try
    riskyKeep 5
  catch _ =>
    modify (fun s => s + 100)
  get

#eval undo.run 10
#eval keep.run.run 10
```

Output:

```text
Except.ok (110, 110)
(Except.ok 115, 115)
```

In both programs the `catch` block adds `100`. But it starts from different states:

```figure
{"type":"cells","alt":"The state at three moments in both stacks. Before the try it is 10 in both. The state that the catch block gets is 10 with StateT over Except and 15 with ExceptT over State. At the end it is 110 and 115.","rows":[{"label":"StateT over Except","items":[10,10,110],"above":["before try","in catch","at the end"],"on":[1]},{"label":"ExceptT over State","items":[10,15,115],"on":[1]}],"caption":"With StateT on the outside, the changes of the failed block are gone. With ExceptT on the outside, they stay."}
```

With `StateT` on the outside, the failed block has given back an error and nothing else. The only state that is still known is the one from before the `try`. It looks like an **undo**, but nothing is changed back: the error came without a state, and the old one is still there, because values never change.

With `ExceptT` on the outside, the new state is passed on together with the error.

## Which one do I want?

Ask one question: **what should happen to the state when a step fails?**

- A bank transfer takes money from one account and then finds that the other account does not exist. The first change must not stay. Use `StateT σ (Except ε)`.
- A login counts failed attempts. The count must grow exactly when the login fails. Use `ExceptT ε (StateM σ)`.
- A log of what happened is needed most after an error. Use `ExceptT ε (StateM σ)`.

If nothing is ever caught, and nobody looks at the state after an error, both do the job.

`OptionT` behaves like `ExceptT`: the state survives a failure if `OptionT` is on the outside. `ReaderT` is harmless. Settings do not change, so there is nothing to lose, and its place in the stack does not change the results.

## A bug that the types do not find

Both stacks accept the same operations, so a wrong order compiles. Here is the login with the wrong one:

```lean
def login (password : String) : StateT Nat (Except String) Unit := do
  modify (fun failed => failed + 1)
  if password != "tulip" then throw "wrong password"
  set 0

def threeTries : StateT Nat (Except String) Nat := do
  for guess in ["rose", "lily", "iris"] do
    try login guess catch _ => pure ()
  get

#eval threeTries.run 0
```

Output:

```text
Except.ok (0, 0)
```

Three wrong passwords, and the counter says `0` failed attempts: every `catch` goes on with the old state. Change both types to `ExceptT String (StateM Nat)` and use `#eval threeTries.run.run 0` to run both layers. Now the counter reaches `3`. A test of a login that works would never show the bug. Test what happens **after a failure**.

## Misconceptions

- **"`catch` undoes everything."** Only if the state is inside the error, as in `StateT σ (Except ε)`.
- **"`ExceptT ε (StateM σ)` is always better, because nothing is lost."** Not for a transfer. Half of a change that stays is a bug as well.
- **"Lean would warn me."** It cannot. Both orders have the right types.

## What to take away

- `StateT σ (Except ε)`: the state is lost at an error, and `catch` goes on with the state from before the `try`.
- `ExceptT ε (StateM σ)`: the state survives, and `catch` sees all changes.
- The unfolded type tells you which one it is. Decide by what should happen to the state when a step fails, and write a test for that case.
