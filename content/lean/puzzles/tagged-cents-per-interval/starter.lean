def bandCharge (amount : Int) : Int :=
  let magnitude := amount.natAbs
  let first := min magnitude 10
  let middle := min (magnitude - 10) 10
  let last := magnitude - 20
  let charge := Int.ofNat ((10 * first + 12 * middle + 15 * last) / 30)
  if amount < 0 then -charge else charge
