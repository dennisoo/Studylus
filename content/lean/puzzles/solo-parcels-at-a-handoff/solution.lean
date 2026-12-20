def soloParcels (parcels : List (Nat × Nat)) : Nat :=
  let rec scan (remaining : List (Nat × Nat)) (previous : Option Nat) : Nat :=
    match remaining with
    | [] => 0
    | (requested, actual) :: rest =>
      let point := if requested != actual && previous != some requested then 1 else 0
      point + scan rest (some requested)
  scan parcels none
