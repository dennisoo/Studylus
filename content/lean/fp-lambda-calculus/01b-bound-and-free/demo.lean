inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

open Term

def Term.freeVars : Term -> List String
  | .var x => [x]
  | .lam x b => b.freeVars.filter (fun y => y != x)
  | .app f a => f.freeVars ++ a.freeVars.filter (fun y => !f.freeVars.contains y)

#eval (lam "x" (app (var "x") (var "y"))).freeVars
#eval (app (lam "x" (var "x")) (var "x")).freeVars
#eval (app (app (var "b") (var "a")) (var "b")).freeVars
#eval (lam "x" (lam "y" (app (var "x") (var "z")))).freeVars
