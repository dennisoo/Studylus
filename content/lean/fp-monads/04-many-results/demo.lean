instance : Monad List where
  pure x := [x]
  bind xs f := xs.flatMap f

def sizes : List (String × Nat) := [("S", 2), ("L", 3)]
def drinks : List (String × Nat) := [("tea", 1), ("cola", 2)]

def affordable (budget : Nat) : List (String × String) := do
  let (s, sp) <- sizes
  let (d, dp) <- drinks
  if sp + dp <= budget then [(s, d)] else []

#eval affordable 4
#eval affordable 5
#eval affordable 2
