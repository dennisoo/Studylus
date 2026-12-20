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

-- Step 1
def Expr.eval (e : Expr) : Int :=
  sorry

-- Step 2
def compile (e : Expr) : List Instr :=
  sorry

-- Step 3
def step (i : Instr) (stack : List Int) : Option (List Int) :=
  sorry

-- Step 4
def run (code : List Instr) (stack : List Int) : Option (List Int) :=
  sorry
