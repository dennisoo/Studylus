## IO goes to the bottom

`IO` is a monad, and so it can be the inner monad of a transformer. That gives a program that has a state **and** can print:

```lean
def countdown : StateT Nat IO Unit := do
  let n <- get
  IO.println s!"{n} left"
  set (n - 1)

def twice : StateT Nat IO Unit := do
  countdown
  countdown

def launch : IO Unit := do
  let ((), n) <- twice.run 3
  IO.println s!"stopped at {n}"

#eval launch
```

Output:

```text
3 left
2 left
stopped at 1
```

`IO.println` is a step of `IO`, and the block is in `StateT Nat IO`. Lean lifts it, as in lesson 2. With `.run 3` the state layer is gone, and what is left is an `IO` step. That is why `launch` can use `<-` on it.

`IO` is always the **innermost** layer. The library has no transformer that adds `IO` to another monad. Real input and output cannot be taken back or run for several results at once, so it is the ground on which the rest stands.

## An interpreter with all its effects

Here is a small language with variables, errors, a limit for values, and printing. Each effect has its layer:

```lean
inductive Expr where
  | num (n : Int)
  | var (x : String)
  | add (a b : Expr)
  | div (a b : Expr)

inductive Stmt where
  | assign (x : String) (e : Expr)
  | print (e : Expr)

abbrev Vars := List (String × Int)

structure Limits where
  maxValue : Int

abbrev Interp := ReaderT Limits (StateT Vars (ExceptT String IO))

def eval : Expr -> Interp Int
  | .num n => return n
  | .var x => do
    let some v := (<- get).lookup x | throw s!"unknown variable {x}"
    return v
  | .add a b => do
    let sum := (<- eval a) + (<- eval b)
    if sum > (<- read).maxValue then throw s!"{sum} is too large"
    return sum
  | .div a b => do
    let x <- eval a
    let y <- eval b
    if y == 0 then throw "division by zero"
    return x / y

def exec : Stmt -> Interp Unit
  | .assign x e => do
    let v <- eval e
    modify (fun vars => (x, v) :: vars)
  | .print e => do
    let v <- eval e
    IO.println s!"> {v}"

def runProgram (program : List Stmt) : IO Unit := do
  let result <- (((program.forM exec).run { maxValue := 100 }).run []).run
  match result with
  | .ok (_, vars) => IO.println s!"done, variables: {vars}"
  | .error e => IO.println s!"error: {e}"

#eval runProgram [.assign "x" (.num 7), .print (.add (.var "x") (.num 1))]
#eval runProgram [.print (.num 1), .print (.div (.num 1) (.num 0)), .print (.num 2)]
#eval runProgram [.assign "x" (.num 90), .print (.add (.var "x") (.var "x"))]
```

Output:

```text
> 8
done, variables: [(x, 7)]
> 1
error: division by zero
error: 180 is too large
```

(`xs.lookup x` is the search in a list of pairs that you wrote yourself in the interpreter chapter.) Compare the code with that chapter. There, `eval` had the environment as an argument and a `match` for every error, and `exec` gave the new state back by hand. Now the arms of `eval` say only what the language does.

```figure
{"type":"stack","alt":"The four layers of Interp from the outside to the inside. ReaderT Limits gives the settings. StateT Vars keeps the variables. ExceptT String stops at an error. IO prints.","items":[{"text":"ReaderT Limits","note":"read: the largest allowed value"},{"text":"StateT Vars","note":"get, modify: the variables"},{"text":"ExceptT String","note":"throw: stop with a message"},{"text":"IO","note":"IO.println: always at the bottom","on":true}],"caption":"Three layers on top of `IO`, so three `.run` calls. What is left is an `IO` step."}
```

Look at the second program: `> 1` was printed, and then came the error. Printed text cannot be taken back, no matter how the layers above are ordered.

## Test it without IO

Code in `IO` is hard to test: its output is on the screen and not in a value. Here the last lesson helps. A function that does not name its stack can run in `IO` for the user and in a pure stack for the tests. For `get` and `throw` the classes are in the library. For your own ability, write your own class:

```lean
class CanSay (m : Type -> Type) where
  say : String -> m Unit

instance : CanSay IO where
  say text := IO.println text

instance : CanSay (StateM (List String)) where
  say text := modify (fun lines => lines ++ [text])

instance {σ : Type} {m : Type -> Type} [Monad m] [CanSay m] : CanSay (StateT σ m) where
  say text := liftM (CanSay.say text : m Unit)

def tick {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [CanSay m] : m Unit := do
  let n <- get
  CanSay.say s!"tick {n}"
  set (n + 1)

def inIO : StateT Nat IO Unit := tick
def inTest : StateT Nat (StateM (List String)) Unit := tick

#eval inIO.run 4
#eval (inTest.run 4).run []
```

Output:

```text
tick 4
((), 5)
(((), 5), ["tick 4"])
```

The first run **prints** `tick 4` and then gives the result and the state. The second run prints nothing. It gives back the lines as a list, a plain value that a test can compare. `tick` is the same function both times.

The third instance carries `say` through a state layer, as the library does for `get` and `throw`. `liftM` is the lift, written out. The type behind `CanSay.say text` tells Lean from which monad to lift.

## How to design a stack

1. **List the effects.** What is only read? What changes? What can fail? What talks to the outside?
2. **Decide the order** of state and error: what should happen to the state at a failure (lesson 4)?
3. Put `IO` at the bottom, if you need it at all.
4. Give the stack a name with `abbrev`, and write **one** function that runs it.
5. Let small functions ask for abilities and not for the stack.

And keep it small. If one function needs some settings, an argument is simpler than a `ReaderT`. A stack pays off when many functions share the same effects.

## Misconceptions

- **"If the program prints, every function has to be in `IO`."** No. Only the functions that really talk to the outside.
- **"`ExceptT String IO` is pointless, because `IO` can fail as well."** `IO` has its own errors of the type `IO.Error`, for example for a missing file. `ExceptT String` adds yours, and its type shows them.
- **"More layers are better design."** Each layer is one more thing to run and to understand.

## What to take away

- `IO` is the base of a stack. Its steps are lifted automatically.
- One layer per effect, one `abbrev` for the stack, one function that runs it.
- Functions that ask for abilities can run in `IO` for the user and in a pure stack for tests.
