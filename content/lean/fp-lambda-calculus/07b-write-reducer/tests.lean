def v (x : String) : Term := .var x
def lam (x : String) (b : Term) : Term := .lam x b
def ap (f a : Term) : Term := .app f a
def idy : Term := lam "y" (v "y")
def kT : Term := lam "x" (lam "y" (v "x"))
def w : Term := lam "x" (ap (v "x") (v "x"))
def omega : Term := ap w w
def oneT : Term := lam "f" (lam "z" (ap (v "f") (v "z")))
def succT : Term := lam "n" (lam "f" (lam "z" (ap (v "f") (ap (ap (v "n") (v "f")) (v "z")))))
def addT : Term := lam "m" (lam "n" (lam "f" (lam "z" (ap (ap (v "m") (v "f")) (ap (ap (v "n") (v "f")) (v "z"))))))

#eval Studylus.check "Term.isValue idy" (Term.isValue idy) true
#eval Studylus.check "Term.isValue (v \"x\")" (Term.isValue (v "x")) false
#eval Studylus.check "Term.isValue (ap idy idy)" (Term.isValue (ap idy idy)) false
#eval Studylus.check "Term.isValue (lam \"x\" (ap idy (v \"x\")))" (Term.isValue (lam "x" (ap idy (v "x")))) true
#eval Studylus.check "Term.step (v \"x\")" (Term.step (v "x")) (none : Option Term)
#eval Studylus.check "Term.step idy" (Term.step idy) (none : Option Term)
#eval Studylus.check "Term.step (lam \"x\" (ap idy idy))" (Term.step (lam "x" (ap idy idy))) (none : Option Term)
#eval Studylus.check "Term.step (ap idy idy)" (Term.step (ap idy idy)) (some idy)
#eval Studylus.check "Term.step (ap idy (v \"z\"))" (Term.step (ap idy (v "z"))) (none : Option Term)
#eval Studylus.check "Term.step (ap (ap idy idy) idy)" (Term.step (ap (ap idy idy) idy)) (some (ap idy idy))
#eval Studylus.check "Term.step (ap idy (ap idy idy))" (Term.step (ap idy (ap idy idy))) (some (ap idy idy))
#eval Studylus.check "Term.step (ap kT (ap idy idy))" (Term.step (ap kT (ap idy idy))) (some (ap kT idy))
#eval Studylus.check "Term.step (ap (v \"f\") (ap idy idy))" (Term.step (ap (v "f") (ap idy idy))) (none : Option Term)
#eval Studylus.check "Term.step (ap (ap (v \"f\") idy) idy)" (Term.step (ap (ap (v "f") idy) idy)) (none : Option Term)
#eval Studylus.check "Term.step (ap kT idy)" (Term.step (ap kT idy)) (some (lam "y" (idy)))
#eval Studylus.check "Term.step (ap (ap kT idy) (v \"z\"))" (Term.step (ap (ap kT idy) (v "z"))) (some (ap (lam "y" idy) (v "z")))
#eval Studylus.check "Term.step omega" (Term.step omega) (some omega)
#eval Studylus.check "Term.step (ap kT (lam \"z\" (v \"y\")))" (Term.step (ap kT (lam "z" (v "y")))) (some (lam "y'" (lam "z" (v "y"))))
#eval Studylus.check "Term.step (ap (ap idy idy) (ap idy idy))" (Term.step (ap (ap idy idy) (ap idy idy))) (some (ap idy (ap idy idy)))
#eval Studylus.check "Term.step (ap (lam \"x\" (v \"x\")) (lam \"x\" (ap (v \"x\") (v \"x\"))))" (Term.step (ap (lam "x" (v "x")) (lam "x" (ap (v "x") (v "x"))))) (some (lam "x" (ap (v "x") (v "x"))))
#eval Studylus.check "Term.step (ap (lam \"x\" (ap (v \"x\") (v \"x\"))) idy)" (Term.step (ap (lam "x" (ap (v "x") (v "x"))) idy)) (some (ap idy idy))
#eval Studylus.check "Term.step (ap (lam \"x\" (v \"z\")) omega)" (Term.step (ap (lam "x" (v "z")) omega)) (some (ap (lam "x" (v "z")) omega))
#eval Studylus.check "Term.run 5 idy" (Term.run 5 idy) (some idy)
#eval Studylus.check "Term.run 5 (lam \"x\" (ap idy idy))" (Term.run 5 (lam "x" (ap idy idy))) (some (lam "x" (ap idy idy)))
#eval Studylus.check "Term.run 5 (ap idy idy)" (Term.run 5 (ap idy idy)) (some idy)
#eval Studylus.check "Term.run 5 (v \"z\")" (Term.run 5 (v "z")) (some (v "z"))
#eval Studylus.check "Term.run 5 (ap idy (v \"z\"))" (Term.run 5 (ap idy (v "z"))) (some (ap idy (v "z")))
#eval Studylus.check "Term.run 10 (ap (ap kT idy) idy)" (Term.run 10 (ap (ap kT idy) idy)) (some idy)
#eval Studylus.check "Term.run 0 idy" (Term.run 0 idy) (some idy)
#eval Studylus.check "Term.run 0 (ap idy idy)" (Term.run 0 (ap idy idy)) (none : Option Term)
#eval Studylus.check "Term.run 1 (ap idy idy)" (Term.run 1 (ap idy idy)) (some idy)
#eval Studylus.check "Term.run 1 (ap (ap idy idy) idy)" (Term.run 1 (ap (ap idy idy) idy)) (none : Option Term)
#eval Studylus.check "Term.run 2 (ap (ap idy idy) idy)" (Term.run 2 (ap (ap idy idy) idy)) (some idy)
#eval Studylus.check "Term.run 5 omega" (Term.run 5 omega) (none : Option Term)
#eval Studylus.check "Term.run 20 (ap (lam \"x\" (v \"z\")) omega)" (Term.run 20 (ap (lam "x" (v "z")) omega)) (none : Option Term)
#eval Studylus.check "Term.run 10 (ap succT oneT)" (Term.run 10 (ap succT oneT)) (some (lam "f" (lam "z" (ap (v "f") (ap (ap oneT (v "f")) (v "z"))))))
#eval Studylus.check "Term.run 20 (ap (ap addT oneT) oneT)" (Term.run 20 (ap (ap addT oneT) oneT)) (some (lam "f" (lam "z" (ap (ap oneT (v "f")) (ap (ap oneT (v "f")) (v "z"))))))
#eval Studylus.check "Term.run 10 (ap (lam \"x\" (v \"x\")) (ap idy (v \"z\")))" (Term.run 10 (ap (lam "x" (v "x")) (ap idy (v "z")))) (some (ap (lam "x" (v "x")) (ap idy (v "z"))))
#eval Studylus.check "Term.steps 5 idy" (Term.steps 5 idy) (some 0)
#eval Studylus.check "Term.steps 5 (ap idy idy)" (Term.steps 5 (ap idy idy)) (some 1)
#eval Studylus.check "Term.steps 10 (ap (ap kT idy) idy)" (Term.steps 10 (ap (ap kT idy) idy)) (some 2)
#eval Studylus.check "Term.steps 1 (ap (ap idy idy) idy)" (Term.steps 1 (ap (ap idy idy) idy)) (none : Option Nat)
#eval Studylus.check "Term.steps 2 (ap (ap idy idy) idy)" (Term.steps 2 (ap (ap idy idy) idy)) (some 2)
#eval Studylus.check "Term.steps 5 omega" (Term.steps 5 omega) (none : Option Nat)
#eval Studylus.check "Term.steps 20 (ap (ap addT oneT) oneT)" (Term.steps 20 (ap (ap addT oneT) oneT)) (some 2)
#eval Studylus.check "Term.steps 4 (ap (ap addT oneT) oneT)" (Term.steps 4 (ap (ap addT oneT) oneT)) (some 2)
#eval Studylus.check "Term.steps 5 (ap idy (v \"z\"))" (Term.steps 5 (ap idy (v "z"))) (some 0)
#eval Studylus.check "Term.trace 5 idy" (Term.trace 5 idy) ["(fun y => y)"]
#eval Studylus.check "Term.trace 5 (ap idy idy)" (Term.trace 5 (ap idy idy)) ["((fun y => y) (fun y => y))", "(fun y => y)"]
#eval Studylus.check "Term.trace 10 (ap (ap kT idy) idy)" (Term.trace 10 (ap (ap kT idy) idy)) ["(((fun x => (fun y => x)) (fun y => y)) (fun y => y))", "((fun y => (fun y => y)) (fun y => y))", "(fun y => y)"]
#eval Studylus.check "Term.trace 3 omega" (Term.trace 3 omega) ["((fun x => (x x)) (fun x => (x x)))", "((fun x => (x x)) (fun x => (x x)))", "((fun x => (x x)) (fun x => (x x)))", "((fun x => (x x)) (fun x => (x x)))"]
#eval Studylus.check "Term.trace 2 (ap (ap idy idy) idy)" (Term.trace 2 (ap (ap idy idy) idy)) ["(((fun y => y) (fun y => y)) (fun y => y))", "((fun y => y) (fun y => y))", "(fun y => y)"]
#eval Studylus.check "Term.trace 1 (ap (ap idy idy) idy)" (Term.trace 1 (ap (ap idy idy) idy)) ["(((fun y => y) (fun y => y)) (fun y => y))", "((fun y => y) (fun y => y))"]
#eval Studylus.check "Term.trace 0 (ap idy idy)" (Term.trace 0 (ap idy idy)) ["((fun y => y) (fun y => y))"]
#eval Studylus.check "Term.trace 20 (ap (ap addT oneT) oneT)" (Term.trace 20 (ap (ap addT oneT) oneT)) ["(((fun m => (fun n => (fun f => (fun z => ((m f) ((n f) z)))))) (fun f => (fun z => (f z)))) (fun f => (fun z => (f z))))", "((fun n => (fun f => (fun z => (((fun f => (fun z => (f z))) f) ((n f) z))))) (fun f => (fun z => (f z))))", "(fun f => (fun z => (((fun f => (fun z => (f z))) f) (((fun f => (fun z => (f z))) f) z))))"]
#eval Studylus.check "Term.trace 5 (ap idy (v \"z\"))" (Term.trace 5 (ap idy (v "z"))) ["((fun y => y) z)"]
