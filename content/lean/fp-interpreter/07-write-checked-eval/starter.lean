inductive Expr where
  | num (n : Int)
  | bool (b : Bool)
  | var (name : String)
  | add (a b : Expr)
  | less (a b : Expr)
  | ifElse (cond yes no : Expr)
  | letIn (name : String) (value body : Expr)
  deriving Repr, BEq

inductive Value where
  | num (n : Int)
  | bool (b : Bool)
  deriving Repr, BEq

abbrev Env := List (Prod String Value)

def lookup (env : Env) (x : String) : Option Value :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

def eval (env : Env) (e : Expr) : Except String Value :=
  sorry
