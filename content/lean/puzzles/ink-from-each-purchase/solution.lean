def purchaseTickets (first second size : Nat) : Nat × Nat :=
  let a := first % size
  let b := second % size
  if a * 2 > size && a ≥ b then (first / size + 1, second / size)
  else if b * 2 > size then (first / size, second / size + 1)
  else (first / size, second / size)
