A **formula** of propositional logic is built from names (`var`), negation (`neg`), "and" (`conj`), "or" (`disj`) and "implies" (`imp`). The code defines the type `Formula` and `Assignment`, a list of pairs `(name, truth value)`. Write these five functions. They can build on each other.

1. `Formula.eval asg f` gives the truth value of `f` when the names have the values in `asg`. The first pair with a name counts. A name that is not in `asg` counts as `false`. `imp a b` is true unless `a` is true and `b` is false.
2. `Formula.vars f` lists the names in `f`, each **once**, in the order in which they first occur when `f` is read from left to right (`imp a b`: first `a`, then `b`).
3. `assignments names` lists **all** assignments for the list of different names, each assignment with the names in the order of the list. For every name `true` comes before `false`, and the first name changes slowest: `assignments ["p", "q"]` is
   `[[("p", true), ("q", true)], [("p", true), ("q", false)], [("p", false), ("q", true)], [("p", false), ("q", false)]]`. For no names there is exactly one assignment, the empty one: `assignments []` is `[[]]`.
4. `Formula.isTautology f` is `true` if `f` is true under every assignment of its names.
5. `Formula.equivalent f g` is `true` if `f` and `g` have the same truth value under every assignment of the names of **both** formulas.

The examples and hints use some formulas that are defined in the tests: `p` is `var "p"` and `q` is `var "q"`. `pq` is `p implies q`, `excluded` is `p or (not p)`, and `contra` is `(not q) implies (not p)`. You do not have to define them.
