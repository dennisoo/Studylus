def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α

def Church.toNat (n : Church) : Nat := n Nat (fun k => k + 1) 0

def Church.zero : Church := fun _ _ z => z

def Church.succ (n : Church) : Church :=
  sorry

def Church.add (m n : Church) : Church :=
  sorry

def Church.mul (m n : Church) : Church :=
  sorry

def Church.pow (b e : Church) : Church :=
  sorry

def Church.isZero (n : Church) : Bool :=
  sorry
