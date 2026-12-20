def auditMarks (left right : Nat) (moves : List (Nat × Nat)) : Nat × Nat × Bool := 
  let (a,b,side) := moves.foldl (fun (a,b,side) (debit,credit) =>
    if side then
      if b < debit then (a,b,side) else (a+credit,b-debit,false)
    else
      if a < debit then (a,b,side) else (a-debit,b+credit,true)) (left,right,false)
  (a,b,side)
