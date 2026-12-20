## One function, many stacks

In the last lesson we wrote `riskyUndo` and `riskyKeep`: two functions with the same body, only because the stack is part of the type. The body uses two things: **a state that is a `Nat`**, and **errors that are a `String`**.

You know how to say "I do not care which type it is, as long as it can do this": with type classes. The library has a class for each ability:

| class | the monad can | operations |
|---|---|---|
| `MonadStateOf σ m` | keep a state of type `σ` | `get`, `set`, `modify` |
| `MonadExceptOf ε m` | fail with an `ε` | `throw`, `try ... catch` |
| `MonadReaderOf ρ m` | read settings of type `ρ` | `read` |

So we leave the monad open and write down what we need:

```lean
def pay {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [MonadExceptOf String m]
    (price : Nat) : m Unit := do
  let purse <- get
  if purse < price then throw s!"{purse} is not enough"
  set (purse - price)

#eval (pay 4 : StateT Nat (Except String) Unit).run 10
#eval (pay 4 : ExceptT String (StateM Nat) Unit).run.run 10
#eval (pay 40 : StateT Nat (Except String) Unit).run 10
#eval (pay 40 : ExceptT String (StateM Nat) Unit).run.run 10
```

Output:

```text
Except.ok ((), 6)
(Except.ok (), 6)
Except.error "10 is not enough"
(Except.error "10 is not enough", 10)
```

One definition, both orders. The caller chooses the stack, and with it what happens to the state at an error. (`[Monad m]` is still needed: it makes the `do` block possible.)

## How Lean finds the layer

In `ReaderT Nat (StateT Nat (Except String))`, how does `throw` get to the `Except` at the bottom? By instance search, the same one as always. The library has instances that say:

```text
Except ε can throw an ε.
If m can throw an ε, then StateT σ m can, too.
If m can throw an ε, then ReaderT ρ m can, too.
```

Here Lean starts at the outermost layer and works inward until it finds a layer that handles errors of type `String` itself:

```figure
{"type":"flow","alt":"How Lean finds the instance for throw in the stack ReaderT, StateT, Except. Does ReaderT handle String errors itself? No, go one layer in. Does StateT handle String errors itself? No, go one layer in. Does Except handle String errors itself? Yes, this layer is used.","yes":"yes","no":"no, go one layer in","steps":[{"ask":"Does ReaderT Nat handle String errors itself?","then":"use it"},{"ask":"Does StateT Nat handle String errors itself?","then":"use it"},{"ask":"Does Except String handle String errors itself?","then":"use it","on":true}],"otherwise":"failed to synthesize instance","caption":"The search for `throw` in `ReaderT Nat (StateT Nat (Except String))`."}
```

If no layer can do it, you get the error while Lean checks the code, not when the program runs:

```text
#eval (pay 4 : StateM Nat Unit).run 10

error: failed to synthesize instance of type class
  MonadExceptOf String (StateM Nat)
```

Read such a message as: "this function may throw a `String`, and your stack has no place for that".

## The signature tells the effects

These constraints also help the **reader**. Compare:

```text
def label {m : Type -> Type} [Monad m] [MonadReaderOf Config m] (x : Nat) : m String
def pay   {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [MonadExceptOf String m] (price : Nat) : m Unit
```

`label` may look at the settings, and that is **all**. It cannot change a state and it cannot throw, because nothing in its type gives it the operations for that. You know this without reading the body. So ask for as little as you need.

## Two states in one stack

A stack may have two `StateT` layers. Which one does `get` mean?

```lean
def step : StateT Nat (StateM String) Unit := do
  let n <- get
  let name <- getThe String
  set (n + 1)
  set (name ++ "!")

#eval (step.run 1).run "Ada"
```

Output:

```text
(((), 2), "Ada!")
```

A plain `get` gives the state of the **outermost** state layer. `getThe String` names the type it wants. For `set`, the type of the new value says which state is meant. (`modifyThe` is the same for `modify`.) Two states of the **same** type hide each other: you always reach the outer one. Then it is better to have one state, a `structure` with two named fields.

## Misconceptions

- **"`m` is decided inside the function."** No. The caller decides, by the type it asks for.
- **"I should write many constraints, to be safe."** No. Each one is a demand on the caller, and the type says less about what the function does.
- **"With constraints the order of the layers does not matter any more."** It still decides what happens after an error. The function is written once, and the stack of the caller decides.

## What to take away

- `[MonadStateOf σ m]`, `[MonadExceptOf ε m]` and `[MonadReaderOf ρ m]` ask for an ability, not for a stack.
- Lean finds the right layer by instance search, from the outside to the inside.
- The signature lists the effects a function can have. Ask for few.
- With several states, `get` means the outermost one, and `getThe σ` picks by type.
