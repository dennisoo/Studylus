def sell (pay : IO Unit) (left : IO.Ref Nat) (amount : Nat) : IO Bool := do
  let n <- left.get
  if n < amount then return false
  pay
  left.set (n - amount)
  return true
