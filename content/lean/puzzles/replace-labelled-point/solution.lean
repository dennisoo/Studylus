def relabel (labels : List Nat) (swaps : List (Nat × Nat)) : List Nat :=
  let rec go (rules : List (Nat × Nat)) : List Nat → List Nat
    | [] => []
    | x :: xs =>
      match rules.lookup x with
      | none => x :: go rules xs
      | some y => y :: go (rules.eraseP fun p => p.1 == x) xs
  go swaps labels
