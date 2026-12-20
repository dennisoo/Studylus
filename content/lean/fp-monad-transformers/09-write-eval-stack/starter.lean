inductive Term where
  | num (n : Int)
  | var (x : String)
  | add (a b : Term)
  | letIn (x : String) (value body : Term)

abbrev Env := List (String × Int)

abbrev Eval := ReaderT Env (StateT Nat (Except String))

def spend : Eval Unit :=
  sorry

def eval (term : Term) : Eval Int :=
  sorry

def runTerm (budget : Nat) (term : Term) : Except String (Int × Nat) :=
  sorry
