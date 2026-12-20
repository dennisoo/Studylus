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

-- Step 1
def Expr.eval (m : Machine) (e : Expr) : Int :=
  sorry

-- Step 2
def Machine.set (m : Machine) (x : String) (v : Int) : Machine :=
  sorry

-- Step 3
def exec (fuel : Nat) (s : Stmt) (m : Machine) : Option Machine :=
  sorry

-- Step 4
def runProgram (s : Stmt) : Option (List Int) :=
  sorry

-- Step 5
def Stmt.assigned (s : Stmt) : List String :=
  sorry
