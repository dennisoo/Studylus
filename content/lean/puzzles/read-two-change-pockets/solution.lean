def changePockets (total reserve : Nat) : Option (Nat × Nat) :=
  if reserve > total then none
  else
    let amount := total - reserve
    let remainder := amount % 5
    if remainder % 2 != 0 then none else some (amount / 5, remainder / 2)
