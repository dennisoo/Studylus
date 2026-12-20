inductive Expr where
  | num (n : Int)
  | bool (b : Bool)
  | var (name : String)
  | add (a b : Expr)
  | less (a b : Expr)
  | ifElse (cond yes no : Expr)
  | letIn (name : String) (value body : Expr)

inductive Value where
  | num (n : Int)
  | bool (b : Bool)
  deriving Repr

abbrev Env := List (Prod String Value)

def lookup (env : Env) (x : String) : Option Value :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

def eval (env : Env) (e : Expr) : Except String Value :=
  match e with
  | .num n => .ok (.num n)
  | .bool b => .ok (.bool b)
  | .var x =>
    match lookup env x with
    | some v => .ok v
    | none => .error ("unknown variable " ++ x)
  | .add a b =>
    match eval env a with
    | .error m => .error m
    | .ok va =>
      match eval env b with
      | .error m => .error m
      | .ok vb =>
        match va, vb with
        | .num x, .num y => .ok (.num (x + y))
        | _, _ => .error "expected a number"
  | .less a b =>
    match eval env a, eval env b with
    | .error m, _ => .error m
    | _, .error m => .error m
    | .ok (.num x), .ok (.num y) => .ok (.bool (x < y))
    | _, _ => .error "expected a number"
  | .ifElse c t f =>
    match eval env c with
    | .error m => .error m
    | .ok (.bool true) => eval env t
    | .ok (.bool false) => eval env f
    | .ok _ => .error "expected a boolean"
  | .letIn x v b =>
    match eval env v with
    | .error m => .error m
    | .ok r => eval ((x, r) :: env) b

#eval eval [] (.ifElse (.less (.num 1) (.num 2)) (.num 10) (.num 20))
#eval eval [] (.ifElse (.bool true) (.num 1) (.var "nope"))
