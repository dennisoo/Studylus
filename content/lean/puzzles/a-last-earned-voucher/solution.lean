def voucherCount (points : Nat) : Option Nat :=
  let tail := points % 5
  if tail > 2 then none else some (3 * (points / 5) + tail)
