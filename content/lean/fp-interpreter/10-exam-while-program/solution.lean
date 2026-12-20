inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | sub (a b : Expr)
  | mul (a b : Expr)
  | less (a b : Expr)
  deriving Repr, BEq

inductive Stmt where
  | skip
  | assign (name : String) (value : Expr)
  | print (value : Expr)
  | seq (first second : Stmt)
  | ifElse (cond : Expr) (yes no : Stmt)
  | repeatN (times : Expr) (body : Stmt)
  | whileLoop (cond : Expr) (body : Stmt)
  deriving Repr, BEq

structure Machine where
  vars : List (Prod String Int)
  out : List Int
  deriving Repr, BEq

def Machine.empty : Machine := { vars := [], out := [] }

def Machine.get (m : Machine) (x : String) : Int :=
  match m.vars.find? (fun p => p.1 == x) with
  | some p => p.2
  | none => 0

def Expr.eval (m : Machine) (e : Expr) : Int :=
  match e with
  | .num n => n
  | .var x => m.get x
  | .add a b => a.eval m + b.eval m
  | .sub a b => a.eval m - b.eval m
  | .mul a b => a.eval m * b.eval m
  | .less a b => if a.eval m < b.eval m then 1 else 0

def Machine.set (m : Machine) (x : String) (v : Int) : Machine :=
  { m with vars := (x, v) :: m.vars.filter (fun p => p.1 != x) }

def exec (fuel : Nat) (s : Stmt) (m : Machine) : Option Machine :=
  match fuel with
  | 0 => none
  | n + 1 =>
    match s with
    | .skip => some m
    | .assign x e => some (m.set x (e.eval m))
    | .print e => some { m with out := m.out ++ [e.eval m] }
    | .seq a b =>
      match exec n a m with
      | none => none
      | some m1 => exec n b m1
    | .ifElse c t f => if c.eval m != 0 then exec n t m else exec n f m
    | .whileLoop c b =>
      if c.eval m == 0 then
        some m
      else
        match exec n b m with
        | none => none
        | some m1 => exec n (.whileLoop c b) m1
    | .repeatN e b =>
      let k := e.eval m
      if k <= 0 then
        some m
      else
        match exec n b m with
        | none => none
        | some m1 => exec n (.repeatN (.num (k - 1)) b) m1

def runProgram (s : Stmt) : Option (List Int) :=
  match exec 200 s Machine.empty with
  | none => none
  | some m => some m.out

def Stmt.assigned (s : Stmt) : List String :=
  match s with
  | .skip => []
  | .assign x _ => [x]
  | .print _ => []
  | .seq a b => (a.assigned ++ b.assigned).eraseDups
  | .ifElse _ t f => (t.assigned ++ f.assigned).eraseDups
  | .repeatN _ b => b.assigned
  | .whileLoop _ b => b.assigned
