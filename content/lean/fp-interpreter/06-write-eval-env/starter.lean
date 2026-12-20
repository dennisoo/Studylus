inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | mul (a b : Expr)
  | letIn (name : String) (value body : Expr)
  deriving Repr, BEq

abbrev Env := List (Prod String Int)

-- Step 1
def lookup (env : Env) (x : String) : Option Int :=
  sorry

-- Step 2
def eval (env : Env) (e : Expr) : Option Int :=
  sorry

-- Step 3
def evalAll (env : Env) (es : List Expr) : Option (List Int) :=
  sorry
