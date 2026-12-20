## One loop for every effect

In the last lessons, the same shape appeared in every monad: take the first item, run a step on it, run the rest, put the results together. `showBoard` for the Reader, `issueAll` for the State, a list of checks that may fail for `Option` and `Except`. The step differs, the loop does not. Can the loop be written **once**?

The only thing the loop needs from the monad is `pure` and `bind`, and that is what the class `Monad` promises. So we write the loop with a constraint, as in lesson 2, and with the monad as a variable, like `f` in `class C (f : Type -> Type)`:

```lean
def stepAll {m : Type -> Type} [Monad m] {α β : Type} (step : α -> m β) : List α -> m (List β)
  | [] => pure []
  | x :: rest => do
    let y <- step x
    let ys <- stepAll step rest
    pure (y :: ys)

def digit? (c : Char) : Option Nat :=
  if c.isDigit then some (c.toNat - '0'.toNat) else none

def positive (n : Int) : Except String Int :=
  if n > 0 then pure n else throw s!"not positive: {n}"

def issue (name : String) : StateM Nat String := do
  let n <- get
  set (n + 1)
  pure s!"#{n} {name}"

#eval stepAll digit? ['1', '2', '3']
#eval stepAll digit? ['1', 'x', '3']
#eval stepAll positive [3, -1, 0]
#eval (stepAll issue ["Ada", "Bo"]).run 1
```

Output:

```text
some [1, 2, 3]
none
Except.error "not positive: -1"
(["#1 Ada", "#2 Bo"], 3)
```

In `digit?`, `c.isDigit` checks whether `c` is a digit from `'0'` to `'9'`. Their character codes are consecutive, so subtracting `'0'.toNat` from `c.toNat` gives the value of the digit.

One function, four meanings. With `Option` it stops at the first `none`. With `Except` it stops at the first error, and the error is `-1`, not `0`: the later step is never run. With state, the counter goes through all the steps. What `stepAll` does is decided by the `bind` of the monad it is called with, because that is the only way it joins steps. The monad `m` is found from the type of `step`, by the same instance search as before.

Our own monads work in the same way:

```lean
structure Logged (α : Type) where
  notes : List String
  value : α
  deriving Repr, BEq

instance : Monad Logged where
  pure x := Logged.mk [] x
  bind a f :=
    let b := f a.value
    Logged.mk (a.notes ++ b.notes) b.value

def stepAll {m : Type -> Type} [Monad m] {α β : Type} (step : α -> m β) : List α -> m (List β)
  | [] => pure []
  | x :: rest => do
    let y <- step x
    let ys <- stepAll step rest
    pure (y :: ys)

def noted (n : Nat) : Logged Nat := Logged.mk [s!"saw {n}"] (n * 2)

#eval stepAll noted [1, 2]
```

Output:

```text
{ notes := ["saw 1", "saw 2"], value := [2, 4] }
```

## The library names

You do not have to write `stepAll`. Lean has the loops, and they work for every monad:

- `xs.mapM f` is our `stepAll`: run `f` on each item and collect the results.
- `xs.foldlM g init` is a fold in which each step can have an effect.
- `xs.forM f` runs `f` on each item and throws the results away. Its result is `()`.

```lean
def parseAll (xs : List String) : Option (List Nat) := xs.mapM (fun s => s.toNat?)

def addUpTo (limit : Nat) (xs : List Nat) : Except String Nat :=
  xs.foldlM (fun acc x => if acc + x > limit then throw s!"over the limit at {x}" else pure (acc + x)) 0

def addAll (xs : List Nat) : StateM Nat Unit := xs.forM (fun x => modify (fun total => total + x))

#eval parseAll ["12", "7"]
#eval parseAll ["12", "seven"]
#eval addUpTo 10 [4, 5]
#eval addUpTo 10 [4, 5, 6]
#eval (addAll [1, 2, 3]).run 0
```

Output:

```text
some [12, 7]
none
Except.ok 9
Except.error "over the limit at 6"
((), 6)
```

`foldlM` is the fold you know, with the step allowed to fail or to change a state. The name ends with `M` for "monadic".

## Why there are laws

A `do` block reads like a script: first this, then that. The reading is only true if `bind` and `pure` are **well behaved**. Compare these pairs. Each pair should mean the same thing:

```text
do let x <- pure a        and    f a
   f x

do let x <- m             and    m
   pure x

do let y <- (do let x <- m; f x)       and    do let x <- m
   g y                                           let y <- f x
                                                 g y
```

These are the three **monad laws**. The first says that `pure` is only a start: a step that returns a value and nothing else can be removed. The second says that at the end `pure` adds nothing: `let x <- m; pure x` is `m`. The third says that it does not matter how the chain is bracketed, so you can cut it anywhere and move the first half to a helper function. The laws are the reason that we can **refactor** a `do` block: split it, inline a helper, delete a useless `pure`. If they are broken, such a change may change the program.

Lean does **not** check them when you write `instance : Monad ...`. Every instance of this chapter compiled without a word about the laws. Here is an instance of `Logged` that compiles and breaks the first law, because `pure` writes a note:

```lean
structure Logged (α : Type) where
  notes : List String
  value : α
  deriving Repr, BEq

instance : Monad Logged where
  pure x := Logged.mk ["pure"] x
  bind a f :=
    let b := f a.value
    Logged.mk (a.notes ++ b.notes) b.value

def step (n : Nat) : Logged Nat := Logged.mk [s!"step {n}"] (n + 1)

def direct : Logged Nat := step 1

def viaPure : Logged Nat := do
  let x <- pure 1
  step x

#eval direct
#eval viaPure
```

Output:

```text
{ notes := ["step 1"], value := 2 }
{ notes := ["pure", "step 1"], value := 2 }
```

`viaPure` should be the same as `direct`, and it is not. The visible consequence is for the person who cleans code: replace `let x <- pure 1; step x` by `step 1`, a change that should be safe, and the log changes. Nobody could trust a refactoring in this monad.

## Examples are not a proof

Checking the laws on a few examples is a good habit, and it is not enough. Here is a `bind` that **drops the notes of the first step** if there are more than three of them:

```lean
structure Logged (α : Type) where
  notes : List String
  value : α
  deriving Repr, BEq

instance : Monad Logged where
  pure x := Logged.mk [] x
  bind a f :=
    let b := f a.value
    if a.notes.length > 3 then b else Logged.mk (a.notes ++ b.notes) b.value

def step (n : Nat) : Logged Nat := Logged.mk [s!"step {n}"] (n + 1)

def many : Logged Nat := Logged.mk ["a", "b", "c", "d"] 0

#eval (pure 5 >>= step) == step 5
#eval (step 5 >>= pure) == step 5
#eval (step 1 >>= step >>= pure) == (step 1 >>= step)
#eval (many >>= pure) == many
```

Output:

```text
true
true
true
false
```

The first three checks are green. The fourth fails: `many` has four notes, they are lost, and `m >>= pure` is no longer `m`. A test finds a problem **if** you test the right case. To be sure for **all** cases, the law has to be proved.

For that, Lean has the class `LawfulMonad m`. It does not contain functions. It contains the laws as **statements** that are proved for the instance. Option and Except have such instances:

```lean
#synth LawfulMonad Option
#synth LawfulMonad (Except String)
#check @LawfulMonad.pure_bind
#check @LawfulMonad.bind_assoc
#check @bind_pure
```

Output:

```text
instLawfulMonadOption
instLawfulMonadExcept
@pure_bind : ∀ {m : Type u_1 → Type u_2} {inst : Monad m} [self : LawfulMonad m] {α β : Type u_1} (x : α) (f : α → m β),
  pure x >>= f = f x
@bind_assoc : ∀ {m : Type u_1 → Type u_2} {inst : Monad m} [self : LawfulMonad m] {α β γ : Type u_1} (x : m α)
  (f : α → m β) (g : β → m γ), x >>= f >>= g = x >>= fun x => f x >>= g
@bind_pure : ∀ {m : Type u_1 → Type u_2} {α : Type u_1} [inst : Monad m] [LawfulMonad m] (x : m α), x >>= pure = x
```

Of our three laws, `pure_bind` and `bind_assoc` are fields of `LawfulMonad`. The class also requires other proofs, for example about how `bind` works with `map`. The third law, `bind_pure`, follows from the laws in the class. Lean's library already proves it for every `LawfulMonad`.

We leave the proofs for `Logged` out of this lesson. When you write a `Monad` instance, **you** are responsible for making sure the laws hold.

## What each bind does

| monad | type of a step | what `bind` does |
|---|---|---|
| Option | `Option α` | `none` stops the chain, `some x` passes `x` on |
| Except | `Except ε α` | the first error stops the chain, `.ok` passes the value on |
| List | `List α` | runs the rest for every item and joins all answers |
| Logged | `Logged α` | runs the rest and puts the notes in order |
| Reader | `Reader ρ α` | gives the same settings to both steps |
| State | `State σ α` | gives the second step the state the first one left |

Six monads, six different binds. A function like `stepAll` has the loop once, and the `bind` decides what it means.

A real program often needs two of these at once, for example a state **and** a possible failure. None of the six rows does that. The next chapter shows how to build it from the parts.

## Misconceptions

- **"If the instance compiles, it is a monad."** No. Lean checks the types, not the laws. A wrong instance compiles, and the `do` blocks lie.
- **"`LawfulMonad` is checked automatically."** No. It is a separate class. Only if somebody proves it, the instance exists.
- **"A few passing examples show that the laws hold."** No. They show that no counterexample was found. A bug that appears only for some values slips through.
- **"`mapM` is a loop with side effects."** It is the same `bind` as always, written once. It stops, collects or passes a state because the monad does.

## What to take away

- A function with `{m : Type -> Type} [Monad m]` works for every monad. What it does is decided by the `bind` of the monad it is called with.
- Library: `xs.mapM f` collects results, `xs.foldlM g init` is a fold with steps that have an effect, `xs.forM f` throws the results away.
- Three laws: `pure x >>= f` is `f x`, `m >>= pure` is `m`, and bracketing of a chain does not matter. They make it safe to split, move and inline `do` blocks.
- Lean does not check the laws of `Monad`. `LawfulMonad` states them as separate statements, and they need a proof. Tests can only find counterexamples.
