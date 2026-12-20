def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α
def two : Church := fun _ f z => f (f z)
def three : Church := fun _ f z => f (f (f z))

#eval two Nat (fun k => k * k) 3
#eval three String (fun s => s ++ "ab") ""
#eval two (Nat -> Nat) (fun g x => g (g x)) (fun x => x + 1) 0
#eval three (List Nat) (fun l => l.length :: l) []
