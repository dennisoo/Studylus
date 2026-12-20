inductive Expr where
  | num (n : Int)
  | bool (b : Bool)
  | var (name : String)
  | add (a b : Expr)
  | less (a b : Expr)
  | ifElse (cond yes no : Expr)
  | letIn (name : String) (value body : Expr)
  | fn (param : String) (body : Expr)
  | call (f arg : Expr)
  deriving Repr, BEq

inductive Value where
  | num (n : Int)
  | bool (b : Bool)
  | closure (param : String) (body : Expr) (env : List (Prod String Value))
  deriving Repr, BEq

inductive Outcome where
  | ok (v : Value)
  | error (msg : String)
  | outOfFuel
  deriving Repr, BEq

abbrev Env := List (Prod String Value)

def lookup (env : Env) (x : String) : Option Value :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

def eval (fuel : Nat) (env : Env) (e : Expr) : Outcome :=
  match fuel with
  | 0 => .outOfFuel
  | n + 1 =>
    match e with
    | .num k => .ok (.num k)
    | .bool b => .ok (.bool b)
    | .var x =>
      match lookup env x with
      | some v => .ok v
      | none => .error ("unknown variable " ++ x)
    | .add a b =>
      match eval n env a with
      | .ok va =>
        match eval n env b with
        | .ok vb =>
          match va, vb with
          | .num x, .num y => .ok (.num (x + y))
          | _, _ => .error "expected a number"
        | other => other
      | other => other
    | .less a b =>
      match eval n env a with
      | .ok va =>
        match eval n env b with
        | .ok vb =>
          match va, vb with
          | .num x, .num y => .ok (.bool (x < y))
          | _, _ => .error "expected a number"
        | other => other
      | other => other
    | .ifElse c t f =>
      match eval n env c with
      | .ok (.bool true) => eval n env t
      | .ok (.bool false) => eval n env f
      | .ok _ => .error "expected a boolean"
      | other => other
    | .letIn x v b =>
      match eval n env v with
      | .ok r => eval n ((x, r) :: env) b
      | other => other
    | .fn p b => .ok (.closure p b env)
    | .call f a =>
      match eval n env f with
      | .ok vf =>
        match eval n env a with
        | .ok arg =>
          match vf with
          | .closure p b cenv => eval n ((p, arg) :: cenv) b
          | _ => .error "expected a function"
        | other => other
      | other => other

def fn2 (p q : String) (body : Expr) : Expr :=
  .fn p (.fn q body)

def call2 (f a b : Expr) : Expr :=
  .call (.call f a) b

def Outcome.show (o : Outcome) : String :=
  match o with
  | .ok (.num n) => toString n
  | .ok (.bool b) => toString b
  | .ok (.closure _ _ _) => "<function>"
  | .error m => "error: " ++ m
  | .outOfFuel => "out of fuel"

def runProgram (e : Expr) : String :=
  (eval 100 [] e).show
