This task is a small interpreter for programs with **statements**. A statement does not have a value; it changes the machine: the variables and the printed output. In Lean nothing is changed in place, so `exec` takes a machine and gives a **new** one. The code defines:

- `Expr`: numbers, names, `add`, `sub`, `mul` and `less`, which is `1` if the left value is smaller than the right value and `0` otherwise. Expressions can read variables, but never change them.
- `Stmt`: `skip` (does nothing), `assign x e` (set the variable `x` to the value of `e`), `print e` (add the value of `e` to the output), `seq a b` (first `a`, then `b`), `ifElse c t f`, `repeatN e body` and `whileLoop c body`.
- `Machine`, with the variables `vars` (a list of pairs) and the printed numbers `out`, in the order in which they were printed, the first one first. `Machine.get m x` gives the value of the variable `x`, or `0` if it was never set.

Write these functions, each one on top of the former ones.

1. `Expr.eval m e` is the value of `e` in the machine `m`.
2. `Machine.set m x v` is the machine `m` with the variable `x` set to `v`. Afterwards `get x` gives `v`, every other variable is unchanged, and the output is unchanged.
3. `exec fuel s m` runs the statement `s` in the machine `m`. It gives `some` of the new machine, or `none` if the fuel is used up. The fuel works like this: `exec 0` is always `none`. In `exec (n + 1) s m` every statement inside `s` is run with the smaller fuel `n`. The rules for the seven statements:
   - `skip` gives `m`.
   - `assign x e` sets `x` to the value of `e` in `m`.
   - `print e` appends the value of `e` (in `m`) to the output.
   - `seq a b` runs `a` in `m`, then `b` in the machine that `a` gave. If `a` gives `none`, the result is `none`.
   - `ifElse c t f` runs `t` if the value of `c` is not `0`, otherwise `f`.
   - `whileLoop c body`: if the value of `c` is `0`, the result is `m`. Otherwise run `body` in `m`, and then run the same `whileLoop c body` in the machine that `body` gave. Both runs use the fuel `n`.
   - `repeatN e body`: let `k` be the value of `e` in `m`, read **once**. If `k` is `0` or smaller, the result is `m`. Otherwise run `body` in `m`, and then run `repeatN (num (k - 1)) body` in the machine that `body` gave. Both runs use the fuel `n`.
4. `runProgram s` runs `s` in `Machine.empty` (no variables, no output) with the fuel `200`. It gives `some` of the output, or `none` if the fuel is used up.
5. `Stmt.assigned s` lists the names that `assign` sets anywhere in `s`, each name **once**, in the order of their first appearance when `s` is read from top to bottom (`ifElse c t f`: first `t`, then `f`).

Example: `x := 3; while x { print x; x := x - 1 }` prints `[3, 2, 1]`.

The examples and hints use some names from the tests. `x`, `y` and `n` are `Expr.var "x"`, `Expr.var "y"` and `Expr.var "n"`, and `k v` is `Expr.num v`. `start x0 y0` is a machine with `x` set to `x0`, `y` set to `y0` and no output. `view` shows the result of `exec`: it turns `some m` into `some ([m.get "x", m.get "y", m.get "n"], m.out)` and keeps `none`. Four programs have names too: `countdown` is the example above, `onceRead` is `n := 3; repeat n { n := n + 1; print n }`, `forever` is `while 1 { skip }`, and `factorial` is `n := 5; y := 1; while 0 < n { y := y * n; n := n - 1 }; print y`. You do not have to define any of them.
