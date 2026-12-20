## Numbers from functions only

The lambda calculus has no numbers. But it does not need any: **a number can be a function**. The idea comes from Church, the inventor of the calculus: the number `n` is a function that takes a step function `f` and a start value `z`, and applies `f` exactly `n` times to `z`.

```figure
{"type":"cells","alt":"The numbers 0, 1, 2 and 3 as rows of cells. The number 0 is only z. The number 1 is f and z, the number 2 is f, f and z, and the number 3 is f, f, f and z.","rows":[{"label":"0","items":["z"]},{"label":"1","items":["f","z"]},{"label":"2","items":["f","f","z"]},{"label":"3","items":["f","f","f","z"],"on":[0,1,2]}],"caption":"Read a row from the right: start with z, then apply f once for every f in the row. `3 f z` is `f (f (f z))`."}
```

As terms, these are:

| number | term |
|---|---|
| 0 | `λf. λz. z` |
| 1 | `λf. λz. f z` |
| 2 | `λf. λz. f (f z)` |

Nothing in this is a "number" yet, there are no digits and no counters. A term is a number because of what we can do with it: apply a step function that many times. The successor adds one more `f`: `succ = λn. λf. λz. f (n f z)`. This is the reducer of the last lessons at work on `succ 1`:

```figure
{"type":"steps","alt":"The successor applied to the number 1 is rewritten step by step until it is the term for the number 2.","steps":[{"text":"(λn. λf. λz. f (n f z)) (λf. λz. f z)","mark":"(λn. λf. λz. f (n f z)) (λf. λz. f z)","note":"put the number 1 in for n"},{"text":"λf. λz. f ((λf. λz. f z) f z)","mark":"(λf. λz. f z) f z","note":"now compute inside the body: the number 1 gets f and z"},{"text":"λf. λz. f ((λz. f z) z)","mark":"(λz. f z) z"},{"text":"λf. λz. f (f z)","note":"this is the term for 2"}]}
```

## The same in Lean, with types

Lean checks types, so we must say what `f` and `z` are. A Church number works for **any** type of values `α`, so the number takes the type as its first argument:

```lean
def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α
```

`(α : Type) -> ...` is a function type whose first argument is a type, like `Nat` or `String`. In Lean, types are values too, and you can pass them to functions. The rest, `(α -> α) -> α -> α`, is the step function and the start value. (`Type 1` only says that `Church` mentions `Type` and so lives one level higher. You do not need to know more.)

With this, the five things we need are short:

- `zero` ignores `f` and gives `z`.
- `succ n` applies `f` once more to what `n` does.
- `toNat` runs a number with the step "add one" and the start `0`, so we can see it.
- `add m n` first applies `f` `n` times, then `m` times more.
- `mul m n` applies "apply `f` `n` times" `m` times.

```lean
def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α

def Church.toNat (n : Church) : Nat := n Nat (fun k => k + 1) 0

def Church.zero : Church := fun _ _ z => z

def Church.succ (n : Church) : Church := fun α f z => f (n α f z)

def Church.add (m n : Church) : Church := fun α f z => m α f (n α f z)

def Church.mul (m n : Church) : Church := fun α f => m α (n α f)

def two : Church := Church.succ (Church.succ Church.zero)
def three : Church := Church.succ two

#eval two.toNat
#eval (Church.add two three).toNat
#eval (Church.mul two three).toNat
#eval (Church.mul (Church.add two three) Church.zero).toNat
```

Output:

```text
2
5
6
0
```

The `_` in `fun _ _ z => z` stands for a parameter that we do not use. In `succ`, the type `α` is only handed on: `n α f z` gives the same `α`, `f` and `z` to `n`.

Here is `add two one` for a type `α`, a step `f` and a start `z`, as a rewriting:

```figure
{"type":"steps","alt":"Adding the numbers two and one: the number two gets f and the result of the number one with f and z, which is f z. The result is f applied three times.","steps":[{"text":"(add two one) α f z","mark":"(add two one) α f z","note":"the definition of add"},{"text":"two α f (one α f z)","mark":"one α f z","note":"one α f z is f z"},{"text":"two α f (f z)","mark":"two α f (f z)","note":"two applies f twice to what it gets"},{"text":"f (f (f z))","note":"three times f, so the number 3"}]}
```

## The same number, other purposes

A number only says "do `f` n times". With `Nat` and `+ 1`, we see `n` itself. But `f` and `z` can be anything:

```lean
def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α
def two : Church := fun _ f z => f (f z)
def three : Church := fun _ f z => f (f (f z))

#eval three String (fun s => s ++ "ab") ""
#eval three Nat (fun k => k * 2) 1
#eval two (List Nat) (fun l => 7 :: l) []
```

Output:

```text
"ababab"
8
[7, 7]
```

`three` with doubling and start `1` gives `2 * 2 * 2 = 8`. The number is not tied to counting.

## A number is its own fold

Remember the fold lesson: the fold of a type replaces each constructor by a function. A natural number written in unary has two constructors, `zero` and `succ`. Its fold has one parameter for `zero` (a plain value `z`) and one for `succ` (a function `f`):

```lean
def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α
def Church.toNat (n : Church) : Nat := n Nat (fun k => k + 1) 0

inductive Unary where
  | zero
  | succ (n : Unary)

def Unary.fold {β : Type} (z : β) (f : β -> β) : Unary -> β
  | .zero => z
  | .succ n => f (n.fold z f)

def Unary.toChurch (n : Unary) : Church :=
  fun _ f z => n.fold z f

#eval (Unary.succ (Unary.succ (Unary.succ Unary.zero))).toChurch.toNat
```

Output:

```text
3
```

`Unary.succ (Unary.succ Unary.zero)` is the number 2. Its fold with `f` and `z` is `f (f z)`, which is exactly the Church number 2. **A Church number is a number together with its own fold.** This is the key observation: the data is the function that consumes it.

## What to take away

- A Church number `n` is a function that applies a step function `f` `n` times to a start value `z`.
- In Lean we write the type `(α : Type) -> (α -> α) -> α -> α`. The type is the first argument.
- `succ`, `add` and `mul` only rearrange `f` and `z`. `toNat` reads a number back by using `+ 1` and `0`.
- A Church number is the fold of the unary number it stands for.
