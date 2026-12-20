def gaugeMarks (lower upper : Int) (digit : Nat) : Nat :=
  let count (small large : Nat) : Nat :=
    let earliest := small + (digit + 10 - small % 10) % 10
    if earliest > large then 0 else (large - earliest) / 10 + 1
  if upper < lower then 0
  else
    let neg := if lower < 0 then count (min upper (-1)).natAbs lower.natAbs else 0
    let pos := if upper ≥ 0 then count (max lower 0).toNat upper.toNat else 0
    neg + pos
