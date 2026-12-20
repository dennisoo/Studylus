def bandCharge (amount : Int) : Int :=
  let magnitude := amount.natAbs
  let first := min magnitude 10
  let middle := min (magnitude - 10) 10
  let last := magnitude - 20
  let charge := Int.ofNat (first / 3 + middle * 2 / 5 + last / 2)
  if amount < 0 then -charge else charge
