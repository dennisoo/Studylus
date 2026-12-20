## A step that does not know the state

The steps for reading and changing the state are easy to write, for every inner monad at once. They do nothing in `m`, so they end with the `pure` of `m`:

```lean
structure WithState (σ : Type) (m : Type -> Type) (α : Type) where
  run : σ -> m (α × σ)

instance {σ : Type} {m : Type -> Type} [Monad m] : Monad (WithState σ m) where
  pure x := WithState.mk (fun s => pure (x, s))
  bind a f := WithState.mk (fun s => do
    let (x, s2) <- a.run s
    (f x).run s2)

def WithState.get {σ : Type} {m : Type -> Type} [Monad m] : WithState σ m σ :=
  WithState.mk (fun s => pure (s, s))

def WithState.set {σ : Type} {m : Type -> Type} [Monad m] (s : σ) : WithState σ m Unit :=
  WithState.mk (fun _ => pure ((), s))

def countUp : WithState Nat (Except String) Nat := do
  let n <- WithState.get
  WithState.set (n + 1)
  pure n

#eval countUp.run 7
```

Output:

```text
Except.ok (7, 8)
```

Now the other case. You have a function that only knows the **inner** monad, for example a check in `Except String`:

```text
def positive (n : Int) : Except String Int :=
  if n > 0 then pure n else throw s!"not positive: {n}"
```

It knows nothing about a state, and it should not have to. How do we use it in a `do` block of `WithState Int (Except String)`? The types do not fit: the block wants a function from a state, and `positive n` is an `Except`.

## Add the missing state

We have `step : m α` and want a `WithState σ m α`, that is a function `σ -> m (α × σ)`. Follow the types:

1. We get a state `s`.
2. The only thing we can do with `step` is to run it, in the monad `m`. That gives an `x : α`.
3. We need a pair. The step did not touch the state, so the state stays `s`.

```lean
structure WithState (σ : Type) (m : Type -> Type) (α : Type) where
  run : σ -> m (α × σ)

instance {σ : Type} {m : Type -> Type} [Monad m] : Monad (WithState σ m) where
  pure x := WithState.mk (fun s => pure (x, s))
  bind a f := WithState.mk (fun s => do
    let (x, s2) <- a.run s
    (f x).run s2)

def WithState.lift {σ : Type} {m : Type -> Type} [Monad m] {α : Type} (step : m α) : WithState σ m α :=
  WithState.mk (fun s => do
    let x <- step
    pure (x, s))

def positive (n : Int) : Except String Int :=
  if n > 0 then pure n else throw s!"not positive: {n}"

def three : WithState Nat (Except String) Int := WithState.lift (positive 3)
def minus : WithState Nat (Except String) Int := WithState.lift (positive (-3))

#eval three.run 50
#eval minus.run 50
```

Output:

```text
Except.ok (3, 50)
Except.error "not positive: -3"
```

This is called **lifting**: a step is lifted from the inner monad into the bigger one. The lifted step keeps its own effect, here the error, and leaves the added effect alone, here the state `50`.

## Let Lean do it

Writing `WithState.lift` in front of every check is noise. Lean has a class for lifting, with one function. In short form:

```text
class MonadLift (m n : Type -> Type) where
  monadLift : m α -> n α
```

If there is an instance, a `do` block in the monad `n` accepts steps of the monad `m`. Lean sees that the types do not match, looks for an instance, and puts the lift in:

```lean
structure WithState (σ : Type) (m : Type -> Type) (α : Type) where
  run : σ -> m (α × σ)

instance {σ : Type} {m : Type -> Type} [Monad m] : Monad (WithState σ m) where
  pure x := WithState.mk (fun s => pure (x, s))
  bind a f := WithState.mk (fun s => do
    let (x, s2) <- a.run s
    (f x).run s2)

def WithState.get {σ : Type} {m : Type -> Type} [Monad m] : WithState σ m σ :=
  WithState.mk (fun s => pure (s, s))

def WithState.set {σ : Type} {m : Type -> Type} [Monad m] (s : σ) : WithState σ m Unit :=
  WithState.mk (fun _ => pure ((), s))

instance {σ : Type} {m : Type -> Type} [Monad m] : MonadLift m (WithState σ m) where
  monadLift step := WithState.mk (fun s => do
    let x <- step
    pure (x, s))

def positive (n : Int) : Except String Int :=
  if n > 0 then pure n else throw s!"not positive: {n}"

def atMost (limit n : Int) : Except String Unit :=
  if n > limit then throw s!"cannot pay {n} with {limit}" else pure ()

def withdraw (n : Int) : WithState Int (Except String) Unit := do
  let amount <- positive n
  let balance <- WithState.get
  atMost balance amount
  WithState.set (balance - amount)

def twice : WithState Int (Except String) Unit := do
  withdraw 80
  withdraw 30

#eval (withdraw 30).run 100
#eval (withdraw (-3)).run 100
#eval twice.run 100
```

Output:

```text
Except.ok ((), 70)
Except.error "not positive: -3"
Except.error "cannot pay 30 with 20"
```

Read `withdraw` from top to bottom. The first and the third line are steps of the inner monad, the second and the fourth are steps of the outer one, and the code looks the same. That is the goal: small functions know only the effect they need, and the big program puts them together.

## Several layers

A program can have more than two layers. Lifting also goes through several of them: if `m` can be lifted into `n`, and `n` into a bigger monad, Lean joins the two lifts. (The joined version is the class `MonadLiftT`. You never write instances of it yourself.)

```figure
{"type":"stack","alt":"Three layers of a monad. At the top WithState Int, which adds a state. In the middle WithState String, which adds another state. At the bottom Except String, which adds errors. A step of the bottom layer is lifted through both layers above it.","items":[{"text":"WithState Int (...)","note":"the whole program is written here","on":true},{"text":"WithState String (...)","note":"its steps are lifted once"},{"text":"Except String","note":"its steps are lifted twice"}],"caption":"A step of a lower layer can be used in every layer above it, not the other way round."}
```

## Why there is no lift downwards

Is there a lift from `WithState σ m α` to `m α`? No. A step of the outer monad is a function that **needs a state**. To get an `m` step out of it, you have to give it one: that is `.run s`. Lean cannot guess which state you want. So `.run` is the way down, always written by you, and lifting is the way up, done by Lean.

## Misconceptions

- **"Lifting runs the step."** No. It only changes the type of the step, so that it fits into the bigger chain. It runs when the chain runs.
- **"A lifted step may change the state."** It cannot. It does not know about it.
- **"Lean lifts everywhere."** Only where a step of one monad is used and another monad is expected, and only if there is an instance.

## What to take away

- `lift step` runs `step` in the inner monad and leaves the added effect alone. For a state: `fun s => do let x <- step; pure (x, s)`.
- With an instance of `MonadLift`, steps of the inner monad can be used directly in a `do` block of the outer monad.
- Up is automatic (lifting), down is explicit (`.run`).
