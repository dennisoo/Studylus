def v (x : String) : Term := .var x
def lam (x : String) (b : Term) : Term := .lam x b
def ap (f a : Term) : Term := .app f a
def idy : Term := lam "y" (v "y")
def selfApp : Term := lam "z" (ap (v "z") (v "z"))

#eval Studylus.check "Term.substList (v \"x\") [(\"x\", idy)]" (Term.substList (v "x") [("x", idy)]) (lam "y" (v "y"))
#eval Studylus.check "Term.substList (v \"w\") [(\"x\", idy)]" (Term.substList (v "w") [("x", idy)]) (v "w")
#eval Studylus.check "Term.substList (v \"x\") []" (Term.substList (v "x") ([] : List (Prod String Term))) (v "x")
#eval Studylus.check "Term.substList (ap (v \"x\") (v \"y\")) [(\"x\", idy), (\"y\", selfApp)]" (Term.substList (ap (v "x") (v "y")) [("x", idy), ("y", selfApp)]) (ap (lam "y" (v "y")) (lam "z" (ap (v "z") (v "z"))))
#eval Studylus.check "Term.substList (lam \"z\" (ap (v \"z\") (v \"x\"))) [(\"x\", idy)]" (Term.substList (lam "z" (ap (v "z") (v "x"))) [("x", idy)]) (lam "z" (ap (v "z") (lam "y" (v "y"))))
#eval Studylus.check "Term.substList (lam \"x\" (v \"x\")) [(\"x\", idy)]" (Term.substList (lam "x" (v "x")) [("x", idy)]) (lam "x" (v "x"))
#eval Studylus.check "Term.substList (lam \"x\" (ap (v \"x\") (v \"y\"))) [(\"x\", idy), (\"y\", selfApp)]" (Term.substList (lam "x" (ap (v "x") (v "y"))) [("x", idy), ("y", selfApp)]) (lam "x" (ap (v "x") (lam "z" (ap (v "z") (v "z")))))
#eval Studylus.check "Term.substList (lam \"y\" (ap (v \"x\") (v \"y\"))) [(\"x\", idy), (\"y\", selfApp)]" (Term.substList (lam "y" (ap (v "x") (v "y"))) [("x", idy), ("y", selfApp)]) (lam "y" (ap (lam "y" (v "y")) (v "y")))
#eval Studylus.check "Term.substList (ap (v \"x\") (lam \"x\" (v \"x\"))) [(\"x\", idy)]" (Term.substList (ap (v "x") (lam "x" (v "x"))) [("x", idy)]) (ap (lam "y" (v "y")) (lam "x" (v "x")))
#eval Studylus.check "Term.substList (lam \"x\" (lam \"y\" (ap (v \"x\") (v \"y\")))) [(\"x\", idy), (\"y\", selfApp)]" (Term.substList (lam "x" (lam "y" (ap (v "x") (v "y")))) [("x", idy), ("y", selfApp)]) (lam "x" (lam "y" (ap (v "x") (v "y"))))
#eval Studylus.check "Term.substList (v \"x\") [(\"x\", idy), (\"x\", selfApp)]" (Term.substList (v "x") [("x", idy), ("x", selfApp)]) (lam "y" (v "y"))
#eval Studylus.check "Term.substList (lam \"z\" (v \"x\")) [(\"x\", idy), (\"x\", selfApp)]" (Term.substList (lam "z" (v "x")) [("x", idy), ("x", selfApp)]) (lam "z" (lam "y" (v "y")))
#eval Studylus.check "Term.substList (lam \"x\" (v \"x\")) [(\"x\", idy), (\"x\", selfApp)]" (Term.substList (lam "x" (v "x")) [("x", idy), ("x", selfApp)]) (lam "x" (v "x"))
#eval Studylus.check "Term.substList (ap (lam \"x\" (v \"x\")) (v \"y\")) []" (Term.substList (ap (lam "x" (v "x")) (v "y")) ([] : List (Prod String Term))) (ap (lam "x" (v "x")) (v "y"))
#eval Studylus.check "Term.substList (lam \"x\" (lam \"z\" (ap (v \"x\") (v \"y\")))) [(\"x\", idy), (\"y\", idy)]" (Term.substList (lam "x" (lam "z" (ap (v "x") (v "y")))) [("x", idy), ("y", idy)]) (lam "x" (lam "z" (ap (v "x") (lam "y" (v "y")))))
#eval Studylus.check "Term.substList (lam \"z\" (lam \"x\" (ap (v \"x\") (v \"y\")))) [(\"x\", idy), (\"y\", selfApp)]" (Term.substList (lam "z" (lam "x" (ap (v "x") (v "y")))) [("x", idy), ("y", selfApp)]) (lam "z" (lam "x" (ap (v "x") (lam "z" (ap (v "z") (v "z"))))))
#eval Studylus.check "Term.substList (ap (lam \"x\" (ap (v \"x\") (v \"y\"))) (ap (v \"x\") (lam \"y\" (ap (v \"x\") (v \"y\"))))) [(\"x\", idy), (\"y\", selfApp)]" (Term.substList (ap (lam "x" (ap (v "x") (v "y"))) (ap (v "x") (lam "y" (ap (v "x") (v "y"))))) [("x", idy), ("y", selfApp)]) (ap (lam "x" (ap (v "x") (lam "z" (ap (v "z") (v "z"))))) (ap (lam "y" (v "y")) (lam "y" (ap (lam "y" (v "y")) (v "y")))))
