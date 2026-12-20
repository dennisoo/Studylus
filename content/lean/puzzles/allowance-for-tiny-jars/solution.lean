def jarAllowance (capacity : Nat) (amounts : List Nat) : Nat × Nat :=
  if capacity == 0 then (0, 0)
  else amounts.foldl (fun (credited, held) n =>
    if n % capacity == 1 then (credited, held + n / capacity)
    else (credited + n / capacity, held)) (0, 0)
