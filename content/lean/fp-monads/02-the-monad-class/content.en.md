## Two functions, one shape

The last lesson ended with two versions of `andThen`. Put their types next to each other:

```text
andThen for Option : Option α        -> (α -> Option β)        -> Option β
andThen for Except : Except String α -> (α -> Except String β) -> Except String β
```

The two lines are the same except for the type that wraps the value: `Option` in one, `Except String` in the other. In the lesson on type classes you learned what to do when only a type constructor changes: a class over `f : Type -> Type`. So we write a class for the one function we found, `andThen`. We also add a second function that every such type needs, one that puts a plain value in:

```lean
class Chain (f : Type -> Type) where
  pure : {α : Type} -> α -> f α
  bind : {α β : Type} -> f α -> (α -> f β) -> f β

instance : Chain Option where
  pure x := some x
  bind step next :=
    match step with
    | none => none
    | some x => next x

instance {ε : Type} : Chain (Except ε) where
  pure x := .ok x
  bind step next :=
    match step with
    | .error m => .error m
    | .ok x => next x

def double {f : Type -> Type} [Chain f] (x : f Nat) : f Nat :=
  Chain.bind x (fun n => Chain.pure (n + n))

#eval double (some 21)
#eval double (none : Option Nat)
#eval double (Except.ok 5 : Except String Nat)
#eval double (Except.error "no value" : Except String Nat)
```

Output:

```text
some 42
none
Except.ok 10
Except.error "no value"
```

There are two functions in the class:

- `pure` puts a plain value into the type. For `Option` it is `some`, for `Except` it is `.ok`. It is the "this step worked, here is its value" that the last step of `price` wrote by hand.
- `bind` is our `andThen`: do a step, and if it worked, give the value to the function for what comes next.

The function `double` is written once and works for both types. It does not know whether a failure is `none` or a message. It only knows that it can chain.

## The real class: Monad

Lean has this class already, with these names. It is called `Monad`, and its two main functions are `pure` and `bind`. The operator `>>=` is `bind`. You do not write the class yourself; you only declare instances.

```lean
#synth Monad Option
#synth Monad (Except String)
#check @pure
#check @bind
```

Output:

```text
instMonadOption
Except.instMonad
@pure : {f : Type u_1 → Type u_2} → [self : Pure f] → {α : Type u_1} → α → f α
@bind : {m : Type u_1 → Type u_2} → [self : Bind m] → {α β : Type u_1} → m α → (α → m β) → m β
```

To be honest about what is simplified: the real `Monad` has more fields than our `Chain`. It extends other classes: `pure` belongs to a class `Pure`, `bind` to a class `Bind`. There are also functions like `map` (`<$>`) and `seq`, but they all have **default definitions** built from `pure` and `bind`. So for your own instance, giving `pure` and `bind` is enough, and you get the rest for free. (`#print Monad` shows the list.) Everything else in this chapter works with just those two.

## A monad with no failure

If the idea were only "failure is passed on", it would not need a class. To see how general it is, here is a type that has nothing to do with failure. A computation that **collects notes** while it runs: it has a value, and a list of texts that say what happened.

```lean
structure Logged (α : Type) where
  notes : List String
  value : α
  deriving Repr, BEq

def addTax (price : Nat) : Logged Nat :=
  Logged.mk [s!"tax: +{price / 5}"] (price + price / 5)

def addShipping (price : Nat) : Logged Nat :=
  Logged.mk ["shipping: +4"] (price + 4)

#eval addTax 100
#eval addShipping 100
```

Output:

```text
{ notes := ["tax: +20"], value := 120 }
{ notes := ["shipping: +4"], value := 104 }
```

`Logged Nat` is a number together with the notes about how it came to be. Two steps like these, one after the other, is the same problem as before: the second step needs the **value** of the first, but we also do not want to lose the **notes** of the first. We would write

```text
let a := addTax 100
let b := addShipping a.value
Logged.mk (a.notes ++ b.notes) b.value
```

by hand, every time. The bookkeeping is again always the same, and it is what `bind` is for. We build the instance step by step. First `pure`: a plain value has no notes.

```text
pure x := Logged.mk [] x
```

Then `bind`. It gets a computation `a : Logged α` and a function `f : α -> Logged β`. It gives the value of `a` to `f`, and then joins the notes, first those of `a`, then those of the new step:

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

def addTax (price : Nat) : Logged Nat :=
  Logged.mk [s!"tax: +{price / 5}"] (price + price / 5)

def addShipping (price : Nat) : Logged Nat :=
  Logged.mk ["shipping: +4"] (price + 4)

#eval (pure 100 : Logged Nat) >>= addTax >>= addShipping
#eval addTax 100 >>= addShipping
```

Output:

```text
{ notes := ["tax: +20", "shipping: +4"], value := 124 }
{ notes := ["tax: +20", "shipping: +4"], value := 124 }
```

`pure 100` needs the annotation `: Logged Nat`, because `pure` alone does not say which type it builds. The chain `a >>= f >>= g` is read from the left: `(a >>= f) >>= g`. Here is what one `bind` does, for the two steps of the second `#eval`:

```figure
{"type": "steps", "alt": "Evaluating addTax 100 bind addShipping. First addTax 100 gives the note tax plus 20 and the value 120. Then addShipping gets only the value 120 and gives the note shipping plus 4 and the value 124. Last the two note lists are joined, tax first.", "steps": [{"text": "addTax 100 >>= addShipping", "mark": "addTax 100", "note": "the first step runs first"}, {"text": "Logged.mk [\"tax: +20\"] 120 >>= addShipping", "mark": "120", "note": "`addShipping` gets only the value"}, {"text": "Logged.mk ([\"tax: +20\"] ++ [\"shipping: +4\"]) 124", "mark": "[\"tax: +20\"] ++ [\"shipping: +4\"]", "note": "notes joined, first step first"}, {"text": "Logged.mk [\"tax: +20\", \"shipping: +4\"] 124"}]}
```

Notice what `addShipping` does **not** have to do: it knows nothing about notes of earlier steps. It writes its own and `bind` joins them. The step functions only describe their part of the job.

## map: a step that cannot fail, and cannot write

The operator `<$>` is `map`. It applies a plain function to the value inside, and keeps everything else as it is. In the `Monad` class it has a default definition from `bind` and `pure`:

```text
map f x = x >>= fun v => pure (f v)
```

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

#eval (fun n => n + 1) <$> Logged.mk ["counted"] 6
#eval (fun n => n + 1) <$> some 6
#eval (fun n => n + 1) <$> (none : Option Nat)
```

Output:

```text
{ notes := ["counted"], value := 7 }
some 7
none
```

The function for `map` has the type `α -> β`: no wrapper in its result. So it cannot fail and it cannot write a note. The same rule as in the last lesson, now for every monad.

## What "monad" means

Now we can say what the word means, without a picture.

A **monad** is a type constructor `m` (something like `Option`, `Except String`, `Logged`) with two things:

1. a way to put a plain value in: `pure : α -> m α`,
2. a way to chain steps: `bind : m α -> (α -> m β) -> m β`, where the chaining does the **bookkeeping** of the type. For `Option` the bookkeeping is "stop at the first `none`", for `Except` "stop and keep the message", for `Logged` "join the notes".

(The word comes from mathematics. There are also rules that `pure` and `bind` must follow, so that chaining behaves sensibly. They are in the last lesson of this chapter.)

How to read the type `m α`: "a computation that gives an `α`, with something extra on the side", where the extra depends on `m`. For `Option Nat` it is "a number, or no result". For `Logged Nat` it is "a number, and notes". A value of `m α` may hold no `α` at all, such as `none`.

That is why there is no function of the type `m α -> α` for every monad. The class gives you `pure` to get **into** `m`, and `bind` to continue **inside** it. For `Logged` you can read `.value`, because you know the structure. For `Option`, there is no value in `none`. So a program written with `bind` stays in `m` until the very end, and only the caller, who knows which `m` it is, takes it apart, for example with `match`.

## Misconceptions

- **"A monad is about failure."** No. `Option` and `Except` are two examples. `Logged` has no failure, and the next lessons show lists, state and more. What they share is chaining with bookkeeping.
- **"`pure` is like `return` in other languages."** It only puts a value into the type. It does not stop anything. In a chain, `pure x` at the end gives the final value, and it is not "leaving early".
- **"I must write the `Monad` class myself."** No. You write an instance for your type, and `pure` and `bind` are enough.
- **"With `bind` I can always get the value out of a computation."** No. `bind` gives the value to a **function** that again returns something in `m`. The result is in `m` again.

## What to take away

- When two functions differ only in the type constructor, a class over `f : Type -> Type` holds the shared idea. For chaining, that class is `Monad`, with `pure` and `bind` (`>>=`).
- The real `Monad` has more fields, but they have default definitions, so `pure` and `bind` are enough for an instance.
- `Logged` is a monad with no failure: `bind` joins the notes of the steps in order, and each step only writes its own.
- `<$>` (`map`) applies a plain function to the value inside. Use `bind` when the step returns a `Logged`, an `Option` and so on.
- A monad is a type constructor with `pure` and `bind`, where `bind` does the bookkeeping. `m α` is a computation that gives an `α` with something extra, and there is no general way to take the `α` out.
