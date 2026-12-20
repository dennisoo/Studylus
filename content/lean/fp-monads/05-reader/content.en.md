## Settings that every function needs

A station has a departure board. How it looks depends on **settings**: 24-hour clock or 12-hour clock, and the word in front of the platform number. Many functions need these settings: the one that shows a time, the one that shows a departure, the one that shows the whole board.

You know the plain way to do it from the interpreter lessons: pass the settings as an extra argument.

```lean
structure Settings where
  use24h : Bool
  platformWord : String

structure Departure where
  hour : Nat
  platform : Nat
  destination : String

def showTime (s : Settings) (hour : Nat) : String :=
  if s.use24h then
    s!"{hour}:00"
  else
    s!"{if hour % 12 == 0 then 12 else hour % 12} {if hour < 12 then "am" else "pm"}"

def showDeparture (s : Settings) (d : Departure) : String :=
  s!"{showTime s d.hour} {d.destination}, {s.platformWord} {d.platform}"

def showBoard (s : Settings) (ds : List Departure) : List String :=
  ds.map (showDeparture s)

#eval showBoard (Settings.mk false "platform") [Departure.mk 14 3 "Linden", Departure.mk 18 12 "Harbour"]
```

Output:

```text
["2 pm Linden, platform 3", "6 pm Harbour, platform 12"]
```

It works, and it has a smell. `showBoard` never looks at the settings. It only carries them to `showDeparture`, which carries them to `showTime`. Every function on the way has the extra parameter, and every call has to repeat it. The settings are **read, never changed**, and all functions of one run see the **same** value. A value like that is called an **environment**, and you know it from the interpreter: the table of variable values that `eval` passes down into every sub-expression.

## A computation that waits for the settings

Look at the type of `showTime s`: it is `Nat -> String`. And the type of `fun s => showTime s 14` is `Settings -> String`. A function that waits for the settings is what we give a name:

```text
structure Reader (ρ α : Type) where
  run : ρ -> α
```

`Reader ρ α` is a computation that produces an `α` **if somebody hands it a `ρ`**. The type `ρ` is the kind of settings (`Reader Settings String`), and `run` is the function inside.

The glue is the class from lesson 2: `Monad`. It needs a `pure` and a `bind`. We ask what the types allow.

**`pure`.** We have a plain value `x : α` and want a `Reader ρ α`. The function inside gets a `ρ` and has to return an `α`. The only `α` we have is `x`, so it ignores the settings: `pure x := Reader.mk (fun _ => x)`.

**`bind`.** We have `m : Reader ρ α` and `f : α -> Reader ρ β`, and want a `Reader ρ β`. That is a function from `ρ`. So we receive a `r : ρ`. What can we do with it? We run `m` with it: `m.run r : α`. Now `f` can be applied to that: `f (m.run r) : Reader ρ β`, and this one we run with **the same** `r`, to get the `β`: `bind m f := Reader.mk (fun r => (f (m.run r)).run r)`.

Our `bind` has to work for any types `ρ`, `α` and `β`. The only value of type `ρ` we have here is `r`, so **both steps get the same settings.**

```figure
{"type": "cells", "alt": "Three steps in one do block of type Reader Settings, in three columns. The settings in the row below the steps are the same value r in the first and third column. In the middle column the step is wrapped in withChanged, so its settings are r prime, a changed copy. The middle column is highlighted.", "rows": [{"label": "step", "items": ["step A", "withChanged g (step B)", "step C"], "on": [1], "above": ["first", "second", "third"]}, {"label": "settings it reads", "items": ["r", "g r", "r"], "on": [1]}], "caption": "Bind passes the same settings to every step. withChanged gives one step a changed copy and nobody else."}
```

## Reading the settings

Nothing yet can *look at* the settings. We need a step whose result **is** the settings. Its function receives `r` and returns it. We call it `Reader.read`:

```text
def Reader.read {ρ : Type} : Reader ρ ρ := Reader.mk (fun r => r)
```

A step that needs the settings starts with `let s <- Reader.read`. This is the `do` notation from the last lesson: it calls `bind` with `Reader.read` and a function that continues with `s`. A `Reader Settings String` is not yet a string. It becomes one when we call `.run` with settings, and only there do the settings enter.

Now the board without the extra parameters:

```lean
structure Reader (ρ α : Type) where
  run : ρ -> α

instance {ρ : Type} : Monad (Reader ρ) where
  pure x := Reader.mk (fun _ => x)
  bind m f := Reader.mk (fun r => (f (m.run r)).run r)

def Reader.read {ρ : Type} : Reader ρ ρ := Reader.mk (fun r => r)

structure Settings where
  use24h : Bool
  platformWord : String

structure Departure where
  hour : Nat
  platform : Nat
  destination : String

def showTime (hour : Nat) : Reader Settings String := do
  let s <- Reader.read
  if s.use24h then
    pure s!"{hour}:00"
  else
    pure s!"{if hour % 12 == 0 then 12 else hour % 12} {if hour < 12 then "am" else "pm"}"

def showDeparture (d : Departure) : Reader Settings String := do
  let time <- showTime d.hour
  let s <- Reader.read
  pure s!"{time} {d.destination}, {s.platformWord} {d.platform}"

def showBoard : List Departure -> Reader Settings (List String)
  | [] => pure []
  | d :: rest => do
    let line <- showDeparture d
    let lines <- showBoard rest
    pure (line :: lines)

#eval (showBoard [Departure.mk 14 3 "Linden"]).run (Settings.mk true "platform")
```

Output:

```text
["14:00 Linden, platform 3"]
```

The settings do not appear in `showBoard` at all. `bind` gives every step the settings that `.run` receives at the end. Only the two functions that look at them call `Reader.read`.

## A part with other settings

Sometimes one part needs a **changed** copy of the settings. This function changes them and runs a step with the changed value:

```lean
structure Reader (ρ α : Type) where
  run : ρ -> α

instance {ρ : Type} : Monad (Reader ρ) where
  pure x := Reader.mk (fun _ => x)
  bind m f := Reader.mk (fun r => (f (m.run r)).run r)

def Reader.read {ρ : Type} : Reader ρ ρ := Reader.mk (fun r => r)

def Reader.withChanged {ρ α : Type} (change : ρ -> ρ) (m : Reader ρ α) : Reader ρ α :=
  Reader.mk (fun r => m.run (change r))

structure Settings where
  use24h : Bool
  platformWord : String

def clockStyle : Reader Settings String := do
  let s <- Reader.read
  pure (if s.use24h then "24h" else "12h")

def threeStyles : Reader Settings (List String) := do
  let a <- clockStyle
  let b <- Reader.withChanged (fun s => { s with use24h := true }) clockStyle
  let c <- clockStyle
  pure [a, b, c]

#eval threeStyles.run (Settings.mk false "platform")
```

Output:

```text
["12h", "24h", "12h"]
```

The middle step sees the changed copy, and the last step sees the original again. Why can the change **not** leak out? Look at the definition: `change r` is made inside the `fun r => ...`, passed to `m.run`, and that is all. The result of `m.run (change r)` is an `α`, and the changed settings are not part of the result. There is no place where they could be handed on. The `bind` that follows gets its settings from its own `r`, which was never touched.

This is what makes a Reader different from state, the next lesson. A Reader can pass settings **down** into a part. It can never pass a changed setting **back** out; only the result comes back.

## The environment of the interpreter

In the interpreter, `let x = 5 in x + 1` is evaluated with `x` known inside the body only. That is `withChanged`:

```lean
structure Reader (ρ α : Type) where
  run : ρ -> α

instance {ρ : Type} : Monad (Reader ρ) where
  pure x := Reader.mk (fun _ => x)
  bind m f := Reader.mk (fun r => (f (m.run r)).run r)

def Reader.read {ρ : Type} : Reader ρ ρ := Reader.mk (fun r => r)

def Reader.withChanged {ρ α : Type} (change : ρ -> ρ) (m : Reader ρ α) : Reader ρ α :=
  Reader.mk (fun r => m.run (change r))

abbrev Env := List (String × Int)

inductive Expr where
  | num : Int -> Expr
  | var : String -> Expr
  | add : Expr -> Expr -> Expr
  | letIn : String -> Expr -> Expr -> Expr

def lookup (name : String) : Env -> Int
  | [] => 0
  | (n, v) :: rest => if n == name then v else lookup name rest

def eval : Expr -> Reader Env Int
  | .num n => pure n
  | .var x => do
    let env <- Reader.read
    pure (lookup x env)
  | .add a b => do
    let x <- eval a
    let y <- eval b
    pure (x + y)
  | .letIn name value body => do
    let v <- eval value
    Reader.withChanged (fun env => (name, v) :: env) (eval body)

#eval (eval (.add (.letIn "x" (.num 5) (.add (.var "x") (.num 1))) (.var "x"))).run [("x", 100)]
```

Output:

```text
106
```

The inner `x` is 5, so the `letIn` part gives 6. The outer `x` is 100, because the change stayed inside the body: 6 + 100 = 106. (Unknown names give `0` here, only to keep the example short. Failing properly is a second effect, and the next chapter shows how to combine two.)

## The library version

Lean has this in its library. The type is `ReaderM ρ`, the step that gives the settings is `read`, and `m.run r` runs it. The change is called `withReader`:

```lean
structure Settings where
  use24h : Bool
  platformWord : String

def clockStyle : ReaderM Settings String := do
  let s <- read
  pure (if s.use24h then "24h" else "12h")

def both : ReaderM Settings (List String) := do
  let a <- clockStyle
  let b <- withReader (fun s => { s with use24h := true }) clockStyle
  pure [a, b]

#eval both.run (Settings.mk false "platform")
```

Output:

```text
["12h", "24h"]
```

`ReaderM ρ` is a short name for `ReaderT ρ Id`. `ReaderT` is the same idea built to be combined with other effects (the next chapter), and `Id` means "no other effect". Here it behaves like our `Reader`.

## Misconceptions

- **"A Reader is a global variable."** No. The settings are an ordinary argument that `bind` passes along. Two `.run` calls with different settings do not influence each other.
- **"Reader.withChanged changes the settings for the rest of the program."** No. The changed copy is passed to one step only. The next step in the chain gets the original again.

## What to take away

- Settings that many functions read but nobody changes can be passed as an argument, or hidden in a `Reader ρ α`, which is a function from the settings.
- `pure x` ignores the settings. `bind` runs the first step with `r` and the next step with the **same** `r`.
- `Reader.read` is the step whose result is the settings. A step with changed settings is `Reader.withChanged` (in the library: `withReader`), and the change stays inside that step.
- Library names: `ReaderM ρ`, `read`, `withReader`, `m.run r`. `ReaderM` is built from `ReaderT` (next chapter).
