An arithmetic expression over whole numbers (`Int`) has one unknown `x`. It is built from numbers (`lit`), the unknown (`var`), a minus sign (`neg`), a sum (`add`) and a product (`mul`). The code defines the type `Expr`.

All functions below are folds of `Expr`. Solve the parts in order.

1. Write `Expr.fold`. It has one parameter per constructor, in the order `lit`, `var`, `neg`, `add`, `mul`. `var` has no fields, so its parameter is a plain value of type `β`.
2. `Expr.eval x e`: the value of `e` when the unknown has the value `x`. `Expr.eval 4 (Expr.add (Expr.lit 2) (Expr.mul (Expr.lit 3) Expr.var))` is `14`.
3. `Expr.render e`: the expression as text, fully in brackets: `lit n` is `toString n`, `var` is `"x"`, `neg a` is `"(-" ++ a ++ ")"`, `add a b` is `"(" ++ a ++ " + " ++ b ++ ")"` and `mul a b` is `"(" ++ a ++ " * " ++ b ++ ")"`. The first expression above is `"(2 + (3 * x))"`.
4. `Expr.usesVar e`: `true` if `x` occurs anywhere in `e`.
5. `Expr.subst r e`: the expression `e`, in which every `var` is replaced by the expression `r`. Here the result of the fold is an `Expr` again, and the constructors themselves are good replacements for the parts that do not change.

Use `Expr.fold` in parts 2 to 5, with no `match` and no recursive call of your own.
