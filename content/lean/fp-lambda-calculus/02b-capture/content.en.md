## A call that goes wrong

Take the term `(λx. λy. x) y`. The function `λx. λy. x` gives back its first argument and ignores the second. Here the first argument is the variable `y`, a free `y` that comes from outside. So the result should be a function that ignores its argument and returns that outside `y`.

The substitution of the last lesson does this: it puts `y` in place of `x` in `λy. x`, and gets `λy. y`. But this is the identity function. It does something else!

```figure
{"type":"steps","alt":"The wrong way to call lambda x, lambda y, x with the free variable y: putting y in directly gives lambda y, y, the identity.","steps":[{"text":"(λx. λy. x) y","mark":"(λx. λy. x) y","note":"the argument y is a free variable"},{"text":"λy. y","note":"wrong: the free y was put under λy and is now bound by it"}]}
```

```figure
{"type":"steps","alt":"The right way: rename the inner binder to y prime first, then put y in. The result is lambda y prime, y, and the free y stays free.","steps":[{"text":"(λx. λy. x) y","mark":"λy. x","note":"first rename the inner binder, y is only a name there"},{"text":"(λx. λy'. x) y","mark":"(λx. λy'. x) y","note":"now put y in for x"},{"text":"λy'. y","note":"right: the free y stays free"}]}
```

The free `y` that we put in was **captured** by the binder `λy`. This is called **variable capture**. Run the simple version of the last lesson to see it:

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

#eval ((lam "y" (var "x")).subst "x" (var "y")).render
```

Output:

```text
"(fun y => y)"
```

This output is **wrong** on purpose here: the free `y` has become bound. A substitution must never do this.

## The repair: rename the binder first

The name of a bound variable does not matter (alpha equivalence). So before we go under a binder `λy`, we can rename it to a name that is not in the way: not free in `r`, and not free in the body. Then no free variable of `r` can be captured.

We need a **fresh name**. The function `freshName x used` tries `x`, then `x'`, then `x''`, and so on, and returns the first name that is not in the list `used`:

```lean
def freshName (x : String) (used : List String) : String :=
  let names := (List.range (used.length + 1)).map (fun n => x ++ String.join (List.replicate n "'"))
  (names.find? (fun y => !used.contains y)).getD x

#eval freshName "y" ["a"]
#eval freshName "y" ["y"]
#eval freshName "y" ["y", "y'"]
```

Output:

```text
"y"
"y'"
"y''"
```

Step by step: `List.range n` is `[0, 1, ..., n - 1]`. `List.replicate n "'"` is a list with `n` copies of the text `'`, and `String.join` glues a list of texts together. So the candidates are `x`, `x'`, `x''`, ... **There are `used.length + 1` of them.** The list `used` has `used.length` entries, so at most that many of the candidates can be in it, and at least one candidate is free: the search always succeeds. `xs.find? p` gives the first element for which `p` is `true`, as `some`, or `none`. The last `getD x` only makes Lean happy about the `none` case, it is never used.

## Why Lean rejects the obvious function

The idea is to rename first, then continue with the renamed body. Written directly (it uses `Term`, `freeVars` and `freshName` from above):

```text
def Term.substRename (t : Term) (x : String) (r : Term) : Term :=
  match t with
  | .var y => if y == x then r else .var y
  | .app f a => .app (f.substRename x r) (a.substRename x r)
  | .lam y b =>
    if y == x then .lam y b
    else
      let y' := freshName y (x :: r.freeVars ++ b.freeVars)
      .lam y' ((b.substRename y (.var y')).substRename x r)
```

Lean says:

```text
error: fail to show termination for
  Term.substRename
with errors
failed to infer structural recursion:
Cannot use parameter t:
  failed to eliminate recursive application
    (b.substRename y (var y')).substRename x r
Cannot use parameter r:
  failed to eliminate recursive application
...
```

This code is **wrong on purpose**: it is the function Lean refuses (the message is shortened). It names the call it cannot accept. The call `(b.substRename y (.var y')).substRename x r` is made on a term that was just built. It is not a part of `t`, so the recursion is not structural. The function does end, but Lean cannot see it without a measure.

## All at once: a list of replacements

There is a way that keeps the recursion structural. We do the renaming and the replacing **in one walk**. The function carries a list of pairs, `(name, term)`, meaning "replace each free `name` by its `term`, all at once". Going under a binder `λx`, we pick a fresh name `x'` and put the pair `(x, var x')` in front of the list. In the body, every free `x` is now replaced by `x'`, and the other names are replaced as before. The body `b` is never rebuilt before the call, so the call is on a part of the input. For the example of this lesson, the walk looks like this:

```figure
{"type":"steps","alt":"The substitution of y for x in lambda y, x, written as the list of replacements. The binder y is renamed to y prime and a pair y to y prime is put in front. Then x is looked up and becomes y.","steps":[{"text":"substAll [(x, y)] (λy. x)","mark":"(λy. x)","note":"the replacement y has a free y: the binder y is in its way"},{"text":"λy'. substAll [(y, y'), (x, y)] x","mark":"[(y, y'), (x, y)] x","note":"the binder became y', and the pair for the old y is first in the list"},{"text":"λy'. y","note":"x is found in the second pair and becomes y"}]}
```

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

#eval ((lam "y" (var "x")).subst "x" (var "y")).render
#eval ((lam "x" (var "x")).subst "x" (var "y")).render
#eval ((lam "z" (var "x")).subst "x" (var "y")).render
#eval ((lam "y" (app (var "x") (var "y"))).subst "x" (app (var "y") (var "y'"))).render
```

Output:

```text
"(fun y' => y)"
"(fun x => x)"
"(fun z => y)"
"(fun y'' => ((y y') y''))"
```

The pieces:

- `Prod String Term` is a pair of a name and a term, written `(name, term)`. `lookupName env x` searches the list of pairs for the first pair with name `x` and gives its term. If there is none, the name stays: `.var x`.
- `used` is the list of all names that are free in the **result** of the substitution into `λx. b`. For each free variable `y` of the whole function, `lookupName env y` is what `y` becomes, and its free variables are added. `flatten` joins a list of lists into one list. The new binder must not be one of these names.
- The new pair `(x, .var x')` is first in the list, so it wins over an older pair for `x`. This is the shadowing rule, and it also handles the case `x' = x` (when nothing was in the way).
- `Term.subst t x r` is the special case with one pair.

Look at the four results. The first is the example of this lesson: `λy'. y`. The second keeps `λx. x`, because `x` is bound there. In the third nothing is in the way, so `z` stays `z`. In the fourth, `r` is `y y'`. Both `y` and `y'` are in the way, so the binder becomes `y''`.

## What to take away

- Substituting a term with free variables under a binder can **capture** them and change the meaning.
- The repair is to rename the binder to a fresh name first. Bound names are only names (alpha equivalence).
- `freshName` tries `x`, `x'`, `x''`, ...: `used.length + 1` candidates always contain a free one.
- A function that renames and then recurses on the new term is not structural. Carrying a list of replacements and doing everything in **one pass** is.
- From now on, `Term.subst t x r` means this safe version. The result is unique only up to alpha equivalence: another fresh name would be as good.
