def newRows (stock first normal total opened damaged : Nat) : Option Nat := Id.run do
  if stock == 0 then return some 0
  let mut available := 0
  for row in [1:total + 1] do
    let capacity := if row == 1 then first else normal
    available := available + if row == damaged then capacity / 2 else capacity
    if available ≥ stock then return some (row - opened)
  return none
