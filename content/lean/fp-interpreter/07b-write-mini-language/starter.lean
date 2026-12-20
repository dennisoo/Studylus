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

-- Step 1
def lookup (env : Env) (x : String) : Option Value :=
  sorry

-- Steps 2 and 3
def eval (fuel : Nat) (env : Env) (e : Expr) : Outcome :=
  sorry

-- Step 4
def fn2 (p q : String) (body : Expr) : Expr :=
  sorry

def call2 (f a b : Expr) : Expr :=
  sorry

-- Step 5
def Outcome.show (o : Outcome) : String :=
  sorry

-- Step 6
def runProgram (e : Expr) : String :=
  sorry
