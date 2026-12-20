## A Boolean is a choice

What does a program do with a Boolean? It chooses between two things: `if b then x else y`. So let the Boolean do the choosing itself. **True** is the function that takes two values and returns the first. **False** takes two and returns the second:

```text
true  = λt. λe. t
false = λt. λe. e
```

Then `if b then x else y` is simply the application `b x y`. There is no `if` in the language and none is needed:

```figure
{"type":"steps","alt":"The Boolean true applied to the values a and b: the first call puts a in for t, the second call throws b away, the result is a.","steps":[{"text":"(λt. λe. t) a b","mark":"(λt. λe. t) a","note":"true chooses its first argument"},{"text":"(λe. a) b","mark":"(λe. a) b","note":"the second argument is thrown away"},{"text":"a"}]}
```

## The same in Lean

As with numbers, Lean needs the type of the values to choose between:

```lean
def CBool : Type 1 := (α : Type) -> α -> α -> α

def CBool.tru : CBool := fun _ t _ => t
def CBool.fls : CBool := fun _ _ e => e

def CBool.toBool (b : CBool) : Bool := b Bool true false
def CBool.choose (b : CBool) (x y : Nat) : Nat := b Nat x y

#eval CBool.tru.toBool
#eval CBool.fls.toBool
#eval CBool.tru.choose 10 20
#eval CBool.fls.choose 10 20
```

Output:

```text
true
false
10
20
```

`toBool` shows a Church Boolean as a normal `Bool`: it chooses between `true` and `false`. `choose` is Lean's `if` for numbers: `b Nat x y`. The first argument of `b` is the type `Nat`.

## Operations are small choices

How do you build `not`, `and` and `or`? Always the same question: **what should the result choose, depending on the inputs?**

- `not b` chooses the other way round: when asked for `t` and `e`, it asks `b` with `e` and `t` swapped.
- `and a b`: if `a` is true, the answer is what `b` chooses. If `a` is false, the answer is `e`.
- `or a b`: if `a` is true, the answer is `t`. If `a` is false, the answer is what `b` chooses.

```lean
def CBool : Type 1 := (α : Type) -> α -> α -> α

def CBool.tru : CBool := fun _ t _ => t
def CBool.fls : CBool := fun _ _ e => e

def CBool.toBool (b : CBool) : Bool := b Bool true false

def CBool.not (b : CBool) : CBool := fun α t e => b α e t
def CBool.and (a b : CBool) : CBool := fun α t e => a α (b α t e) e
def CBool.or (a b : CBool) : CBool := fun α t e => a α t (b α t e)

def both : List CBool := [CBool.tru, CBool.fls]

#eval both.map (fun a => (CBool.not a).toBool)
#eval both.map (fun a => both.map (fun b => (CBool.and a b).toBool))
#eval both.map (fun a => both.map (fun b => (CBool.or a b).toBool))
```

Output:

```text
[false, true]
[[true, false], [false, false]]
[[true, true], [true, false]]
```

Read the second line like a table. The rows are `a = tru` and `a = fls`, the columns are `b = tru` and `b = fls`. `and` is only true when both are. In `CBool.not`, the name `not` is a new name inside `CBool`, it does not clash with Lean's own `not`.

Here is `and tru fls` as rewriting. The result is `e`, because the second argument chooses `e`:

```figure
{"type":"steps","alt":"The Boolean and applied to true and false, then given t and e: the first Boolean chooses what the second one chooses, which is e.","steps":[{"text":"(and tru fls) α t e","mark":"(and tru fls) α t e","note":"the definition of and"},{"text":"tru α (fls α t e) e","mark":"tru α (fls α t e) e","note":"tru chooses its first argument"},{"text":"fls α t e","mark":"fls α t e","note":"fls chooses its second argument"},{"text":"e"}]}
```

## Numbers and Booleans together

A test whether a Church number is zero needs both ideas. Run the number with a step function that always answers `false`, and the start `true`: if the number does not do anything, the start `true` stays; with one or more steps it becomes `false`.

```lean
def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α

def Church.zero : Church := fun _ _ z => z
def Church.succ (n : Church) : Church := fun α f z => f (n α f z)

def Church.isZero (n : Church) : Bool := n Bool (fun _ => false) true

#eval Church.zero.isZero
#eval (Church.succ Church.zero).isZero
```

Output:

```text
true
false
```

The result of `isZero` here is a Lean `Bool`. We cannot use `CBool` as the value type `α` of a number: `α` has to be an ordinary type such as `Bool` or `Nat`, and `CBool` is not one (it lives in `Type 1`). That is a rule of Lean's type levels, which we do not go into.

## Swapping two values

An ordinary Lean pair of two values of type `α` has type `Prod α α`. This type lives in `Type` when `α` does, so a Church number can work on such a pair. For a pair `p`, `p.1` is the first value and `p.2` is the second. Try swapping them twice.

```lean
def flipPair {α : Type} (p : Prod α α) : Prod α α := (p.2, p.1)

#eval flipPair ("left", "right")
#eval flipPair (flipPair ("left", "right"))
```

Output:

```text
("right", "left")
("left", "right")
```

## Church pairs

A pair holds two values. As a function: it waits for a function `k` that wants both parts, and gives it both. `fst` and `snd` hand over a function that picks one part:

```lean
def CPair (A B : Type) : Type 1 := (α : Type) -> (A -> B -> α) -> α

def CPair.mk {A B : Type} (a : A) (b : B) : CPair A B := fun _ k => k a b
def CPair.fst {A B : Type} (p : CPair A B) : A := p A (fun a _ => a)
def CPair.snd {A B : Type} (p : CPair A B) : B := p B (fun _ b => b)

#eval (CPair.mk 1 "x").fst
#eval (CPair.mk 1 "x").snd
```

Output:

```text
1
"x"
```

Look at `fst`: it passes the function `fun a _ => a`, which is the Church `true` without its type argument. A pair is a function that makes the choice for its user.

## What to take away

- A Church Boolean is a function that chooses between two values: `true` takes the first, `false` the second. `if b then x else y` is `b x y`.
- `not`, `and` and `or` decide what to choose, using the Booleans they get. They need no `if`.
- Together with numbers, you can test for zero: `isZero n` runs `n` with a step that gives `false` and the start `true`.
- A pair is a function that passes its two parts to the function it is given.
- Numbers, Booleans and pairs are all **data as functions**: a value is defined by what you can do with it.
