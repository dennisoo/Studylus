inductive Expr where
  | lit (n : Int)
  | var
  | neg (e : Expr)
  | add (a b : Expr)
  | mul (a b : Expr)
  deriving Repr, BEq

def Expr.fold {β : Type} (lit : Int -> β) (var : β) (neg : β -> β) (add : β -> β -> β) (mul : β -> β -> β) : Expr -> β
  | .lit n => lit n
  | .var => var
  | .neg e => neg (e.fold lit var neg add mul)
  | .add a b => add (a.fold lit var neg add mul) (b.fold lit var neg add mul)
  | .mul a b => mul (a.fold lit var neg add mul) (b.fold lit var neg add mul)

def Expr.eval (x : Int) (e : Expr) : Int :=
  e.fold (fun n => n) x (fun a => -a) (fun a b => a + b) (fun a b => a * b)

def Expr.render (e : Expr) : String :=
  e.fold toString "x" (fun a => "(-" ++ a ++ ")") (fun a b => "(" ++ a ++ " + " ++ b ++ ")") (fun a b => "(" ++ a ++ " * " ++ b ++ ")")

def Expr.usesVar (e : Expr) : Bool :=
  e.fold (fun _ => false) true (fun a => a) (fun a b => a || b) (fun a b => a || b)

def Expr.subst (r : Expr) (e : Expr) : Expr :=
  e.fold Expr.lit r Expr.neg Expr.add Expr.mul
