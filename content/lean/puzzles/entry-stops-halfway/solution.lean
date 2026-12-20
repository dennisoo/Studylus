def neededBins (amount capacity available : Nat) : Option Nat :=
  if amount == 0 then some 0
  else if capacity == 0 then none
  else
    let additional := (amount - capacity / 2 + capacity - 1) / capacity
    if additional + 1 ≤ available then some (additional + 1) else none
