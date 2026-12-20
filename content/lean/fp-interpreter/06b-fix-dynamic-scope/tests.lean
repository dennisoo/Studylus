def two : Expr := .num 2
-- let x = 1 in let f = (fn y => x + y) in let x = 10 in f 5
def scopeDemo : Expr := .letIn "x" (.num 1) (.letIn "f" (.fn "y" (.add (.var "x") (.var "y"))) (.letIn "x" (.num 10) (.call (.var "f") (.num 5))))
-- let add = (fn a => fn b => a + b) in (add 1) 2
def curried : Expr := .letIn "add" (.fn "a" (.fn "b" (.add (.var "a") (.var "b")))) (.call (.call (.var "add") (.num 1)) (.num 2))
-- let k = 7 in let g = (fn z => z + k) in let h = (fn k => g k) in h 1
def nested : Expr := .letIn "k" (.num 7) (.letIn "g" (.fn "z" (.add (.var "z") (.var "k"))) (.letIn "h" (.fn "k" (.call (.var "g") (.var "k"))) (.call (.var "h") (.num 1))))
-- let f = (fn x => y) in let y = 3 in f 0
def later : Expr := .letIn "f" (.fn "x" (.var "y")) (.letIn "y" (.num 3) (.call (.var "f") (.num 0)))
-- (fn x => x x) (fn x => x x)
def omega : Expr := .call (.fn "x" (.call (.var "x") (.var "x"))) (.fn "x" (.call (.var "x") (.var "x")))

#eval Studylus.check "eval 50 [] scopeDemo" (eval 50 [] scopeDemo) (.ok (.num 6))
#eval Studylus.check "eval 50 [] curried" (eval 50 [] curried) (.ok (.num 3))
#eval Studylus.check "eval 50 [] nested" (eval 50 [] nested) (.ok (.num 8))
#eval Studylus.check "eval 50 [] (Expr.call (Expr.fn \"x\" (Expr.add (Expr.var \"x\") (Expr.num 1))) (Expr.num 4))" (eval 50 [] (Expr.call (Expr.fn "x" (Expr.add (Expr.var "x") (Expr.num 1))) (Expr.num 4))) (.ok (.num 5))
#eval Studylus.check "eval 50 [] (Expr.call (Expr.fn \"x\" (Expr.var \"y\")) (Expr.num 4))" (eval 50 [] (Expr.call (Expr.fn "x" (Expr.var "y")) (Expr.num 4))) (.error "unknown variable y")
#eval Studylus.check "eval 50 [(\"y\", Value.num 3)] (Expr.call (Expr.fn \"x\" (Expr.var \"y\")) (Expr.num 4))" (eval 50 [("y", Value.num 3)] (Expr.call (Expr.fn "x" (Expr.var "y")) (Expr.num 4))) (.ok (.num 3))
#eval Studylus.check "eval 50 [] (Expr.letIn \"y\" (Expr.num 3) (Expr.call (Expr.fn \"x\" (Expr.var \"y\")) (Expr.num 4)))" (eval 50 [] (Expr.letIn "y" (Expr.num 3) (Expr.call (Expr.fn "x" (Expr.var "y")) (Expr.num 4)))) (.ok (.num 3))
#eval Studylus.check "eval 50 [] (Expr.letIn \"x\" (Expr.num 1) (Expr.call (Expr.fn \"x\" (Expr.var \"x\")) (Expr.num 2)))" (eval 50 [] (Expr.letIn "x" (Expr.num 1) (Expr.call (Expr.fn "x" (Expr.var "x")) (Expr.num 2)))) (.ok (.num 2))
#eval Studylus.check "eval 50 [] (Expr.fn \"x\" (Expr.var \"x\"))" (eval 50 [] (Expr.fn "x" (Expr.var "x"))) (.ok (.closure "x" (.var "x") []))
#eval Studylus.check "eval 50 [(\"q\", Value.num 1)] (Expr.fn \"x\" (Expr.var \"q\"))" (eval 50 [("q", Value.num 1)] (Expr.fn "x" (Expr.var "q"))) (.ok (.closure "x" (.var "q") [("q", .num 1)]))
#eval Studylus.check "eval 50 [] (Expr.call (Expr.num 1) (Expr.num 2))" (eval 50 [] (Expr.call (Expr.num 1) (Expr.num 2))) (.error "expected a function")
#eval Studylus.check "eval 50 [] (Expr.add (Expr.num 1) (Expr.fn \"x\" (Expr.var \"x\")))" (eval 50 [] (Expr.add (Expr.num 1) (Expr.fn "x" (Expr.var "x")))) (.error "expected a number")
#eval Studylus.check "eval 50 [] later" (eval 50 [] later) (.error "unknown variable y")
#eval Studylus.check "eval 50 [] omega" (eval 50 [] omega) .outOfFuel
#eval Studylus.check "eval 0 [] two" (eval 0 [] two) .outOfFuel
#eval Studylus.check "eval 1 [] two" (eval 1 [] two) (.ok (.num 2))
#eval Studylus.check "eval 2 [] (Expr.add two two)" (eval 2 [] (Expr.add two two)) (.ok (.num 4))
#eval Studylus.check "eval 1 [] (Expr.add two two)" (eval 1 [] (Expr.add two two)) .outOfFuel
