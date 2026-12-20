def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α

def Church.toNat (n : Church) : Nat := n Nat (fun k => k + 1) 0

def Church.zero : Church := fun _ _ z => z

def Church.succ (n : Church) : Church := fun α f z => f (n α f z)

def Church.add (m n : Church) : Church := fun α f z => m α f (n α f z)

def Church.mul (m n : Church) : Church := fun α f => m α (n α f)

def two : Church := Church.succ (Church.succ Church.zero)
def three : Church := Church.succ two

#eval two.toNat
#eval (Church.add two three).toNat
#eval (Church.mul two three).toNat
#eval (Church.mul (Church.add two three) Church.zero).toNat
