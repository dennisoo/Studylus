def v (x : String) : Term := .var x
def lam (x : String) (b : Term) : Term := .lam x b
def ap (f a : Term) : Term := .app f a

#eval Studylus.check "Term.alphaEq (lam \"x\" (v \"x\")) (lam \"y\" (v \"y\"))" (Term.alphaEq (lam "x" (v "x")) (lam "y" (v "y"))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (v \"x\")) (lam \"x\" (v \"x\"))" (Term.alphaEq (lam "x" (v "x")) (lam "x" (v "x"))) true
#eval Studylus.check "Term.alphaEq (v \"x\") (v \"x\")" (Term.alphaEq (v "x") (v "x")) true
#eval Studylus.check "Term.alphaEq (v \"x\") (v \"y\")" (Term.alphaEq (v "x") (v "y")) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (v \"x\"))) (lam \"a\" (lam \"b\" (v \"a\")))" (Term.alphaEq (lam "x" (lam "y" (v "x"))) (lam "a" (lam "b" (v "a")))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (v \"x\"))) (lam \"x\" (lam \"y\" (v \"y\")))" (Term.alphaEq (lam "x" (lam "y" (v "x"))) (lam "x" (lam "y" (v "y")))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (v \"x\"))) (lam \"y\" (lam \"x\" (v \"y\")))" (Term.alphaEq (lam "x" (lam "y" (v "x"))) (lam "y" (lam "x" (v "y")))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (ap (v \"x\") (v \"y\")))) (lam \"y\" (lam \"x\" (ap (v \"y\") (v \"x\"))))" (Term.alphaEq (lam "x" (lam "y" (ap (v "x") (v "y")))) (lam "y" (lam "x" (ap (v "y") (v "x"))))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (ap (v \"x\") (v \"y\"))) (lam \"z\" (ap (v \"z\") (v \"y\")))" (Term.alphaEq (lam "x" (ap (v "x") (v "y"))) (lam "z" (ap (v "z") (v "y")))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (ap (v \"x\") (v \"y\"))) (lam \"y\" (ap (v \"y\") (v \"y\")))" (Term.alphaEq (lam "x" (ap (v "x") (v "y"))) (lam "y" (ap (v "y") (v "y")))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (v \"y\")) (lam \"y\" (v \"y\"))" (Term.alphaEq (lam "x" (v "y")) (lam "y" (v "y"))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (v \"y\")) (lam \"z\" (v \"y\"))" (Term.alphaEq (lam "x" (v "y")) (lam "z" (v "y"))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (v \"y\")) (lam \"z\" (v \"z\"))" (Term.alphaEq (lam "x" (v "y")) (lam "z" (v "z"))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"x\" (v \"x\"))) (lam \"a\" (lam \"b\" (v \"b\")))" (Term.alphaEq (lam "x" (lam "x" (v "x"))) (lam "a" (lam "b" (v "b")))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"x\" (v \"x\"))) (lam \"a\" (lam \"b\" (v \"a\")))" (Term.alphaEq (lam "x" (lam "x" (v "x"))) (lam "a" (lam "b" (v "a")))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (v \"y\"))) (lam \"y\" (lam \"y\" (v \"y\")))" (Term.alphaEq (lam "x" (lam "y" (v "y"))) (lam "y" (lam "y" (v "y")))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"x\" (v \"x\"))) (lam \"x\" (lam \"y\" (v \"x\")))" (Term.alphaEq (lam "x" (lam "x" (v "x"))) (lam "x" (lam "y" (v "x")))) false
#eval Studylus.check "Term.alphaEq (ap (lam \"x\" (v \"x\")) (v \"y\")) (ap (lam \"z\" (v \"z\")) (v \"y\"))" (Term.alphaEq (ap (lam "x" (v "x")) (v "y")) (ap (lam "z" (v "z")) (v "y"))) true
#eval Studylus.check "Term.alphaEq (ap (lam \"x\" (v \"x\")) (v \"y\")) (ap (lam \"z\" (v \"z\")) (v \"w\"))" (Term.alphaEq (ap (lam "x" (v "x")) (v "y")) (ap (lam "z" (v "z")) (v "w"))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (ap (lam \"x\" (v \"x\")) (v \"x\"))) (lam \"a\" (ap (lam \"b\" (v \"b\")) (v \"a\")))" (Term.alphaEq (lam "x" (ap (lam "x" (v "x")) (v "x"))) (lam "a" (ap (lam "b" (v "b")) (v "a")))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (ap (lam \"x\" (v \"x\")) (v \"x\"))) (lam \"a\" (ap (lam \"b\" (v \"b\")) (v \"b\")))" (Term.alphaEq (lam "x" (ap (lam "x" (v "x")) (v "x"))) (lam "a" (ap (lam "b" (v "b")) (v "b")))) false
#eval Studylus.check "Term.alphaEq (ap (v \"x\") (lam \"x\" (v \"x\"))) (ap (v \"x\") (lam \"y\" (v \"y\")))" (Term.alphaEq (ap (v "x") (lam "x" (v "x"))) (ap (v "x") (lam "y" (v "y")))) true
#eval Studylus.check "Term.alphaEq (ap (v \"x\") (lam \"x\" (v \"x\"))) (ap (v \"y\") (lam \"y\" (v \"y\")))" (Term.alphaEq (ap (v "x") (lam "x" (v "x"))) (ap (v "y") (lam "y" (v "y")))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (ap (v \"x\") (v \"y\")))) (lam \"y\" (lam \"x\" (ap (v \"x\") (v \"y\"))))" (Term.alphaEq (lam "x" (lam "y" (ap (v "x") (v "y")))) (lam "y" (lam "x" (ap (v "x") (v "y"))))) false
#eval Studylus.check "Term.alphaEq (v \"x\") (lam \"x\" (v \"x\"))" (Term.alphaEq (v "x") (lam "x" (v "x"))) false
#eval Studylus.check "Term.alphaEq (ap (v \"x\") (v \"y\")) (v \"x\")" (Term.alphaEq (ap (v "x") (v "y")) (v "x")) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (v \"x\")) (ap (lam \"x\" (v \"x\")) (lam \"x\" (v \"x\")))" (Term.alphaEq (lam "x" (v "x")) (ap (lam "x" (v "x")) (lam "x" (v "x")))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (ap (v \"x\") (v \"x\"))) (lam \"y\" (ap (v \"y\") (v \"y\")))" (Term.alphaEq (lam "x" (ap (v "x") (v "x"))) (lam "y" (ap (v "y") (v "y")))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (ap (v \"x\") (v \"x\"))) (lam \"y\" (ap (v \"y\") (v \"x\")))" (Term.alphaEq (lam "x" (ap (v "x") (v "x"))) (lam "y" (ap (v "y") (v "x")))) false
#eval Studylus.check "Term.alphaEq (lam \"a\" (lam \"b\" (lam \"c\" (ap (ap (v \"a\") (v \"c\")) (ap (v \"b\") (v \"c\")))))) (lam \"x\" (lam \"y\" (lam \"z\" (ap (ap (v \"x\") (v \"z\")) (ap (v \"y\") (v \"z\"))))))" (Term.alphaEq (lam "a" (lam "b" (lam "c" (ap (ap (v "a") (v "c")) (ap (v "b") (v "c")))))) (lam "x" (lam "y" (lam "z" (ap (ap (v "x") (v "z")) (ap (v "y") (v "z"))))))) true
#eval Studylus.check "Term.alphaEq (lam \"a\" (lam \"b\" (lam \"c\" (ap (ap (v \"a\") (v \"c\")) (ap (v \"b\") (v \"c\")))))) (lam \"x\" (lam \"y\" (lam \"z\" (ap (ap (v \"x\") (v \"z\")) (ap (v \"z\") (v \"y\"))))))" (Term.alphaEq (lam "a" (lam "b" (lam "c" (ap (ap (v "a") (v "c")) (ap (v "b") (v "c")))))) (lam "x" (lam "y" (lam "z" (ap (ap (v "x") (v "z")) (ap (v "z") (v "y"))))))) false
#eval Studylus.check "Term.alphaEq (ap (lam \"x\" (ap (v \"x\") (v \"x\"))) (lam \"x\" (ap (v \"x\") (v \"x\")))) (ap (lam \"p\" (ap (v \"p\") (v \"p\"))) (lam \"q\" (ap (v \"q\") (v \"q\"))))" (Term.alphaEq (ap (lam "x" (ap (v "x") (v "x"))) (lam "x" (ap (v "x") (v "x")))) (ap (lam "p" (ap (v "p") (v "p"))) (lam "q" (ap (v "q") (v "q"))))) true
#eval Studylus.check "Term.alphaEq (lam \"x'\" (v \"x'\")) (lam \"x\" (v \"x\"))" (Term.alphaEq (lam "x'" (v "x'")) (lam "x" (v "x"))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (ap (lam \"x\" (v \"x\")) (v \"y\")))) (lam \"p\" (lam \"q\" (ap (lam \"p\" (v \"p\")) (v \"q\"))))" (Term.alphaEq (lam "x" (lam "y" (ap (lam "x" (v "x")) (v "y")))) (lam "p" (lam "q" (ap (lam "p" (v "p")) (v "q"))))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (ap (lam \"x\" (v \"x\")) (v \"y\")))) (lam \"p\" (lam \"q\" (ap (lam \"q\" (v \"q\")) (v \"q\"))))" (Term.alphaEq (lam "x" (lam "y" (ap (lam "x" (v "x")) (v "y")))) (lam "p" (lam "q" (ap (lam "q" (v "q")) (v "q"))))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (ap (lam \"x\" (v \"x\")) (v \"y\")))) (lam \"p\" (lam \"q\" (ap (lam \"q\" (v \"q\")) (v \"p\"))))" (Term.alphaEq (lam "x" (lam "y" (ap (lam "x" (v "x")) (v "y")))) (lam "p" (lam "q" (ap (lam "q" (v "q")) (v "p"))))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (lam \"x\" (ap (v \"x\") (v \"y\"))))) (lam \"a\" (lam \"b\" (lam \"c\" (ap (v \"c\") (v \"b\")))))" (Term.alphaEq (lam "x" (lam "y" (lam "x" (ap (v "x") (v "y"))))) (lam "a" (lam "b" (lam "c" (ap (v "c") (v "b")))))) true
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (lam \"x\" (ap (v \"x\") (v \"y\"))))) (lam \"a\" (lam \"b\" (lam \"c\" (ap (v \"a\") (v \"b\")))))" (Term.alphaEq (lam "x" (lam "y" (lam "x" (ap (v "x") (v "y"))))) (lam "a" (lam "b" (lam "c" (ap (v "a") (v "b")))))) false
#eval Studylus.check "Term.alphaEq (lam \"x\" (lam \"y\" (v \"x\"))) (lam \"y\" (lam \"y\" (v \"y\")))" (Term.alphaEq (lam "x" (lam "y" (v "x"))) (lam "y" (lam "y" (v "y")))) false
#eval Studylus.check "Term.alphaEq (lam \"f\" (lam \"f\" (v \"f\"))) (lam \"f\" (lam \"g\" (v \"g\")))" (Term.alphaEq (lam "f" (lam "f" (v "f"))) (lam "f" (lam "g" (v "g")))) true
