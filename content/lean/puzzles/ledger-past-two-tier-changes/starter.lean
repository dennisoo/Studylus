def firstLedger (target limit : Nat) : Option Nat := Id.run do
  let credit := fun size =>
    if size < 4 then size else if size < 6 then size + 2
    else if size < 8 then size + 4 else size + 4 + 3 * ((size - 8) / 3 + 1) - 6
  let mut low := 0
  let mut high := limit + 1
  while low < high do
    let middle := (low + high) / 2
    if credit middle ≥ target then high := middle
    else low := middle + 1
  if low ≤ limit && credit low ≥ target then return some low
  return none
