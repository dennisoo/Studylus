def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α

def Church.toNat (n : Church) : Nat := n Nat (fun k => k + 1) 0

def Church.zero : Church := fun _ _ z => z

def Church.succ (n : Church) : Church := fun α f z => f (n α f z)

def Church.add (m n : Church) : Church := fun α f z => m α f (n α f z)

def Church.mul (m n : Church) : Church := fun α f => m α (n α f)

def Church.pow (b e : Church) : Church := fun α f z => e (α -> α) (b α) f z

def Church.isZero (n : Church) : Bool := n Bool (fun _ => false) true
