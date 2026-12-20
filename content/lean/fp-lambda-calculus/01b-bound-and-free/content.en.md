## Where does a name come from?

Look at the term `λx. x y`. The name `x` is the parameter of the function: it stands for the argument the function gets. The name `y` is not introduced anywhere in the term. It must come from outside, like an input.

```figure
{"type":"cells","alt":"The term lambda x, x y split into three cells. The cell lambda x is the binder, the cell x is bound by it, the cell y is free.","rows":[{"label":"λx. x y","items":["λx.","x","y"],"above":["binder","bound","free"],"on":[1]}],"caption":"The marked `x` belongs to `λx`. The `y` belongs to nobody in this term."}
```

Here are the words for it:

- **λx** is a *binder*: it introduces the name `x` for its body.
- An occurrence of `x` in the body of `λx` is **bound**. It belongs to the nearest binder with that name around it.
- An occurrence that no binder of its name encloses is **free**.
- A term without free variables is **closed**. It is complete in itself, like a function that needs nothing from outside.

| term | free variables |
|---|---|
| `x` | `x` |
| `λx. x` | none, the term is closed |
| `λx. y` | `y` |
| `λx. x y` | `y` |
| `(λx. x) x` | `x`: the second `x` is outside the function |
| `λx. λy. x z` | `z` |

Check the fifth line. The first `x` is bound by `λx`. The argument `x` at the end is not inside the body of `λx`, so nothing binds it.

## Free variables in Lean

The function `freeVars` collects the free names. We decide that **each name appears once, in the order in which it first occurs, reading the term from left to right**. This makes the result exact:

- A variable `x` has the free name `x`.
- A function `λx. b` has the free names of `b`, except `x`, because `λx` binds it.
- An application has the free names of the function part, then the free names of the argument that are not in the list yet.

```lean
inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

open Term

def Term.freeVars : Term -> List String
  | .var x => [x]
  | .lam x b => b.freeVars.filter (fun y => y != x)
  | .app f a => f.freeVars ++ a.freeVars.filter (fun y => !f.freeVars.contains y)

#eval (lam "x" (app (var "x") (var "y"))).freeVars
#eval (app (lam "x" (var "x")) (var "x")).freeVars
#eval (app (app (var "b") (var "a")) (var "b")).freeVars
#eval (lam "x" (lam "y" (app (var "x") (var "z")))).freeVars
```

Output:

```text
["y"]
["x"]
["b", "a"]
["z"]
```

`xs.filter p` keeps the elements for which `p` is `true`. `xs.contains y` is `true` when `y` is in the list `xs`, and `!` means "not". In the last arm, the argument's names are filtered so that a name that is already in `f.freeVars` is not added a second time. The third term is `b a b`: the name `b` is free twice but appears once, at its first position.

## Shadowing: the nearest binder wins

What if two binders have the same name? In `λx. λx. x`, the last `x` belongs to the **inner** binder. The outer `x` is still there, but nothing can reach it any more. We say the inner binder **shadows** the outer one.

```figure
{"type":"cells","alt":"The term lambda x, open bracket, lambda x, x, close bracket, x. The first lambda x is the outer binder. The x inside the inner function belongs to the inner binder. The last x belongs to the outer binder.","rows":[{"label":"λx. (λx. x) x","items":["λx.","(","λx.","x",")","x"],"above":["outer","","inner","inner","","outer"],"on":[2,3]}],"caption":"The `x` inside the brackets belongs to the inner binder, the `x` after the brackets to the outer one."}
```

Lean works the same way. In this example, the argument `x + 1` is outside the inner function, so it is the outer `x`. The `x` in `x * 10` is the inner one:

```lean
#eval (fun x => (fun x => x * 10) (x + 1)) 4
```

Output:

```text
50
```

With `x = 4` the argument is `5`, and the inner function turns it into `50`. This is the shadowing rule that `freeVars` uses: in `λx. (λx. x) x` the term has no free variable, because the last `x` is inside the body of the outer `λx`.

## The name of a bound variable does not matter

`λx. x` and `λy. y` are the same function: both give back their argument. The same holds in Lean, `fun x => x + 1` and `fun y => y + 1` do the same. Renaming a binder together with all the occurrences it binds does not change the meaning. This is called **alpha equivalence** (named after α, the first Greek letter. The next lessons meet β).

Be careful: you may not rename into a name that is already used free in the body. `λx. x y` is the same function as `λz. z y`, but **not** the same as `λy. y y`: the free `y` would become bound.

Lean's `==` on `Term` compares the names letter by letter. It knows nothing about alpha equivalence:

```lean
inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

open Term

#eval lam "x" (var "x") == lam "y" (var "y")
#eval lam "x" (var "x") == lam "x" (var "x")
```

Output:

```text
false
true
```

So two terms that mean the same can be different values in Lean. Later lessons and exercises have to be careful about this: after a renaming, a test with `==` can fail even though the term is right.

## What to take away

- A binder `λx` makes the occurrences of `x` in its body **bound**. Other occurrences are **free**. A term with no free variable is **closed**.
- The nearest binder wins, so an inner `λx` **shadows** an outer `λx`.
- `freeVars` has one arm per form: the lambda arm removes its own parameter.
- Bound names can be renamed without changing the meaning (alpha equivalence), but never to a name that is free in the body.
- `==` on terms compares names, so it does not see alpha equivalence.
