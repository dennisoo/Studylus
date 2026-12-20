def v (x : String) : Term := .var x
def lam (x : String) (b : Term) : Term := .lam x b
def ap (f a : Term) : Term := .app f a

#eval Studylus.check "Term.freeVars (v \"x\")" (Term.freeVars (v "x")) ["x"]
#eval Studylus.check "Term.freeVars (v \"abc\")" (Term.freeVars (v "abc")) ["abc"]
#eval Studylus.check "Term.freeVars (lam \"x\" (v \"x\"))" (Term.freeVars (lam "x" (v "x"))) ([] : List String)
#eval Studylus.check "Term.freeVars (lam \"x\" (v \"y\"))" (Term.freeVars (lam "x" (v "y"))) ["y"]
#eval Studylus.check "Term.freeVars (ap (v \"f\") (v \"x\"))" (Term.freeVars (ap (v "f") (v "x"))) ["f", "x"]
#eval Studylus.check "Term.freeVars (ap (v \"z\") (v \"a\"))" (Term.freeVars (ap (v "z") (v "a"))) ["z", "a"]
#eval Studylus.check "Term.freeVars (ap (v \"x\") (v \"x\"))" (Term.freeVars (ap (v "x") (v "x"))) ["x"]
#eval Studylus.check "Term.freeVars (ap (v \"b\") (ap (v \"a\") (v \"b\")))" (Term.freeVars (ap (v "b") (ap (v "a") (v "b")))) ["b", "a"]
#eval Studylus.check "Term.freeVars (ap (ap (v \"a\") (v \"b\")) (v \"a\"))" (Term.freeVars (ap (ap (v "a") (v "b")) (v "a"))) ["a", "b"]
#eval Studylus.check "Term.freeVars (ap (lam \"x\" (v \"x\")) (v \"x\"))" (Term.freeVars (ap (lam "x" (v "x")) (v "x"))) ["x"]
#eval Studylus.check "Term.freeVars (lam \"x\" (lam \"y\" (ap (v \"x\") (v \"z\"))))" (Term.freeVars (lam "x" (lam "y" (ap (v "x") (v "z"))))) ["z"]
#eval Studylus.check "Term.freeVars (lam \"x\" (ap (v \"y\") (v \"z\")))" (Term.freeVars (lam "x" (ap (v "y") (v "z")))) ["y", "z"]
#eval Studylus.check "Term.freeVars (lam \"x\" (ap (v \"x\") (v \"y\")))" (Term.freeVars (lam "x" (ap (v "x") (v "y")))) ["y"]
#eval Studylus.check "Term.freeVars (lam \"x\" (ap (lam \"x\" (v \"x\")) (v \"x\")))" (Term.freeVars (lam "x" (ap (lam "x" (v "x")) (v "x")))) ([] : List String)
#eval Studylus.check "Term.freeVars (lam \"x\" (ap (v \"x\") (lam \"x\" (v \"y\"))))" (Term.freeVars (lam "x" (ap (v "x") (lam "x" (v "y"))))) ["y"]
#eval Studylus.check "Term.freeVars (ap (lam \"x\" (ap (v \"x\") (v \"y\"))) (lam \"y\" (ap (v \"y\") (v \"z\"))))" (Term.freeVars (ap (lam "x" (ap (v "x") (v "y"))) (lam "y" (ap (v "y") (v "z"))))) ["y", "z"]
#eval Studylus.check "Term.freeVars (ap (lam \"y\" (v \"x\")) (lam \"x\" (v \"y\")))" (Term.freeVars (ap (lam "y" (v "x")) (lam "x" (v "y")))) ["x", "y"]
#eval Studylus.check "Term.freeVars (ap (lam \"x\" (v \"x\")) (ap (v \"x\") (lam \"x\" (v \"x\"))))" (Term.freeVars (ap (lam "x" (v "x")) (ap (v "x") (lam "x" (v "x"))))) ["x"]
#eval Studylus.check "Term.freeVars (lam \"y\" (ap (v \"y\") (ap (v \"x\") (lam \"x\" (v \"y\")))))" (Term.freeVars (lam "y" (ap (v "y") (ap (v "x") (lam "x" (v "y")))))) ["x"]
#eval Studylus.check "Term.freeVars (lam \"f\" (lam \"z\" (ap (v \"f\") (ap (v \"f\") (v \"z\")))))" (Term.freeVars (lam "f" (lam "z" (ap (v "f") (ap (v "f") (v "z")))))) ([] : List String)
#eval Studylus.check "Term.freeVars (ap (ap (v \"p\") (v \"q\")) (ap (v \"q\") (v \"p\")))" (Term.freeVars (ap (ap (v "p") (v "q")) (ap (v "q") (v "p")))) ["p", "q"]
