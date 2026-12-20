inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | letIn (name : String) (value body : Expr)
  | fn (param : String) (body : Expr)
  | call (f arg : Expr)
  deriving Repr

inductive Value where
  | num (n : Int)
  | closure (param : String) (body : Expr) (env : List (Prod String Value))
  deriving Repr

inductive Outcome where
  | ok (v : Value)
  | error (msg : String)
  | outOfFuel
  deriving Repr

abbrev Env := List (Prod String Value)

def lookup (env : Env) (x : String) : Option Value :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

-- dynamic = false: static scope. dynamic = true: the body runs where the call is.
def eval (dynamic : Bool) (fuel : Nat) (env : Env) (e : Expr) : Outcome :=
  match fuel with
  | 0 => .outOfFuel
  | n + 1 =>
    match e with
    | .num k => .ok (.num k)
    | .var x =>
      match lookup env x with
      | some v => .ok v
      | none => .error ("unknown variable " ++ x)
    | .add a b =>
      match eval dynamic n env a, eval dynamic n env b with
      | .ok (.num x), .ok (.num y) => .ok (.num (x + y))
      | .ok _, .ok _ => .error "expected a number"
      | .ok _, other => other
      | other, _ => other
    | .letIn x v b =>
      match eval dynamic n env v with
      | .ok r => eval dynamic n ((x, r) :: env) b
      | other => other
    | .fn p b => .ok (.closure p b env)
    | .call f a =>
      match eval dynamic n env f, eval dynamic n env a with
      | .ok (.closure p b cenv), .ok arg =>
        eval dynamic n ((p, arg) :: (if dynamic then env else cenv)) b
      | .ok _, .ok _ => .error "expected a function"
      | .ok _, other => other
      | other, _ => other

-- let x = 1 in let f = (fn y => x + y) in let x = 10 in f 5
def demo : Expr :=
  .letIn "x" (.num 1) (.letIn "f" (.fn "y" (.add (.var "x") (.var "y")))
    (.letIn "x" (.num 10) (.call (.var "f") (.num 5))))

-- let mk = (fn k => fn x => x + k) in let a5 = mk 5 in let k = 100 in a5 1
def maker : Expr :=
  .letIn "mk" (.fn "k" (.fn "x" (.add (.var "x") (.var "k"))))
    (.letIn "a5" (.call (.var "mk") (.num 5)) (.letIn "k" (.num 100) (.call (.var "a5") (.num 1))))

-- (fn x => x x) (fn x => x x)
def omega : Expr :=
  .call (.fn "x" (.call (.var "x") (.var "x"))) (.fn "x" (.call (.var "x") (.var "x")))

#eval eval false 50 [] demo
#eval eval true 50 [] demo
#eval eval false 50 [] maker
#eval eval true 50 [] maker
#eval eval false 50 [] omega
#eval eval false 50 [] (.call (.num 1) (.num 2))
#eval eval false 50 [] (.call (.fn "x" (.var "y")) (.num 2))
#eval eval false 50 [("x", .num 1)] (.fn "y" (.add (.var "x") (.var "y")))
