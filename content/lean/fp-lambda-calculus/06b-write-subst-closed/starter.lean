inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

def Term.subst (t : Term) (x : String) (r : Term) : Term :=
  sorry
