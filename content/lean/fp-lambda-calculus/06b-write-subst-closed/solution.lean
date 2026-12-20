inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

def Term.subst (t : Term) (x : String) (r : Term) : Term :=
  match t with
  | .var y => if y == x then r else .var y
  | .app f a => .app (f.subst x r) (a.subst x r)
  | .lam y b => if y == x then .lam y b else .lam y (b.subst x r)
