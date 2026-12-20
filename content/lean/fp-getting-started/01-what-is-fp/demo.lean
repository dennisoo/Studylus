def double (n : Nat) : Nat :=
  n * 2

def addOne (n : Nat) : Nat :=
  n + 1

def start : Nat := 5

def twice (f : Nat -> Nat) (x : Nat) : Nat :=
  f (f x)

#eval double 21
#eval addOne start
#eval start
#eval twice double 5
