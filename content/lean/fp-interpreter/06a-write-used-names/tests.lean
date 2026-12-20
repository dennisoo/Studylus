def p1 : Expr := .add (.var "x") (.mul (.var "y") (.var "x"))
def p2 : Expr := .letIn "x" (.num 1) (.add (.var "x") (.var "z"))
def p3 : Expr := .letIn "x" (.var "x") (.var "x")
def p4 : Expr := .add (.letIn "x" (.num 1) (.var "x")) (.var "x")
def p5 : Expr := .letIn "a" (.var "b") (.letIn "b" (.var "a") (.add (.var "c") (.var "b")))
def p6 : Expr := .letIn "x" (.num 1) (.letIn "y" (.var "x") (.mul (.var "y") (.var "x")))

#eval Studylus.check "usedNames (Expr.num 5)" (usedNames (Expr.num 5)) ([] : List String)
#eval Studylus.check "usedNames (Expr.var \"q\")" (usedNames (Expr.var "q")) ["q"]
#eval Studylus.check "usedNames p1" (usedNames p1) ["x", "y"]
#eval Studylus.check "usedNames (Expr.add (Expr.var \"b\") (Expr.var \"a\"))" (usedNames (Expr.add (Expr.var "b") (Expr.var "a"))) ["b", "a"]
#eval Studylus.check "usedNames p2" (usedNames p2) ["z"]
#eval Studylus.check "usedNames p3" (usedNames p3) ["x"]
#eval Studylus.check "usedNames p4" (usedNames p4) ["x"]
#eval Studylus.check "usedNames p5" (usedNames p5) ["b", "c"]
#eval Studylus.check "usedNames p6" (usedNames p6) ([] : List String)
#eval Studylus.check "usedNames (Expr.letIn \"x\" (Expr.var \"y\") (Expr.var \"z\"))" (usedNames (Expr.letIn "x" (Expr.var "y") (Expr.var "z"))) ["y", "z"]
#eval Studylus.check "usedNames (Expr.add p1 p1)" (usedNames (Expr.add p1 p1)) ["x", "y"]
#eval Studylus.check "isClosed p6" (isClosed p6) true
#eval Studylus.check "isClosed (Expr.num 0)" (isClosed (Expr.num 0)) true
#eval Studylus.check "isClosed p2" (isClosed p2) false
#eval Studylus.check "isClosed p3" (isClosed p3) false
#eval Studylus.check "isClosed p4" (isClosed p4) false
#eval Studylus.check "missing [] p1" (missing [] p1) ["x", "y"]
#eval Studylus.check "missing [(\"y\", 1)] p1" (missing [("y", 1)] p1) ["x"]
#eval Studylus.check "missing [(\"y\", 1), (\"x\", 2)] p1" (missing [("y", 1), ("x", 2)] p1) ([] : List String)
#eval Studylus.check "missing [(\"x\", 1)] p5" (missing [("x", 1)] p5) ["b", "c"]
#eval Studylus.check "missing [(\"b\", 1)] p5" (missing [("b", 1)] p5) ["c"]
#eval Studylus.check "missing [(\"c\", 1)] p4" (missing [("c", 1)] p4) ["x"]
#eval Studylus.check "missing [(\"x\", 1)] p4" (missing [("x", 1)] p4) ([] : List String)
#eval Studylus.check "eval succeeds exactly when nothing is missing (p1)" ((eval [("x", 1), ("y", 2)] p1).isSome == (missing [("x", 1), ("y", 2)] p1).isEmpty) true
#eval Studylus.check "eval succeeds exactly when nothing is missing (p4, no x)" ((eval [("c", 1)] p4).isSome == (missing [("c", 1)] p4).isEmpty) true
#eval Studylus.check "eval succeeds exactly when nothing is missing (p5)" ((eval [("a", 1), ("c", 2)] p5).isSome == (missing [("a", 1), ("c", 2)] p5).isEmpty) true
#eval Studylus.check "(missing [] p5).isEmpty" (missing [] p5).isEmpty false
#eval Studylus.check "(missing [(\"b\", 1), (\"c\", 2)] p5).isEmpty" (missing [("b", 1), ("c", 2)] p5).isEmpty true
