def sell (pay : IO Unit) (left : IO.Ref Nat) (amount : Nat) : IO Bool := do
  let reserved <- left.modifyGet (fun n =>
    if n < amount then (false, n) else (true, n - amount))
  if !reserved then return false
  try
    pay
  catch e =>
    left.modify (fun n => n + amount)
    throw e
  return true
