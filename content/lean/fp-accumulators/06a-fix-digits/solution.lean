def digitsGo (acc : List Nat) (n : Nat) : List Nat :=
  if n < 10 then n :: acc
  else digitsGo (n % 10 :: acc) (n / 10)
termination_by n

def digits (n : Nat) : List Nat :=
  digitsGo [] n
