## Which `x` does a function mean?

Now the language gets functions. `fn y => x + y` is a function with the parameter `y`, and `f 5` calls the function `f` with the argument `5`. Look at this program and decide what it gives:

```text
let x = 1 in
let f = (fn y => x + y) in
let x = 10 in
f 5
```

There are two sensible answers. When `f` was written, `x` was `1`, so the answer could be `1 + 5 = 6`. When `f` is called, `x` is `10`, so the answer could be `10 + 5 = 15`. Both are possible designs of a language.

- **Static scope**: a name in a function means what it meant *where the function was written*. The answer is `6`.
- **Dynamic scope**: a name means what it means *where the function is called*. The answer is `15`.

Almost all modern languages use static scope, and so do we. The reason is that you can read a function and know what it does without knowing who calls it. With dynamic scope, a function could change its meaning when somebody defines a new `x` before the call.

## A closure carries its environment

To get static scope, a function value must remember the environment of the place where it was written. A function together with that environment is called a **closure**. In Lean it is one more constructor of `Value`: `closure (param : String) (body : Expr) (env : List (Prod String Value))`. The list of pairs inside it holds `Value`s again, so `Value` refers to itself through a list, like the types of the recursion topic.

When we call a closure, its body runs in *its own* environment, with one more pair for the parameter:

```figure
{"type":"chain","alt":"The environment at the call of f has three cells: x equals 10, f equals closure, x equals 1. The environment for the body of f has the cell y equals 5 and then joins the list at the last cell, x equals 1, which is what the closure saved. So the body finds x equals 1.","chains":[{"label":"at the call","items":["x = 10","f = fn","x = 1"],"on":[2]},{"label":"in the body of f","items":["y = 5"],"into":2}],"caption":"Two environments. The closure `f` saved the list that starts at the marked cell. The body gets `y = 5` in front of it, so it finds `x = 1` and never sees the newer `x = 10`."}
```

## Why we need fuel

For the call, `eval` has to run the body of the function. But that body is not a part of the call expression `f 5`. It comes out of a value. So the argument of the recursive call is not smaller, and Lean cannot see that the recursion ends. Here is a shortened interpreter that Lean rejects (wrong on purpose), and the message that Lean gives:

```text
inductive Expr where
  | fn (param : String) (body : Expr)
  | call (f arg : Expr)

inductive Value where
  | closure (param : String) (body : Expr) (env : List (Prod String Value))

def eval (env : List (Prod String Value)) (e : Expr) : Option Value :=
  match e with
  | .fn p b => some (.closure p b env)
  | .call f a =>
    match eval env f, eval env a with
    | some (.closure p b cenv), some arg => eval ((p, arg) :: cenv) b
    | _, _ => none
```

```text
error: fail to show termination for
  eval
with errors
failed to infer structural recursion:
Cannot use parameter env:
  failed to eliminate recursive application
    eval env f
Cannot use parameter e:
  failed to eliminate recursive application
    eval ((p, arg) :: cenv) b


Could not find a decreasing measure.
The basic measures relate at each recursive call as follows:
(<, ≤, =: relation proved, ? all proofs failed, _: no proof attempted)
            env e
1) 12:10-20   = <
2) 12:22-32   = <
3) 13:44-69   ? ?
Please use `termination_by` to specify a decreasing measure.
```

Lean is right to complain. In this language a program can run **forever**:

```text
(fn x => x x) (fn x => x x)
```

The function takes `x` and calls `x` with `x` as the argument. Here `x` is the same function again. So after the call we are back at the beginning, and nothing ever ends:

```figure
{"type":"steps","alt":"The program calls the function x x with itself. After the call the result is the same call again. The steps repeat without end.","steps":[{"text":"(fn x => x x) (fn x => x x)","mark":"(fn x => x x) (fn x => x x)","note":"call: x is the function (fn x => x x)"},{"text":"x x   with x = (fn x => x x)","mark":"x x","note":"the body of the function"},{"text":"(fn x => x x) (fn x => x x)","mark":"(fn x => x x) (fn x => x x)","note":"the same program again"},{"text":"..."}]}
```

In general, nobody can tell in advance whether a program ends. So we give `eval` an extra number, the **fuel**. Every call of `eval` uses one unit and passes the rest on. With fuel `0` it stops and says so. The fuel gets smaller with every call, so now Lean sees that the recursion ends: the argument is a number that goes down.

```figure
{"type":"stack","alt":"The waiting calls of eval for the endless program with fuel 5. Each deeper call has one unit of fuel less. The last call has fuel 0 and stops.","items":[{"text":"eval 0 (call x x)","note":"fuel is gone: out of fuel","on":true},{"text":"eval 1 (call x x)"},{"text":"eval 2 (call x x)"},{"text":"eval 3 (call x x)"},{"text":"eval 4 (call x x)"},{"text":"eval 5 (call (fn x => x x) (fn x => x x))","note":"the first call"}]}
```

A program that is **wrong** and a program that **runs out of fuel** are different things. A wrong program (`1 2`, or an unknown name) will never work, however much fuel you give it. A program that runs out of fuel may be endless, or may only need more fuel. So the result has three cases, and we make a type for them.

## The interpreter with fuel

```lean
inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | letIn (name : String) (value body : Expr)
  | fn (param : String) (body : Expr)
  | call (f arg : Expr)
  deriving Repr

inductive Value where
  | num (n : Int)
  | closure (param : String) (body : Expr) (env : List (Prod String Value))
  deriving Repr

inductive Outcome where
  | ok (v : Value)
  | error (msg : String)
  | outOfFuel
  deriving Repr

abbrev Env := List (Prod String Value)

def lookup (env : Env) (x : String) : Option Value :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

-- dynamic = false: static scope. dynamic = true: the body runs where the call is.
def eval (dynamic : Bool) (fuel : Nat) (env : Env) (e : Expr) : Outcome :=
  match fuel with
  | 0 => .outOfFuel
  | n + 1 =>
    match e with
    | .num k => .ok (.num k)
    | .var x =>
      match lookup env x with
      | some v => .ok v
      | none => .error ("unknown variable " ++ x)
    | .add a b =>
      match eval dynamic n env a, eval dynamic n env b with
      | .ok (.num x), .ok (.num y) => .ok (.num (x + y))
      | .ok _, .ok _ => .error "expected a number"
      | .ok _, other => other
      | other, _ => other
    | .letIn x v b =>
      match eval dynamic n env v with
      | .ok r => eval dynamic n ((x, r) :: env) b
      | other => other
    | .fn p b => .ok (.closure p b env)
    | .call f a =>
      match eval dynamic n env f, eval dynamic n env a with
      | .ok (.closure p b cenv), .ok arg =>
        eval dynamic n ((p, arg) :: (if dynamic then env else cenv)) b
      | .ok _, .ok _ => .error "expected a function"
      | .ok _, other => other
      | other, _ => other

-- let x = 1 in let f = (fn y => x + y) in let x = 10 in f 5
def demo : Expr :=
  .letIn "x" (.num 1) (.letIn "f" (.fn "y" (.add (.var "x") (.var "y")))
    (.letIn "x" (.num 10) (.call (.var "f") (.num 5))))

-- let mk = (fn k => fn x => x + k) in let a5 = mk 5 in let k = 100 in a5 1
def maker : Expr :=
  .letIn "mk" (.fn "k" (.fn "x" (.add (.var "x") (.var "k"))))
    (.letIn "a5" (.call (.var "mk") (.num 5)) (.letIn "k" (.num 100) (.call (.var "a5") (.num 1))))

-- (fn x => x x) (fn x => x x)
def omega : Expr :=
  .call (.fn "x" (.call (.var "x") (.var "x"))) (.fn "x" (.call (.var "x") (.var "x")))

#eval eval false 50 [] demo
#eval eval true 50 [] demo
#eval eval false 50 [] maker
#eval eval true 50 [] maker
#eval eval false 50 [] omega
#eval eval false 50 [] (.call (.num 1) (.num 2))
#eval eval false 50 [] (.call (.fn "x" (.var "y")) (.num 2))
#eval eval false 50 [("x", .num 1)] (.fn "y" (.add (.var "x") (.var "y")))
```

Output:

```text
Outcome.ok (Value.num 6)
Outcome.ok (Value.num 15)
Outcome.ok (Value.num 6)
Outcome.ok (Value.num 101)
Outcome.outOfFuel
Outcome.error "expected a function"
Outcome.error "unknown variable y"
Outcome.ok (Value.closure "y" (Expr.add (Expr.var "x") (Expr.var "y")) [("x", Value.num 1)])
```

The flag `dynamic` changes one place: the environment under the pair `(p, arg)`, the one of the closure (`cenv`) or the one of the caller (`env`). That one place is the difference between static and dynamic scope, and the first two outputs are `6` and `15`.

The program `maker` shows why a closure is more than a convenience. `mk 5` gives back a function `a5`. After this call the environment with `k = 5` is gone, but `a5` carries it along. When `a5 1` runs later, `k` is `5` for the function. With dynamic scope it would find the `k = 100` of the caller: `101`.

The endless program `omega` ends with `outOfFuel`, because it does not stop by itself. `1 2` and the unknown `y` give an `error` with a text, because they are wrong whatever the fuel. The last line shows a closure as a value: the function `fn y => x + y` together with the pair `x = 1` that it saved.

## What to take away

- A function value in the language is a **closure**: parameter, body, and the environment of the place where it was written. The environment makes `eval` use **static scope**.
- The closure type contains a list of pairs of `Value`s: a type can refer to itself through a list.
- A call runs the body of a closure. That body is not a part of the call expression, so the recursion is not structural and Lean needs another reason that it ends. **Fuel** is a number that goes down with every call.
- Keep the two failures apart. `error` means the program is wrong. `outOfFuel` means the evaluation stopped, and nobody knows if the program ends.
- Imperative habit: "a function reads the variables as they are *now*". In this language a function reads the names as they were when it was written, and it takes these values with it wherever it goes.
