## Calling a function means putting the argument in

What happens when you call `fun x => x + x` with `3`? You take the body, `x + x`, and put `3` in place of every `x`. The result is `3 + 3`. This is the whole idea of a function call. The lambda calculus has nothing else.

```figure
{"type":"steps","alt":"The call of the function that adds x to itself with the argument 3 becomes 3 plus 3 and then 6.","steps":[{"text":"(fun x => x + x) 3","mark":"(fun x => x + x) 3","note":"put 3 in for x in the body"},{"text":"3 + 3","mark":"3 + 3"},{"text":"6"}]}
```

The same works for terms. Here the argument is itself a function, and the call happens twice:

```figure
{"type":"steps","alt":"The term lambda x, x x applied to lambda y, y becomes lambda y, y applied to lambda y, y and then lambda y, y.","steps":[{"text":"(λx. x x) (λy. y)","mark":"(λx. x x) (λy. y)","note":"put (λy. y) in for both x"},{"text":"(λy. y) (λy. y)","mark":"(λy. y) (λy. y)","note":"call again: put (λy. y) in for y"},{"text":"λy. y"}]}
```

Nothing is stored and nothing changes. A new term is built, in which the argument stands in the place of the parameter. Imperative programmers often think of a call as "copy the argument into a variable". Here it is plain text replacement.

## Substitution

Putting a term in place of a name is called **substitution**. We write `t[x := r]` for "the term `t`, with `r` in place of the free occurrences of `x`". Only *free* occurrences are replaced: bound ones belong to a binder and are another thing, as the last lesson showed. The rules follow the three forms of a term:

| the term `t` | `t[x := r]` |
|---|---|
| the variable `x` | `r` |
| another variable `y` | `y` |
| an application `f a` | `f[x := r] a[x := r]` |
| a function `λx. b` with the same name | `λx. b`: unchanged |
| a function `λy. b` with another name | `λy. b[x := r]` |

The fourth line is the shadowing rule. Inside `λx. b`, the name `x` means the parameter of this function, so the `x` we wanted to replace is hidden. We stop there.

For example, calling `(λx. x) a` gives `x[x := a]`, which is `a`. But calling `(λx. λx. x) a` gives `(λx. x)[x := a]`, and this is `λx. x` again: the inner binder shadows `x`.

## Substitution in Lean

Here are the rules as a function. It takes the term `t` first, so that you can write `t.subst x r`. After `t` come the name `x` and the replacement `r`.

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

def Term.subst (t : Term) (x : String) (r : Term) : Term :=
  match t with
  | .var y => if y == x then r else .var y
  | .app f a => .app (f.subst x r) (a.subst x r)
  | .lam y b => if y == x then .lam y b else .lam y (b.subst x r)

def idy : Term := lam "y" (var "y")

#eval ((app (var "x") (var "x")).subst "x" idy).render
#eval ((lam "x" (var "x")).subst "x" idy).render
#eval ((lam "z" (app (var "z") (var "x"))).subst "x" idy).render
#eval ((var "w").subst "x" idy).render
```

Output:

```text
"((fun y => y) (fun y => y))"
"(fun x => x)"
"(fun z => (z (fun y => y)))"
"w"
```

Read the results:

1. Both `x` were replaced.
2. `λx. x` is unchanged: its `x` is bound.
3. Under the binder `z` the `x` is free and is replaced.
4. A variable with another name stays.

The recursion is structural. Every recursive call is on `f`, `a` or `b`, which are parts of `t`, so Lean accepts it with no extra work.

## One call: the beta step

A **redex** (the word comes from *reducible expression*) is a function that is applied to an argument: `(λx. b) a`. Calling it means replacing it by `b[x := a]`. This step is called **beta reduction**. It is the only computing step of the lambda calculus. As a function on one term:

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

def Term.subst (t : Term) (x : String) (r : Term) : Term :=
  match t with
  | .var y => if y == x then r else .var y
  | .app f a => .app (f.subst x r) (a.subst x r)
  | .lam y b => if y == x then .lam y b else .lam y (b.subst x r)

def Term.beta : Term -> Option Term
  | .app (.lam x b) a => some (b.subst x a)
  | _ => none

def selfApply : Term := lam "x" (app (var "x") (var "x"))
def idy : Term := lam "y" (var "y")

#eval ((app selfApply idy).beta).map Term.render
#eval ((var "x").beta).map Term.render
```

Output:

```text
some "((fun y => y) (fun y => y))"
none
```

`beta` returns an `Option`: it is `some` of the new term when the term at the top is a redex, and `none` when it is not. The pattern `.app (.lam x b) a` only matches an application whose function part is a lambda. `Option.map` applies a function to the content of a `some` and leaves `none` alone.

## A warning

This `subst` has a hidden condition. It is right when the term `r` has **no free variables** (is closed), as in all examples above. The next lesson shows what goes wrong when `r` has free variables, and how to repair it.

## What to take away

- Calling a function means substitution: the argument is put in place of the free occurrences of the parameter. Nothing is changed or stored.
- `t[x := r]` replaces only the free `x`. At a binder with the same name, we stop.
- A redex is `(λx. b) a`, and one beta step turns it into `b[x := a]`.
- This simple `subst` works when `r` is closed.
