def switchCrosses (board : List (List Bool)) (lit : Nat) : Nat :=
  let w := (board.headD []).length
  let off := (List.range w).map fun c => board.countP fun row => !(row[c]?.getD false)
  (board.map fun row =>
    let dark := row.count false
    row.zipIdx.countP fun (value,c) =>
      let total := dark + off[c]?.getD 0
      (if value then total+1 else total-2) == lit).sum
