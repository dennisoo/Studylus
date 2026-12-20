inductive Expr where
  | num (n : Int)
  | var (name : String)
  | neg (e : Expr)
  | add (a b : Expr)
  | mul (a b : Expr)
  deriving Repr, BEq

def Expr.eval (env : List (Prod String Int)) (e : Expr) : Int :=
  match e with
  | .num n => n
  | .var x =>
    match env.find? (fun p => p.1 == x) with
    | some p => p.2
    | none => 0
  | .neg a => -(a.eval env)
  | .add a b => a.eval env + b.eval env
  | .mul a b => a.eval env * b.eval env

def Expr.size (e : Expr) : Nat :=
  match e with
  | .num _ => 1
  | .var _ => 1
  | .neg a => 1 + a.size
  | .add a b => 1 + a.size + b.size
  | .mul a b => 1 + a.size + b.size

def Expr.subst (e : Expr) (x : String) (r : Expr) : Expr :=
  match e with
  | .num n => .num n
  | .var y => if y == x then r else .var y
  | .neg a => .neg (a.subst x r)
  | .add a b => .add (a.subst x r) (b.subst x r)
  | .mul a b => .mul (a.subst x r) (b.subst x r)

def Expr.simplify (e : Expr) : Expr :=
  match e with
  | .num n => .num n
  | .var x => .var x
  | .neg a =>
    match a.simplify with
    | .num n => .num (-n)
    | .neg b => b
    | s => .neg s
  | .add a b =>
    match a.simplify, b.simplify with
    | .num x, .num y => .num (x + y)
    | .num 0, s => s
    | s, .num 0 => s
    | s, t => .add s t
  | .mul a b =>
    match a.simplify, b.simplify with
    | .num x, .num y => .num (x * y)
    | .num 0, _ => .num 0
    | _, .num 0 => .num 0
    | .num 1, s => s
    | s, .num 1 => s
    | s, t => .mul s t
