inductive Expr where
  | num (n : Int)
  | add (a b : Expr)
  | sub (a b : Expr)
  | mul (a b : Expr)
  deriving Repr, BEq

inductive Instr where
  | push (n : Int)
  | add
  | sub
  | mul
  deriving Repr, BEq

def Expr.eval (e : Expr) : Int :=
  match e with
  | .num n => n
  | .add a b => a.eval + b.eval
  | .sub a b => a.eval - b.eval
  | .mul a b => a.eval * b.eval

def compile (e : Expr) : List Instr :=
  match e with
  | .num n => [Instr.push n]
  | .add a b => compile a ++ compile b ++ [Instr.add]
  | .sub a b => compile a ++ compile b ++ [Instr.sub]
  | .mul a b => compile a ++ compile b ++ [Instr.mul]

def step (i : Instr) (stack : List Int) : Option (List Int) :=
  match i, stack with
  | .push n, _ => some (n :: stack)
  | .add, y :: x :: rest => some ((x + y) :: rest)
  | .sub, y :: x :: rest => some ((x - y) :: rest)
  | .mul, y :: x :: rest => some ((x * y) :: rest)
  | _, _ => none

def run (code : List Instr) (stack : List Int) : Option (List Int) :=
  match code with
  | [] => some stack
  | i :: rest =>
    match step i stack with
    | none => none
    | some stack2 => run rest stack2
