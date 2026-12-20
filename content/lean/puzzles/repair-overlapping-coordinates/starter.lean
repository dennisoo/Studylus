def applyPanelPatches (board : List (List (Option Nat))) (patches : List (Nat × Nat × Nat × Nat)) : List (List (Option Nat)) := 
  let ordered := patches.mergeSort (fun (a,_,_,_) (b,_,_,_) => a <= b)
  ordered.foldl (fun (panel : List (List (Option Nat))) (_,r,c,value) =>
    match board[r]?,panel[r]? with
    | some original,some row =>
      let left := (original[c-1]?).join
      let target := (original[c]?).join
      if c > 0 && left.isSome && target.isSome && left != target
      then panel.set r (row.set c (some value)) else panel
    | _,_ => panel) board
