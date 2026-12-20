inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

def matchVar : List (Prod String String) -> String -> String -> Bool
  | [], x, y => x == y
  | (p, q) :: rest, x, y => if x == p || y == q then x == p && y == q else matchVar rest x y

def Term.alphaEqIn (env : List (Prod String String)) : Term -> Term -> Bool
  | .var x, .var y => matchVar env x y
  | .lam x b, .lam y c => b.alphaEqIn ((x, y) :: env) c
  | .app f a, .app g b => f.alphaEqIn env g && a.alphaEqIn env b
  | _, _ => false

def Term.alphaEq (a b : Term) : Bool :=
  a.alphaEqIn [] b
