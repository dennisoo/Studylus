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

def lookup (env : List (Prod String Value)) (x : String) : Option Value :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

def eval (fuel : Nat) (env : List (Prod String Value)) (e : Expr) : Option Value :=
  match fuel with
  | 0 => none
  | n + 1 =>
    match e with
    | .num k => some (.num k)
    | .var x => lookup env x
    | .add a b =>
      match eval n env a, eval n env b with
      | some (.num x), some (.num y) => some (.num (x + y))
      | _, _ => none
    | .letIn x v b =>
      match eval n env v with
      | none => none
      | some r => eval n ((x, r) :: env) b
    | .fn p b => some (.closure p b env)
    | .call f a =>
      match eval n env f, eval n env a with
      | some (.closure p b cenv), some arg => eval n ((p, arg) :: cenv) b
      | _, _ => none

-- let x = 1 in let f = (fn y => x + y) in let x = 10 in f 5
#eval eval 50 [] (.letIn "x" (.num 1) (.letIn "f" (.fn "y" (.add (.var "x") (.var "y"))) (.letIn "x" (.num 10) (.call (.var "f") (.num 5)))))
-- let f = (fn x => y) in let y = 3 in f 0
#eval eval 50 [] (.letIn "f" (.fn "x" (.var "y")) (.letIn "y" (.num 3) (.call (.var "f") (.num 0))))
-- let a = 2 in let f = (fn x => fn y => x + y + a) in let a = 100 in (f 1) 2
#eval eval 50 [] (.letIn "a" (.num 2) (.letIn "f" (.fn "x" (.fn "y" (.add (.add (.var "x") (.var "y")) (.var "a")))) (.letIn "a" (.num 100) (.call (.call (.var "f") (.num 1)) (.num 2)))))
-- fn x => q, written where q = 7
#eval eval 50 [("q", .num 7)] (.fn "x" (.var "q"))
