inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | letIn (name : String) (value body : Expr)

def lookup (env : List (Prod String Int)) (x : String) : Option Int :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

def eval (env : List (Prod String Int)) (e : Expr) : Option Int :=
  match e with
  | .num n => some n
  | .var x => lookup env x
  | .add a b =>
    match eval env a, eval env b with
    | some x, some y => some (x + y)
    | _, _ => none
  | .letIn x v b =>
    match eval env v with
    | none => none
    | some r => eval ((x, r) :: env) b

-- let x = 1 in (let x = 2 in x) + x
#eval eval [] (.letIn "x" (.num 1) (.add (.letIn "x" (.num 2) (.var "x")) (.var "x")))
-- (let x = 5 in x) + x
#eval eval [] (.add (.letIn "x" (.num 5) (.var "x")) (.var "x"))
-- let x = 1 in let y = x + 1 in let x = 10 in y + x
#eval eval [] (.letIn "x" (.num 1) (.letIn "y" (.add (.var "x") (.num 1)) (.letIn "x" (.num 10) (.add (.var "y") (.var "x")))))
-- let x = x + 1 in x, with x = 4 from outside
#eval eval [("x", 4)] (.letIn "x" (.add (.var "x") (.num 1)) (.var "x"))
