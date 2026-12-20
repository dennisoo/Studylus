## Running until the end

`step` does one step. To compute a whole term, we repeat it until it gives `none`. But Lean must be sure that a function ends, and a loop like "step until done" does not end for Ω. The way out is **fuel**: a number that counts the steps we still allow. Each step uses one unit, and when the fuel is gone, we stop. The recursion is on the fuel, so Lean sees that it ends.

`normalize fuel t` gives `some u` if `t` reaches the normal form `u` within `fuel` steps, and `none` if it does not. `trace fuel t` collects the term before every step as text:

```lean
inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

open Term

def Term.render : Term -> String
  | .var x => x
  | .lam x b => "(fun " ++ x ++ " => " ++ b.render ++ ")"
  | .app f a => "(" ++ f.render ++ " " ++ a.render ++ ")"

def Term.freeVars : Term -> List String
  | .var x => [x]
  | .lam x b => b.freeVars.filter (fun y => y != x)
  | .app f a => f.freeVars ++ a.freeVars.filter (fun y => !f.freeVars.contains y)

def freshName (x : String) (used : List String) : String :=
  let names := (List.range (used.length + 1)).map (fun n => x ++ String.join (List.replicate n "'"))
  (names.find? (fun y => !used.contains y)).getD x

def lookupName : List (Prod String Term) -> String -> Term
  | [], x => .var x
  | (y, t) :: rest, x => if y == x then t else lookupName rest x

def Term.substAll (env : List (Prod String Term)) : Term -> Term
  | .var x => lookupName env x
  | .app f a => .app (f.substAll env) (a.substAll env)
  | .lam x b =>
    let used := ((Term.lam x b).freeVars.map (fun y => (lookupName env y).freeVars)).flatten
    let x' := freshName x used
    .lam x' (b.substAll ((x, .var x') :: env))

def Term.subst (t : Term) (x : String) (r : Term) : Term :=
  t.substAll [(x, r)]

def Term.step : Term -> Option Term
  | .app (.lam x b) a => some (b.subst x a)
  | .app f a =>
    match f.step with
    | some f' => some (.app f' a)
    | none => (a.step).map (fun a' => .app f a')
  | .lam x b => (b.step).map (fun b' => .lam x b')
  | .var _ => none

def Term.normalize : Nat -> Term -> Option Term
  | 0, t => match t.step with
    | none => some t
    | some _ => none
  | n + 1, t => match t.step with
    | none => some t
    | some t' => Term.normalize n t'

def Term.trace : Nat -> Term -> List String
  | 0, t => [t.render]
  | n + 1, t =>
    match t.step with
    | none => [t.render]
    | some t' => t.render :: Term.trace n t'

def selfApply : Term := lam "x" (app (var "x") (var "x"))
def omega : Term := app selfApply selfApply
def example3 : Term := app selfApply (app (lam "y" (var "y")) (lam "z" (var "z")))

#eval (Term.normalize 5 (app (lam "x" (var "z")) omega)).map Term.render
#eval (Term.normalize 100 omega).map Term.render
#eval Term.trace 3 omega
#eval Term.trace 10 example3
```

Output:

```text
some "z"
none
["((fun x => (x x)) (fun x => (x x)))", "((fun x => (x x)) (fun x => (x x)))", "((fun x => (x x)) (fun x => (x x)))",
 "((fun x => (x x)) (fun x => (x x)))"]
["((fun x => (x x)) ((fun y => y) (fun z => z)))", "(((fun y => y) (fun z => z)) ((fun y => y) (fun z => z)))",
 "((fun z => z) ((fun y => y) (fun z => z)))", "((fun y => y) (fun z => z))", "(fun z => z)"]
```

Read it slowly:

- `(λx. z) Ω` ends after one step with `z`, as normal order should.
- `Ω` with 100 steps of fuel gives `none`. **Careful: `none` only means "not finished within the fuel".** A term with a long computation would give `none` for too little fuel, too.
- `trace 3 omega` shows the same term four times: the start and three steps.
- The last line is a term with an argument that is not computed yet. Normal order copies it, so both copies have to be computed. The trace has four steps.

## Another strategy: call by value

Here is the term `(λx. x x) ((λy. y) (λz. z))` in normal order. The argument is put in unchanged, and so it is copied before it is computed:

```figure
{"type":"steps","alt":"Normal order on lambda x, x x applied to the redex lambda y, y applied to lambda z, z. The argument is copied first, then each copy has to be computed. Four steps.","steps":[{"text":"(λx. x x) ((λy. y) (λz. z))","mark":"(λx. x x) ((λy. y) (λz. z))","note":"outer redex: put the argument in as it is"},{"text":"((λy. y) (λz. z)) ((λy. y) (λz. z))","mark":"(λy. y) (λz. z)","note":"the argument is now there twice"},{"text":"(λz. z) ((λy. y) (λz. z))","mark":"(λz. z) ((λy. y) (λz. z))","note":"the whole term is a redex again"},{"text":"(λy. y) (λz. z)","mark":"(λy. y) (λz. z)"},{"text":"λz. z"}]}
```

Normal order puts the argument in **as it is**. Most programming languages do the opposite. **Call by value** first computes the argument until it is a **value**, and only then makes the call. In our language a value is a function: a `λ`. Call by value does **not** reduce inside function bodies, so a function is finished as it is. A variable is not a value.

Call by value does this with the same term:

```figure
{"type":"steps","alt":"Call by value on lambda x, x x applied to the redex lambda y, y applied to lambda z, z. First the argument is reduced to lambda z, z, then the call is made, then the last call. Three steps.","steps":[{"text":"(λx. x x) ((λy. y) (λz. z))","mark":"(λy. y) (λz. z)","note":"the argument is not a value yet: compute it first"},{"text":"(λx. x x) (λz. z)","mark":"(λx. x x) (λz. z)","note":"the argument is a value: now make the call"},{"text":"(λz. z) (λz. z)","mark":"(λz. z) (λz. z)"},{"text":"λz. z"}]}
```

It needs three steps, and normal order needed four, because normal order copied the argument first. On the other hand, `(λx. z) Ω` ends with normal order and **never ends** with call by value: the argument `Ω` has to become a value first, and it never does.

| | normal order | call by value |
|---|---|---|
| argument of a call | put in as it is | first computed to a value |
| inside a function body | also reduced | not reduced |
| `(λx. z) Ω` | `z` | never ends |
| a copied argument | computed once per copy | computed once |

The exercise at the end of this topic asks you to write a call-by-value reducer. The first piece is a test for values: a term is a value exactly when it is a function.

```lean
inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

def Term.isValue : Term -> Bool
  | .lam _ _ => true
  | _ => false

#eval (Term.lam "x" (Term.var "x")).isValue
#eval (Term.var "x").isValue
#eval (Term.app (Term.lam "x" (Term.var "x")) (Term.var "y")).isValue
```

Output:

```text
true
false
false
```

## What Lean does

Lean compiles the code you run with `#eval`. Ordinary function calls use **call by value**. Lean evaluates the argument before entering the function. The operators `&&` and `||` skip their second argument when the first already decides the result. An `if` expression evaluates only the chosen branch.

Here `dbg_trace` prints a message when Lean evaluates that part of the expression.

```lean
def double (x : Nat) : Nat := dbg_trace "inside double"; x + x
#eval double (dbg_trace "argument"; 3 + 4)
#eval false && (dbg_trace "right side"; true)
#eval if true then 1 else (dbg_trace "else branch"; 2)
```

Output:

```text
argument
inside double
14
false
1
```

In this run, `argument` appears once, before `inside double`, even though `double` uses `x` twice. Neither skipped expression prints a message. The compiler can remove unused computations, so other examples may leave out a trace.

## Why simple types rule out Ω

Ω uses `x x`, a variable applied to itself. With simple function types, the input type of `x` would have to be the entire type of `x`. Here is an attempt (**wrong on purpose**):

```text
def selfApply (x : Nat -> Nat) : Nat := x x
```

Lean says:

```text
error: Application type mismatch: The argument
  x
has type
  Nat → Nat
but is expected to have type
  Nat
in the application
  x x
```

The type `Nat -> Nat` accepts a `Nat`, but the argument `x` is a function. For any simple function type `A -> B`, the input type `A` is only a part of `A -> B`, so the two cannot be equal. That rules out the self-application in Ω with these types. The lambda calculus of this topic has **no types**, which is why it has Ω. In the next lesson we write numbers as functions with the types Lean demands.

## What to take away

- To compute a whole term, repeat `step`. A fuel number makes sure that the recursion ends. `none` from `normalize` only says "not finished within the fuel".
- Normal order puts arguments in unevaluated and reduces inside functions. Call by value computes the argument first, and does not reduce inside functions. Call by value can stop at a function whose body still contains redexes, so its result is not always a normal form. Of these two strategies, only normal order is guaranteed to find a normal form whenever one exists.
- A value is a function: `λx. t`. A variable or an application is not.
- Lean works by value, but `&&`, `||` and `if` compute only what they need.
- With simple function types, a function cannot take itself as an argument, as Ω requires.
