## Computing means rewriting

In the last lessons you saw one kind of computation: a function applied to an argument is replaced by its body with the argument put in. That is **beta reduction**, and the calculus has nothing else. Here is a term that uses it twice:

```figure
{"type":"steps","alt":"The term lambda x, lambda y, x applied to a and then to b is rewritten twice: first to lambda y, a applied to b, then to a.","steps":[{"text":"((λx. λy. x) a) b","mark":"(λx. λy. x) a","note":"the redex: a function applied to a"},{"text":"(λy. a) b","mark":"(λy. a) b","note":"put a in for x. Now another redex"},{"text":"a","note":"put b in for y. The body is a, no y in it"}]}
```

In an imperative language, a computation changes variables step by step. Here nothing is changed: the **term itself is rewritten** until nothing is left to do.

Some words:

- A **redex** is a function applied to an argument: `(λx. b) a`.
- One **beta step** replaces a redex by `b[x := a]`. We write `t → u` when one step turns `t` into `u`.
- A term without a redex is in **normal form**: there is nothing left to compute. `a` is in normal form, and so is `λx. x`.

Redexes can also hide **inside** a function. `λx. (λy. y) x` is not in normal form, because its body contains the redex `(λy. y) x`. The full calculus also reduces inside function bodies.

## More than one redex

A term can have several redexes at once. In `(λx. x) ((λy. y) z)`, the whole term is a redex, and the argument `(λy. y) z` is another one. Which one should we reduce first? Try both:

```figure
{"type":"steps","alt":"Reducing the outer redex first: the term becomes lambda y, y applied to z, and then z.","steps":[{"text":"(λx. x) ((λy. y) z)","mark":"(λx. x) ((λy. y) z)","note":"outer redex first"},{"text":"(λy. y) z","mark":"(λy. y) z"},{"text":"z"}]}
```

```figure
{"type":"steps","alt":"Reducing the inner redex first: the term becomes lambda x, x applied to z, and then z.","steps":[{"text":"(λx. x) ((λy. y) z)","mark":"(λy. y) z","note":"inner redex first"},{"text":"(λx. x) z","mark":"(λx. x) z"},{"text":"z"}]}
```

Both ways end in `z`. The **Church-Rosser theorem** explains why. Start with one term and follow two paths of zero or more beta steps each. From the two terms you reach, you can always take zero or more beta steps to reach a common term. Here we count terms as the same if they differ only in the names of bound variables. We do not prove the theorem here.

What if both paths already end in normal forms? Neither term can take another step, so they must already be the same up to renaming bound variables. A term therefore has **at most one normal form**.

## But the order can decide whether it ends

Not every term has a normal form. The most famous one is Ω (omega):

```text
Ω = (λx. x x) (λx. x x)
```

It is a redex. Put the argument `λx. x x` in for `x` in `x x`, and you get `(λx. x x) (λx. x x)`: the same term. A step gives `Ω` back, forever.

```figure
{"type":"steps","alt":"Omega is rewritten to itself again and again.","steps":[{"text":"(λx. x x) (λx. x x)","mark":"(λx. x x) (λx. x x)","note":"put the argument in for both x"},{"text":"(λx. x x) (λx. x x)","mark":"(λx. x x) (λx. x x)","note":"the same term again"},{"text":"(λx. x x) (λx. x x)","note":"and again, without end"}]}
```

Now take `(λx. z) Ω`, where `z` is a free variable. It has two redexes. If we reduce the outer one, the answer is at once `z`, because the function throws its argument away. If we always reduce the inner `Ω` first, we never finish. **Both orders are allowed, but only one of them ends.**

```figure
{"type":"steps","alt":"The term lambda x, z applied to omega, reducing the outer redex first: the result is z.","steps":[{"text":"(λx. z) Ω","mark":"(λx. z) Ω","note":"outer redex first: the function throws its argument away"},{"text":"z","note":"normal form, done"}]}
```

```figure
{"type":"steps","alt":"The term lambda x, z applied to omega, reducing omega first: the same term comes back every time.","steps":[{"text":"(λx. z) Ω","mark":"Ω","note":"inner redex first: Ω becomes Ω"},{"text":"(λx. z) Ω","mark":"Ω","note":"the same term again"},{"text":"(λx. z) Ω","note":"and again, without end"}]}
```

## Normal order

A safe rule is **normal order**: always reduce the **leftmost outermost** redex, the one that starts furthest to the left. It is never inside another redex. A second theorem says that if a term has a normal form, normal order finds it in finitely many steps. We do not prove this either.

In `(λx. z) Ω` the leftmost redex is the whole term, so normal order gives `z` at once.

## One step in Lean

`step` finds the leftmost outermost redex and reduces it. It returns `none` if there is no redex, which means the term is in normal form. The arms are in this order:

1. An application whose function part is a lambda is a redex. Reduce it with `subst`.
2. Another application: try to step in the function part first, because it is further left. If that fails, try the argument.
3. A function: step in its body.
4. A variable has no redex.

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

def example1 : Term := app (app (lam "x" (lam "y" (var "x"))) (var "a")) (var "b")
def example2 : Term := app (lam "x" (var "x")) (app (lam "y" (var "y")) (var "z"))

#eval example1.step.map Term.render
#eval (example1.step.bind Term.step).map Term.render
#eval (example1.step.bind Term.step).bind Term.step
#eval example2.step.map Term.render
#eval (lam "w" (app (lam "x" (var "x")) (var "w"))).step.map Term.render
```

Output:

```text
some "((fun y => a) b)"
some "a"
none
some "((fun y => y) z)"
some "(fun w => w)"
```

Read the results. The first two lines are the two steps of the first figure of this lesson. After them, `a` has no redex, so `step` gives `none`. The fourth line shows normal order on `example2`: the outer redex goes first. The fifth shows a step inside a function body.

`Option.bind` is like `map`, but the function itself returns an `Option`: `o.bind f` is `none` when `o` is `none`, and `f x` when `o` is `some x`. Here it lets us do `step` again on the result of `step`.

The function `step` is structural: every recursive call is on `f`, `a` or `b`. And `subst` is the safe one from the last lesson, so renaming of bound variables happens when it is needed.

## What to take away

- A redex is `(λx. b) a`. A beta step replaces it by `b[x := a]`. A term with no redex is in normal form.
- By the Church-Rosser theorem, any two paths that reach a normal form reach the same one up to renaming bound variables.
- The order can decide whether the computation ends: `(λx. z) Ω` ends if the outer redex goes first, and never if `Ω` does.
- Normal order always takes the leftmost outermost redex, and it finds a normal form whenever there is one.
- In Lean, `step : Term -> Option Term` does one such step; `none` means normal form.
