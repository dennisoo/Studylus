def bandMoves (cap : Nat) (tracks : List (Int × Int × Int × Int)) : Option (Nat × Nat) :=
  let halfSpace (low high : Nat) (slope bound : Int) : Option (Nat × Nat) :=
    if slope == 0 then
      if bound ≥ 0 then some (low, high) else none
    else if slope > 0 then
      if bound < 0 then none else
        let limit := min high (bound / slope).toNat
        if limit < low then none else some (low, limit)
    else
      let nextLow := max low (-(bound / (-slope))).toNat
      if nextLow > high then none else some (nextLow, high)
  tracks.foldl (fun possible (initial, change, minimum, maximum) => do
    let (low, high) ← possible
    let (l, h) ← halfSpace low high change (maximum - initial)
    halfSpace l h (-change) (initial - minimum)) (some (0, cap))
