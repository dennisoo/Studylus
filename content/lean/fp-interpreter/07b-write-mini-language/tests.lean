def inc : Expr := .fn "x" (.add (.var "x") (.num 1))
def plus : Expr := fn2 "a" "b" (.add (.var "a") (.var "b"))
def before : Expr := fn2 "a" "b" (.less (.var "a") (.var "b"))
-- let x = 1 in let f = (fn y => x + y) in let x = 10 in f 5
def staticDemo : Expr := .letIn "x" (.num 1) (.letIn "f" (.fn "y" (.add (.var "x") (.var "y"))) (.letIn "x" (.num 10) (.call (.var "f") (.num 5))))
-- let mk = (fn k => fn x => x + k) in let a5 = mk 5 in let k = 100 in a5 1
def maker : Expr := .letIn "mk" (.fn "k" (.fn "x" (.add (.var "x") (.var "k")))) (.letIn "a5" (.call (.var "mk") (.num 5)) (.letIn "k" (.num 100) (.call (.var "a5") (.num 1))))
-- let twice = (fn f => fn x => f (f x)) in twice inc 10
def twiceDemo : Expr := .letIn "twice" (.fn "f" (.fn "x" (.call (.var "f") (.call (.var "f") (.var "x"))))) (call2 (.var "twice") inc (.num 10))
-- (fn x => x x) (fn x => x x)
def omega : Expr := .call (.fn "x" (.call (.var "x") (.var "x"))) (.fn "x" (.call (.var "x") (.var "x")))
-- the sum 1 + ... + n, by a function that calls itself through its argument
def sumTo (n : Int) : Expr :=
  .letIn "sum" (.fn "self" (.fn "n" (.ifElse (.less (.var "n") (.num 1)) (.num 0) (.add (.var "n") (.call (.call (.var "self") (.var "self")) (.add (.var "n") (.num (-1))))))))
    (.call (.call (.var "sum") (.var "sum")) (.num n))

#eval Studylus.check "lookup [] \"x\"" (lookup [] "x") none
#eval Studylus.check "lookup [(\"x\", Value.num 1), (\"x\", Value.bool true)] \"x\"" (lookup [("x", Value.num 1), ("x", Value.bool true)] "x") (some (.num 1))
#eval Studylus.check "lookup [(\"a\", Value.bool true), (\"b\", Value.num 2)] \"b\"" (lookup [("a", Value.bool true), ("b", Value.num 2)] "b") (some (.num 2))
#eval Studylus.check "lookup [(\"a\", Value.bool true)] \"z\"" (lookup [("a", Value.bool true)] "z") none
#eval Studylus.check "eval 0 [] (Expr.num 1)" (eval 0 [] (Expr.num 1)) .outOfFuel
#eval Studylus.check "eval 1 [] (Expr.num 1)" (eval 1 [] (Expr.num 1)) (.ok (.num 1))
#eval Studylus.check "eval 1 [] (Expr.add (Expr.num 1) (Expr.num 2))" (eval 1 [] (Expr.add (Expr.num 1) (Expr.num 2))) .outOfFuel
#eval Studylus.check "eval 2 [] (Expr.add (Expr.num 1) (Expr.num 2))" (eval 2 [] (Expr.add (Expr.num 1) (Expr.num 2))) (.ok (.num 3))
#eval Studylus.check "eval 9 [] (Expr.var \"q\")" (eval 9 [] (Expr.var "q")) (.error "unknown variable q")
#eval Studylus.check "eval 9 [(\"q\", Value.bool false)] (Expr.var \"q\")" (eval 9 [("q", Value.bool false)] (Expr.var "q")) (.ok (.bool false))
#eval Studylus.check "eval 9 [] (Expr.add (Expr.var \"p\") (Expr.var \"q\"))" (eval 9 [] (Expr.add (Expr.var "p") (Expr.var "q"))) (.error "unknown variable p")
#eval Studylus.check "eval 9 [] (Expr.less (Expr.var \"p\") (Expr.var \"q\"))" (eval 9 [] (Expr.less (Expr.var "p") (Expr.var "q"))) (.error "unknown variable p")
#eval Studylus.check "eval 2 [] (Expr.add (Expr.var \"p\") (Expr.add (Expr.num 1) (Expr.num 2)))" (eval 2 [] (Expr.add (Expr.var "p") (Expr.add (Expr.num 1) (Expr.num 2)))) (.error "unknown variable p")
#eval Studylus.check "eval 2 [] (Expr.less (Expr.add (Expr.num 1) (Expr.num 2)) (Expr.var \"q\"))" (eval 2 [] (Expr.less (Expr.add (Expr.num 1) (Expr.num 2)) (Expr.var "q"))) .outOfFuel
#eval Studylus.check "eval 9 [] (Expr.add (Expr.bool true) (Expr.var \"q\"))" (eval 9 [] (Expr.add (Expr.bool true) (Expr.var "q"))) (.error "unknown variable q")
#eval Studylus.check "eval 9 [] (Expr.add (Expr.num 1) (Expr.bool true))" (eval 9 [] (Expr.add (Expr.num 1) (Expr.bool true))) (.error "expected a number")
#eval Studylus.check "eval 9 [] (Expr.less (Expr.num 1) (Expr.num 2))" (eval 9 [] (Expr.less (Expr.num 1) (Expr.num 2))) (.ok (.bool true))
#eval Studylus.check "eval 9 [] (Expr.less (Expr.num 2) (Expr.num 2))" (eval 9 [] (Expr.less (Expr.num 2) (Expr.num 2))) (.ok (.bool false))
#eval Studylus.check "eval 9 [] (Expr.less (Expr.bool true) (Expr.num 2))" (eval 9 [] (Expr.less (Expr.bool true) (Expr.num 2))) (.error "expected a number")
#eval Studylus.check "eval 9 [] (Expr.ifElse (Expr.bool true) (Expr.num 1) (Expr.var \"nope\"))" (eval 9 [] (Expr.ifElse (Expr.bool true) (Expr.num 1) (Expr.var "nope"))) (.ok (.num 1))
#eval Studylus.check "eval 9 [] (Expr.ifElse (Expr.bool false) (Expr.var \"nope\") (Expr.num 2))" (eval 9 [] (Expr.ifElse (Expr.bool false) (Expr.var "nope") (Expr.num 2))) (.ok (.num 2))
#eval Studylus.check "eval 9 [] (Expr.ifElse (Expr.num 1) (Expr.num 1) (Expr.num 2))" (eval 9 [] (Expr.ifElse (Expr.num 1) (Expr.num 1) (Expr.num 2))) (.error "expected a boolean")
#eval Studylus.check "eval 9 [] (Expr.ifElse (Expr.var \"c\") (Expr.num 1) (Expr.num 2))" (eval 9 [] (Expr.ifElse (Expr.var "c") (Expr.num 1) (Expr.num 2))) (.error "unknown variable c")
#eval Studylus.check "eval 9 [] (Expr.letIn \"x\" (Expr.num 1) (Expr.letIn \"x\" (Expr.add (Expr.var \"x\") (Expr.num 1)) (Expr.var \"x\")))" (eval 9 [] (Expr.letIn "x" (Expr.num 1) (Expr.letIn "x" (Expr.add (Expr.var "x") (Expr.num 1)) (Expr.var "x")))) (.ok (.num 2))
#eval Studylus.check "eval 9 [] (Expr.letIn \"x\" (Expr.var \"z\") (Expr.num 1))" (eval 9 [] (Expr.letIn "x" (Expr.var "z") (Expr.num 1))) (.error "unknown variable z")
#eval Studylus.check "eval 2 [] (Expr.letIn \"x\" (Expr.num 1) (Expr.var \"x\"))" (eval 2 [] (Expr.letIn "x" (Expr.num 1) (Expr.var "x"))) (.ok (.num 1))
#eval Studylus.check "eval 1 [] (Expr.letIn \"x\" (Expr.num 1) (Expr.var \"x\"))" (eval 1 [] (Expr.letIn "x" (Expr.num 1) (Expr.var "x"))) .outOfFuel
#eval Studylus.check "eval 9 [] (Expr.fn \"x\" (Expr.var \"x\"))" (eval 9 [] (Expr.fn "x" (Expr.var "x"))) (.ok (.closure "x" (.var "x") []))
#eval Studylus.check "eval 9 [(\"q\", Value.num 1)] (Expr.fn \"x\" (Expr.var \"q\"))" (eval 9 [("q", Value.num 1)] (Expr.fn "x" (Expr.var "q"))) (.ok (.closure "x" (.var "q") [("q", .num 1)]))
#eval Studylus.check "eval 50 [] (Expr.call inc (Expr.num 4))" (eval 50 [] (Expr.call inc (Expr.num 4))) (.ok (.num 5))
#eval Studylus.check "eval 1 [] (Expr.call (Expr.fn \"x\" (Expr.var \"x\")) (Expr.num 1))" (eval 1 [] (Expr.call (Expr.fn "x" (Expr.var "x")) (Expr.num 1))) .outOfFuel
#eval Studylus.check "eval 2 [] (Expr.call (Expr.fn \"x\" (Expr.var \"x\")) (Expr.num 1))" (eval 2 [] (Expr.call (Expr.fn "x" (Expr.var "x")) (Expr.num 1))) (.ok (.num 1))
#eval Studylus.check "eval 50 [] staticDemo" (eval 50 [] staticDemo) (.ok (.num 6))
#eval Studylus.check "eval 50 [] maker" (eval 50 [] maker) (.ok (.num 6))
#eval Studylus.check "eval 50 [] (Expr.call (Expr.num 1) (Expr.num 2))" (eval 50 [] (Expr.call (Expr.num 1) (Expr.num 2))) (.error "expected a function")
#eval Studylus.check "eval 50 [] (Expr.call (Expr.num 1) (Expr.var \"q\"))" (eval 50 [] (Expr.call (Expr.num 1) (Expr.var "q"))) (.error "unknown variable q")
#eval Studylus.check "eval 50 [] (Expr.call (Expr.var \"f\") (Expr.var \"q\"))" (eval 50 [] (Expr.call (Expr.var "f") (Expr.var "q"))) (.error "unknown variable f")
#eval Studylus.check "eval 50 [] (Expr.call (Expr.fn \"x\" (Expr.var \"y\")) (Expr.num 4))" (eval 50 [] (Expr.call (Expr.fn "x" (Expr.var "y")) (Expr.num 4))) (.error "unknown variable y")
#eval Studylus.check "eval 50 [] omega" (eval 50 [] omega) .outOfFuel
#eval Studylus.check "fn2 \"a\" \"b\" (Expr.var \"a\")" (fn2 "a" "b" (Expr.var "a")) (Expr.fn "a" (Expr.fn "b" (Expr.var "a")))
#eval Studylus.check "call2 (Expr.var \"f\") (Expr.num 1) (Expr.num 2)" (call2 (Expr.var "f") (Expr.num 1) (Expr.num 2)) (Expr.call (Expr.call (Expr.var "f") (Expr.num 1)) (Expr.num 2))
#eval Studylus.check "eval 50 [] (call2 plus (Expr.num 3) (Expr.num 4))" (eval 50 [] (call2 plus (Expr.num 3) (Expr.num 4))) (.ok (.num 7))
#eval Studylus.check "eval 50 [] (call2 before (Expr.num 1) (Expr.num 2))" (eval 50 [] (call2 before (Expr.num 1) (Expr.num 2))) (.ok (.bool true))
#eval Studylus.check "eval 50 [] (call2 before (Expr.num 2) (Expr.num 1))" (eval 50 [] (call2 before (Expr.num 2) (Expr.num 1))) (.ok (.bool false))
#eval Studylus.check "eval 50 [] twiceDemo" (eval 50 [] twiceDemo) (.ok (.num 12))
#eval Studylus.check "eval 50 [] (Expr.letIn \"p\" (Expr.call plus (Expr.num 5)) (Expr.call (Expr.var \"p\") (Expr.num 10)))" (eval 50 [] (Expr.letIn "p" (Expr.call plus (Expr.num 5)) (Expr.call (Expr.var "p") (Expr.num 10)))) (.ok (.num 15))
#eval Studylus.check "Outcome.show (.ok (.num 3))" (Outcome.show (.ok (.num 3))) "3"
#eval Studylus.check "Outcome.show (.ok (.num (-3)))" (Outcome.show (.ok (.num (-3)))) "-3"
#eval Studylus.check "Outcome.show (.ok (.bool true))" (Outcome.show (.ok (.bool true))) "true"
#eval Studylus.check "Outcome.show (.ok (.bool false))" (Outcome.show (.ok (.bool false))) "false"
#eval Studylus.check "Outcome.show (.ok (.closure \"x\" (.var \"x\") []))" (Outcome.show (.ok (.closure "x" (.var "x") []))) "<function>"
#eval Studylus.check "Outcome.show (.error \"unknown variable y\")" (Outcome.show (.error "unknown variable y")) "error: unknown variable y"
#eval Studylus.check "Outcome.show .outOfFuel" (Outcome.show .outOfFuel) "out of fuel"
#eval Studylus.check "runProgram (Expr.add (Expr.num 1) (Expr.num 2))" (runProgram (Expr.add (Expr.num 1) (Expr.num 2))) "3"
#eval Studylus.check "runProgram staticDemo" (runProgram staticDemo) "6"
#eval Studylus.check "runProgram (Expr.call plus (Expr.num 1))" (runProgram (Expr.call plus (Expr.num 1))) "<function>"
#eval Studylus.check "runProgram (Expr.var \"x\")" (runProgram (Expr.var "x")) "error: unknown variable x"
#eval Studylus.check "runProgram (Expr.less (Expr.num 3) (Expr.num 4))" (runProgram (Expr.less (Expr.num 3) (Expr.num 4))) "true"
#eval Studylus.check "runProgram omega" (runProgram omega) "out of fuel"
#eval Studylus.check "runProgram (sumTo 4)" (runProgram (sumTo 4)) "10"
#eval Studylus.check "runProgram (sumTo 0)" (runProgram (sumTo 0)) "0"
#eval Studylus.check "runProgram (sumTo 100)" (runProgram (sumTo 100)) "out of fuel"
