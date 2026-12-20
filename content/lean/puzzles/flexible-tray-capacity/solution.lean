def trayShortages (trays : List (Bool × Nat × Nat)) : List Nat :=
  let rec scan (left : List (Bool × Nat × Nat)) (previous : Option Bool)
      (spare : Nat) : List Nat :=
    match left with
    | [] => []
    | (side, capacity, demand) :: rest =>
      let available := capacity + if previous == some side then spare else 0
      (demand - available) :: scan rest (some side) (available - demand)
  scan trays none 0
