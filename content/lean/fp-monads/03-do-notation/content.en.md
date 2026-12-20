## The staircase

This is the price of a parcel from the first lesson, written with `>>=`:

```text
splitLabel label >>= fun (zone, weightText) =>
  zoneRate zone >>= fun rate =>
    weightText.toNat? >>= fun kg =>
      some (rate * kg)
```

It is short, but every step moves one level to the right, and the reader has to find the name that each `fun` introduces. Lean has a notation that writes the same program as a list of lines, one step per line. It is called `do`:

```lean
def splitLabel (label : String) : Option (String × String) :=
  match label.splitOn ":" with
  | [zone, weight] => some (zone, weight)
  | _ => none

def zoneRate (zone : String) : Option Nat :=
  if zone == "north" then some 3 else if zone == "south" then some 5 else none

def price (label : String) : Option Nat := do
  let (zone, weightText) <- splitLabel label
  let rate <- zoneRate zone
  let kg <- weightText.toNat?
  return rate * kg

#eval price "north:12"
#eval price "north"
#eval price "south:heavy"
```

Output:

```text
some 36
none
none
```

Same results, same meaning. `do` is **not** a new kind of program. Lean rewrites the lines into `>>=` and `fun`, like the staircase above. So everything you know about `bind` still holds: a step that fails stops the chain.

## Reading do line by line

For a simple sequence of steps, you can translate `do` line by line:

```text
do                                  means
  let x <- A                        A >>= fun x =>
  let y := f x                      let y := f x
  let z <- B y                      B y >>= fun z =>
  return y + z                      pure (y + z)
```

```figure
{"type":"steps","alt":"A do block with four lines is rewritten into one expression with bind. The first line let x from A becomes A bind fun x. The line let y be f x stays a plain let. The line let z from B y becomes B y bind fun z. The last line return y plus z becomes pure of y plus z.","steps":[{"text":"do let x <- A; let y := f x; let z <- B y; return y + z","mark":"let x <- A","note":"a line with <- starts a bind"},{"text":"A >>= fun x => do let y := f x; let z <- B y; return y + z","mark":"let y := f x","note":"a line with := is a plain let, no bind"},{"text":"A >>= fun x => let y := f x; do let z <- B y; return y + z","mark":"let z <- B y","note":"the next <- starts the next bind"},{"text":"A >>= fun x => let y := f x; B y >>= fun z => do return y + z","mark":"return y + z","note":"the last line stays as it is: a computation"},{"text":"A >>= fun x => let y := f x; B y >>= fun z => pure (y + z)","note":"this is the staircase from before"}]}
```

Two things follow. A name from `<-` can be used in **all lines after it**, because the rest of the block sits inside the `fun`. And the rest of the block runs only if the step before it worked: a `none` or an error stops it.

## let x <- e or let x := e

This is the most common mistake. Both lines give a name to something, but they differ:

- `let x := e` says: `x` **is** `e`, with the type of `e`, whatever it is.
- `let x <- e` says: `e` is a computation of the monad. Run it, and `x` is the **value** it gives. If `e : Option Nat`, then `x : Nat`.

Say you write `:=` for a step that can fail (`zoneRate` as above):

```text
def price (zone : String) (kg : Nat) : Option Nat := do
  let rate := zoneRate zone
  return rate * kg

error: failed to synthesize instance of type class
  HMul (Option Nat) Nat ?m.9
```

The error is on the last line, not on the line with the mistake. `rate` is an `Option Nat`, and a number cannot be multiplied with that. When you see an error with `Option` or `Except ...` where you expected a plain type, look back for a `let` with `:=` that should have `<-`.

The other direction fails too: with `let n <- 5`, Lean wants the `5` to be an `Option _`, because the line says "run this computation". The rule: use `<-` when the right side has the type `m something`, and `:=` when it is a plain value. If you do not know, ask Lean with `#check`.

## The last line

The last line of a `do` block is the result of the block, and it must be a computation of the monad. Usually it is `return x`, or the same with `pure x`: both put a plain value into the monad. Without it:

```text
def next (label : String) : Option Nat := do
  let n <- label.toNat?
  n + 1

error: failed to synthesize instance of type class
  HAdd Nat Nat (Option Nat)
```

`n + 1` is a `Nat`, but the block has to end with an `Option Nat`. Write `return n + 1`. If the last line already **is** a computation, as in `zoneRate zone`, it needs no `return`.

## Other lines

The helper `checkZone` can fail, but on success it has no information to give back. It uses `Unit`, a type with just one value, `()`. The other lines are explained below the code.

```lean
def zoneRate (zone : String) : Option Nat :=
  if zone == "north" then some 3 else if zone == "south" then some 5 else none

def checkZone (zone : String) : Except String Unit :=
  if zone == "" then throw "empty zone" else pure ()

def rateOf (zone : String) : Except String Nat :=
  match zoneRate zone with
  | some r => pure r
  | none => throw s!"unknown zone {zone}"

def price (label : String) : Except String Nat := do
  let [zone, weightText] := label.splitOn ":" | throw "label needs exactly one colon"
  checkZone zone
  let rate <- rateOf zone
  let some kg := weightText.toNat? | throw s!"not a weight: {weightText}"
  if kg > 30 then throw "too heavy"
  return rate * kg

#eval price "north:12"
#eval price "north"
#eval price ":3"
#eval price "moon:3"
#eval price "south:heavy"
#eval price "south:31"
```

Output:

```text
Except.ok 36
Except.error "label needs exactly one colon"
Except.error "empty zone"
Except.error "unknown zone moon"
Except.error "not a weight: heavy"
Except.error "too heavy"
```

- **`throw`.** In `Except String`, `throw "text"` is a failure with that message, the same as `.error "text"`. For `Option`, write `none`.
- **A line without a name**, such as `checkZone zone`. The step runs, and if it fails, the block stops. Its value is dropped, so its type must be `m Unit`. It means `checkZone zone >>= fun _ => ...`.
- **`let some x := e | fallback`.** If `e` is `some x`, the block continues with `x`. Otherwise the block ends with the fallback, a computation of the block's type. It replaces a `match` that has one useful arm. The first line does the same with a list pattern. Note that `weightText.toNat?` is an `Option`, not a computation in `Except`, so this line has `:=` and not `<-`.
- **`if c then throw ..` without `else`.** Here the missing branch acts like `else pure ()`. If the condition is false, the block goes on.

Two more forms:

- **`match`** can be a line of the block, and its arms are blocks again, with `<-` and `return` as usual. The interpreter below has an example.
- **Nested actions.** `(<- e)` inside an expression means: run `e` here and use its value. Lean moves it to a `<-` line just above. So `return (<- rateOf zone) * (<- weightOf text)` is a short way to write two steps, and the left one is run first.

## The interpreter, with do

In the interpreter lesson, `eval` passed on errors with nested `match` forms. Here are the arms for variables, `add` and `ifElse` in `do` style. The types and `lookup` are as before:

```lean
inductive Expr where
  | num (n : Int)
  | bool (b : Bool)
  | var (name : String)
  | add (a b : Expr)
  | ifElse (cond yes no : Expr)

inductive Value where
  | num (n : Int)
  | bool (b : Bool)
  deriving Repr

abbrev Env := List (Prod String Value)

def lookup (env : Env) (x : String) : Option Value :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

def eval (env : Env) (e : Expr) : Except String Value :=
  match e with
  | .num n => pure (.num n)
  | .bool b => pure (.bool b)
  | .var x => do
    let some v := lookup env x | throw ("unknown variable " ++ x)
    return v
  | .add a b => do
    let va <- eval env a
    let vb <- eval env b
    match va, vb with
    | .num x, .num y => return .num (x + y)
    | _, _ => throw "expected a number"
  | .ifElse c t f => do
    match (<- eval env c) with
    | .bool true => eval env t
    | .bool false => eval env f
    | _ => throw "expected a boolean"

#eval eval [] (.add (.num 1) (.num 2))
#eval eval [] (.ifElse (.bool false) (.num 1) (.var "nope"))
#eval eval [] (.add (.bool true) (.var "q"))
```

Output:

```text
Except.ok (Value.num 3)
Except.error "unknown variable nope"
Except.error "unknown variable q"
```

The results are the same as in the earlier lesson, including the order of errors: the left part first, then the right part, and only then the kinds of values. The `add` arm had three nested levels; now it is three lines, and the `| .error m => .error m` lines are gone, because `<-` does that.

## let mut and for

In a `do` block, `let mut total := 0` lets you assign a new value to `total` later in the block with `total := total + i`. An ordinary `let` does not allow this. The loop `for i in [1:n+1] do` visits the numbers from `1` through `n`. The upper bound `n+1` is excluded.

```lean
def sumTo (n : Nat) : Nat := Id.run do
  let mut total := 0
  for i in [1:n+1] do
    total := total + i
  return total

def sumPositive (xs : List Int) : Except String Int := do
  let mut sum := 0
  for x in xs do
    if x < 0 then throw s!"negative: {x}"
    sum := sum + x
  return sum

#eval sumTo 4
#eval sumPositive [1, 2, 3]
#eval sumPositive [1, -2, 3]
```

Output:

```text
10
Except.ok 6
Except.error "negative: -2"
```

Loops, mutable variables and early `return` need more than the simple `>>=` table above. In these loops Lean passes the current sum from one iteration to the next, much like an accumulator in a recursive function. Both examples are still pure.

`Id.run do` is a block in the monad `Id`, which has no bookkeeping at all. `Id.run` takes the result out, so you get a plain `Nat`. In `sumPositive`, `throw` inside the loop stops everything at once.

## IO is a monad, too

`IO` is the type of programs that talk to the outside world, such as printing. It is a monad as well, and that is why such programs are written with `do`:

```lean
def greet (name : String) : IO Unit := do
  IO.println "start"
  let upper := name.toUpper
  IO.println s!"hello {upper}"

#eval greet "ada"
```

Output:

```text
start
hello ADA
```

`IO.println "start"` is a line without a name, of the type `IO Unit`. The order of the lines is the order of the effects. It is the same notation as for `Option`; only the bookkeeping behind `bind` differs. More about `IO` is outside this lesson.

## Misconceptions

- **"`do` is imperative code inside Lean."** It is a notation. Lean rewrites simple sequences of steps using `>>=` and `fun`.
- **"`x <- e` and `x := e` are two ways to name a value."** `<-` runs a computation and names its **value**. `:=` names `e` itself, wrapper included.
- **"`return` leaves the function."** In the last line it only puts a value into the monad. (Inside `if` and `for`, `return` does end the block early, but that is a different use.)

## What to take away

- `do` is a notation for `>>=` and `fun`. A line `let x <- e` is a bind, and `let x := e` is a plain let.
- Use `<-` when the right side is a computation (`m α`, you get the `α`), and `:=` when it is a plain value. A wrong choice gives a type error on a later line, with `Option` or `Except` in it.
- The last line is a computation, usually `return x`. A line alone is a step whose value you drop. `throw` fails in `Except`. `if c then throw ..` needs no `else`. `let some x := e | ..` takes an `Option` apart.
- In `do`, the nested `match` forms of an interpreter turn into a list of lines.
- `let mut` and `for` are allowed and translated into pure code. `IO` is a monad, so printing programs use `do`.
