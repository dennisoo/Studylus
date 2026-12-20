inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

open Term

def Term.render : Term -> String
  | .var x => x
  | .lam x b => "(fun " ++ x ++ " => " ++ b.render ++ ")"
  | .app f a => "(" ++ f.render ++ " " ++ a.render ++ ")"

def Term.subst (t : Term) (x : String) (r : Term) : Term :=
  match t with
  | .var y => if y == x then r else .var y
  | .app f a => .app (f.subst x r) (a.subst x r)
  | .lam y b => if y == x then .lam y b else .lam y (b.subst x r)

def idy : Term := lam "y" (var "y")

#eval ((app (var "x") (var "x")).subst "x" idy).render
#eval ((lam "x" (var "x")).subst "x" idy).render
#eval ((lam "z" (app (var "z") (var "x"))).subst "x" idy).render
#eval ((var "w").subst "x" idy).render
