Write `Term.render`, which turns a term of the lambda calculus into text that looks like Lean code. The type `Term` is in the starter code.

- A variable is just its name: the variable `x` gives `x`.
- A function is the text `(fun `, then the parameter name, then ` => `, then the body rendered, then `)`.
- An application is the text `(`, then the function part rendered, then one space, then the argument rendered, then `)`.

Functions and applications always get their own brackets, so the result needs no reading rules. For the term `(λx. x) y` the result is `((fun x => x) y)`, and for `λx. λy. x` it is `(fun x => (fun y => x))`.

The tests build terms with three short helpers, `v x` for `Term.var x`, `lam x b` for `Term.lam x b` and `ap f a` for `Term.app f a`. You do not have to define them. A test like `Term.render (ap (v "f") (v "x"))` has to give `"(f x)"`.
