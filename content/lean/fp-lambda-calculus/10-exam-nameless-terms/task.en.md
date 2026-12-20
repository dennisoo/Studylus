In a **nameless** term (also called de Bruijn form), bound variables have no names. A bound variable is a number: the number of binders between it and its own binder, so `0` means the nearest binder around it. Free variables keep their names. The starter code has the type `Term` and the type `Nameless` for such terms.

For example, `λx. λy. x` is `lam (lam (bound 1))`: from the `x`, there is one binder (`λy`) in between. And `λx. λy. y` is `lam (lam (bound 0))`. With shadowing, `λx. λx. x` is `lam (lam (bound 0))`: the inner binder is the nearest.

```figure
{"type":"tree","alt":"The nameless term for lambda x, lambda y, x y: a function node, a function node, an application, and two variables with the numbers 1 and 0.","trees":[{"title":"λx. λy. x y","root":["lam#a",["lam#b",["app","bound 1","bound 0"],null],null]}],"caption":"The `x` has one binder between it and `λx`. The `y` has none."}
```

The starter provides two helpers.

- `findIndex names x` returns the position of the first `x` in the list `names`, counting from `0`, or `none` if it is not there. `findIndex ["a", "b", "a"] "a"` is `some 0`.
- `Nameless.isClosed n` returns `true` if `n` has no `free` variable and every `bound i` has at least `i + 1` binders around it, so `lam (bound 0)` is closed, and `bound 0` and `lam (bound 1)` are not.

**Step 1.** `Term.toNameless ctx t`: turn `t` into a nameless term. The list `ctx` has the names of the binders that surround `t`, the nearest one first. So `Term.toNameless [] t` converts a whole term. A variable that is in `ctx` becomes `bound i`, with `i` its position in `ctx`. A variable that is not in `ctx` becomes `free` with its name.

**Step 2.** `Nameless.toTerm depth n`: turn `n` back into a `Term`, where `depth` is the number of binders around `n`. A binder with `d` binders around it gets the name `"x" ++ toString d`, so the outermost binder is `x0`. A `bound i` at depth `d` is the variable of the binder with `d - 1 - i` binders around it. A `free` variable keeps its name. You may assume that every `bound i` has `i < depth`.

For `toTerm` and `canonical`, assume that no free variable has a name of the form `x0`, `x1`, and so on. Otherwise a new binder could capture a free variable.

**Step 3.** Two functions built from the earlier ones. `Term.alphaEq a b`: `true` if `a` and `b` are the same up to renaming of bound variables, decided by comparing the nameless terms. `Term.canonical t`: `t` with all bound variables renamed as in step 2 (outermost binder `x0`, and so on).

The tests build terms with three short helpers, `v x` for `Term.var x`, `lam x b` for `Term.lam x b` and `ap f a` for `Term.app f a`. You do not have to define them.
