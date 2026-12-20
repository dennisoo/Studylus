def cheapDial (reading step down up : Nat) : Nat :=
  let lower := (reading / step) * step
  let upper := ((reading + step - 1) / step) * step
  if lower == 0 then max step upper
  else if (reading - lower) * down ≤ (upper - reading) * up then lower else upper
