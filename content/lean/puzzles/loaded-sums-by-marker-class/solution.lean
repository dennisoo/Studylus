def slotWeights (lower upper marker pivot : Nat) : Nat :=
  ((List.range' lower (upper + 1 - lower)).map fun n =>
    if n % marker != 0 then n
    else if n < pivot && n / marker % 2 == 1 then n * 2
    else if n ≥ pivot && n / marker % 2 == 0 then n / 2
    else n).sum
