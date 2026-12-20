def e1 : Expr := .add (.num 2) (.mul (.num 3) (.num 4))
def e2 : Expr := .letIn "x" (.num 5) (.mul (.var "x") (.var "x"))
def e3 : Expr := .letIn "x" (.num 1) (.add (.letIn "x" (.num 2) (.var "x")) (.var "x"))
def e4 : Expr := .letIn "x" (.num 1) (.letIn "x" (.add (.var "x") (.num 10)) (.mul (.var "x") (.var "x")))
def e5 : Expr := .add (.letIn "x" (.num 1) (.var "x")) (.var "x")
def e6 : Expr := .letIn "y" (.var "x") (.add (.var "y") (.var "y"))

#eval Studylus.check "lookup [] \"x\"" (lookup [] "x") none
#eval Studylus.check "lookup [(\"x\", 7)] \"x\"" (lookup [("x", 7)] "x") (some 7)
#eval Studylus.check "lookup [(\"a\", 1), (\"b\", 2)] \"b\"" (lookup [("a", 1), ("b", 2)] "b") (some 2)
#eval Studylus.check "lookup [(\"a\", 1), (\"b\", 2)] \"c\"" (lookup [("a", 1), ("b", 2)] "c") none
#eval Studylus.check "lookup [(\"x\", 7), (\"x\", 9)] \"x\"" (lookup [("x", 7), ("x", 9)] "x") (some 7)
#eval Studylus.check "lookup [(\"y\", 1), (\"x\", 2), (\"x\", 3)] \"x\"" (lookup [("y", 1), ("x", 2), ("x", 3)] "x") (some 2)
#eval Studylus.check "eval [] (Expr.num (-4))" (eval [] (Expr.num (-4))) (some (-4))
#eval Studylus.check "eval [] e1" (eval [] e1) (some 14)
#eval Studylus.check "eval [(\"x\", 7)] (Expr.var \"x\")" (eval [("x", 7)] (Expr.var "x")) (some 7)
#eval Studylus.check "eval [] (Expr.var \"z\")" (eval [] (Expr.var "z")) none
#eval Studylus.check "eval [(\"x\", 3)] (Expr.add (Expr.var \"x\") (Expr.var \"y\"))" (eval [("x", 3)] (Expr.add (Expr.var "x") (Expr.var "y"))) none
#eval Studylus.check "eval [(\"y\", 3)] (Expr.mul (Expr.var \"x\") (Expr.var \"y\"))" (eval [("y", 3)] (Expr.mul (Expr.var "x") (Expr.var "y"))) none
#eval Studylus.check "eval [(\"x\", 2), (\"y\", 5)] (Expr.mul (Expr.var \"x\") (Expr.var \"y\"))" (eval [("x", 2), ("y", 5)] (Expr.mul (Expr.var "x") (Expr.var "y"))) (some 10)
#eval Studylus.check "eval [] e2" (eval [] e2) (some 25)
#eval Studylus.check "eval [] e3" (eval [] e3) (some 3)
#eval Studylus.check "eval [] e4" (eval [] e4) (some 121)
#eval Studylus.check "eval [] e5" (eval [] e5) none
#eval Studylus.check "eval [(\"x\", 10)] e5" (eval [("x", 10)] e5) (some 11)
#eval Studylus.check "eval [(\"x\", 4)] e6" (eval [("x", 4)] e6) (some 8)
#eval Studylus.check "eval [] e6" (eval [] e6) none
#eval Studylus.check "eval [(\"x\", 4)] (Expr.letIn \"x\" (Expr.add (Expr.var \"x\") (Expr.num 1)) (Expr.var \"x\"))" (eval [("x", 4)] (Expr.letIn "x" (Expr.add (Expr.var "x") (Expr.num 1)) (Expr.var "x"))) (some 5)
#eval Studylus.check "eval [] (Expr.letIn \"x\" (Expr.var \"z\") (Expr.num 1))" (eval [] (Expr.letIn "x" (Expr.var "z") (Expr.num 1))) none
#eval Studylus.check "eval [] (Expr.letIn \"x\" (Expr.num 1) (Expr.var \"y\"))" (eval [] (Expr.letIn "x" (Expr.num 1) (Expr.var "y"))) none
#eval Studylus.check "eval [(\"y\", 2)] (Expr.letIn \"x\" (Expr.num 1) (Expr.add (Expr.var \"x\") (Expr.var \"y\")))" (eval [("y", 2)] (Expr.letIn "x" (Expr.num 1) (Expr.add (Expr.var "x") (Expr.var "y")))) (some 3)
#eval Studylus.check "evalAll [] []" (evalAll [] []) (some [])
#eval Studylus.check "evalAll [] [e1, e2]" (evalAll [] [e1, e2]) (some [14, 25])
#eval Studylus.check "evalAll [(\"x\", 2)] [Expr.var \"x\", Expr.num 1, e6]" (evalAll [("x", 2)] [Expr.var "x", Expr.num 1, e6]) (some [2, 1, 4])
#eval Studylus.check "evalAll [] [e1, Expr.var \"q\", e2]" (evalAll [] [e1, Expr.var "q", e2]) none
#eval Studylus.check "evalAll [] [Expr.var \"q\"]" (evalAll [] [Expr.var "q"]) none
