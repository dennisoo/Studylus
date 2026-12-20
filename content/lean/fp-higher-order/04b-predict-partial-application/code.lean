def add (a b : Nat) : Nat := a + b
def addTwo : Nat -> Nat := add 2

#eval addTwo 5
#eval (2 - ·) 10
#eval [1, 2, 3, 4].map (· * 3) |>.filter (· > 6)
#eval [1, 2, 3, 4].filter (· > 6) |>.map (· * 3)
