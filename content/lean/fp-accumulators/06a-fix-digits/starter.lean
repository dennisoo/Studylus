def digitsGo (acc : List Nat) (n : Nat) : List Nat :=
  if n < 10 then acc ++ [n]
  else digitsGo (acc ++ [n % 10]) (n / 10)
termination_by n

def digits (n : Nat) : List Nat :=
  digitsGo [] n
