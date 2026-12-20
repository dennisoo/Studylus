inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

def lookupName : List (Prod String Term) -> String -> Term
  | [], x => .var x
  | (y, t) :: rest, x => if y == x then t else lookupName rest x

def Term.substList (t : Term) (env : List (Prod String Term)) : Term :=
  match t with
  | .var x => lookupName env x
  | .app f a => .app (f.substList env) (a.substList env)
  | .lam x b => .lam x (b.substList (env.filter (fun p => p.1 != x)))
