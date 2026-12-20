def e1 : Expr := .add (.lit 2) (.mul (.lit 3) .var)
def e2 : Expr := .neg (.add .var (.lit 1))
def e3 : Expr := .lit (-3)
def e4 : Expr := .mul (.neg .var) (.neg .var)
def e5 : Expr := .add (.lit 1) (.neg (.lit 2))

#eval Studylus.check "e1 folded to text" (e1.fold toString "x" (fun a => "~" ++ a) (fun a b => a ++ "+" ++ b) (fun a b => a ++ "*" ++ b)) "2+3*x"
#eval Studylus.check "e2 folded to text" (e2.fold toString "x" (fun a => "~" ++ a) (fun a b => a ++ "+" ++ b) (fun a b => a ++ "*" ++ b)) "~x+1"
#eval Studylus.check "Expr.eval 4 e1" (Expr.eval 4 e1) 14
#eval Studylus.check "Expr.eval 0 e1" (Expr.eval 0 e1) 2
#eval Studylus.check "Expr.eval 5 e2" (Expr.eval 5 e2) (-6 : Int)
#eval Studylus.check "Expr.eval 7 e3" (Expr.eval 7 e3) (-3 : Int)
#eval Studylus.check "Expr.eval 3 e4" (Expr.eval 3 e4) 9
#eval Studylus.check "Expr.eval 3 e5" (Expr.eval 3 e5) (-1 : Int)
#eval Studylus.check "Expr.eval 2 Expr.var" (Expr.eval 2 Expr.var) 2
#eval Studylus.check "Expr.render e1" (Expr.render e1) "(2 + (3 * x))"
#eval Studylus.check "Expr.render e2" (Expr.render e2) "(-(x + 1))"
#eval Studylus.check "Expr.render e3" (Expr.render e3) "-3"
#eval Studylus.check "Expr.render e4" (Expr.render e4) "((-x) * (-x))"
#eval Studylus.check "Expr.render Expr.var" (Expr.render Expr.var) "x"
#eval Studylus.check "Expr.usesVar e1" (Expr.usesVar e1) true
#eval Studylus.check "Expr.usesVar e2" (Expr.usesVar e2) true
#eval Studylus.check "Expr.usesVar e3" (Expr.usesVar e3) false
#eval Studylus.check "Expr.usesVar e5" (Expr.usesVar e5) false
#eval Studylus.check "Expr.usesVar (Expr.mul (Expr.lit 1) Expr.var)" (Expr.usesVar (Expr.mul (Expr.lit 1) Expr.var)) true
#eval Studylus.check "Expr.usesVar (Expr.mul Expr.var (Expr.lit 1))" (Expr.usesVar (Expr.mul Expr.var (Expr.lit 1))) true
#eval Studylus.check "Expr.subst (Expr.lit 7) e1" (Expr.subst (Expr.lit 7) e1) (Expr.add (Expr.lit 2) (Expr.mul (Expr.lit 3) (Expr.lit 7)))
#eval Studylus.check "Expr.subst (Expr.lit 7) e3" (Expr.subst (Expr.lit 7) e3) e3
#eval Studylus.check "Expr.subst (Expr.neg Expr.var) Expr.var" (Expr.subst (Expr.neg Expr.var) Expr.var) (Expr.neg Expr.var)
#eval Studylus.check "Expr.eval 0 (Expr.subst (Expr.lit 2) e2)" (Expr.eval 0 (Expr.subst (Expr.lit 2) e2)) (-3 : Int)
#eval Studylus.check "Expr.render (Expr.subst (Expr.add Expr.var (Expr.lit 1)) e4)" (Expr.render (Expr.subst (Expr.add Expr.var (Expr.lit 1)) e4)) "((-(x + 1)) * (-(x + 1)))"
