## More than one kind of value

The language of the last lesson had only numbers. Real programs also have truth values and decisions. We add `true` and `false`, a comparison `less`, and `ifElse`:

```text
let x = 5 in if x < 3 then 100 else 200
```

Now a value can be a **number** or a **truth value**, and an expression can mean either. So we need a type for values, separate from the type of expressions:

```lean
inductive Value where
  | num (n : Int)
  | bool (b : Bool)
  deriving Repr

#eval Value.num 3
#eval Value.bool true
```

Output:

```text
Value.num 3
Value.bool true
```

`Expr` is the program, `Value` is what it gives when it runs. Keep these two apart. `Expr.num 3` is a piece of program text; `Value.num 3` is a result.

## What can go wrong?

With two kinds of values, programs can be wrong in new ways. `1 + true` makes no sense. An `if` with the condition `7` makes no sense. And, as before, a name can be unknown. Last time we answered every problem with `none`. That says *that* it failed, but not *why*. A person who writes a program needs the reason.

Lean has a type for this: `Except String Value` is either `.ok v`, a result, or `.error msg`, a failure with a text. It is like `Option`, but the failure carries a message.

```lean
def safeDiv (a b : Int) : Except String Int :=
  if b == 0 then .error "division by zero" else .ok (a / b)

def describe (r : Except String Int) : String :=
  match r with
  | .ok v => "value " ++ toString v
  | .error m => "failed: " ++ m

#eval safeDiv 10 2
#eval safeDiv 1 0
#eval describe (safeDiv 10 2)
#eval describe (safeDiv 1 0)
```

Output:

```text
Except.ok 5
Except.error "division by zero"
"value 5"
"failed: division by zero"
```

You take an `Except` apart with `match`, as you did with `Option`: one arm for `.ok`, one for `.error`.

## The interpreter

Here is the whole interpreter. It looks long, but every arm is small. Read the arms for `add` and `ifElse` closely.

```lean
inductive Expr where
  | num (n : Int)
  | bool (b : Bool)
  | var (name : String)
  | add (a b : Expr)
  | less (a b : Expr)
  | ifElse (cond yes no : Expr)
  | letIn (name : String) (value body : Expr)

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
  | .num n => .ok (.num n)
  | .bool b => .ok (.bool b)
  | .var x =>
    match lookup env x with
    | some v => .ok v
    | none => .error ("unknown variable " ++ x)
  | .add a b =>
    match eval env a with
    | .error m => .error m
    | .ok va =>
      match eval env b with
      | .error m => .error m
      | .ok vb =>
        match va, vb with
        | .num x, .num y => .ok (.num (x + y))
        | _, _ => .error "expected a number"
  | .less a b =>
    match eval env a, eval env b with
    | .error m, _ => .error m
    | _, .error m => .error m
    | .ok (.num x), .ok (.num y) => .ok (.bool (x < y))
    | _, _ => .error "expected a number"
  | .ifElse c t f =>
    match eval env c with
    | .error m => .error m
    | .ok (.bool true) => eval env t
    | .ok (.bool false) => eval env f
    | .ok _ => .error "expected a boolean"
  | .letIn x v b =>
    match eval env v with
    | .error m => .error m
    | .ok r => eval ((x, r) :: env) b

#eval eval [] (.add (.num 1) (.num 2))
#eval eval [] (.ifElse (.less (.num 1) (.num 2)) (.num 10) (.num 20))
#eval eval [] (.add (.num 1) (.bool true))
#eval eval [] (.ifElse (.num 1) (.num 10) (.num 20))
#eval eval [] (.ifElse (.bool true) (.num 1) (.var "nope"))
#eval eval [] (.ifElse (.bool false) (.num 1) (.var "nope"))
#eval eval [] (.add (.var "p") (.var "q"))
#eval eval [] (.add (.bool true) (.var "q"))
```

Output:

```text
Except.ok (Value.num 3)
Except.ok (Value.num 10)
Except.error "expected a number"
Except.error "expected a boolean"
Except.ok (Value.num 1)
Except.error "unknown variable nope"
Except.error "unknown variable p"
Except.error "unknown variable q"
```

The pattern in every arm: *evaluate the parts, pass on an error if there is one, and only then work with the values.* The line `| .error m => .error m` means: "my part failed, so I fail with the same message". The two `match` forms for `add` and `less` do the same thing in different ways: nested `match`, or one `match` on two results at once. The second form needs the arms `.error m, _` and `_, .error m` in this order, so that the left error wins when both parts fail. (A shorter way to pass errors on comes later in the course.)

## Only the chosen branch runs

`ifElse c t f` first evaluates the condition. Then it evaluates **one** of the branches, and the other branch is never touched. So a mistake in the other branch cannot hurt:

```figure
{"type":"steps","alt":"The program if true then 1 else nope. The condition gives true, so only the first branch is evaluated and the result is ok 1. The unknown name nope is never looked up.","steps":[{"text":"eval [] (if true then 1 else nope)","mark":"true","note":"first the condition: it gives ok true"},{"text":"eval [] 1","mark":"1","note":"the first branch is chosen; nope is not evaluated at all"},{"text":"ok 1"}]}
```

With the condition `false`, the same program gives `Except.error "unknown variable nope"`: now the second branch is the chosen one. This is also what makes recursive functions possible later: the branch with the next call runs only when it is needed.

## The order decides which error you see

A program can have two mistakes at once. The interpreter reports only one, and the order of evaluation decides which. For `add a b` the rule is: first the left part, then the right part, and only after both succeeded, look at the kinds of values.

```figure
{"type":"flow","alt":"The questions that the add arm asks, in order: does the left part fail, does the right part fail, are both numbers. The first yes gives the result.","yes":"yes","no":"no","steps":[{"ask":"Does the left part give an error?","then":"The result is that error"},{"ask":"Does the right part give an error?","then":"The result is that error"},{"ask":"Are both values numbers?","then":"The result is the sum"}],"otherwise":"error: expected a number"}
```

Look at the last two lines of the output above. In `p + q` both parts fail, and the error of the left part wins. In `true + q` the left part is a perfectly good value, `true`. It is wrong as a summand, but the interpreter only finds that out after it has evaluated the right part, and that part fails first. Another design could check the kind of the left value at once and would say `expected a number`. Neither is "the truth". What counts is that the order is fixed and everybody knows it: tests of your own interpreter need a rule that says which error is expected.

A common thought of programmers who come from languages with a compiler is: "the types are checked before the program runs". Here nothing is checked in advance. The interpreter finds the wrong kind of value only when it meets it, so a mistake in a branch that never runs is never found.

## What to take away

- A language with several kinds of values needs a `Value` type. `Expr` is the program, `Value` is the result.
- `Except String Value` is `.ok value` or `.error message`. You take it apart with `match`, and a part that failed is passed on with `| .error m => .error m`.
- `ifElse` evaluates the condition, checks that it is a truth value, and then evaluates only the branch that is chosen.
- When several things can fail, the order of evaluation decides which error is reported. Decide the order, write it down, and test it.
