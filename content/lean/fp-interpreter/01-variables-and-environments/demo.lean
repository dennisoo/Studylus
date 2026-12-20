inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | mul (a b : Expr)
  | letIn (name : String) (value body : Expr)
  deriving Repr

abbrev Env := List (Prod String Int)

def lookup (env : Env) (x : String) : Option Int :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

def eval (env : Env) (e : Expr) : Option Int :=
  match e with
  | .num n => some n
  | .var x => lookup env x
  | .add a b =>
    match eval env a, eval env b with
    | some x, some y => some (x + y)
    | _, _ => none
  | .mul a b =>
    match eval env a, eval env b with
    | some x, some y => some (x * y)
    | _, _ => none
  | .letIn x v b =>
    match eval env v with
    | none => none
    | some r => eval ((x, r) :: env) b

def sample : Expr :=
  .letIn "x" (.num 2) (.mul (.var "x") (.add (.var "x") (.num 1)))

-- let x = 1 in (let x = 2 in x) + x
def shadow : Expr :=
  .letIn "x" (.num 1) (.add (.letIn "x" (.num 2) (.var "x")) (.var "x"))

#eval eval [] sample
#eval eval [] shadow
