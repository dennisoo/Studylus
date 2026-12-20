def applyPanelPatches (board : List (List (Option Nat))) (patches : List (Nat × Nat × Nat × Nat)) : List (List (Option Nat)) := 
  let ordered := patches.mergeSort (fun (a,_,_,_) (b,_,_,_) => a <= b)
  ordered.foldl (fun (panel : List (List (Option Nat))) (_,r,c,value) =>
    match panel[r]? with
    | none => panel
    | some row =>
      let left := (row[c-1]?).join
      let target := (row[c]?).join
      if c > 0 && left.isSome && target.isSome && left != target
      then panel.set r (row.set c (some value)) else panel) board
