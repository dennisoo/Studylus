def commonNote (first second : List (Option Nat)) (offered : List Nat) : Option Nat := 
  let gaps := fun (line : List (Option Nat)) => line.countP Option.isNone
  let rises := fun (line : List (Option Nat)) value =>
    let filled := line.map (·.getD value)
    (filled.zip (filled.drop 1)).countP (fun (a,b) => a < b)
  if gaps first != 1 || gaps second != 1 then none
  else offered.find? (fun n => rises first n == rises second n)
