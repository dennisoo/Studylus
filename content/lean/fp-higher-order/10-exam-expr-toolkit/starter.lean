inductive Expr where
  | lit (n : Int)
  | var
  | neg (e : Expr)
  | add (a b : Expr)
  | mul (a b : Expr)
  deriving Repr, BEq

def Expr.fold {β : Type} (lit : Int -> β) (var : β) (neg : β -> β) (add : β -> β -> β) (mul : β -> β -> β) : Expr -> β :=
  sorry

def Expr.eval (x : Int) (e : Expr) : Int :=
  sorry

def Expr.render (e : Expr) : String :=
  sorry

def Expr.usesVar (e : Expr) : Bool :=
  sorry

def Expr.subst (r : Expr) (e : Expr) : Expr :=
  sorry
