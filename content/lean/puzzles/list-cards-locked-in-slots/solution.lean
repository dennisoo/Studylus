def lockedOrder (cards : List (Nat × Int × Bool)) : List Nat :=
  let sorted := (cards.filter (fun card => !card.2.2)).mergeSort
    (fun first second => first.2.1 ≤ second.2.1)
  let rec fill (slots incoming : List (Nat × Int × Bool)) : List Nat :=
    match slots with
    | [] => []
    | (label, _, true) :: tail => label :: fill tail incoming
    | _ :: tail =>
      match incoming with
      | [] => fill tail []
      | card :: rest => card.1 :: fill tail rest
  fill cards sorted
