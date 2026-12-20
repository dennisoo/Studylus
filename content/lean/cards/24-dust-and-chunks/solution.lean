def dustAndChunks (cutoff : Nat) (sizes : List Nat) : Nat × Nat :=
  let rec sortMass (left : List Nat) (dust chunks : Nat) : Nat × Nat :=
    match left with
    | [] => (dust, chunks)
    | x :: xs =>
      if x < cutoff then sortMass xs (dust + x) chunks
      else sortMass xs dust (chunks + x)
  sortMass sizes 0 0
