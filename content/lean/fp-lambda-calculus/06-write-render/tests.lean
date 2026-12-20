def v (x : String) : Term := .var x
def lam (x : String) (b : Term) : Term := .lam x b
def ap (f a : Term) : Term := .app f a

#eval Studylus.check "Term.render (v \"x\")" (Term.render (v "x")) "x"
#eval Studylus.check "Term.render (v \"abc\")" (Term.render (v "abc")) "abc"
#eval Studylus.check "Term.render (v \"x'\")" (Term.render (v "x'")) "x'"
#eval Studylus.check "Term.render (lam \"x\" (v \"x\"))" (Term.render (lam "x" (v "x"))) "(fun x => x)"
#eval Studylus.check "Term.render (lam \"x\" (v \"y\"))" (Term.render (lam "x" (v "y"))) "(fun x => y)"
#eval Studylus.check "Term.render (lam \"x\" (lam \"y\" (v \"x\")))" (Term.render (lam "x" (lam "y" (v "x")))) "(fun x => (fun y => x))"
#eval Studylus.check "Term.render (ap (v \"f\") (v \"x\"))" (Term.render (ap (v "f") (v "x"))) "(f x)"
#eval Studylus.check "Term.render (ap (v \"x\") (v \"f\"))" (Term.render (ap (v "x") (v "f"))) "(x f)"
#eval Studylus.check "Term.render (ap (ap (v \"f\") (v \"x\")) (v \"y\"))" (Term.render (ap (ap (v "f") (v "x")) (v "y"))) "((f x) y)"
#eval Studylus.check "Term.render (ap (v \"f\") (ap (v \"x\") (v \"y\")))" (Term.render (ap (v "f") (ap (v "x") (v "y")))) "(f (x y))"
#eval Studylus.check "Term.render (ap (lam \"x\" (v \"x\")) (v \"y\"))" (Term.render (ap (lam "x" (v "x")) (v "y"))) "((fun x => x) y)"
#eval Studylus.check "Term.render (lam \"x\" (ap (v \"x\") (v \"x\")))" (Term.render (lam "x" (ap (v "x") (v "x")))) "(fun x => (x x))"
#eval Studylus.check "Term.render (lam \"x\" (lam \"x\" (v \"x\")))" (Term.render (lam "x" (lam "x" (v "x")))) "(fun x => (fun x => x))"
#eval Studylus.check "Term.render (lam \"f\" (lam \"z\" (ap (v \"f\") (ap (v \"f\") (v \"z\")))))" (Term.render (lam "f" (lam "z" (ap (v "f") (ap (v "f") (v "z")))))) "(fun f => (fun z => (f (f z))))"
#eval Studylus.check "Term.render (ap (lam \"x\" (ap (v \"x\") (v \"x\"))) (lam \"x\" (ap (v \"x\") (v \"x\"))))" (Term.render (ap (lam "x" (ap (v "x") (v "x"))) (lam "x" (ap (v "x") (v "x"))))) "((fun x => (x x)) (fun x => (x x)))"
