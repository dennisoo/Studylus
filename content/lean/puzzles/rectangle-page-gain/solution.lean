def pageMarks (pages : List (List Nat)) (start : Nat) : List Nat :=
  let w := (pages.headD []).length
  let step (state : Nat × List Nat) (rows : List Nat × List Nat) :=
    let order := (List.range w).map fun i => (state.1+i) % w
    match order.find? (fun i => rows.1[i]? != rows.2[i]?) with
    | none => (state.1, w :: state.2)
    | some i => ((i+1) % w, i :: state.2)
  ((pages.zip pages.tail).foldl step (start % w, [])).2.reverse
