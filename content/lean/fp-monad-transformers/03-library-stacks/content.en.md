## The library names

You have built `WithState` to see how it works. From here on we use the library. Its transformers have the same shapes:

| transformer | adds | a step is | you know it from |
|---|---|---|---|
| `StateT σ m` | a state | `σ -> m (α × σ)` | `WithState σ m` |
| `ReaderT ρ m` | settings to read | `ρ -> m α` | `Reader ρ` |
| `ExceptT ε m` | an error | `m (Except ε α)` | `Except ε` |
| `OptionT m` | a failure without a text | `m (Option α)` | `Option` |

The `T` at the end stands for "transformer". The plain versions are the transformers on top of `Id`: `StateM σ` is `StateT σ Id`, and `ReaderM ρ` is `ReaderT ρ Id`.

Here is the cookie box with the library. There is no instance to write:

```lean
abbrev Box := StateT Nat (Except String)

def takeOne : Box String := do
  let n <- get
  if n == 0 then throw "box is empty"
  set (n - 1)
  return "cookie"

def takeMany : Nat -> Box (List String)
  | 0 => return []
  | k + 1 => do
    let c <- takeOne
    let rest <- takeMany k
    return c :: rest

#eval (takeMany 2).run 5
#eval (takeMany 3).run 2
```

Output:

```text
Except.ok (["cookie", "cookie"], 3)
Except.error "box is empty"
```

`abbrev Box` gives the monad a short name. Use `abbrev` and not `def` for this: Lean looks through an `abbrev` when it searches for instances, and so it finds `Monad`, `get` and `throw` for `Box`.

## Reading a stack

A monad that is built from several layers is called a **stack**. The types look hard. They are not, if you unfold them from the **outside to the inside**, one layer at a time:

```figure
{"type":"steps","alt":"The type ReaderT Nat of StateT Nat of Except String applied to alpha is unfolded layer by layer. ReaderT Nat becomes Nat arrow. StateT Nat becomes Nat arrow and a pair of alpha and Nat. The result is Nat arrow Nat arrow Except String of alpha times Nat.","steps":[{"text":"ReaderT Nat (StateT Nat (Except String)) α","mark":"ReaderT Nat","note":"the outer layer wants the settings"},{"text":"Nat -> StateT Nat (Except String) α","mark":"StateT Nat","note":"the next layer wants a state and gives a new one back"},{"text":"Nat -> Nat -> Except String (α × Nat)","note":"a plain type: settings, then state, then an error or a pair"}]}
```

The last line answers every question about the stack. What do I have to give? Settings and a start state. What do I get? An error, **or** a result with a final state.

## A stack with three effects

A shop has a spending limit (settings) and a running total (state), and an order can be refused (error):

```lean
abbrev Shop := ReaderT Nat (StateT Nat (Except String))

def add (price : Nat) : Shop Unit := do
  let limit <- read
  let total <- get
  if total + price > limit then
    throw s!"{total + price} is over the limit {limit}"
  set (total + price)

def order : Shop Nat := do
  add 12
  add 5
  return 2

#eval (order.run 20).run 0
#eval (order.run 15).run 0
```

Output:

```text
Except.ok (2, 17)
Except.error "17 is over the limit 15"
```

Each operation reaches the layer it belongs to: `read` the settings, `get` and `set` the state, `throw` the error. You do not write a lift anywhere. Lesson 5 shows how Lean finds the layer.

Running goes from the **outside to the inside**, like the types. The outer layer is `ReaderT`, so the first `.run` takes the limit. What is left is a `StateT`, so the second `.run` takes the start state. What is left then is an `Except`, a plain value. If you want the result without the final state, use `.run'` for a `StateT`.

To run one step with other settings, there is `withReader f step`. It does what `Reader.withChanged` did in the last chapter.

## ExceptT looks different inside

For `StateT` and `ReaderT`, a step is a **function**. An `ExceptT ε m α` is not. It is a step of `m` whose **result** is an `Except`. Its `.run` takes no argument. It only shows the inside:

```lean
abbrev Game := ExceptT String (StateM Nat)

def spend (n : Nat) : Game Unit := do
  let points <- get
  if points < n then throw s!"{n} is more than {points}"
  set (points - n)

#check ((spend 3).run : StateM Nat (Except String Unit))
#eval (spend 3).run.run 10
#eval (spend 30).run.run 10
```

Output:

```text
ExceptT.run (spend 3) : StateM Nat (Except String Unit)
(Except.ok (), 7)
(Except.error "30 is more than 10", 10)
```

Two layers, two `.run`: the first one opens `ExceptT`, and the second one gives the state `10` to what is inside. Look at the result after the error: there **is** a final state next to it. Compare that with the `Box` above, where only the error was left. This is the subject of the next lesson.

## OptionT: failure without a message

`OptionT m` is for steps that may have no result. `failure` fails, and `a <|> b` runs `a` and, only if it fails, `b`:

```lean
abbrev Search := OptionT (StateM (List String))

def askCache (key : String) : Search Nat := do
  modify (fun log => log ++ ["cache"])
  if key == "a" then return 1
  failure

def askDisk (key : String) : Search Nat := do
  modify (fun log => log ++ ["disk"])
  if key == "b" then return 2
  failure

def find (key : String) : Search Nat :=
  askCache key <|> askDisk key

#eval (find "a").run.run []
#eval (find "b").run.run []
#eval (find "c").run.run []
```

Output:

```text
(some 1, ["cache"])
(some 2, ["cache", "disk"])
(none, ["cache", "disk"])
```

The state is a log here. It shows what `<|>` does: the disk is asked only if the cache has failed.

## Misconceptions

- **"I run the innermost layer first."** The other way round. The layer that is written first is run first.
- **"`ExceptT String (StateM Nat)` and `StateT Nat (Except String)` are the same."** They have the same operations. Their types, and their results after an error, differ.
- **"I need a lift for `get` inside `ReaderT`."** No. The library carries `get`, `throw` and `read` through the other layers.

## What to take away

- `StateT`, `ReaderT`, `ExceptT` and `OptionT` each add one effect to a monad. A monad built from several layers is a **stack**. Name it with `abbrev`.
- To understand a stack, unfold its type from the outside to the inside until it is a plain type.
- Run it in the same direction, one `.run` per layer. `ReaderT` and `StateT` take an argument, `ExceptT` and `OptionT` take none.
