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

def identity : Term := lam "x" (var "x")
def constFirst : Term := lam "x" (lam "y" (var "x"))

#eval identity.render
#eval constFirst.render
#eval (app (app constFirst (var "a")) (var "b")).render
