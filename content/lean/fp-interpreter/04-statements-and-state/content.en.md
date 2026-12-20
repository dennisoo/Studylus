## Statements change things. In Lean, nothing changes.

So far every part of a program had a **value**. Many languages also have **statements**: they do not give a value, they *do* something. The typical one is the assignment `x := x + 1`. A program is a list of statements, with decisions and loops:

```text
x := 4
y := 0
while x { y := y + x; x := x - 1 }
```

This program adds `4 + 3 + 2 + 1` into `y`. In Python or Java you would say: `x` and `y` are boxes, and the statements change what is in the boxes. We cannot do that in Lean: values never change. So we ask a different question: **what is the state after the statement?**

The **state** is the list of all variables with their values, `List (Prod String Int)`. A statement is a function from a state to a new state: `exec stmt state` gives the state *after* the statement. The old state still exists. Nothing is changed in place; every statement makes a new list and hands it to the next one.

```lean
def get (st : List (Prod String Int)) (x : String) : Int :=
  match st with
  | [] => 0
  | (y, v) :: rest => if x == y then v else get rest x

def set (st : List (Prod String Int)) (x : String) (v : Int) : List (Prod String Int) :=
  match st with
  | [] => [(x, v)]
  | (y, w) :: rest => if x == y then (x, v) :: rest else (y, w) :: set rest x v

def before : List (Prod String Int) := [("x", 1), ("y", 2)]
def after : List (Prod String Int) := set before "x" 5

#eval before
#eval after
#eval get after "x"
#eval get after "z"
```

Output:

```text
[("x", 1), ("y", 2)]
[("x", 5), ("y", 2)]
5
0
```

`get` finds a variable. A variable that was never set has the value `0`; this is a choice that makes our language simple, because reading a variable can never fail. `set` goes through the list, and builds a new list with the changed pair. The list `before` is still the same after `set`: the assignment *looks* like a change, but it made a new value.

## The program as data, and the state step by step

Statements are a tree, just like expressions. We use four kinds: an assignment, two statements one after the other (`seq`), a decision (`ifS`) and a loop (`whileS`). A condition is a number: `0` means false, everything else means true.

Here is the state for the program above, after each statement. Every row is a new state, and the old rows stay as they were:

```figure
{"type":"cells","alt":"A table with the values of x and y after each step of the program. Start: no values. After x := 4: x is 4. After y := 0: y is 0. After each of the four rounds of the loop, x is smaller by one and y is larger by the old x: 3 and 4, 2 and 7, 1 and 9, 0 and 10.","rows":[{"label":"start","items":["-","-"],"above":["x","y"]},{"label":"x := 4","items":[4,"-"]},{"label":"y := 0","items":[4,0]},{"label":"round 1","items":[3,4]},{"label":"round 2","items":[2,7]},{"label":"round 3","items":[1,9]},{"label":"round 4","items":[0,10],"on":[0,1]}],"caption":"The loop ends when `x` is `0`. The last row is the result."}
```

## `exec`: pass the state through

Look at `seq`. To run `a; b`, run `a` on the state, take the **new state** that it gives, and run `b` on that. It is the same pattern as with the environment: what a part gives is the input of the next part.

For `whileS c body`: look at the condition. If it is `0`, we are done and the state stays. Otherwise run `body`, and then run **the same while loop again** on the new state. A loop is a recursive call.

That call is again not on a smaller part of the program: it is the *same* statement. So here, too, we use fuel, and `exec` gives `none` when the fuel runs out. Expressions cannot fail in this language (an unknown variable is `0`), so `none` always means: out of fuel.

```lean
inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | sub (a b : Expr)

inductive Stmt where
  | assign (name : String) (value : Expr)
  | seq (first second : Stmt)
  | ifS (cond : Expr) (yes no : Stmt)
  | whileS (cond : Expr) (body : Stmt)

abbrev State := List (Prod String Int)

def get (st : State) (x : String) : Int :=
  match st with
  | [] => 0
  | (y, v) :: rest => if x == y then v else get rest x

def set (st : State) (x : String) (v : Int) : State :=
  match st with
  | [] => [(x, v)]
  | (y, w) :: rest => if x == y then (x, v) :: rest else (y, w) :: set rest x v

def evalE (st : State) (e : Expr) : Int :=
  match e with
  | .num n => n
  | .var x => get st x
  | .add a b => evalE st a + evalE st b
  | .sub a b => evalE st a - evalE st b

def exec (fuel : Nat) (s : Stmt) (st : State) : Option State :=
  match fuel with
  | 0 => none
  | n + 1 =>
    match s with
    | .assign x e => some (set st x (evalE st e))
    | .seq a b =>
      match exec n a st with
      | none => none
      | some st2 => exec n b st2
    | .ifS c t f => if evalE st c != 0 then exec n t st else exec n f st
    | .whileS c body =>
      if evalE st c == 0 then
        some st
      else
        match exec n body st with
        | none => none
        | some st2 => exec n (.whileS c body) st2

-- x := 4; y := 0; while x { y := y + x; x := x - 1 }
def sumProgram : Stmt :=
  .seq (.assign "x" (.num 4))
    (.seq (.assign "y" (.num 0))
      (.whileS (.var "x")
        (.seq (.assign "y" (.add (.var "y") (.var "x"))) (.assign "x" (.sub (.var "x") (.num 1))))))

#eval exec 20 sumProgram []
#eval exec 3 sumProgram []
#eval exec 20 (.ifS (.num 0) (.assign "a" (.num 1)) (.assign "b" (.num 2))) []
#eval exec 20 (.whileS (.num 1) (.assign "x" (.num 1))) []
```

Output:

```text
some [("x", 0), ("y", 10)]
none
some [("b", 2)]
none
```

The first line is the result of the program: `x` is `0` and `y` is `10`. The second line shows that fuel `3` is too small for this program. The third shows `ifS` with a false condition, which takes the `no` branch. The last program never ends: whatever the fuel, the result is `none`.

## What the loop does with its fuel

Every round of the loop is one more call of `exec` that waits inside the one before. Each of these calls has one unit of fuel less, so the fuel limits the number of rounds. Here is `while x { x := x - 1 }` for `x = 2`, with the waiting calls. The top call is the last one: there `x` is `0`, and the loop is done.

```figure
{"type":"stack","alt":"Three calls of exec for the loop while x, x gets smaller by one. The first call has x equal 2 and fuel 4. It waits for the call with x equal 1 and fuel 3, which waits for the call with x equal 0 and fuel 2. This last call finds the condition false and returns the state at once.","items":[{"text":"exec 2 (while x ...) with x = 0","note":"the condition is false: result is the state, as it is","on":true},{"text":"exec 3 (while x ...) with x = 1","note":"waits for the loop on the new state"},{"text":"exec 4 (while x ...) with x = 2","note":"the first call: runs the body once, then waits"}]}
```

If you look at the code of `exec`, you do not find a loop at all. There is no `for` and no `while` in Lean's code, only a function that calls itself with a new state. This is the same idea as with the lists: *a loop is a recursion*. The variable that is "changed" in every round is just a different argument in every call.

## What to take away

- A statement is a function from a state to a new state. The state is a value, a list of pairs. Nothing is changed in place: `set` builds a new list and the old one stays.
- `seq a b` runs `a`, and then runs `b` on the state that `a` gave. The state is passed through, like the environment in the first lesson.
- A `while` loop is a recursive call: run the body, then run the same loop on the new state. This call is not on a smaller part of the program, so `exec` uses fuel and gives `none` when it is gone.
- In this language reading a variable cannot fail, so `none` means only: out of fuel. That is a design choice, which keeps the interpreter short.
- Imperative habit: "run the loop `n` times, the variable is changed". Here: the function calls itself `n` times, with a new state each time.
