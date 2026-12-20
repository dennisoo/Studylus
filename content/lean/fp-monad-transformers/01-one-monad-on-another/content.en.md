## Two effects at once

A box has a number of cookies in it. Taking one **changes the number**, and it **can fail**, because the box may be empty. The last chapter has a monad for each half of that sentence: `State` passes a value on, and `Except` stops at an error. Neither of them can do both.

So we need a step with the type below. It gets the state and gives either an error, or a result with the new state:

```text
σ -> Except ε (α × σ)
```

We can write a `Monad` instance for it by hand. Here the state is a `Nat` and the error a `String`:

```lean
structure BoxStep (α : Type) where
  run : Nat -> Except String (α × Nat)

instance : Monad BoxStep where
  pure x := BoxStep.mk (fun s => .ok (x, s))
  bind a f := BoxStep.mk (fun s =>
    match a.run s with
    | .error e => .error e
    | .ok (x, s2) => (f x).run s2)

def takeOne : BoxStep String :=
  BoxStep.mk (fun s => if s == 0 then .error "box is empty" else .ok ("cookie", s - 1))

def takeTwo : BoxStep (List String) := do
  let a <- takeOne
  let b <- takeOne
  pure [a, b]

#eval takeTwo.run 5
#eval takeTwo.run 1
```

Output:

```text
Except.ok (["cookie", "cookie"], 3)
Except.error "box is empty"
```

It works. But the next program needs a state and **many results**, and the one after that a state and **settings**. Must we write a new instance for every pair?

## What is really new here?

Read the `bind` above again:

- Looking for an error and stopping there is exactly what the `bind` of `Except` does. We have copied it.
- `(f x).run s2` is the part about the state: the second step gets the state that the first one left.

So the code has two jobs, and one of them is already done in another monad. Let us **use** the other `bind` instead of copying it. In `do` notation, that is a `<-` in the monad `Except String`:

```text
bind a f := BoxStep.mk (fun s => do
  let (x, s2) <- a.run s        -- the bind of Except: stops at an error
  (f x).run s2)                 -- our part: pass the new state on
```

Now look for the word `Except` in this version. It is gone. Nothing in it says which monad does the inner work. So we can leave that open and make the inner monad a **parameter**:

```lean
structure WithState (σ : Type) (m : Type -> Type) (α : Type) where
  run : σ -> m (α × σ)

instance {σ : Type} {m : Type -> Type} [Monad m] : Monad (WithState σ m) where
  pure x := WithState.mk (fun s => pure (x, s))
  bind a f := WithState.mk (fun s => do
    let (x, s2) <- a.run s
    (f x).run s2)

def takeOne : WithState Nat (Except String) String :=
  WithState.mk (fun s => if s == 0 then .error "box is empty" else .ok ("cookie", s - 1))

def takeTwo : WithState Nat (Except String) (List String) := do
  let a <- takeOne
  let b <- takeOne
  pure [a, b]

#eval takeTwo.run 5
#eval takeTwo.run 1
```

Output:

```text
Except.ok (["cookie", "cookie"], 3)
Except.error "box is empty"
```

`WithState σ m` is a monad for **every** monad `m`. The instance says so: `[Monad m] : Monad (WithState σ m)`. It is an instance with a condition, as in the chapter on modularity.

## Two do blocks, two monads

There are two kinds of `do` in this code, and it helps to keep them apart:

- The `do` in `takeTwo` is in the **outer** monad `WithState Nat (Except String)`. Its steps wait for a state. You do not see the state.
- The `do` inside the instance is in the **inner** monad `m`. There, `a.run s` is a step of `m`, and the state is part of an ordinary pair that we take apart.

```figure
{"type":"steps","alt":"Running takeTwo with the state 1, step by step. The first takeOne run with 1 gives ok cookie and 0. The inner bind passes cookie and 0 on. The second takeOne run with 0 gives the error box is empty. The inner bind of Except stops, so the whole result is the error.","steps":[{"text":"takeTwo.run 1","mark":"takeTwo.run 1","note":"the outer bind gives the state to the first step"},{"text":"takeOne.run 1 >>= fun (a, s2) => ...","mark":"takeOne.run 1","note":"this >>= belongs to the inner monad Except"},{"text":"Except.ok (\"cookie\", 0) >>= fun (a, s2) => ...","mark":"Except.ok (\"cookie\", 0)","note":"no error: go on with s2 = 0"},{"text":"takeOne.run 0 >>= fun (b, s3) => ...","mark":"takeOne.run 0","note":"the second step sees the state 0"},{"text":"Except.error \"box is empty\" >>= fun (b, s3) => ...","mark":"Except.error \"box is empty\"","note":"the inner bind stops here"},{"text":"Except.error \"box is empty\""}]}
```

The error message is there, and the state is not. The type has told us already: in `Except String (α × σ)`, the new state sits **inside** the `.ok`. After an error there is no state. We come back to this in lesson 4.

## Change the inner monad

The same `WithState` with another `m` is another machine. With `m := List`, a step can give several results, and each one has **its own** state:

```lean
structure WithState (σ : Type) (m : Type -> Type) (α : Type) where
  run : σ -> m (α × σ)

instance {σ : Type} {m : Type -> Type} [Monad m] : Monad (WithState σ m) where
  pure x := WithState.mk (fun s => pure (x, s))
  bind a f := WithState.mk (fun s => do
    let (x, s2) <- a.run s
    (f x).run s2)

instance : Monad List where
  pure x := [x]
  bind xs f := xs.flatMap f

def move : WithState Int List String :=
  WithState.mk (fun s => [("left", s - 1), ("right", s + 1)])

def twoMoves : WithState Int List String := do
  let a <- move
  let b <- move
  pure (a ++ " " ++ b)

#eval twoMoves.run 10
```

Output:

```text
[("left left", 8), ("left right", 10), ("right left", 10), ("right right", 12)]
```

Four ways, and a final position for each. With `m := Id`, the monad without any effect, nothing is added, and you have the plain `State` of the last chapter:

```text
WithState σ (Except ε) α     is     σ -> Except ε (α × σ)
WithState σ List α           is     σ -> List (α × σ)
WithState σ Id α             is     σ -> α × σ
```

## What a monad transformer is

`Except String` is a monad. `WithState Nat` alone is not: it still waits for a monad. Give it one, and you get a new monad with one effect more. Such a thing is called a **monad transformer**. Its type shows it:

```lean
structure WithState (σ : Type) (m : Type -> Type) (α : Type) where
  run : σ -> m (α × σ)

instance {σ : Type} {m : Type -> Type} [Monad m] : Monad (WithState σ m) where
  pure x := WithState.mk (fun s => pure (x, s))
  bind a f := WithState.mk (fun s => do
    let (x, s2) <- a.run s
    (f x).run s2)

#check (WithState Nat : (Type -> Type) -> (Type -> Type))
```

Output:

```text
WithState Nat : (Type → Type) → Type → Type
```

(Lean leaves out the second pair of brackets.) It takes something like `Except String`, which is a `Type -> Type`, and gives something of the same kind.

Why not simply combine two finished monads? There is no general recipe for that. For some pairs, no `bind` exists that keeps the monad laws. A transformer works because it knows **one** of the two effects exactly (here: the state) and uses the other one only through its `pure` and `bind`.

## Misconceptions

- **"A transformer is a monad."** Not alone. `WithState Nat` needs an inner monad. `WithState Nat (Except String)` is a monad.
- **"The outer `bind` has to know the inner monad."** No. It uses only `pure` and `bind` of `m`. That is why one instance is enough.
- **"After an error I can still look at the state."** Not with this type. The state is inside the `.ok`.

## What to take away

- A step with a state and an inner effect has the type `σ -> m (α × σ)`.
- The instance is written once, for every monad `m`. The outer part passes the state on, and `<-` in the inner monad does the rest.
- A **monad transformer** takes a monad and gives a monad with one effect more.
- With `m := Id` you get the plain monad back.
