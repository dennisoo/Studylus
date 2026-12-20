inductive Formula where
  | var (name : String)
  | neg (f : Formula)
  | conj (a b : Formula)
  | disj (a b : Formula)
  | imp (a b : Formula)
  deriving Repr, BEq

abbrev Assignment := List (Prod String Bool)

def Formula.eval (asg : Assignment) (f : Formula) : Bool :=
  sorry

def Formula.vars (f : Formula) : List String :=
  sorry

def assignments (names : List String) : List Assignment :=
  sorry

def Formula.isTautology (f : Formula) : Bool :=
  sorry

def Formula.equivalent (f g : Formula) : Bool :=
  sorry
