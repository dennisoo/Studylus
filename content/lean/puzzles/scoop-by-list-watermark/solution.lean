def watermarkHits (readings : List Int) : Nat :=
  let (_, total) := readings.foldl (fun (previous, count) current =>
    if current == 0 then (previous, count)
    else
      let hit := previous.any (fun n => current > Int.ofNat n)
      (some current.natAbs, if hit then count + 1 else count)) ((none, 0) : Option Nat × Nat)
  total
