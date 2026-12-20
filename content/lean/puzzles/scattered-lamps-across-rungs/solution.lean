def rungLamps (rows : List (Bool × Bool × Bool)) (startRight : Bool) : Nat × Nat := 
  let (_, left, right) := rows.foldl (fun (side, left, right) (l, r, cross) =>
    (side != cross, left + (if !side && l then 1 else 0),
      right + (if side && r then 1 else 0))) (startRight, 0, 0)
  (left, right)
