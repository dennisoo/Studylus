Write `Term.subst t x r`, the **substitution** `t[x := r]` of the lesson: the term `t` in which every **free** occurrence of the variable `x` is replaced by the term `r`. The type `Term` is in the starter code.

Follow the rules of the lesson:

1. The variable `x` becomes `r`. A variable with another name stays.
2. In an application, replace in both parts.
3. A function `λy. b` whose parameter `y` is called `x` stays as it is: inside it, `x` means the parameter. A function with another parameter name gets the replacement in its body.

You may assume that **`r` is closed** (it has no free variables), so you do not have to worry about capture. The tests only use closed terms for `r`.

Examples (`λ`-notation): `(x x)[x := λy. y]` is `(λy. y) (λy. y)`. `(λx. x)[x := λy. y]` is `λx. x`. `(λz. z x)[x := λy. y]` is `λz. z (λy. y)`.

The tests build terms with three short helpers, `v x` for `Term.var x`, `lam x b` for `Term.lam x b` and `ap f a` for `Term.app f a`. Two terms have names in the tests: `idy` is `λy. y`, and `selfApp` is `λz. z z`. You do not have to define any of them.
