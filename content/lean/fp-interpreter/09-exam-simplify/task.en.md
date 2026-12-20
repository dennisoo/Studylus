A compiler improves the programs that it translates. This task builds a small optimizer for arithmetic expressions with whole numbers. The code defines `Expr`: numbers, names (`var`), negation (`neg`), sum (`add`) and product (`mul`). Write four functions.

1. `Expr.eval env e` is the value of `e`. `env` is a list of pairs `(name, number)`; the first pair with a name counts, and a name that is not there has the value `0`.
2. `Expr.size e` is the number of nodes of the tree: every `num`, `var`, `neg`, `add` and `mul` counts as one.
3. `e.subst x r` is `e` where every `var x` is replaced by the expression `r`. The inserted `r` is not searched again.
4. `Expr.simplify e` rewrites `e` **bottom-up**: first simplify the parts of the node, then look at the node with its simplified parts. Use the **first** rule from this list that fits and **do not simplify the result again**. If no rule fits, rebuild the node from the simplified parts. Here `a`, `b` are numbers, `s` is any expression:
   - `neg (num a)` becomes `num (-a)`
   - `neg (neg s)` becomes `s`
   - `add (num a) (num b)` becomes `num (a + b)`
   - `add (num 0) s` and `add s (num 0)` become `s`
   - `mul (num a) (num b)` becomes `num (a * b)`
   - `mul (num 0) s` and `mul s (num 0)` become `num 0`
   - `mul (num 1) s` and `mul s (num 1)` become `s`

   The rules never reorder or regroup anything: `add (add (num 1) x) (num 2)` stays as it is.

The tests also check that `simplify` keeps the value, never makes the expression bigger, and gives the same result when applied twice.

The examples and hints use some short names from the tests: `x` is `Expr.var "x"`, `y` is `Expr.var "y"`, and `n k` is `Expr.num k`. Three expressions have names too: `s1` is `1 * x + y * 0`, `s6` is `-(1 * x)`, and `s7` is `(x + 0) * (2 * 3 + -(-y))`. You do not have to define any of them.
