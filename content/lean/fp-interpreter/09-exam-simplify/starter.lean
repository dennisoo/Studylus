inductive Expr where
  | num (n : Int)
  | var (name : String)
  | neg (e : Expr)
  | add (a b : Expr)
  | mul (a b : Expr)
  deriving Repr, BEq

def Expr.eval (env : List (Prod String Int)) (e : Expr) : Int :=
  sorry

def Expr.size (e : Expr) : Nat :=
  sorry

def Expr.subst (e : Expr) (x : String) (r : Expr) : Expr :=
  sorry

def Expr.simplify (e : Expr) : Expr :=
  sorry
