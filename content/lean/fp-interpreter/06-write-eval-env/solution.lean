inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | mul (a b : Expr)
  | letIn (name : String) (value body : Expr)
  deriving Repr, BEq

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
    match eval env a with
    | none => none
    | some x =>
      match eval env b with
      | none => none
      | some y => some (x + y)
  | .mul a b =>
    match eval env a with
    | none => none
    | some x =>
      match eval env b with
      | none => none
      | some y => some (x * y)
  | .letIn x v b =>
    match eval env v with
    | none => none
    | some r => eval ((x, r) :: env) b

def evalAll (env : Env) (es : List Expr) : Option (List Int) :=
  match es with
  | [] => some []
  | e :: rest =>
    match eval env e with
    | none => none
    | some x =>
      match evalAll env rest with
      | none => none
      | some xs => some (x :: xs)
