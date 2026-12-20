## Numbering by hand

A counter hands out numbered tickets. Each ticket needs the next number, and after it the counter is one higher. A function that gives out one ticket has to return **two** things: the ticket and the new counter.

```lean
def issue (next : Nat) (name : String) : String × Nat :=
  (s!"#{next} {name}", next + 1)

def issueAll (next : Nat) : List String -> List String × Nat
  | [] => ([], next)
  | name :: rest =>
    let (ticket, next2) := issue next name
    let (tickets, next3) := issueAll next2 rest
    (ticket :: tickets, next3)

#eval issueAll 1 ["Ada", "Bo", "Cy"]
```

Output:

```text
(["#1 Ada", "#2 Bo", "#3 Cy"], 4)
```

This is the **state passed by hand** from the earlier lessons. Every step takes the result and the new counter apart and gives the counter to the next step. That has a typical bug. The names `next`, `next2` and `next3` are easy to mix up. Suppose the new counter of `issue` is dropped, and the recursive call gets the **old** `next`. Lean does not complain, because the types are the same:

```text
    let (ticket, _) := issue next name
    let (tickets, next3) := issueAll next rest
```

Then `issueAll 1 ["Ada", "Bo", "Cy"]` gives:

```text
(["#1 Ada", "#1 Bo", "#1 Cy"], 1)
```

Everybody gets number 1, and the final counter says that nothing was issued. We want a way in which a caller like `issueAll` **never touches the counter**, so there is no old one to mix up.

## A computation that changes a value

A step in the code above has the type `σ -> α × σ`: it takes the counter and returns a result and the new counter. Let us name that:

```text
structure State (σ α : Type) where
  run : σ -> α × σ
```

`State σ α` is a step with a result `α` that works on a state `σ`. Run with a start state, it gives the result and the final state. Again we ask what the types allow.

**`pure`.** A step with the result `x` that does nothing to the state: `pure x := State.mk (fun s => (x, s))`.

**`bind`.** We have `m : State σ α` and `f : α -> State σ β`. We get a state `s`. The only thing we can do with it is run `m`: `m.run s` gives `(x, s2)`. Now `f x` is a step, and the state it should get is the one that `m` **left behind**, `s2`:

```text
bind m f := State.mk (fun s =>
  let (x, s2) := m.run s
  (f x).run s2)
```

Unlike in `Reader`, we have two values of the right type here, `s` and `s2`. Passing the old state `s` to `f x` would lose any change made by `m`. Even `m >>= pure` would undo that change, breaking a law we will meet in the next lesson. Running `m >>= pure` should have exactly the same effect as running `m` alone.

```figure
{"type": "cells", "alt": "Three ticket steps in three columns. The row state in shows 1, 2, 3. The row step shows issue Ada, issue Bo, issue Cy. The row state out shows 2, 3, 4. The state out of each column is the state in of the next column. The row result shows hash 1 Ada, hash 2 Bo, hash 3 Cy.", "rows": [{"label": "state in", "items": [1, 2, 3], "above": ["first", "second", "third"]}, {"label": "step", "items": ["issue Ada", "issue Bo", "issue Cy"], "on": [0, 1, 2]}, {"label": "state out", "items": [2, 3, 4]}, {"label": "result", "items": ["#1 Ada", "#2 Bo", "#3 Cy"]}], "caption": "Bind hands the state out of one step to the next step as its state in. Each step also produces a result. The last state out is the final state."}
```

## get, set, modify

A step needs a way to **look at** the state and to **change** it. `State.get` has the state as its result and leaves it as it is. `State.set s` replaces the state by `s`; its result is `()`, because there is nothing to report. `State.modify f` replaces the state by `f` applied to it.

```lean
structure State (σ α : Type) where
  run : σ -> α × σ

instance {σ : Type} : Monad (State σ) where
  pure x := State.mk (fun s => (x, s))
  bind m f := State.mk (fun s =>
    let (x, s2) := m.run s
    (f x).run s2)

def State.get {σ : Type} : State σ σ := State.mk (fun s => (s, s))
def State.set {σ : Type} (s : σ) : State σ Unit := State.mk (fun _ => ((), s))
def State.modify {σ : Type} (f : σ -> σ) : State σ Unit := State.mk (fun s => ((), f s))

def issue (name : String) : State Nat String := do
  let n <- State.get
  State.set (n + 1)
  pure s!"#{n} {name}"

def issueAll : List String -> State Nat (List String)
  | [] => pure []
  | name :: rest => do
    let ticket <- issue name
    let tickets <- issueAll rest
    pure (ticket :: tickets)

#eval (issueAll ["Ada", "Bo", "Cy"]).run 1
```

Output:

```text
(["#1 Ada", "#2 Bo", "#3 Cy"], 4)
```

`.run 1` starts a step with the state `1`; the answer is the pair of result and final state. The counter is never named in `issueAll`. So the bug from above has no place in `issueAll`: there is no old counter to pass on by mistake, because `bind` gives each step the state its predecessor left. The counter is handled in one place only, in `issue`.

In `issue`, `let n <- State.get` means: "ask for the state, call it `n`". `State.set (n + 1)` has no name on the left, because its result is `()`. **The result and the final state are different things**: `issue` returns the ticket text and leaves the number one higher.

## Order matters

In a pure function, `f a + f b` and `f b + f a` are the same. With state, **each step sees what the steps before it left behind**. Numbering the items of a tree shows it:

```lean
structure State (σ α : Type) where
  run : σ -> α × σ

instance {σ : Type} : Monad (State σ) where
  pure x := State.mk (fun s => (x, s))
  bind m f := State.mk (fun s =>
    let (x, s2) := m.run s
    (f x).run s2)

def State.get {σ : Type} : State σ σ := State.mk (fun s => (s, s))
def State.set {σ : Type} (s : σ) : State σ Unit := State.mk (fun _ => ((), s))

inductive Tree (α : Type) where
  | leaf : Tree α
  | node : Tree α -> α -> Tree α -> Tree α

def Tree.toList {α : Type} : Tree α -> List α
  | .leaf => []
  | .node l x r => l.toList ++ [x] ++ r.toList

def number {α : Type} : Tree α -> State Nat (Tree (Nat × α))
  | .leaf => pure .leaf
  | .node l x r => do
    let l2 <- number l
    let n <- State.get
    State.set (n + 1)
    let r2 <- number r
    pure (.node l2 (n, x) r2)

def numberRightFirst {α : Type} : Tree α -> State Nat (Tree (Nat × α))
  | .leaf => pure .leaf
  | .node l x r => do
    let r2 <- numberRightFirst r
    let n <- State.get
    State.set (n + 1)
    let l2 <- numberRightFirst l
    pure (.node l2 (n, x) r2)

def sample : Tree String :=
  .node (.node .leaf "a" .leaf) "b" (.node .leaf "c" .leaf)

#eval ((number sample).run 1).fst.toList
#eval ((numberRightFirst sample).run 1).fst.toList
```

Output:

```text
[(1, "a"), (2, "b"), (3, "c")]
[(3, "a"), (2, "b"), (1, "c")]
```

The only difference between the two functions is the order of the lines. In `number` the left part comes first, so it gets the smallest numbers. In `numberRightFirst` the right part is numbered before the item itself, and `a` gets 3. The shape of the tree and the final state (4) are the same. The numbers are not. (`let l2 <- number l` is a recursive call like any other; `bind` hands on the counter it leaves.)

## The library version

Lean has the same thing: `StateM σ`, with `get`, `set` and `modify` without a prefix, and `m.run s`:

```lean
def issue (name : String) : StateM Nat String := do
  let n <- get
  set (n + 1)
  pure s!"#{n} {name}"

def withGap : StateM Nat (List String) := do
  let a <- issue "Ada"
  modify (fun n => n + 10)
  let b <- issue "Bo"
  pure [a, b]

#eval withGap.run 1
```

Output:

```text
(["#1 Ada", "#12 Bo"], 13)
```

`StateM σ` is a short name for `StateT σ Id`. `StateT` is the same idea built to be combined with other effects, such as failure (the next chapter), and `Id` adds nothing.

## The interpreter's `exec`

A statement such as `x = x + 1` does not give a value. It **changes the table of variables**. That table is the state, and `exec` is a step with `Unit` as its result. Here a program is a list of assignments:

```lean
structure State (σ α : Type) where
  run : σ -> α × σ

instance {σ : Type} : Monad (State σ) where
  pure x := State.mk (fun s => (x, s))
  bind m f := State.mk (fun s =>
    let (x, s2) := m.run s
    (f x).run s2)

def State.get {σ : Type} : State σ σ := State.mk (fun s => (s, s))
def State.modify {σ : Type} (f : σ -> σ) : State σ Unit := State.mk (fun s => ((), f s))

abbrev Env := List (String × Int)

inductive Expr where
  | num : Int -> Expr
  | var : String -> Expr
  | add : Expr -> Expr -> Expr

def lookup (name : String) : Env -> Int
  | [] => 0
  | (n, v) :: rest => if n == name then v else lookup name rest

def eval (env : Env) : Expr -> Int
  | .num n => n
  | .var x => lookup x env
  | .add a b => eval env a + eval env b

def exec : List (String × Expr) -> State Env Unit
  | [] => pure ()
  | (name, e) :: rest => do
    let env <- State.get
    State.modify (fun env2 => (name, eval env e) :: env2)
    exec rest

def program : List (String × Expr) :=
  [("x", .num 5), ("y", .add (.var "x") (.num 1)), ("x", .add (.var "y") (.var "y"))]

#eval ((exec program).run []).snd
```

Output:

```text
[("x", 12), ("y", 6), ("x", 5)]
```

`exec` gives `()`, so the interesting part is the **final state**: all assignments, the newest in front. The second statement sees the `x` that the first one set. The order of statements is the order of the steps. (Unknown names give `0`, to keep it short.)

## Misconceptions

- **"State is a mutable variable."** No. A `State σ α` is a function. Nothing is changed in place. Each step gets a state and **returns** a new one, and `bind` hands it on.
- **"`State.set` returns the new state."** No. Its result is `()`. Read the state with `State.get`.
- **"The order of lines in a `do` block does not matter."** It does, see the tree.

## What to take away

- State passed by hand has the shape `σ -> α × σ`. `State σ α` names it, and `bind` passes the state from step to step, so nobody names the intermediate states.
- `pure x` leaves the state alone. `bind m f` runs `m`, then `f x` **with the state that `m` left**. `get` reads, `set` replaces, `modify f` changes, `.run s` starts with a state and gives `(result, final state)`. The order of the steps decides what each step sees.
- Library: `StateM σ` with `get`, `set`, `modify` and `m.run s`. It is built from `StateT` (next chapter).
