def add (a b : Nat) : Nat := a + b

def twice (f : Nat -> Nat) (x : Nat) : Nat :=
  f (f x)

#check (add)
#eval add 5 3
#eval twice (add 5) 1
#eval twice (fun x => x * x) 3
#eval [1, 2, 3].map (fun x => add x x)
